#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
audit_scan.py — فاحص أكواد المقررات: كل صف في الباك مقابل نص مصدره.

النسخة المصحّحة. بتصلّح غلطتين كانتا بتضخّم نتيجة «الكود مش مطبوع» بشكل وهمي:

  1) التطبيع الناقص: كان بيسيب NBSP والشرطات الطويلة (U+2010..U+2015) والمسافات
     الخاصة والأرقام العربية-الهندية والتطويل والتشكيل، فالكود المطبوع كان
     «مش موجود» وهو موجود.
  2) قطع النص عند 400 ألف حرف: أي لائحة أطول من كده كان آخرها بيتقصّ، فكل صف
     مصدره في الجزء المقطوع بيتحسب «مش مطبوع». الأداة دي **مش بتقطع النص خالص**
     (مفيش خيار للقطع، عمدًا).

التشغيل:
    python3 audit_scan.py --packs-dir packs/ --src-dir audit/src/ --out audit/ranking.json
    python3 audit_scan.py --packs-dir packs/ --src-dir audit/src/ --pdf-dir audit/pdf/ --kind pdf

خرائط المصادر:
    نص كل مصدر متخزّن في ملف اسمه md5(url)[:16] + ".txt" (مستخرج من PDF)
    أو ".html" (صفحة ويب). الأداة بتقرا حقل source من الباك (في أي عمق)
    وتحوّله لاسم الملف بنفس الطريقة، فمش محتاجة خريطة منفصلة.

المخرجات (JSON array، نفس شكل ranking2.json):
    pack · rows · coded · checked · nosrc · missing · pct · kind
      rows    = كل صفوف الباك
      coded   = الصفوف اللي ليها code (مش null)
      checked = الصفوف اللي اتقارنت بنص مصدر فعلي
      nosrc   = الصفوف اللي مصدرها مش موجود/فاضي (غير قابلة للتحقق)
      missing = الصفوف اللي الكود مش مطبوع في نص المصدر
      pct     = missing / checked * 100

مهم: pct عالية **مش دليل على كود مولّد**. لازم مراجعة يدوية، والأسباب الشائعة
للإنذار الكاذب: كود مطبوع مقسوم على سطرين، لائحة مسح ضوئي بلا طبقة نص، صفحة
بتضمّن أكتر من ملف خطة، أو نص عربي بأرقام عربية-هندية (الأداة بتطبّعها، بس
لو الـPDF نفسه صورة مش نص، مفيش نص يتطبّع).
"""

import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import unicodedata

# ----------------------------------------------------------------------------
# التطبيع — الجزء اللي كان فيه الغلط
# ----------------------------------------------------------------------------

# مسافات خاصة: NBSP · narrow NBSP · thin · hair · zero width · BOM
_SPACES = {
    0x00A0: ' ', 0x202F: ' ', 0x2009: ' ', 0x200A: ' ', 0x2007: ' ',
    0x2008: ' ', 0x2002: ' ', 0x2003: ' ', 0x2004: ' ', 0x2005: ' ',
    0x2006: ' ', 0x3000: ' ',
    0x200B: '', 0x200C: '', 0x200D: '', 0x200E: '', 0x200F: '',
    0xFEFF: '', 0x00AD: '',
}

# كل أنواع الشرطات والواصلات → '-'
_DASHES = {cp: '-' for cp in range(0x2010, 0x2016)}
_DASHES.update({0x2212: '-', 0x2012: '-', 0x2013: '-', 0x2014: '-',
                0x2015: '-', 0xFE58: '-', 0xFE63: '-', 0xFF0D: '-'})

# تطويل + تشكيل عربي
_ARABIC_MARKS = {0x0640: ''}                      # tatweel
_ARABIC_MARKS.update({cp: '' for cp in range(0x064B, 0x0660)})  # fatha..sukun + ٠-٩? no
_ARABIC_MARKS.pop(0x0660, None)                    # ٠ لازم تفضل لحد التحويل
for _cp in range(0x0660, 0x066A):
    _ARABIC_MARKS.pop(_cp, None)
_ARABIC_MARKS[0x0670] = ''                          # alef wasla above

# أرقام عربية-هندية (٠-٩) وفارسية (۰-۹) → ASCII
_DIGITS = {cp: str(i) for i, cp in enumerate(range(0x0660, 0x066A))}
_DIGITS.update({cp: str(i) for i, cp in enumerate(range(0x06F0, 0x06FA))})

_TABLE = {}
_TABLE.update(_SPACES)
_TABLE.update(_DASHES)
_TABLE.update(_ARABIC_MARKS)
_TABLE.update(_DIGITS)


def norm_text(s):
    """تطبيع نص المصدر/العنوان. مفيش أي قطع للنص."""
    if not s:
        return ''
    s = unicodedata.normalize('NFC', s)
    s = s.translate(_TABLE)
    s = re.sub(r'\s+', ' ', s)
    return s.strip().lower()


def norm_code(c):
    """تطبيع الكود للمطابقة فقط: شيل المسافات والشرطات، توحيد الحالة.
    الحروف والأرقام نفسها ما تتغيّرش أبدًا."""
    if not c:
        return ''
    c = unicodedata.normalize('NFC', c).translate(_TABLE)
    c = re.sub(r'[\s\-_.:()\[\]/]+', '', c)
    return c.lower()


def code_pattern(code, gap=30):
    """نمط مطابقة للكود في نص مستخرج من PDF.

    حالتان لازم يتغطّوا:
      (1) الكود مقسوم بمسافة/شرطة/سطر جوّه نفسه:  ECE 453  ·  ECE-453
      (2) الأعمدة: الحروف في عمود والرقم في عمود تاني، فالفرق بينهم ممكن
          يبقى عشرات الحروف (شائع في اللوائح العربية: «نبز» ثم «111»).
          فبين مجموعات الحروف/الأرقام نسمح بفجوة محدودة (gap)، وجوّه المجموعة
          نفسها بمسافة/شرطة قليلة بس.
    """
    tokens = re.findall(r'[a-z]+|[0-9]+', norm_code(code))
    if not tokens:
        return None
    inner = r'[\s\-_.:()\[\]/]{0,3}'
    parts = [inner.join(re.escape(ch) for ch in tok) for tok in tokens]
    between = r'[^a-z0-9\u0600-\u06ff]{0,%d}' % gap
    return re.compile(between.join(parts))


# ----------------------------------------------------------------------------
# المصادر
# ----------------------------------------------------------------------------

def collect_sources(obj, acc):
    """كل قيم 'source' في الباك، بأي عمق."""
    if isinstance(obj, dict):
        for k, v in obj.items():
            if k == 'source' and isinstance(v, str) and v.strip():
                acc.add(v.strip())
            else:
                collect_sources(v, acc)
    elif isinstance(obj, list):
        for v in obj:
            collect_sources(v, acc)
    return acc


def src_key(url):
    return hashlib.md5(url.encode('utf-8')).hexdigest()[:16]


def load_src_text(url, src_dir, pdf_dir=None):
    """نص المصدر كامل، أو None لو مفيش نص. مفيش قطع."""
    key = src_key(url)
    for ext in ('.txt', '.html'):
        p = os.path.join(src_dir, key + ext)
        if os.path.isfile(p):
            with open(p, 'r', encoding='utf-8', errors='replace') as fh:
                txt = fh.read()
            if txt.strip():
                return txt, ('pdf' if ext == '.txt' else 'html')
    if pdf_dir:
        p = os.path.join(pdf_dir, key + '.pdf')
        if os.path.isfile(p):
            try:
                txt = subprocess.run(['pdftotext', '-layout', p, '-'],
                                     capture_output=True, text=True,
                                     timeout=180).stdout
            except Exception:
                txt = ''
            if txt.strip():
                return txt, 'pdf'
    return None, None


def iter_rows(pack):
    """(program_name, row) لكل صف في الباك."""
    for prog in pack.get('programs') or []:
        name = prog.get('name') or ''
        for row in prog.get('courses') or []:
            yield name, row


# ----------------------------------------------------------------------------
# الفحص
# ----------------------------------------------------------------------------

def scan_pack(path, src_dir, pdf_dir=None, want_kind=None, emb_dir=None):
    with open(path, 'r', encoding='utf-8') as fh:
        pack = json.load(fh)

    if not isinstance(pack, dict) or 'programs' not in pack:
        return None, None          # مش باك (فهرس/مانيفست/تقارير)

    name = os.path.basename(path)
    if name.endswith('.json'):
        name = name[:-5]

    urls = collect_sources(pack, set())
    texts, kinds = [], set()
    for u in urls:
        txt, kind = load_src_text(u, src_dir, pdf_dir)
        if txt:
            texts.append(norm_text(txt))
            kinds.add(kind)

    # PDFs مدمجة في صفحات الويب (docs.google.com/file/d/... أو iframe):
    # مستخرجة مسبقًا في emb/<pack>__<hash>__N.txt
    if emb_dir and os.path.isdir(emb_dir):
        for p in sorted(os.listdir(emb_dir)):
            if p.startswith(name + '__') and p.endswith('.txt'):
                with open(os.path.join(emb_dir, p), 'r', encoding='utf-8',
                          errors='replace') as fh:
                    t = fh.read()
                if t.strip():
                    texts.append(norm_text(t))
                    kinds.add('emb')

    rows = list(iter_rows(pack))
    coded = [(p, r) for p, r in rows
             if r.get('code') not in (None, '') or r.get('printed_code')]

    rec = {'pack': name, 'rows': len(rows), 'coded': len(coded),
           'checked': 0, 'nosrc': 0, 'missing': 0, 'pct': 0.0,
           'kind': ('+'.join(sorted(kinds)) if kinds else 'none'),
           'sources': len(urls), 'missing_sample': []}

    if want_kind and rec['kind'] != want_kind:
        return rec, None

    if not texts:
        rec['nosrc'] = len(coded)
        return rec, None

    blob = '\n'.join(texts)          # النص كامل — مفيش أي حد أقصى
    for _prog, row in coded:
        code = row.get('code') or row.get('printed_code') or ''
        if not norm_code(code):
            continue
        rec['checked'] += 1
        pat = code_pattern(code)
        if pat is None or not pat.search(blob):
            rec['missing'] += 1
            if len(rec['missing_sample']) < 6:
                rec['missing_sample'].append(code)

    rec['pct'] = round(rec['missing'] / rec['checked'] * 100, 1) if rec['checked'] else 0.0
    return rec, None


def main():
    ap = argparse.ArgumentParser(description='فحص أكواد المقررات مقابل نص المصدر')
    ap.add_argument('--packs-dir', required=True)
    ap.add_argument('--src-dir', required=True)
    ap.add_argument('--pdf-dir', default=None,
                    help='مجلد PDFs لو عايز استخراج نص مباشر لمصادر لسه مش مستخرجة')
    ap.add_argument('--emb-dir', default=None,
                    help='مجلد نصوص الخطط المدمجة في صفحات الويب (emb/<pack>__*.txt)')
    ap.add_argument('--kind', default=None, choices=['pdf', 'html'],
                    help='اقصر الفحص على نوع مصدر واحد')
    ap.add_argument('--out', required=True)
    ap.add_argument('--unverifiable-out', default=None,
                    help='ملف نصي بأسماء الباكات اللي مفيش لها نص مصدر')
    ap.add_argument('--only', nargs='*', default=None,
                    help='أسماء باكات محددة (من غير .json)')
    args = ap.parse_args()

    files = sorted(f for f in os.listdir(args.packs_dir) if f.endswith('.json'))
    if args.only:
        want = {x[:-5] if x.endswith('.json') else x for x in args.only}
        files = [f for f in files if f[:-5] in want]

    out, unv = [], []
    for f in files:
        rec, _ = scan_pack(os.path.join(args.packs_dir, f),
                           args.src_dir, args.pdf_dir, args.kind,
                           args.emb_dir)
        if rec is None:
            continue
        out.append(rec)
        if rec['nosrc']:
            unv.append('%s\t%d صف' % (rec['pack'], rec['nosrc']))

    out.sort(key=lambda r: (-r['pct'], -r['missing'], r['pack']))
    with open(args.out, 'w', encoding='utf-8') as fh:
        json.dump(out, fh, ensure_ascii=False, indent=1)

    if args.unverifiable_out:
        with open(args.unverifiable_out, 'w', encoding='utf-8') as fh:
            fh.write('\n'.join(unv) + ('\n' if unv else ''))

    checked = sum(r['checked'] for r in out)
    missing = sum(r['missing'] for r in out)
    print('باكات: %d · صفوف مفحوصة: %d · كود مش موجود: %d (%.1f%%) · باكات بلا نص مصدر: %d'
          % (len(out), checked, missing,
             (missing / checked * 100) if checked else 0, len(unv)), file=sys.stderr)


if __name__ == '__main__':
    main()
