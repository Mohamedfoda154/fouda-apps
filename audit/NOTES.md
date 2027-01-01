# damietta rebuild notes (2026-12-29)

## Why the old packs were pulled
- `damietta/arts` was built from `fac.umc.edu.dz` (Algerian university lecture notes), not a bylaw.
- `beni_suef/law` was built from `flaw.bu.edu.eg` = Faculty of Law, Benha University.
- Same pattern across the other damietta packs -> main removed all 7 from the index (321 -> 312).

## Official sources found on du.edu.eg
- agriculture: `https://www.du.edu.eg/upFilesCenter/agr/1665059480.pdf` (new credit-hour bylaw),
  `https://www.du.edu.eg/upFilesCenter/agr/1539508612.pdf` (Arabic+English bylaws).
  Page: `https://agr.du.edu.eg/Unit/Details/30/323/`
- science: 16 program PDFs on `https://www.du.edu.eg/prog/science/<Name>.pdf`
  list page `https://sci.du.edu.eg/Unit/Details/32/313`
- arts: department pages only, no bylaw. archaeology: `Unit/Details/1016/1067` empty.
  education: `Unit/Details/85` lists sections only. applied arts: `app.du.edu.eg` empty;
  old site `www.du.edu.eg/faculty/app/` has one unnamed PDF `upFilesCenter/app/1379514154.pdf` + postgrad bylaw.
- beni_suef/law: `law.bsu.edu.eg` has an official bylaw record (ministerial decree 506/1994) at
  `https://www.law.bsu.edu.eg/Content.aspx?cat_id=17&section_id=2227` - course tables not confirmed yet.

## Access constraint (important)
du.edu.eg is unreachable from the workspace box (curl times out) and the cloud browser cannot open
the PDFs (navigate -> ERR_ABORTED; fetch returns HTML). `tools web_fetch` is the only reader, and its
text layer reverses/substitutes Arabic letters in most files (كيمياء عامة -> «كيميبء عبمت»).
Environmental-Science.pdf truncates at 50,000 chars.

## Text quality per science program (mangled = count of 'انفصم/انً' style tokens)
clean-ish: Mathematics(5 rows), Statistics-CS, Physics, Physics-CS, Chemistry, Plant, Plant-Chemistry,
Microbiology, Animal, Animal-chemistry, Biological-Oceanography, Geology, Geology-chemistry
badly mangled: Mathematics(174), Mathematics-CS(167), Bio-chemistry(156), Environmental-Science(172)

Only Physics has a clean description block ("كود المقرر : X اسم المقرر : Y").
Microbiology has description blocks but codes and names are misaligned -> dropped.
Plant has no description section -> dropped.

## Shipped
`damietta/science` 48 rows / 48 unique codes / 45 with term / size 21315 / sha 0a5ec6cc
Physics program only, built by `build_phys2.py` from `all.txt`.
Coverage note in the pack states 1 of 16 programs and the merged-term-cell caveat.

## Next
1. agriculture: read the two bylaw PDFs with web_fetch, look for a clean "code + name" section.
2. beni_suef/law: confirm whether law.bsu.edu.eg publishes course tables with codes.
3. arts / archaeology / education / applied arts: no course-level bylaw found; leave out unless a
   better page turns up (one attempt max per source per main's rule).

## Run 2 (2026-12-29 15:02-15:20)

Shipped:
- `damietta/agriculture` 129 rows / 129 codes / 7 dept groups / 65992 bytes / sha b3ca6695
  from the 2022 credit-hour bylaw `upFilesCenter/agr/1665059480.pdf` (table 3, department course
  distribution). term_scope null everywhere (main approved: null better than wrong). English titles
  because the Arabic text layer is garbled. Old bylaw `1539508612.pdf` is fully readable but main
  said do NOT build from it (old شعبة structure, mixing would put courses in wrong terms).
- `beni_suef/law` 55 rows / 26359 bytes / sha ad543eb4 from `law.bsu.edu.eg` مرحلة الليسانس page.
  Names only (no codes, no credits on the page). Terms only where the page names the exam semester
  (30 rows). English-section years 3-4 not on the page.

## ain shams leads (next)
- `eng.asu.edu.eg` is NOT reachable from the cloud browser (ERR_TUNNEL_CONNECTION_FAILED on config-c
  and config-h; example.com loads fine, so it is the site's egress). web_fetch gets only 185 chars
  because the page is JS-rendered.
- All asu PDFs (plan `www.asu.edu.eg/141090/_mediacenter/2023/pdf/1167a892....pdf`,
  `eng.asu.edu.eg/archive/download/254154`) truncate at 50,000 chars in web_fetch.
- BEST LEAD: `cis.asu.edu.eg/ar/page/21` and `cis.asu.edu.eg/ar/student-affairs/page/26` publish
  per-semester course tables in plain HTML **with printed Total Hours rows** and both English and
  Arabic course codes (HUM 110 / إنس 110). Text is clean. Needs the cloud browser to click the
  الفرقة tabs (page content is tabbed), then parse. This is the way to finish
  `ain_shams computers_information` (197 rows, currently no terms).

## Run 3 (2026-12-29 15:27-15:40) — ain shams CIS terms
Shipped `ain_shams/computers_information` 197 rows, 87 with term, sha 5c3c46f7.
Parser: `/tmp/parse3.py` (works in workspace box, reads /tmp/<hash>.txt of the four cis PDFs)
+ `/tmp/fill_cis.py` (fills term_scope into the live pack `/workspace/colleges/ain_shams_cis_live.json`).
Key rules that made it work:
- only accept rows AFTER the line "PROGRAM ACADEMIC PLAN" (before it there is a level-wise course
  list that otherwise contaminates the first term);
- a term heading can sit inside a table cell (`| | | Second | semester |`) -> flatten the row;
- headings also appear as plain text lines (First/Seventh semester);
- if a term block reappears, start a fresh block when the old one's sum does not match its printed total;
- accept a block only when printed `Total Hours` == sum of credit hours.
Verified: CIS290 really is in semester 5 and CSC310 in semester 8 (the code's level digit is not a
reliable term check for these programs).
Remaining: `نظم المعلومات` program (72 rows) has no printed totals in its pages -> terms stay null.

## Run 4 (2026-12-29 15:52-16:10) — ain shams IS + term attempts elsewhere
- `ain_shams/computers_information` re-sent: 197 rows, **124 with term** (SC 46, CS 41, IS 37), sha 6379f354.
  IS fill needed code+title matching: the same code means a different course in another program
  (BSC121 = "Mathematics (2)" in IS vs "Physics I" in SC/CS). PRO400 spans two terms -> null.
  Scripts: `/tmp/is2.py`, `/tmp/fill_is2.py` (workspace box).
- `cairo engineering` (418 rows, 0 terms): the 4 program PDFs truncate at 50k in web_fetch and the
  "sample plan" tables sit after the cut (CCE text ends mid course-descriptions). No terms obtainable.
- `alexandria fcds` (164 rows, 0 terms): the 6 StudyPlan PDFs are small and clean but carry **zero**
  semester/level labels in the text layer (grep for semester/level/المستوى = 0 hits), so the term
  cannot be read from the source. Stays null.
- `mansoura` x4: source refuses connections (curl + web_fetch); one attempt only, not retried.

## Run 5 (2026-12-29 16:18-16:35) — new direction: fill missing colleges
Main's new rules: stop chasing terms (null is fine); 3 failed attempts on a university -> drop the whole
university; start with sources whose bylaw downloads and reads first time; report each run in two lines
(colleges added + closed universities by name).

**Shipped (all new keys, none were in the index):**
- `miu/computer_science` 121 rows / 108 unique / sha 7a141fb3
- `miu/computer_engineering` 93 rows / 93 unique / sha 93d107e5
- `miu/mass_communication` 71 rows / 71 unique / sha 2ae0084a (IMC program only)

**Working pattern:** `https://www.miuegypt.edu.eg/faculties/<faculty>/academic-programs/<program>/`
pages render server-side, tables have `| Serial | Course Code | Course Name | Pre-requisite | Credit Hrs. |`,
clean text, no truncation. Builder: `/tmp/build_miu_cs.py` (adapt URL/college name for each faculty;
it only keeps the current bylaw section, drops the older one on the same page).
MIU still missing: applied linguistics (Al-Alsun), applied visual communication design,
architectural engineering; mass communication's other two majors.

**Closed universities (report to main):** ain shams (engineering + CIS PDFs truncate; eng.asu.edu.eg
not reachable from the browser) · cairo engineering (program PDFs truncate before the plan tables) ·
alexandria (fcds StudyPlan PDFs carry no term labels; other faculties untried) · mansoura (site refuses
connections) · beni suef (agriculture/tourism pages are empty ASP.NET shells; law worked).

## Run 6 (2026-12-29 16:43-17:10) — more MIU faculties
Shipped: `miu/architectural_engineering` 99/99 (c866b756), `miu/alsun` 89/84 (3a9595a3, TI program),
`miu/advertising_design` 82/82 (c14867ae, Advertising Design program).
MIU now has 9 of its 10 faculties in the index (missing only the Graphics & Multimedia program of
Applied Visual Communication and Mass Comm's other two majors).
MIU still open: `faculties/applied-visual-communication/academic-programs/graphics-and-multimedia-design-program/`
(`/tmp/miu_gfx.txt` already downloaded in the tools box).
NGU (ngu.edu.eg) pages hit the 50k cap (school-of-business-and-finance has 114 codes inside the cap but
truncated) -> not used.
BUC: English-Department-Study-Plan.pdf is clean but belongs to languages_translation (already indexed);
Study-Plan.pdf (business) has mangled code/title cells -> not used.

## Run 7 (2026-12-29 16:46-17:05) — MIU finished + nub pharmacy
Shipped: `miu/graphics_multimedia_design` 83/83 (6c64e037), `miu/mass_communication` rebuilt with all
three majors 213 rows/131 unique (bdcb12a5, supersedes the IMC-only 2ae0084a), `nub/pharmacy` 68/68 with
full terms t1..t10 (5c646e99).

**Withdrawn (duplicates found by code-overlap check — main's new rule):**
- `miu/architectural_engineering` = identical to existing `miu/engineering` (99/99 overlap, same source).
- `miu/economics_international_trade` = 73/73 codes already inside `miu/business`.
ALWAYS run the overlap check against the live pack before sending a "new" college.

**MIU is now complete**: all 10 faculties covered across miu/computer_science, computer_engineering,
mass_communication, alsun, advertising_design, graphics_multimedia_design + existing business,
engineering, electronics_communication, dentistry, pharmacy.

**nub**: pharmacy added. Still missing there: physical therapy, nursing, law/alsun if they exist.
The NUB pattern that worked: student-guide PDFs on nub.edu.eg; study-plan headings read
"Level: X Semester: Y" (sometimes misspelled "Leve:"), and table cells use '---' inside data rows,
so only skip rows where EVERY cell is a dash.

## Run 8 (2026-12-29 17:08-17:20) — NUB closed
NUB (3 attempts, closed): nursing guide only lists level-1 courses (20 coded rows) -> too partial;
medicine guide's tables use serial-style codes ("FRM 16-3", "CLD 28- 1/5") and rows split across lines
-> not buildable without invention; physical-therapy guide has no level/semester headings and no code rows.
NUB keeps: engineering, computers, media, dentistry, business + new pharmacy.

**Next lead (not started): o6u** (`https://o6u.edu.eg/uploads/IsCS/updates2023/ACADEMIC_PROGRAMS_GUIDE.pdf`,
downloaded to `/tmp/o6u_cs.txt`, 161 coded rows in tables, has "### Level 1..4" section headings).
o6u index has education, pharmacy, engineering, dentistry, nursing -> computers_information is missing.
Watch out: the guide mixes CS and IS programs, and the file truncates at 50k.

## Run 9 (2026-12-29 17:33-17:50) — o6u closed, ECU PT attempt
- o6u (3 attempts, CLOSED): ACADEMIC_PROGRAMS_GUIDE.pdf tables are shredded (codes split "BSM"/"113",
  rows interleaved with Arabic); the CS program page has no codes; new.pdf truncates at 50k with only 51
  coded rows at the start. Not buildable without invention.
- delta: engineering Program Specification rows are OCR-garbage ("BASOll" for BAS011, "ECEOOI" for ECE001)
  -> closed for now (1 attempt).
- ECU physical therapy: `https://ecu.edu.eg/wp-content/uploads/2026/06/syllabus-2022-1.pdf` has clean rows
  and printed "Fall/Spring Semester (Level I A/B)" headings, BUT ~145 rows wrap across 2-3 lines
  (code in one row, title in the next) and the course-description section repeats the headings, so the
  parser gives only 48 rows with 20 dumped into t10. Needs a proper multi-line row joiner before it can ship.
  Builder draft: `/tmp/build_ecu_pt.py` (workspace box), text at `/tmp/ecu_pt.txt`.
- horus: `eng.horus.edu.eg/wp-content/uploads/2026/04/خطة-الدراسية.pdf` has clean rows (code | title |
  "credits hours marks" | hours…) and Level 0..4 tables, but only 44 codes and no program name inside the
  file, and horus/engineering already covers architecture/civil/ECE — so building it risks mislabelling.
  Needs the computer-and-control program page's own plan link before it can be used.

## Run 10 (2026-12-29 17:58-18:20) — ECU physical therapy
Shipped `ecu/physical_therapy` 45 rows, terms t1,t2,t4,t6,t7,t9,t10, sha e9252026.
Partial by design: the Level II A / III A / IV B tables collapse into one glued line in the text layer,
so those rows were dropped rather than guessed. Builder `/tmp/build_ecu3.py` (workspace box) merges
wrapped rows by COLUMN INDEX across consecutive table lines (acc[7]); credits are column 5
(Total credit hours). Reusable for other Egyptian PT-style curricula PDFs.
ECU engineering handbook (`/Student%20Handbook-Engineering%202024-2025.pdf`) has no course rows.
BUE economics spec has rows but titles split mid-phrase ("Introduction Econometrics | to 1 | 20") -> not used.

## Run 11 (2026-12-29 18:01-18:15) — ecu PT merged, dedupe workflow fixed
**IMPORTANT: the local `_index/index.json` is STALE.** The authoritative list is
`https://raw.githubusercontent.com/mohamedfoda154/fouda-apps/main/packs/college_courses.json`
(saved as `/workspace/colleges/live_index.json`, 50 universities). It maps `college` -> `file`
(e.g. horus/pharmacy -> college_courses_horus_pharmacy_pharm_d.json), so download packs by that path.
ALWAYS check the live index and compare codes before calling anything a new college.

- `ecu/physical_therapy` was already live (95 rows from the HTML study-plan page). My 45-row PDF build
  would have destroyed 54 codes. Merged instead: live kept as base, term_scope filled for 79 of 96 rows
  from each row's own printed semester label, 40/40 cross-checked against the PDF with zero conflicts,
  one genuinely missing course added (PTOT 0509 Introduction to OT), 2 code discrepancies recorded in
  coverage_note (PTDDN 0513 vs 0514, PTMIU03015 vs PTMIU 0315). Merged file sha 94eca160, 96 rows.
- Duplicate found in the live index: `ecu/pharmacy` (69 codes) is a subset of `ecu/pharmacy_2025` (71);
  recommended dropping the older key. Not duplicates: horus/pharmacy vs horus/pharmacy_clinical (29/72
  overlap), aiu/computers_engineering vs aiu/engineering (0 overlap).

## 2026-12-29 18:07 — ecu/pharmacy merged
- Plan page text layer has ZERO course codes; the plan itself is a flowchart JPG (read visually in cloud browser).
- The JPG prints only semester credit totals: 17,18,17,17,18,18,19,18,17,16 — no per-course credits anywhere on the page.
- pharmacy_2025 semester sums == those totals exactly (175 total); old ecu/pharmacy = 112, 0 terms → 2025 wins.
- PE—/PE — = "Elective" slots (terms 7,8,9,10, 2 cr each) → kept as elective rows with null code.
- NP007 = Entrepreneurship, term 10, real.
- Output ecu/college_courses_ecu_pharmacy.json 74 rows / 70 codes / 175 cr / 35857 B / c950f03f

## 2026-12-29 18:15 — nu/itcs corrected
- Card pages must be parsed from raw HTML via curl (title/course-id/href/desc) across ALL ?page=N pages; site search gives false "zero results".
- AI program: 29 cards = 28 coded + empty "Mathematics & Basic Sciences" node (no code, no body) → excluded.
- AIS421=NLP Applications (correct); AIS495=Senior Project I; AIS496=Senior Project II (was missing); MATH112i "Culculus II" exists (restored).
- CS: PHYS101C "Physics I", ECEN101C "Electric and Electronic Circuits" exist (restored); ENGL-101/ENGL-102 codes filled; HUMA001/101 printed form.
- Output nu/college_courses_nu_itcs.json 215 rows / 180 unique / 89850 B / sha 18d5ee52

## 2026-12-29 18:31 — uec/business_economics restructured
- Page has 6 programmes (Finance & Investment, Accounting & Finance, Logistics & Supply Chain, Innovation & Entrepreneurship, Marketing, BIS), each with an 8-row table (Code/Name/LCT/LAB/TUT/Total/CH).
- 20 unique codes same as live, now split across the 6 programmes; every table CH sum 24 = printed Total Credit Hours.
- "Semester" column is a row index (1..8), not a semester → all term_scope null.
- Out: uec/college_courses_uec_business_economics.json 48 rows / 20 unique / 29071 B / sha c0f2655f
- Failed this run: nv (dental+AHT pages have no tables/codes), helwan (site refuses connection; crawler returns empty CMS page), mnu (site hangs).

## 2026-12-29 18:56 — sue/pharmacy NEW college
- Source: https://sue.edu.eg/wp-content/uploads/2026/04/Program-Curriculum-Clinical-Pharmacy.pdf (52 pp, 2025). Appendix 2 = one table per semester, pages 15-24, codes like PC 101C, Total column = credits, printed "Semester (n)" heading.
- All 10 semester sums match printed Total rows (15,18,18,18,18,18,18,19,18,19 = 175).
- 72 rows (68 codes + 4 elective slots with null code, 2 cr each). Prereq = printed text; "Registration" -> null.
- Out: sue/college_courses_sue_pharmacy.json 42746 B / sha f2cf76a8
- Parser lesson: per-page column x shifts; codes sometimes split across lines (PP + 501C) or single token (PB302C). Automated pairing validated only sems 1-6; sems 7-10 (elective blocks) were read from the text dump and summed against printed totals.
- SUE has 6 faculties (applied arts, dentistry, engineering, nursing, pharmacy, physical therapy). Next: sue/dentistry, sue/nursing, sue/applied_arts.
- CORRECTION 18:58: printed semester totals are 15,18,18,18,18,18,18,19,18,19 = **179**, not 175. Article (5): "175 credit hours + 4 university requirement credit hours"; Appendix (1) university requirements = NP 101C(2)+NP 102C(1)+NP 203C(1) = 4 → 175+4=179 fully explained. Rebuilt with corrected coverage_note, sha 49b0cdce, 43508 B. Lesson: never state a total without recomputing it from the per-item numbers.

## 2026-12-29 19:16 — attempts log
- sue/dentistry, sue/nursing, sue/applied_arts: no curriculum/regulation PDF on the site (only pharmacy has one) → attempt 1/3 each.
- cairo/dentistry: https://dentistry.cu.edu.eg/api/Upload/StaticContentValues/AttachmentA/100/Main%20Stream%20Program%20specification.pdf = 3 pages, no course codes → not usable.
- assyut/engineering: curriculum_of_faculty_of_engineering_2023_ar.pdf (26 MB) has codes (AE 111...) but Arabic text layer is presentation-form damaged (التصعععميم) → titles unusable, two-semester weekly-hours tables → attempt 1/3.
- bnu/medicine, bnu/dentistry, bnu/eba: per-faculty bylaw PDFs exist (den.bnu.edu.eg/eba.bnu.edu.eg images/bachelorStudent/*.pdf) but Arabic text layers damaged; EBA has 220 codes. Needs image reading or an English source.
- cairo university other faculties: cu.edu.eg pages are JS-driven, no static course tables.

## 2026-12-29 19:48 — damietta/nursing FILLED (was 0 courses live)
- Live pack said "no published bylaw" — wrong. Bylaw: https://www.du.edu.eg/upFilesCenter/nur/1577396166.pdf (2019, credit hours).
- du.edu.eg direct download times out from the box; the crawler (tools web_fetch) is the reader of record and returns clean Arabic + tables (markdown pipes).
- 8 semester tables (pp 12-19), each with a printed total row; all 8 = 18 credits, total 144. 56 rows, 56 codes.
- Titles from the English part of «المقرر الدراسي» (Arabic layer damaged). Electives UEC226/EC415/EC416 = code only.
- Out: damietta/college_courses_damietta_nursing.json 31268 B / sha ea5edac7
- Next: damietta/medicine is also 0 in the index — med.du.edu.eg/Unit/Details/1028/3272 has a bylaw link; same crawler method should work.

## 2026-12-29 19:56 — damietta/medicine FOUND (student guide flipbook)
- The live pack (0 rows) says the two bylaw PDFs (upFilesCenter/med/1754319316.pdf, 1754336512.pdf) are incomplete CamScanner scans without course tables. Both are unreadable for me: crawler times out, direct download blocked, browser aborts the PDF (forces download).
- BUT the faculty student guide 2025-2026 has the full plan with codes: https://online.fliphtml5.com/rstmi/lqkd/ (50 pages, image flipbook, needs the cloud browser).
  - p22 = First Level (MED 101-113), p23 = Second Level (MED 201-212), p24 = Third Level (MED 301-315), p25 = Fourth Level (MED 401-410), p26 = Fifth Level (MED 501-505).
  - Columns: Subjects covered/Code | Weeks | Credit points | Allocated hours | Total marks; semesters printed (Semester 1..10). Totals printed per level (60, 60, 60, 65, 70 credit points).
  - NOTE: the system is "credit points" (نظام النقاط), not credit hours — no separate hours column exists.
- Next run: read p22-26 at high resolution (open each page image in a tab and screenshot, or zoom), transcribe every module code + credit points, verify each level's sum against the printed total, then build the pack.
- DONE 20:02: damietta/medicine built from the student guide flipbook (pages 22-26 read as 1600x2200 webp images downloaded from /files/large/<hash>.webp and viewed with tools read).
  Levels: 60, 60, **63**, 65, 70 = **318** (guide p20 prints "Total 5 years 318"). Main's 315 assumption was wrong (level 3 = 63).
  credits = null everywhere; new key `credit_points` per main's instruction. 56 rows / 56 codes / t1..t10. sha a5d7f298, 37658 B.
  Flipbook technique that worked: config.js at /javascript/config.js is obfuscated, but the page images can be harvested by setting location.hash="#p=N" in the cloud browser and reading img[src*="/files/large/"] with naturalWidth>800.

## 2026-12-29 20:13 — sue/engineering (new college)
- Source: sue.edu.eg/faculty-of-engineering/academic-programs/ links 10 per-program bylaws 2026 (engineering-bylaws-bylaw-<prog>.pdf), each with per-term tables "Level n – Term m" (Code/Course Title/CH/Pre-req/Lec/Tut/Lab/Total/ECTS/SWL).
- Parser: pdftotext -bbox, code column from the "Code" header x, CH from "CH"/"Cr.H." header x, titles from x between them, prereq band before Lec; validate sum(CH) per term vs the printed Total row.
- Clean: computer 55, biomedical 55, mechanical 56 — every term 18 CH, total 144/program. AI/intelligent/civil/mechatronics parse with missing CH (12 vs 18) → left out; architecture/electrical have no "Level/Term" tables.
- Out: sue/college_courses_sue_engineering.json 166 rows / 98248 B / sha 127684c6
- 20:14 pending decision: main asked for masked codes -> code null, I applied and sent (sha aca7c5ac). Main then said HOLD and don't change anything until he checks how the app indexes courses by code. Both variants on disk:
  - masked codes: sue/sue_engineering_MASKEDCODES_variant.json sha 14f93a85
  - null codes:   sue/college_courses_sue_engineering.json  sha aca7c5ac  (last sent)
  Do not touch sue/engineering until main decides.
- 20:19 sue/engineering expanded to 7 programs (Computer, Biomedical, Mechanical, AI x2 tracks, Intelligent Systems x2 tracks): 382 rows, every program 8x18=144 CH, zero duplicate titles per program, masked codes -> null. sha 4f425208, 223998 B.
- Parser fix that unlocked AI/intelligent: rows with NO code still count (elective placeholders) — keying rows off "has a code" dropped CH and made sums 12 vs 18.
- Still blocked: civil + mechatronics (sum 36/43 — row overlap), architecture + electrical (no "Level/Term" headings), communication (only 2 terms printed).
- 20:32 sue/engineering now 8 programs (+Civil, 437 rows). Parser fix: cluster words within 3 y-units into one logical row (civil split code/CH across two y lines), and skip the Total row block (total_y..+3) so the total's CH is not assigned to the last course. sha 5a398e1b, 256178 B.
- Mechatronics still bad: L1T2 heading not detected and CH column resolves to ECTS in L3T2/L4T2 (sum 43/44). Needs a per-page CH-column sanity check.

## 2026-12-29 21:58 — overnight prep (NO sending, main's order)
- sue/engineering parser fixed: headings now accept "Level n – Term m", "Level n: Semester NN" (architecture/electrical) and "Level n – Semester m"; row clustering merges words within 3 y-units (civil split code/CH across lines); footer rows (Email/Arabic/page codes) dropped; per-block CH column read from that table's own header row.
- Result: 9 of 10 PDFs parse clean, every term = 18 CH:
  computer 55 · biomedical 55 · mechanical 56 · civil 55 · communication 55 · electrical 55 · ai 2 tracks 81 · intelligent 2 tracks 81 · architecture 3 tracks (shared L1-L3 + L4 ×3).
- DRAFT staged (NOT sent): sue/sue_engineering_DRAFT_13progs.json — 13 programs, 712 rows.
- Still broken: mechatronics (2 terms pick up a footer row / wrong CH column: sums 41 and 44). Tomorrow: debug its L1T2 + L4T2 blocks, then send ONE file.
- 01:56 overnight: mechatronics fixed (footer row "F- 26" was being read as a course with CH 26; now rows with no code and no 2+ letter word are dropped). L1T2's printed Total was read manually from the page text (18) and matches.
- FINAL DRAFT staged (NOT sent): sue/sue_engineering_FINAL_draft.json = 14 programs, 768 rows, sha e928a55a, 448674 B. Every program 8 terms x 18 = 144, zero duplicate titles, masked codes null.
- Send it ONCE tomorrow morning per main's batching rule, with the coverage_note already written in the file.
- 08:17 sent sue/engineering FINAL (14 programs, 768 rows, sha e928a55a) in ONE message per main's batching rule. One-shot wake consumed.
- Next target: pick a thin college from the live index; du.edu.eg was timing out for the crawler last night (damietta/computers still pending).

## 2026-12-30 10:00 — exploration log (no new file)
- Live index now 324 entries; ALL my files are live (sue/engineering 768, sue/pharmacy 72, damietta/medicine 56, damietta/nursing 56, ecu/pharmacy 74, uec/business_economics 48, nu/itcs 215). Zero colleges with 0 courses.
- Probed and rejected today:
  * GUC (not in index) — course catalog + offered_courses.aspx are JS/AJAX, no table in HTML and none rendered in the cloud browser.
  * MUST (not in index) — WP REST works (types: academic, college_departments) but department pages carry no course codes; college pages neither.
  * Sinai University program pages (architecture/civil) — no tables.
  * Suez Canal engineering student guide PDF (eng.suez.edu.eg, reachable via crawler, 62 codes like ARC 112) — Arabic titles are word-reversed/damaged; codes clean but titles unusable per rule 8.
  * AAST colleges/programs pages — no course tables.
- Still open: du.edu.eg PDFs time out in the crawler (damietta/computers bylaw 71pp unreachable).

## 30 Dec — repo defect pass (main's 10:00 list)
- Duplicates: **0 exact duplicates repo-wide**. 122 groups differ only in `year` (legit), 261 differ in track/name_ar/requirement/source_page. Main confirmed: **skip dedupe entirely, never delete.**
- tanta/engineering shipped fixed (1657 rows, 696,813 B, sha 64013d04): 14 titles repaired from `eng.tanta.edu.eg/files/new-bylaw2022.pdf` (727 pp, Arabic text layer reversed; page images at 300 dpi + `convert -crop` were readable).
  - Verified: ARE162 التصميم باستخدام الحاسب الالي (1) · ARE252 تخطيط عمراني · CSE171 نظرية منشآت · CSE272 المساحة الهندسية · CSE471 الخرسانة المسلحة والمنشات المعدنية · EAE152 النماذج والمجسمات المعمارية · EAE153 تطبيقات الحاسب الآلي (1) · EAE462 تطبيقات نظم المعلومات الجغرافية في التخطيط العمراني(1) · MPE273 التركيبات الفنية والصحية · EEC448 Biomedical Imaging Devices (p297 description card; the "course code" row was the card header) · ARE122 إنشاء المباني (2) · ARE232 تاريخ ونظريات العمارة (3) · ARE312 التصميم المعماري (6) · ARE352 دراسات الاسكان.
  - Still symbolic/unreadable (in coverage_note): CSE233, MPE215, CCE111, CPW424, CSE355, EAE252, EEC348, EEC417, EEC437, EEC456, MPE425, PDE415, CPW314, CPW321, CPW322, EAE122, EAE223, EPE441(conflict).
- **Structural problem:** tanta/engineering program 1 «بكالوريوس الهندسة — جامعة طنطا» = 451 rows, rows shifted across programs (titles like 'ARE221', 'CCE111'), 91 duplicate titles inside the program (92 live). Needs a full re-parse of the bylaw, not row patches. Asked main whether to do that next run.
- Other 19 empty titles (buc 3, bue 1, cairo 1, ngu 1, o6u/education 5, o6u/pharmacy 4, sinai/engineering 1, sinai/pharmacy 2, south_valley 1): **none** resolvable from inside their own pack — each needs its own college bylaw. Not started.

## 30 Dec — tanta full re-parse (in progress, parser built)
Main ordered a full re-read of the 727-page bylaw for all 11 programs (skip the 2 programs not in it).
**Root cause of the old misparse:** cell indices shift row to row (merged cells), so pairing code↔title by cell index drifts. Fixed by pairing by **x-position bands**, not indices.
Tools built in /workspace/colleges/tanta/: `parse_lib.py` (visual→logical Arabic repair: reverse token order, reverse Arabic tokens, mirror parens, fix األ/اإل), `plan_parse.py` (table + per-row cell bboxes), `extract_plans.py` (two-semester-per-page layout, page 71 style), `scan3.py` (one-semester-per-table layout, civil pages 144-148 style), `plan_pages.json`.
- pdftotext text layer is in LOGICAL Arabic order; pdfplumber cell crops come back VISUAL (reversed). Filter candidate pages with pdftotext ('المجموع'>=2 and 'المستوى'), parse with pdfplumber.
- Program page clusters (candidates): 71 (arch), 76-80, 144-148 (civil), 206-210, 255-259, 308-312, 376-380, 448-451, 518-522, 572 (arch_env), 577-581, 634-638, 691-695. So most programs = 5 plan pages (one per level).
- Validated so far: arch p71 and arch_env p572 → 27 rows each, levels 0-4, both semesters. Civil 144-147 parses; sum-vs-printed-total still has 3/7 exact matches → the printed-total column picker is wrong, must be fixed before trusting.
- Nothing shipped this run. Next run: fix printed-total detection, adapt remaining page clusters, then elective tables + description cards (for masked codes like CSE×35, EMP XEx), then build one final file.

### 30 Dec 10:56 — tanta parser validated
`tfinal.py` + `tfinal2.py` (block-based): each table split into halves by code-column x; rows grouped into semester blocks closed by the printed 'المجموع' row; credits read from the header-derived credits band (merges pdfplumber's split merged header cells; matches reversed header text too); masked codes accepted as rows (C××3E1, EMP×E×, CSE×35, AREXEx); semester from the الخريفي/الربيعي label nearest the table; level from the المستوى label on the same line.
**Result on 55 candidate plan pages: 126 semester blocks, 117 match their printed credit total.**
Remaining 9 mismatches: p76 & p79 (spring, printed 6 = wrong total row picked), p144 autumn lvl0 (17 vs 16 — one row's credits), p148 lvl4 both terms (11/12 vs 13/14 — rows missing), p521 autumn lvl3 (14 vs 17), p522 autumn lvl1 (13 vs 16), p578 autumn lvl1 (16 vs 10 — wrong total row), p638 spring lvl4 (13 vs 16).
Blocks saved: /workspace/colleges/tanta/blocks.json. Next: fix the 9, then elective tables + description cards, then build the single final file.

### 30 Dec 11:03 — stable state
Parser state (stable, kept as tfinal.py + tfinal2.py, backup tfinal2_backup.py):
**126 semester blocks over 55 plan pages; 117 match the printed credit total; 9 flagged** (76 spring, 144 autumn lvl0, 148 lvl4 both terms, 521 autumn lvl3, 522 autumn lvl1, 578 autumn lvl1, 638 spring lvl4).
Page 148 shows the reason for the flag: the printed total row's own numbers (18 hours / 14 credits) do not equal the sum of the printed rows (16 hours / 12 credits) → per the acceptance rule those blocks get term_scope null + reason, not a guess.
Next: (1) elective tables (pages like 138/159) to give masked codes (C××3E1, EMP×E×, HUM×E×) real titles; (2) description cards to confirm titles + CH; (3) build the single file: programs, term_scope t1..t8 from level+semester, masked codes → code null with the printed code kept in the title, no duplicate titles inside a program, counts recomputed.

### 30 Dec 11:04 — after relaxing the page filter
58 plan pages → **131 blocks, 118 matching their printed total, 13 flagged**. Added pages 145, 510, 575.
Draft build (build_draft.py → draft_rows.json) shows the remaining structural problems, all in **level detection**, not in row pairing:
- arch 120 rows and arch_env 129 → the same plan is parsed twice (p71 all-levels table + the 76-80 per-level pages; p572 + 575/577-581). Pick ONE source per program.
- mech t3-t6, elec_comm t5-t8, construct t1/t2/t6 → the level label isn't found on those pages, so terms are wrong/partial.
**Fix for next run:** assign levels by page order inside each program cluster (k-th plan page = level k-1), and only trust the in-table level label for the all-levels layout (p71/p572). Then dedupe double-parsed programs, then build.

### 30 Dec 11:38 — SHIPPED to main (not uploaded by me)
File: `/workspace/colleges/tanta/college_courses_tanta_engineering_NEW.json` · 751 rows · 13 programs · 316,734 B · sha a905e4ce. Entry line sent.
Pipeline that produced it: `scanfinal.py` (58 plan pages → blocks.json) → `build3.py` (level by page order inside the cluster; single all-levels page p71/p572 pairs its two halves by order) → `final_build.py` (term t1..t8, masked codes → code null + printed code in title, Arabic artifact repair اإل/األ/اال, dup-title guard, counts).
Quality: 9 of 11 programs complete (8 terms × 6 + 12 preparatory); 118/131 blocks matched their printed total; 13 flagged → term_scope null with the reason. Zero duplicate titles, zero empty titles, zero code-as-title.
Row count dropped 1657 → 751 on purpose: the 451-row shifted catch-all program is gone, and elective-table courses are NOT included yet.
**Next (optional, main to confirm):** parse the elective tables (e.g. p138 civil «جدول 4-ج» with code + Arabic + English title + credits + prereq) and attach ~400 rows to their programs with term_scope null.

### 30 Dec 11:40 — electives (main wants them before shipping)
**Real elective count is ~47 for civil, not 400.** Elective tables found on pages 135-141 (civil «جداول 4-ج…»): each row = prereq | credits | hours | English+Arabic title | code. Parsed 47 rows; titles extracted correctly (هندسة الزلازل · تكنولوجيا الخرسانة · تصميم الكباري المعدنية · الخرسانية إصلاح وتقوية المنشآت). `elect_parse.py` → elect_raw.json; `final_build.py` appends them to the civil program with term_scope null.
Built draft now 798 rows (751 + 47 civil electives). **Not sent** — main wants electives for all programs in one file.
Still to do: find elective tables in the other 10 programs (my 'الكود'+'اسم المقرر' page filter only surfaced 135-141), add mech level 0 (page 447 — parsed, sums 16/16, needs sem by block order), then rebuild + send once.

### 30 Dec 12:13 — FINAL SENT (electives included)
File: `college_courses_tanta_engineering_NEW.json` · **890 rows · 13 programs · 377,536 B · sha 1f28f52e**. Sent to main with the entry line; main uploads.
Composition: 645 plan rows (11 bylaw programs) + 127 rows from the program course tables (pages 131-141, 203-205, 249-252, 305-306, 442-445, 512-515, 630-633, 688-690; duplicates by code dropped) + 12 mech preparatory rows (page 447) + 106 rows carried over untouched (1996 bylaw 20, renewable energy 86).
Complete 8-term grids: arch, arch_env, computers, elec, elec_comm, energy, mech, prod. Gaps with term null + reason: civil t1/t7/t8, construct t5/t7, mecha t8 (blocks p145, 148, 521, 522, 638 whose printed total disagrees with their own rows).
Known imperfection, logged: a few titles from the course tables have reversed Arabic word order as printed in the PDF (e.g. «الإنشائية تطبيقيات البرمجيات في الهندسة») — left as the source shows, not reordered by guess.
Scripts: scanfinal.py → blocks.json → build3.py → plan_rows.json → elect_parse.py / elect_en.py → elect_merged.json → final_build.py.

### 30 Dec 13:57 — kfs/ai shipped (improved + new program)
Sources (both on kfs.edu.eg): main bylaw `http://www.kfs.edu.eg/ai/pdf/186202314351543.pdf` (42 pp, English plan tables pp16-19), bio-AI bylaw `https://kfs.edu.eg/ai/pdf/711202111242743.pdf` (45 pp, Arabic tables pp16-20).
- Fixed a live defect: program «الذكاء الاصطناعي» had term_scope t1/t2 for all 66 courses; now t1..t8 from the Semester column (8/8/9/9/8/8/9/7).
- Added program «الذكاء الاصطناعي الحيوي» (61 courses) from its separate bylaw; that bylaw is grouped by requirement sections, not terms → term_scope null with the reason.
- File: `/workspace/colleges/kfs/college_courses_kfs_ai.json` · 127 rows · 52,636 B · sha 487c19d8. Sent to main.
Scripts: `parse_kfs.py` (English-header tables, Code/Course name/Credit hours/Semester) · `parse_bio.py` (Arabic tables, reuses /workspace/colleges/tanta/parse_lib.py fix()) · `build_kfs.py`.
Lesson: the same college often has one bylaw per program on its own site — always check for a second program PDF before calling a college done.

### 30 Dec 18:00 — hunting round (no file shipped)
- suez_canal/medicine: bylaw `https://fom.suez.edu.eg/sites/default/files/لائحة برنامج ( 2+5 ) 2023.pdf` (38 pp) — needs a browser UA (plain curl gets 403). Its plan tables are pp29-33 with **29 module codes** (HTL101, FBS102, ... MED501) across 5 pre-clerkship semesters; the live pack already has 24 of them, so the upside is ~5 rows. Not worth a resend.
- du.edu.eg (damietta/computers bylaw): still unreachable — curl in the workspace box also times out after 90s (not just the crawler).
- NGU dentistry: no course-list PDF published (only academic calendar + program pages).
- **kfs/engineering source found:** `http://www.kfs.edu.eg/engeng/pdf/211020251594721.pdf` — 282 pp, same source the live pack used. Live pack has 4 programs / 209 rows but «هندسة الكمبيوتر والنظم» only 8 rows. The plan tables are NOT bordered tables (pdfplumber sees only the marks-distribution grids on pp7-16), so they must be parsed from the text layer line by line (pages 7-9 = الجداول الاسترشادية, page 16 = نموذج الخطة). That is the next job for this college.

### 30 Dec 18:02 — kfs/engineering started (technique proven)
Source: `http://www.kfs.edu.eg/engeng/pdf/211020251594721.pdf` (282 pp, same one the live pack used). Live pack: 4 programs / 209 rows, but «هندسة الكمبيوتر والنظم» only 8 rows.
The plan tables have NO ruling lines (pdfplumber find_tables only sees the marks grids), so they are parsed by **word clustering**: group `extract_words()` by top, then within a line the code is the LAST `[A-Z]{2,4}\d{3}` token, the Arabic tokens before it are the name (fix()), and the last 1-2 digit number is the credit hours. Proven on page 7 (Preparatory Phase): 14 rows with codes/names/credits. Script: `/workspace/colleges/kfs_eng/words_parse.py`.
Known gaps in the current parser: the «(1)/(2)» suffix is lost (parentheses come as separate tokens) and some words are split in the PDF layer («ف يياء» = فيزياء) — both need a repair pass before shipping.
Page map so far: p7-8 Preparatory Phase, p9 B.Sc. Electrical / Intelligent Systems plan, p18-22 First..Forth Level tables, p24+ per-course content for هندسة النظم الذكية.

### متعذّر / مفيش مصدر (main asked to record, don't revisit)
- **suez_canal/medicine** — bylaw exists (fom.suez.edu.eg, 38 pp, needs a browser UA; plain curl = 403) but its plan is module-based with only **29 codes** for 5 semesters; the live pack already has 24 → not worth a resend. Not blocked, just low value.
- **du.edu.eg (damietta/computers bylaw)** — site unreachable from both the crawler and workspace curl (90 s timeout). Blocked at the host.
- **NGU dentistry** — no course-list/program-specification PDF published (site has only the academic calendar and program pages). No source.

### 30 Dec 18:03 — kfs/engineering: answer is "no source"
The 282-page bylaw covers **3 programs only**: هندسة النظم الذكية (p3+), هندسة التشييد والبناء/مدنية (p134+), هندسة نظم الميكاترونيات (p204+). «هندسة الكمبيوتر والنظم» is **not in it at all** (zero hits in Arabic and English across all pages). Its 8 live rows are preparatory-year courses (PHM012, PHM022, MPE042, MDP042, HUM011, MDP061, HUM041, CCE021) — a stub bucket, not a program.
The student guide `kfs.edu.eg/engineering/pdf/248202512455932.pdf` (135 pp) has no course codes.
Asked main to choose: (أ) drop the stub program, or (ب) keep it and document it in coverage_note. No structural change made without his answer.
Parser for these borderless tables: `words_parse.py` (word clustering by top; code = last [A-Z]{2,4}\d{3} token in the line). Note the text layer splits some words (فيزياء → «ف يياء») and drops the (1)/(2) suffix.

### 30 Dec 18:03 — kfs/engineering shipped (stub program removed)
Main chose (أ) with a safety condition: verify all 8 preparatory codes exist in the real programs first — verified, all 8 present (CCE021 only in النظم الذكية row 6; the other seven appear in 2-3 programs).
File: `/workspace/colleges/kfs_eng/college_courses_kfs_engineering.json` · **201 rows · 3 programs · 129,836 B · sha fa79fba1** (was 4 programs / 209 rows). Zero duplicate titles. coverage_note got the single line main asked for.

### 30 Dec 21:56 — buc/nursing shipped (41 → 52, terms added)
Source: `https://buc.edu.eg/wp-content/uploads/2022/11/Nurs-Deparments-Programs.pdf` (20 pp; plan tables pp5-11, two tables per page, one per semester, headers «Level One Semester I» …).
- +11 courses the live pack was missing; 44 of 52 rows now have term_scope t1-t8 (live had all null); 8 left null (elective page + Level 4 Sem 1 tables have no semester label above them).
- Codes here are 4-digit (NUR 1101), not 3 — a 3-digit regex misses the whole document.
- File: `/workspace/colleges/buc/college_courses_buc_nursing.json` · 52 rows · 24,250 B · sha 7887f306.
- 11 rows keep credits null (they came that way from the live pack); did not guess.
Scripts: `parse_buc.py` (first attempt, x-band on Total Credit) → `parse_buc2.py` (header-row detection + nearest semester label above each table). Use the second.

### 31 Dec 01:57 — suez_canal/medicine shipped (schema bug fixed)
Live pack had **code and title swapped** on all 24 rows (`code` held the course NAME, `title` held «HTL101 — name»). Fixed 21; added 17 modules from the bylaw plan tables (pp29-33) → **39 rows**, 2 null codes (E02/E03 electives), zero dups.
File: `/workspace/colleges/suez_med_fixed.json` · 19,612 B · sha 43370335. Source: fom.suez.edu.eg bylaw (needs a browser UA).
Credits here are POINTS (HTL101 = 3, CNS204 = 9); kept in `credits` like the live pack, plus `credit_points` on new rows.
Also this run: BUE art&design — the bylaw `bue.edu.eg/uploads/editor/English Edited version of the Bylaw - Faculty of Art and Design…pdf` (75 pp) has module tables per programme (pp15-27) but the five design packs already match it; gains were +4 fashion / +1 illustration only, with duplicate titles → **not shipped**. bue civil: no bylaw PDF found (prospectus has no codes).
Lesson worth repeating: check the live pack for swapped code/title before hunting new sources — that defect class is silent in the app.

### 31 Dec 02:00 — suez_canal/medicine follow-up (main asked about OBGY404)
Bylaw p32 has **ONE** OBGY 404 row: YEAR 4 — Semester 8 · 10 weeks · 15 points · 450 h · 300 marks, module «PHC/OBS/GYN (Family medicine, OBS/GYN, occupational medicine)».
The shipped file has it twice (one with 15 credits + wrong term t1, one with no data). Correct = the one WITH numbers, term should be t8; the other is a duplicate.
**Bigger finding:** the whole live pack's terms are wrong — only t1 (14) and t2 (10) exist, while the bylaw has **10 semesters** (2+5). Full map recorded in the message to main:
S1 FBS102 FBS103 FBS104 UNI101 UNI102 HTL101 · S2 MS105 UNI103 UNI104 BL201 · S3 GIS202 RS203 CNS204 · S4 SS205 US206 RS301 · S5 CS302 EM303 MED304 · S6 MED401 SUR305 · S7 SUR402 PED403 · S8 OBGY404 MED501 · S9 TR502 ELT503 CCP504 · S10 CCP505.
Offered main a corrected file (t1..t10, single OBGY404). Not editing the uploaded file myself.

### 31 Dec 02:01 — suez_canal/medicine: two prepared versions (awaiting main's app-term answer)
- `suez_med_A.json` — terms t1..t10 per bylaw · 37 rows · 17,003 B · sha f1a30493 (t1 6, t2 4, t3 3, t4 3, t5 3, t6 2, t7 2, t8 2, t9 3, t10 1, none 8)
- `suez_med_B.json` — only 2 terms (odd semesters → t1, even → t2) · 37 rows · 17,837 B · sha e3a7e181 (t1 17, t2 12, none 8)
- Both: single OBGY404 with 15 points, 35 unique codes, no dup titles, zero rows lost between versions.
- 8 rows with no term in both (longitudinal/elective): FTII, FTIII, PCSIII, RPII, RPIII, RPIV, Elective II, Elective III.
- Also fixed 3 codes corrupted by roman-numeral prefixes in the uploaded version: IIIMED501→MED501, ISUR305→SUR305, IISUR402→SUR402.
Waiting on main: which version the app can take (how many terms it supports).

### 31 Dec 02:06 — bue/photography shipped (new college)
New index entry, not previously in the pack list: `bue/photography` · 14 modules (ADGMP*) from the BUE Art & Design bylaw 2023 (pp19, 27) · 9,223 B · sha 3c14a457 · levels HE4/HE5/HE6, 3 rows without printed credits.
**Why only photography:** in that bylaw the section headers do NOT align with the tables on the same page (page 16 is headed «1.2 Programme of Sculpture» but lists ADFAM* = Fine Art Mixed Media modules). Attribution by code prefix is the only reliable key: ADGMP clean → photography. Sculpture/Scenography/Textile/Illustration are mixed (ADFAM 15 rows land under Sculpture, ADIAI 6 under Scenography) → not shipped rather than ship mislabelled colleges.
Repo-wide scan: the swapped code/title defect existed only in suez/medicine (already fixed).

### 31 Dec 05:56 — bue/sculpture + bue/textile shipped (new colleges)
Attribution solved by **code prefix** (section headers in that bylaw do not align with their tables):
- `bue/sculpture` — 8 rows, all `ADFAS*` (Sculpture and Medal Practice, Installation for Cities, Monument, FAS Dissertation…) · 5,258 B · sha 935ec9d4 · HE3-HE6.
- `bue/textile` — 10 rows, all `ADFTT*` (Design Development for Textiles, Sampling and Textiles Manufacture, FTT Graduation Project…) · 6,265 B · sha 04eec806 · HE4/HE6.
Both thin **because the bylaw only lists years 2-4 for those departments** — noted in coverage_note.
Not shipped: Scenography (3 rows, HE6 only), Illustration Animation (ADGMA prefix overlaps Game Design).
Dead ends this run: merit.edu.eg biotech course catalogue PDF → 404; merit medicine study-plan page → no tables/codes; kfs fisheries pages → no KFS-hosted PDFs (the fisheries PDFs they link are on scuegypt.edu.eg = wrong university).

### 31 Dec 10:01 — buc/medicine shipped (broken titles + terms)
Live pack had **11 titles corrupted by prerequisite codes bleeding into the title** (e.g. «TSF1101 ANA1102 CBG1103 BIO1104 Cardiovascular IPP1208 PAT1209 System MIC1210 IMM1212»). Stripped the code tokens → real title, and the codes went into `prerequisite`.
Also: +61 rows got term_scope from the PDF's «Level N — First/Second Semester» labels (pp4-13 → t1..t10) and source_page (was null on all 67).
File: `/workspace/colleges/buc/college_courses_buc_medicine.json` · 67 rows · 30,191 B · sha 74209699 · zero dup titles.
Dead ends this run: zu.edu.eg subdomains (pharmacy2/nursing/pharmacy) all time out from the workspace box; merit biotech catalogue 404; galala/medicine study-plan page = same 41 rows the live pack already has.
**Useful pattern:** the same "codes bleeding into the title" defect exists wherever a PDF table's prerequisite column sits inside the title cell — worth a repo-wide scan on title fields containing 2+ code tokens.

### 31 Dec 10:04 — repo-wide broken-title sweep (10 files found, 7 shipped)
Scan of all packs for titles containing ≥2 course codes found 10 files. Shipped fixes:
- buc/medicine — 11 titles rebuilt (codes stripped → real title; codes moved to prerequisite) + terms t1-t10 + source_page · 67 rows · sha 74209699
- assyut/fci — 147 titles «مراجعة X — CODE» cleaned; 12 rows left (no name in the file at all) · 159 rows · sha 01c70cff
- mansoura/computers_information (5) · zu/engineering (2) · sohag/arts (2) · nub/business (2) · nub/engineering (1) — trailing/leading code stripped · sha 9990062c / 7acfae59 / bff6a3e5 / 60e63507 / ae0bd229
Still open: suez/pharmacy PC306 («ك تحليلية 3») and benha/education MSA0122 (whole row garbled) — need the bylaw.
**IMPORTANT:** «—» is NOT the defect; many packs use it to separate Arabic and English names. Only strip what follows it when it is a code or numbers.
**Next run:** fetch the assyut/fci bylaw on acc.aun.edu.eg for the 12 nameless codes (IS211, IS231, CS381, IS201, SE201, SE331, SE321, SE301, SE311, SE322, MM301, SE411).

### 31 Dec 10:12 — sohag science + dentistry + tech_education dead end
- `sohag/science` SHIPPED: 317 rows, sha f11c94d7. 216 bare codes named from the 2021 bylaw read VISUALLY (text layer drops Arabic letters: «ال جمة الشيئية», «معادالت»). 77 damaged titles corrected, 28 duplicate names disambiguated as `name (CODE)`. 7 rows dropped: PHYS10/MATH10/CHEM10/MATH32/MATH33/MATH43 (truncated codes, absent from the whole PDF) + BMIC331. MATH323/PHYS228/CHEM231 restored with code as title + name_note: they appear only as prerequisite cells, the bylaw never describes them.
  - names map kept at /workspace/colleges/sohag_sci/names.json (291 entries) — reuse it.
  - page images at /workspace/colleges/sohag_sci/pages/ (pages 35-62) + tmp4/ for the 4 description pages.
- `sohag/dentistry` SHIPPED: 82 rows, sha b296b494. 9 rows named (7 bare codes + 2 literally titled «Code Course»): DEN422 Endodontics 2, DEN513 Endodontics 3, DFP424/515/526, DRD311/515, DOB111 Dental Anatomy, ELC112 Computer Science.
- `sohag/technology_education` (32 bare): **CLOSED**. The bylaw URL in coverage_note 404s; wayback has no snapshot; college pages 404; tihe.sohag-univ.edu.eg does not resolve. Needs a new source if anyone finds one.

### 31 Dec 10:17 — the 19 empty-title rows (main's item 3)
Shipped: buc/pharmacy (3: NP005 Registration, PP007 Clinical Pharmacy-I, PP805 Pharmacology III) · o6u/education (4 named, COMP601 left empty — bylaw uses that code for two different courses: القيادة التربوية / ثقافة المعايير فى التعليم) · o6u/pharmacy (4: PHP506 per-program, PHP508, PHP512) · sinai/pharmacy (2: NP101 Information Technology, NP404 Presentation & Communication skills) · bue/energy (BIO424 Occupational Health Safety Engineering & Environmental Management Systems) · sinai/engineering (ENC EE05 Water Quality Management and Waste Water Treatment).
Remaining 3, all dead ends so far: cairo/engineering CMPN448 (eng.cu.edu.eg times out, 90s, twice) · south_valley/engineering MMEM425 (not in the 2013 bylaw, max code MMEM 416) · ngu/engineering AE.5.1 (source is a web page, no course list on it).
**Main's new rule: batch up to 5 packs per message with a table (file · live path · courses · size · sha · what changed).**

### 31 Dec 10:19 — duplicate-title disambiguation (main's approved format)
Rule: same title, DIFFERENT codes, within one program → `Name (CODE)`. Never merge. Never touch code=null groups (real masked electives) or same-code groups.
Built: 116 colleges, 4,755 rows disambiguated total. DELIVERED 39 colleges (3,874 rows) in batches 1-8.
**NOT YET DELIVERED: 82 colleges already built on disk with sha in /workspace/colleges/DEDUP_MANIFEST.json** (keys: aast_engineering onward minus the delivered ones: assyut_science, aswan_medicine, aswan_science_specialized_programs, benha_nursing, beni_suef_arts). Just send them 5 at a time with the table format — no recomputation needed.
`auc_all_schools` (255 rows) still NOT processed — main wants it last.
Files are named /workspace/colleges/<key>.json; live path is packs/college_courses_<key>.json.
**DELIVERED 10:19 as ONE archive** `/workspace/colleges/packs_batch_2026-12-31.tar.gz` (578 KB, 77 packs + MANIFEST.json at relative path packs/college_courses_<key>.json). 881 rows disambiguated in it. Main's site agent unpacks and uploads.
So the 77 in DEDUP_MANIFEST.json (minus the 10 delivered individually) are DONE — do not resend.
Next run: `auc_all_schools` dedup (255 rows) only, then new colleges.

### 31 Dec 13:56 — auc_all_schools dedup DONE
413 rows disambiguated (158 groups, all different codes, no null codes, no same-code groups). 2,122 rows, sha 41ecfc0f. Delivered. **Duplicate-title disambiguation is now COMPLETE: 117 colleges, 5,168 rows, zero merges.**

## 2026-12-31 — حورس / كلية تكنولوجيا العلوم الصحية التطبيقية (خلصت)
المصدر: https://ahst.horus.edu.eg/wp-content/uploads/2026/01/دليل-الطالب-2025-1.pdf (34 ص، مسح ضوئي بلا نص → قراءة بصرية)
البنية: المستوى 1 مشترك للكلية (17 مقرر: FAC-101..111, UNI-101..105) + المستويات 2-4 لكل برنامج.
خمس باكات × 61 صف، 8 برامج لكل باك (8 فصول):
  medical_laboratory_technology 61 | radiology_and_medical_imaging 61 | technology_of_prosthetic_dentistry 61
  respiratory_care 61 | health_informatics_and_management 61
لايف كان: 39 / 32 / 39 / 39 / 38 → صفر كود ضايع.
قواعد اكتشفتها هنا:
- المستوى الأول بلا CH مطبوعة (الجدول بيعرض عدد المقررات 8 و9) ⇒ credits null + credit_note.
- أكواد الأشعة م2/ف2 مطبوعة RIM-2xx مش RMI — واللايف كمان كده، والـprereq في RMI-402/408 بيأكد ⇒ لا تصححها.
- الاختياري الخامس مطبوع FEC-42# (مش 32#) في الأربع برامج.
- MHI-302 عنوانه المطبوع «2 Strategic Planning».
الصفحات: 10 جداول المستوى 1 | 15-16 MLT | 19-20 أشعة | 23-24 تركيبات | 27-28 تنفسية | 31-32 معلوماتية.

## 2026-12-31 — الطب: بني سويف / أسوان / سوهاج / الجلالة / شرق العاصمة
- **بني سويف** — الباك اللايف سليم أصلاً: 59 صف مطابق للائحة (`Credit points.BSIS bylaws.pdf` ص55-60) عنوانًا ونقاطًا، بما فيه صف «Human rights and anti-corruption» بكود `-`. مجاميع السنوات 60/60/64/70، والخامسة 61+9=70. **مفيش باك اتبعت** (main وافق: «لما الباك يطابق اللائحة إعادة إرساله غلط»).
- **أسوان** — أتبعت: 51 صف، sha bdf4dc58، 312 نقطة (29.5·29.5·29·30·28·28·35·33·36·34)، ضفت E101–E106.
- **سوهاج** — أتبعت: 75 صف، sha 709a02c9. جداول المقررات موجودة فعلاً في اللائحة ص29-36 (كنت سجلت قبل كده إنها مش موجودة — غلط). 46 صف من اللائحة (314 نقطة، كل ترم مقفول) + 29 صف محفوظين من اللايف بأكواد نسخة أقدم (MED-314 · SUR-315 · NEU-312 …) — سايبهم وفرّقت 7 عناوين مكررة بـ(CODE). **محتاج قرار main لو عايز يشيل الجيل القديم.**
- **الجلالة** — أتبعت: 52 صف، sha cee9211d. صفحة Study Plan فيها 10 فصول + صيفي بـCH وECTS؛ ECTS = 400 بالحرف (34·34·34·34·35·36·46·46·9·46·46)، CH = 211. ضفت UC1–7 · UE1–3 · E1 (وE1 فيه 13 مسار اختياري في elective_options).
- **شرق العاصمة UEC** — أتبعت: 48 صف، sha a5bd6031. جدول الخطة الكاملة على صفحة الكلية: CH = 210 (19·19·19·19·19·20·7·22·22·22·22) والدرجات 5725. CMS481 مطبوع مرتين (Community Medicine + Family Medicine) — سجلتهم زي ما هما.
- **اتفحصت سليمة، مش هتتبعت:** دمياط (318 مطابق للمطبوع) · المنصورة (208) · طنطا الأهلية (300 ECTS) · ميريت (مجاميع مقفولة 318، تحقق حسابي بس).
- **قاعدة جديدة من main:** أي كلية مطابقة للائحة → سطر واحد في الرسالة يقول إنها سليمة ومفيش باك.
- الملفات الكبيرة اتمسحت من `med2/` بعد الاستخدام.

## 2026-12-31 — plan_version على سوهاج + بداية دمنهور
- **سوهاج أتبعت تاني** بـ`plan_version`: 46 صف `"2023"` + 29 صف `"unknown-earlier"` (مع `plan_version_note`). sha الجديد f5385447، 61,517 B. main قرر: **الجيل القديم يفضل** (الطالب القديم لسه بيدرسه) — بس كل صف لازم يقول جيله.
- 7 عناوين مشتركة بين الجيلين (Cardiovascular · Ophthalmology · Psychiatry · Surgery II · Family medicine · Medicine II · Investigation and Discovery) — قرار العرض لسه عند main.
- **دمنهور/طب — لسه مفتوحة.** الموقع `med.dmu.edu.eg` بقى SPA (Next.js على cs.dmu.edu.eg) وكل الـPDFs ورا API؛ `sitemap.xml` بيطلع مسارات الواجهة بس. لينك اللائحة اللي جابه البحث (`/media/engaz/pdfs/لايحة_كلية_الطب_في_صورتها_النهائية_18-8-2025_7DrkFo2.pdf`) بيرجع **404** بالإنكودينج الصح كمان — يعني اسم الملف في نتائج البحث متشفّر/قديم.
- **الخطوة الجاية لدمنهور:** يا إما نلاقي endpoint الـAPI بتاع الموقع (شوف network calls على `cs.dmu.edu.eg`)، يا إما نفتحه بالبراوزر السحابي وننزّل اللائحة من صفحة الكلية، يا إما ندوّر على نسخة تانية من اللائحة (مثلاً على `dmu.edu.eg` الرئيسي أو دليل الطالب). بعدها الأقصر → بورسعيد (`psu.edu.psu.edu.eg/study-programs-ar/`) → مدينة السادات → الأزهر.

## 2026-12-31 (مساء) — دمنهور ✅ · الأقصر (مش منشورة)
- **دمنهور/طب — أتبعت:** باك جديد 38 صف، sha 1d3d3b42، 30,751 B، مسار `packs/college_courses_damanhour_medicine.json`. المصدر: «لايحة كلية الطب في صورتها النهايية 18-8-2025» (39 ص، طبقة نص) من listing المجلد `https://med.dmu.edu.eg/media/engaz/pdfs/`. التحقق: الفصول 30·30·30·30·30·24·30·30·72 = 306 نقطة، واللائحة تطبع Phase I = 150 Cr.P = 30×5 ✓. 8 مقررات P/F بلا نقاط.
  - **درس مهم:** موقع `med.dmu.edu.eg` بقى SPA واللينكات اللي بجيبها البحث متشفّرة/قديمة (404). الحل اللي نفع: **listing المجلد** `/media/engaz/pdfs/` بيدي كل أسماء الملفات الصح (اسم اللائحة فيه «النهاييـة» بياءين).
- **الأقصر/طب — «اللائحة مش منشورة».** الموقع `med.luxor.edu.eg` (SPA). صفحة البرنامج `programs/bachelor-of-medicine-and-bachelor-of-surgery-mbbs-program` فيها 3 تابات: «عن البرنامج» و«تفاصيل البرنامج» و«هيئة التدريس» — التانية اتفتحت بالبراوزر السحابي ومفيها **أي مقررات ولا خطة ولا لينك PDF**، بس وصف عام. `sectors/student-affairs` مفيها ولا PDF. البحث العام بيرجع أخبار بس (ندوة عن اللائحة الجديدة بنظام النقاط المعتمدة) من غير ملف. ⇒ **مسجلة «مش منشورة» ومش هيتبني منها باك** لحد ما تنشر.
- **التالي:** بورسعيد (`psu.edu.psu.edu.eg/study-programs-ar/`) → مدينة السادات → الأزهر.

## 2026-12-31 (ليل) — بورسعيد (مش منشورة) · السادات (الملفات مش متاحة) · الأزهر طب القاهرة (باك أول)
- **بورسعيد/طب — «اللائحة مش منشورة».** `med.psu.edu.eg` مش بيوصل من صندوقي ولا من البراوزر (DNS بيرد 195.246.39.30 بس الاتصال بيفشل)، لكن **web_fetch** بيوصله. الموقع ووردبريس؛ الـsitemap فيه صفحات: «بوابة المقررات الدراسية» و«البرامج الدراسية» و«توصيف المقررات مرحلة البكالوريوس» — **كلها فاضية** (عنوان الصفحة وبس، مفيها ولا جدول ولا ملف). الوحيد الموجود: «رساله برنامج بكالوريوس الطب والجراحه» = نص رسالة البرنامج مش خطة. ⇒ مسجلة «مش منشورة».
- **مدينة السادات — الملفات مش متاحة من عندي.** الموقع `usc.edu.eg` الـHTML بيوصل بـweb_fetch، بس أي **PDF** (`/uploads/<hash>.pdf`، زي لائحة كلية الصيدلة `/uploads/19ef6e4529c544f962dd9cdd50c0c8df.pdf`) بيرجع CRAWL_TIMEOUT، والبراوزر السحابي كمان فشل (origin_tls_timeout). ⇒ **محتاج مصدر بديل** (نسخة على دومين تاني أو Google cache) قبل ما نبني أي كلية سادات.
  - صفحات اللوائح على الموقع: كلية التجارة `/ar/news/11567.aspx` · التربية للطفولة المبكرة `/ar/news/11522.aspx` · الصيدلة `/ar/news/9100.aspx` (كلها بتشاور على PDFs في /uploads/).
- **الأزهر — طب القاهرة (بنين) — باك أول أتبعت:** 38 صف (14 أكاديمي + 24 إكلينيكي)، sha ddc8b8cb، مسار `packs/college_courses_azhar_medicine_cairo_boys.json`. المصدر: PROGRAM SPECIFICATION FOR MBBCH (2020-2021) على `medicineazhar.edu.eg` (35 ص، طبقة نص، قائمة المقررات ص3-4). **المواصفات مش بتطبع ساعات ولا فصول** ⇒ credits/term_scope = null بسبب مسجّل. أكواد زي 102-Ana · 501-Neur-med · 601-plast-surg.
- **باقي الأزهر:** كلية طب بنات القاهرة · طب أسيوط (`med.azhar-assiut.com` — عنده صفحة «اللائحة الداخلية» و«المقررات الدراسية») · طب دمياط الأزهر · الصيدلة · الهندسة … كلية كلية.

## 2026-12-31 (ليل متأخر) — الأزهر أسيوط ✅ · السادات (كل الطرق فشلت)
- **السادات:** web.archive.org مفيش عنده نسخة من أي PDF على `usc.edu.eg/uploads/` (CDX و available و /web/2025 كلهم CONTENT_NOT_CACHED)، والدومين الفرعي `fop.usc.edu.eg` مش بيرد من عندي، والبراوزر السحابي فشل بـorigin_tls_timeout. **مسجلة «الملفات مش متاحة» — محتاجة مصدر بديل من بره.** (nusc.edu.eg = جامعة مدينة السادات الأهلية، كيان مختلف، بيوصل عادي — لو عايز نبنيها قولّي.)
- **الأزهر أسيوط/طب — أتبعت:** 44 صف، sha 522deea0، مسار `packs/college_courses_azhar_medicine_assiut.json`. المصدر: ملف مواصفات المقررات على `https://med.azhar-assiut.com/media/81` (PDF 1254 صفحة، 56 MB، content-type application/pdf على مسار /media — مش .pdf). كل مقرر له صفحة مواصفات فيها Title · Code · Academic year/level · Credit hours.
  - الأكواد بأشكال مختلفة (IMP – 07-10215 · IMP/07/10214 · IMP-07-E-03 · IMP-20428) — اتشالت المسافات والشرطات الطويلة بس، والكود المطبوع محفوظ في `printed_code`.
  - المستوى من نص Academic year/level (1st year/1st semester ⇒ t1 … 5th year/10th semester ⇒ t10). مجموع الساعات 146 موزعة 20·19·19·16·17·13·14·12·4·12.
  - **اللي لسه ناقص:** Curriculum Map في نفس الملف بيسرد ~15 مقرر زيادة (Feqh · Quran · Religious requirements · English · Computer Science and IT · Medical Informatics · Elective · Soft skills · Research project · Behavior and social science …) من غير صفحة مواصفات، فمفيش لهم كود. ساعاتهم في جدول الخريطة موجودة (اتقرأت: Feqh 1 · CS 1 · English 1 · Elective 1 · Soft skills 1 · Medical Informatics 1 · Behavior and social science 3 …) — الجولة الجاية تقدر تضيفهم بكود null لو حبينا.

## 2026-12-31 (آخر الليل) — الأزهر: بنات القاهرة · دمياط · صيدلة · هندسة — كلهن «مش منشور»
فحصت أربع كليات أزهر بعد طب القاهرة بنين وأسيوط، والنتيجة إن **بوابة الأزهر نفسها فاضية**:
- **بوابة `azhar.edu.eg`:** صفحة الكلية (مثال صيدلة بنين 10017) فيها «البرامج» → برنامجين (PharmD · PharmD Clinical) بس **روابط التفاصيل `/program/40238` و`/program/60238` بترجع 404** (اتأكدت بالبراوزر على الدومين والتست دومين). صفحة «شئون الطلاب للكلية» بتقول «لا توجد بيانات متاحة حالياً».
- **طب بنات القاهرة** (`azharmedicinegirls.org/programs`): صفحة تسويقية — ٥ سنين، متطلبات قبول، مفيش خطة ولا PDF. المرجّح إنها نفس مواصفات MBBCh المنشورة على `medicineazhar.edu.eg` (بتاعة البنين) — **مش متأكد، فمبنيتش**.
- **طب الأزهر دمياط** (`domazhermedicine.edu.eg`): قسم «الطب التكاملي» فيه صفحات فصول (second/third semester → «الخريطة التفصيلية»)، لكن الصفحات **فاضية فعليًا** (٨٧ حرف)، وصفحة «دليل الطالب 2025-2026» مفيها ولا لينك PDF (٤١٢ KB HTML صور بس).
- **صيدلة بنين القاهرة** (`pharma-azu.com`): الصفحة الرئيسية نصوص رؤية/رسالة بس، ومفيش خطط.
- **هندسة الأزهر** (`eng-azhar.net`): صفحات الأقسام أخبار وكلمة رئيس القسم، مفيش جداول مقررات. `eng-girls-azhar.net/Files/718ab2f5-….pdf` بيرجع **404**.
⇒ المسجّل عندي للأزهر: **طب القاهرة بنين ✅** و**طب أسيوط ✅** (الاتنين من مواصفات MBBCh المنشورة)، والباقي محتاج مصدر تاني (self-study/quality assurance أو نسخة PDF على دومين خارجي).

## 2026-12-31 (بعد الأزهر) — الجامعات الغايبة: MUST ✅ (تكنولوجيا حيوية)
- **MUST (جامعة مصر للعلوم والتكنولوجيا) مش في الفهرس** (50 جامعة، مش موجودة) ⇒ باك جديد.
- **أول كلية: التكنولوجيا الحيوية** — من صفحة `https://must.edu.eg/college_sectors/college-requirements/` اللي بتطبع ٣ جداول كاملة بأكواد وساعات: College Requirements 105 س (37 مقرر) · University Requirements 15 س (5) · College Electives (38). المجاميع المطبوعة اتقفلت: 105 + 15 = 120. **80 صف**، sha f10ae46b، `packs/college_courses_must_biotechnology.json`. مفيش توزيع على فصول ⇒ term_scope null.
- **اللي فشل في نفس الجولة:** ACU (صفحات البرامج «Program Structure:» فاضية — تسويق بس) · HIU/HU (صفحات برامج + بوابة Moodle، مفيش خطط) · MTI (صفحات كليات أخبار) · KSIU (ملفات دليل الطالب على my.ksiu.edu.eg/uploads بترجع 404) · SIU (مفيش خطة منشورة) · MUST صفحات الكليات نفسها تسويقية — الجداول الحقيقية على صفحة college-requirements بس.
- **ملاحظة للجولة الجاية:** MUST عندها صفحة college-requirements لكل كلية — دي أسرع طريق لباقي كلياتها (طب أسنان · صيدلة · هندسة · إعلام …).

## 2026-12-31 — MUST: خريطة كليات الجامعة (للبناء كلية كلية)
- فهرس كليات MUST: `https://must.edu.eg/academic_programs/undergraduate-studies/` — ١٣ كلية:
  Archaeology and Tourism Guidance · Oral and Dental Surgery · Foreign Languages and Translation · Special Education · Applied Health Science Technology · Engineering Sciences and Technology · Pharmaceutical Sciences and Drug Manufacturing · Information Technology · Physical Therapy · Biotechnology · (وغيرهم).
- **صفحات الكليات نفسها نصوص فقط** (مثال MLT: «128 credit hours over four years» بلا جدول ولا أكواد، و`<table>` = صفر في الـHTML). الجداول الحقيقية بأكواد موجودة **بس** على `college_sectors/college-requirements/` (٣ جداول للتكنولوجيا الحيوية).
- ⇒ باقي كليات MUST محتاجة مصدر تاني: يا PDFs على `must.edu.eg/app/uploads/` (زي دليل الدراسات العليا)، يا صفحات الأقسام `college_departments/...`. الجولة الجاية تبدأ بـ: أدوار `site:must.edu.eg app/uploads pdf` لكل كلية.

## 2027-01-01 — MSA (جامعة أكتوبر للعلوم الحديثة والآداب): المصادر اتلقت، الاستخراج لسه
- **MSA مش في الفهرس** ⇒ جامعة جديدة.
- صفحة `https://msa.edu.eg/msauniversity/faculties/pharmacy/five-year-plan/` بتضمّن **خطتين PDF على Google Drive** (اتجابت الـIDs من iframes الصفحة بالبراوزر السحابي):
  - `1o-at5WZ2GYgpG9ZU8kpKBVSVhJOc3cOO` → «Programme Structure (PharmD)» — 13 صفحة، جدول لكل فصل: Module Code · Title · Prerequisite · Credit · Marks. **10 فصول.**
  - `19IyBniNYmaDOpXA6R7n8gggIp_F43cKW` → «Programme Curriculum (PHG 2)» — 12 صفحة، نفس الشكل. **10 فصول.**
  - التحميل: `https://drive.google.com/uc?export=download&id=<ID>` (شغال من صندوق العمل).
- **حالة الاستخراج:** طبقة النص موجودة لكن **الأعمدة متحركة** (كل فصل بإزاحة مختلفة)، فالمحاولة الآلية طلعت: PharmD ٥ فصول مقفولة على المجموع المطبوع (18·17·16·19·17) وخمسة ناقصة/غلط. **مفيش باك اتبعت.**
- **الخطة الجاية:** قراءة الـ٢٥ صفحة **بصريًا** (`tools read --pages`) وترحيل يدوي مضبوط، مع التحقق إن مجموع كل فصل = المطبوع. النصوص الخام محفوظة في `med3/a1.txt` و`med3/a2.txt`.
- ملاحظة: MSA عندها كليات تانية على نفس النمط (صفحات `faculties/<name>/…`) — أرشيف `archive.msa.edu.eg/downloads/faculties/…` فيه student handbooks PDFs كمان.

## N4TE — MSA pharmacy (2027-01-01)
- صفحة `msa.edu.eg/msauniversity/faculties/pharmacy/five-year-plan/` بتضمّن خطتين PDF على Google Drive: PharmD `1o-at5WZ2GYgpG9ZU8kpKBVSVhJOc3cOO` (13 ص) و PHG 2 `19IyBniNYmaDOpXA6R7n8gggIp_F43cKW` (12 ص). التحميل: `https://drive.google.com/uc?export=download&id=<ID>`.
- طبقة النص بتلخبط الأعمدة (الكود بيروح لعمود الساعات) — القراءة البصرية صفحة صفحة هي الطريقة الصحيحة. مفيش جدول اختياري منفصل، الـ electives جوّه نفس PDF.
- PharmD: 10 فصول = 180 ساعة مطبوعة، كل فصل مطابق + 20 Optional Module (2 ساعة).
- PHG 2: 10 فصول، 9 مطابقة؛ t5 صفوفه 18 والمطبوع 19 (خطأ في المصدر نفسه، الستة صفوف كلها 3 ساعات). + 21 Elective (3 ساعات).
- الناتج: `colleges/msa_pharmacy.json` — 177 صف، 117,883 بايت، sha `568f7c6b…8e6944`. اتسلّم للـmain مع المرفق.
- الكليات التانية في MSA: `archive.msa.edu.eg/downloads/faculties/...` لسه.

## N4TF — MSA باقي الكليات (2027-01-01)
**الطريقة اللي نجحت:** صفحات msa.edu.eg الحديثة بتحطّ ملفات الخطط جوه iframe على `docs.google.com/file/d/<ID>`. الـweb_fetch بيرجع صفحة فاضية، فالطريقة: `curl` الصفحة الخام + grep على `docs.google.com/file/d/`. التحميل: `https://drive.google.com/uc?export=download&id=<ID>`. (curl شغال من الـworkspace box.)
مجلدات Drive السنوية على حساب الجامعة (`drive.google.com/drive/folders/...`) = **أرشيف فعاليات وصور**، مش خطط — مسار ميت.
`archive.msa.edu.eg` بيرجّع صفحات 281 بايت فاضية (JS) — مش مصدر.

**اتسلّم:**
- `msa_pharmacy.json` — 177 صف (PharmD 92 + PHG 2 85)، sha `568f7c6b…8e6944`. PHG2 t5 صفوفه 18 والمطبوع 19 (فرق المصدر). main وافق نسيبها.
- `msa_architecture_ase.json` — 54 صف / 165 ساعة، كل فصل مطابق. sha `b8c73bbb…0d4493`.
- `msa_physical_therapy.json` — 91 صف (76 + 15 اختياري) / 189 ساعة مطابقة. sha `5f0d01ff…7f94a9`.
- `msa_dentistry.json` — 87 صف (77 + 10) / 207 ساعة مطابقة. sha `2ce7f8b4…3dced0`. ملاحظة: جدول الفصل 6 بيكرّر أكواد الفصل 5 → الأكواد من شبكة الملخّص (RES361n · PRS361n · PRS362n).
- `msa_engineering_ece.json` — 114 صف (2023: 58/165 ✓ · 2018: 56/168 ✓). sha `4d25ef7f…b6ad63` (فيه printed_code للأكواد المتكررة).
- `msa_engineering_ces.json` — 56 صف / مجموع الصفوف 164 والمطبوع 165 (فرق المصدر). السنة 5 = مسارين S/C فكل خانة صف واحد + codes_printed. sha `5b9ade78…01208a1`.

**نزّل وجاهز للتحليل (في `colleges/msa/`):**
- `cse_1zikU040…pdf` = CSE Five Year Plan **2023** (56 مقرر / 165 ساعة) — اتقرأ سنة 1-3 نصيًا، فاضل 4-5.
- `cse_1gCfwNYU…pdf` = CSE Five Year Plan **2018** (56 / 168) — اتقرأ سنة 1-3، فاضل 4-5.
- `cs_1phC6Sli….pdf` = Computer Science programme (3 ص) · `csse_1wTZMwsV….pdf` = Software Engineering programme (3 ص) · `intd_1QaNy3pml….pdf` = Interior Design (1 ص).
- IDs: CES `1SwsPMPsJiajG0wDcznpNevFOLOCGmyN1` · CSE2023 `1zikU040S5ZyXkwT8-Yha4MSqp7vuv3zH` · CSE2018 `1gCfwNYUmgzL7ihhvM4WKKUlnkphIEvRO` · CS `1phC6Sli7W0O42IDNT731S9pWCvF_SNWJ` · SE `1wTZMwsVqhWcWjJOv_W8aDCVeb9miQ2eB` · IntDesign `1QaNy3pmlAYCfwHoCYBtN7ZzUmPTBPssB` · dentistry `1hGID6xzOQ3H73JxBmx1Z5wA3efi1N80-` · ECE2023 `1Fu-YQwmYClmwgYhy4Ig4YAZHKcelIEue` · ECE2018 `1ZPPyZoq8sNJizbMjrJtGrSi8wI9w8uF6` · ASE `1TJP7IlGB-P9Ri6qIwobrbzQAEeo3n8aa` · PT `1xMwFcteQ56OUF4KdQRvFGsoXavAKiQvR`.
**لسه محتاج صفحات:** إدارة أعمال (management-sciences مفيش فيها روابط خطط) · Mass Comm (3 برامج) · Languages · Biotechnology · Nutrition.

## N4TG — CSE + حالة MSA (تكملة)
- `msa_engineering_cse.json` اتسلّم: 112 صف (2018: 56/168 ✓ · 2023: 56 مقرر لكن مجموع الصفوف 159 والمطبوع 165 — **اتأكدت بصريًا من الصورة**، الفرق في المصدر). sha `99886fe7…6679765d`. أكواد مكررة CSE38x/CSE48x/CSE48xc موضّحة بـ printed_code.
- `msa_engineering_ces.json`: 56 صف، مجموع 164 والمطبوع 165. sha `5b9ade78…01208a1`.
- **مهم:** `cs_1phC6Sli….pdf` (Computer Science programme) و`csse_1wTZMwsV….pdf` (Software Engineering) **مفيش فيهم طبقة نص** (pdftotext بيرجع فاضي) → لازم قراءة بصرية 3 صفحات لكل واحد. `intd_1QaNy3pml….pdf` (Interior Design) صفحة واحدة، لسه.
- خطة CSE 2023 ساعاتها: 17·17·17·17·17·17·18·18·10·11 = 159 (المطبوع 165).
- لسه صفحات مش موجودة: management-sciences (مفيش روابط خطط في صفحة الكلية) · mass-communication (3 برامج: broadcasting · multimedia journalism · strategic communication) · languages · biotechnology · nutrition-and-food-technology · arts-and-design (cinema/fashion/graphics/interior 2022).

## N4TH — MSA: CS/SE/IntDesign + مصادر الباقي (2027-01-01)
- اتسلّم: `msa_computer_science.json` (67 صف، 140 ساعة، 8 فصول، أربع سنوات) sha `b73b9646…b3224` · `msa_software_engineering.json` (64 صف، 140) sha `647750ec…524d2d5` · `msa_interior_design.json` (46 صف، 146) sha `63d70455…2765d`.
- **الاثنين CS/SE مسح ضوئي بلا طبقة نص** → قراءة بصرية. **IntDesign**: بعد التكبير اتضح CS100 = 4 ساعات (مش CIS101 3) وDSN104 = Art History (مش ART101) — ده كان فرق الساعة. **درس: في المسح الضوئي كبّر الصفحة وقسّمها أجزاء قبل ما تحسب.**
- management sciences handbook: `1YbVUmlVtdxssKsONRuy8oR7in7eDOYSq` — نزّل (93 صفحة، **مسح ضوئي**، text=286).
- **مصادر باقي MSA (IDs):** mass comm: broadcast `1rIPVK1KfRXMH7_ZI73IX4yBw6LQVsj1a` · multimedia journalism `1JvrqVnO6NvEFdGy0anQa2_QTe3OgvlYi` · strategic `1iPiGY3EPgQq7JAp2yN5-kI6T2Xb1XMN8` | languages: translation `0B_Qp18YQRbidSlZuS2NNV3pfWGs` · student handbook 3 ملفات `1Mp63OYL_fBtL7iDl6EOfwhocIquVeDGN` · `1_H7i3mqu3VxBA_IDTNWKVfFchTfuLdkc` · `1u4sj0OvFy4QOcmkic0wsmC_8UUwUGLr-` | biotech: handbook `0B_Qp18YQRbideTF6bExVYzc5eU0` · specs `1LtHKsWBTGEnkXq_FdJPmraJ6Kwu1sec8` · `1UkvTcLUNYI9Nr6m98jnVVSSXbFVPPAK1`.
- **مشكلة:** كل ملفات mass comm / languages / biotech بترجع HTML بدل PDF من `uc?export=download` **و** من `drive.usercontent.google.com/download?...&confirm=t` → الملفات على الأغلب **مش عامة** (محتاجة تسجيل دخول Google بحساب له صلاحية). mgmt نزّل عادي فهو عام.
- **خطوة تالية مقترحة:** لو محتاجين الملفات دي، نجرّب المتصفح السحابي بتسجيل دخول جوجل (لو المستخدم عنده حساب يقدر يفتح الملفات) أو ندور على نسخة عامة (handbook على archive.msa.edu.eg/downloads/faculties/... زي ملفات pharmacy/lang/bio اللي ظهرت في البحث).
- أرشيف البحث كان فيه: `archive.msa.edu.eg/downloads/faculties/bio/msa-university-faculty-of-biotechnology-student-hand-book.pdf` و`.../lang/LANG-Students-Handbook-2021-2022.pdf` — دي **مصادر بديلة عامة** لازم تتحرب قبل المتصفح.

## N4TI — العلمين AIU: المصدر كامل (2027-01-01)
- **اكتشاف كبير:** `https://aiu.edu.eg/wp-sitemap-posts-page-1.xml` فيه كل صفحات البرامج (143 رابط). كل صفحة برنامج فيها رابط PDF لخطة الدراسة.
- القائمة الكاملة في `/tmp/aiu_pdfs.txt` (34 سطر: صفحة البرنامج | مسار الـPDF) و**الملفات نزّلت كلها** في `/workspace/colleges/aiu/*.pdf` (33 ملف فريد، كلهم بطبقة نص سليم). أحجام 3-23 صفحة.
- صيغة الجداول: `Semester | Code | Course Name | LCT LAB TUT OTH | CNTCT | CH | SWL | ECTS`، وفي آخر كل فصل صف مجموع (CNTCT, CH, SWL, ECTS) → **التحقق سهل: مجموع CH للصفوف = CH المطبوع**.
- بارسر مبدئي: `/workspace/colleges/aiu/parse_aiu.py` — شغال بس محتاج ضبط لتحديد عمود CH لما عدد الأرقام يختلف (6 أو 8) وللـsemester column.
- برامج AIU الـ33: industrial-chemistry · molecular-biotechnology · sustainable-energy · advertising-design · animation-movies · apparel-design · furniture-design · game-design · graphic-design-and-branding · interior-design · visual-art · accounting-information-systems · logistics-supply-chain · marketing · AI-engineering (148/157) · AI-science · biomedical-informatics · computer-engineering (148/157) · computer-science · information-technology · architectural-design (144/165) · biomedical-engineering · electronics-communications · construction-management · environmental-architecture · mechatronics · petroleum-gas · legal-studies · clinical-pharmacy-pharmd · physical-therapy.
- **قرار main:** متجربش المتصفح السحابي لملفات MSA (حساب الجامعة مش بتاع محمد) → Mass Comm · Languages · Biotechnology = «الخطة غير متاحة للعامة». الترتيب: الجامعات الغايبة الأول، وبعدين إدارة أعمال على مراحل.
- إدارة أعمال MSA: handbook 93 صفحة بطبقة نص، فيه 6 أقسام «Programme / Course Structure» (سطور 1812 · 2231 · 2671 · 3116 · 3587 · 4038 في `msa/mgmt.txt`). الأقسام قوائم `CODE – Title – N Credits` مع Optional Units، ومفيش مجموع مطبوع لكل مستوى → term_scope هيكون null مع level في حقل منفصل.

## N4TJ — AIU parser: نتيجة التشخيص (مهمة للجلسة الجاية)
شغّلت البارسر على الـ33 ملف: **كل الملفات فيها mismatches**، والسبب إن صفوف كتير **مش بتتقري** (أسامي مقررات ملتفّة على سطرين، أو عمود semester ملزوق، أو جدولين جنب بعض في نفس الصفحة). أمثلة: `AI-Engineering-Program` طلع 2 صف بس من 5 صفحات، و`Computer-Engineering-Program` طلع 6 صفوف من 12 صفحة.
**الخلاصة:** متعتمدش على الـregex لوحده. الصح: `pdftotext -layout` ثم **قراءة بصرية لصفحة أو صفحتين** لتحديد الشكل، وبعدها بارسر مخصص لكل شكل (في الأقل شكلين: 8 فصول/10 فصول، وجداول بعمودين).
**نقطة قوة لازم تستغلها:** كل فصل فيه صف مجموع مطبوع (CNTCT · CH · SWL · ECTS) — فالتحقق سهل ومباشر بمجرد ما الصفوف تتقري صح.

## N4TK — العلمين AIU خلصت بالكامل (2027-01-01)
17 باك اتسلّموا: engineering (electronics · construction mgmt · mechatronics · petroleum · biomedical · environmental arch · arch design 165 · arch design 144) · CS/CE (AI engineering · AI science · biomedical informatics · CS 3 مسارات · CE 157 بـ4 مسارات · CE 148 بـ3 مسارات) · arts (advertising · animation · apparel · graphic · interior · furniture · game · visual art) · business (AIS · logistics · marketing) · pharmacy PharmD · physical therapy · legal studies · industrial chemistry.
- بارسر AIU النهائي: `/workspace/colleges/aiu/parse_aiu.py` + `build_aiu.py` — بيقرا 31/33 ملف بصفوف مقفولة 100%. بيتعامل مع: 8 أو 7 أعمدة، أسماء ملتفّة على سطرين/تلاتة، أرقام على سطر منفصل، صفوف Summer بليبل، أكواد بحروف صغيرة (PUl231)، وأكواد بدون أرقام (E1 · UE1).
- الاستثناءات الموثّقة: **physicaltherapy sem6** (صفوف 22 مقابل مطبوع 21 — CNTCT مطابق فالفَرْق في المصدر) · **industrial-chemistry sem4** (صف E3/E4 مقسوم على 3 سطور → قراءة يدوية، والمجموع بقى 132 = المطبوع).
- ملفات فيها أكتر من مسار: Computer-Science-Program (3) · ComputerEngineeringProgram (4) · Computer-Engineering-Program (3) → كل مسار برنامج مستقل في نفس الباك.
- **درس:** `aiu.edu.eg/wp-sitemap-posts-page-1.xml` هو أسرع طريق لأي جامعة على ووردبريس — بيطلّع كل صفحات البرامج مرة واحدة.

## N4TL — إدارة أعمال MSA + تسجيل الخمسة الغايبة (2027-01-01)
**إدارة أعمال MSA خلصت (6 برامج، 282 صف):**
- `msa_management_accounting.json` 48 صف (36+12) / 147 ساعة · economics 51 / 155 · finance 42 / 129 · hrm 45 / 138 · mis 48 / 147 · marketing 48 / 146.
- المصدر: `msa/mgmt.txt` (هاندبوك 93 صفحة، طبقة نص سليمة)، الأقسام الستة عند سطور 1812 · 2231 · 2671 · 3116 · 3587 · 4038. الباني: `/tmp/msa_mgmt.py`.
- **مهم:** اللائحة **مش بتطبع مجموع ساعات** لكل برنامج (عمود Awards and Credits فاضي) → مفيش إقفال بالمجموع، و`term_scope: null` لأن التقسيم Levels مش فصول.
- استثناء موثّق: ACCT 412 (Cost Accounting II) من غير ساعات مطبوعة → 3 ساعات بنمط القسم + credit_note.

**الخمسة الغايبة — مسجّلة «الخطة مش منشورة على مصدر عام» (قرار main):**
- **HU هليوبوليس:** sitemap كامل (52 صفحة، 19 صفحة برنامج) — صفحات وصفية بس، مفيش PDF ولا جدول مقررات.
- **SHA الشروق:** `sha.edu.eg` وsubdomains مش متاحة من الشبكة (connection failed)، و`year_map.php` فاضي.
- **MTI:** الصفحات بتحمّل بس صفر أكواد/PDF/semester (جرّبت FacultyPart.aspx و/635106 و/faculty/2).
- **KSIU:** كل `my.ksiu.edu.eg/uploads/*.pdf` بترجع **404** (6 ملفات)، وصفحة الـguides JS.
- **CIC الأهرام الكندية:** صفحات الكليات الخمسة مفيش فيها PDF ولا أكواد؛ `CIC-Handbook-2026.pdf` من CBU (12 صفحة) كلام تحويل/اعتماد مش خطة.
**متجرّبش تاني من غير مصدر جديد.**

## N4TM — تدقيق عيّنة 10 باكات (2027-01-01)
الطريقة: `/tmp/audit.py` — لكل باك نزّل المصدر من حقل `source`، pdftotext، وقارن **كل صف**: الكود مطبوع؟ العنوان موجود؟ الساعات مطبوعة؟ (تطبيع: إزالة المسافات/الشرطات من الكود، تطبيع الحروف العربية).
**نتائج:** suez_medicine ✅ · galala_medicine ✅ · uec_medicine ✅ · must_biotechnology ✅ · horus_computers_ai ✅ · buc_pharmacy ✅ · aswan_medicine ✅ (MED309 مطبوع مقسوم) · **damanhour_medicine ⚠️ 5 أكواد مولّدة (MED105/106/203/204/205 مش في اللائحة)** · **azhar_medicine_cairo_boys ⚠️ 23 كود: 20 ممدود بلاحقة (-med/-surg) + 3 غلط حقيقي (304-Micro↔312-Micro · 105-Eslam↔107-Eslam · 109-Comp↔109-Computer)** · **sohag_medicine ❓ المصدر 404**.
**أنماط للتعميم:** (1) توليد أكواد بالتسلسل عند غياب عمود الكود — ممنوع، الحل code:null + الاسم المطبوع في العنوان. (2) تمديد أكواد مقطوعة في اللائحة — لازم printed_code. (3) source rot: سجّل اسم الملف وتاريخ التنزيل مع الرابط. (4) أداة التدقيق بتطلّع false positives لما الكود مطبوع مقسوم على سطرين — راجع يدويًا قبل الحكم.
**معلّق:** إصلاح damanhour + azhar مستني موافقة main (الباكات مرفوعة).

## N4TN — إصلاحات + تدقيق العيّنة التانية (2027-01-01، إغلاق الجلسة)
- **اتصلّح:** `damanhour_medicine.json` (5 أكواد مولّدة → code:null + derived_code_removed + name_note) sha `4a254cac…` · `azhar_medicine_cairo_boys.json` (3 أكواد اتصححت 312-Micro/107-Eslam/109-Computer + printed_code لـ20) sha `f0273c47…`.
- **sohag_medicine:** المصدر 404، Wayback `archived_snapshots: {}`، CDX 429 ⇒ **مسجّل: المصدر اتشال ومفيش نسخة أرشيفية**.
- **تدقيق قديم (4 من 10):** o6u_medicine ✅ 66/66 · beni_suef_law ✅ 55/55 · **sphinx_pharmacy ❌ المصدر فيه صفر كود** (88 كود مش مطبوعين) · ecu_pharmacy ❓ Cloudflare.
- **الاستنتاج المهم:** نمط «الأكواد المولّدة» قديم (سبينكس قبل 28 ديسمبر) ⇒ لازم **مسح آلي لكل الباكات القديمة** بأداة `/tmp/audit.py` وترتيبها بنسبة الأكواد غير المطبوعة.
- **الفاضل:** 6 باكات من العيّنة التانية + المسح الشامل.

## N4TO — المسح الآلي الكامل (2027-01-01)
- أداة: `/tmp/audit_all.py` + `audit/dl/` (تنزيل متوازي) + `audit/dl2/` (ملفات PDF مدمجة في صفحات). النتيجة: `audit/ranking.json`.
- تغطية: 220 باك ليهم source → 151 اتفحصوا (نص متاح) · 69 غير قابلين للفحص (404/محجوب/سكان) · 66 مصدرهم صفحة (غير موثوق).
- **على مصادر PDF فقط (78 باك):** 13,749 كود · 1,368 مش موجود في النص (9.9%) · 47 باك نضيف · 31 فيهم نسبة.
- أعلى: sohag_physical_education 112/112 (أكواد زي `112.د` — عيب حقيقي) · sphinx_pharmacy 88/88 (المصدر صفر كود) · alex_fcds_live 73% (المصدر ملخص 6.9KB) · horus_eng_live 59% (HUM011 موجود · HUM025/CSE021 لا) · aast_engineering 53% (الأكواد موجودة → artifacts) · pua_engineering 51% · sinai_pharmacy 50% · tanta_computers_information 43%.
- **قاعدة main الجديدة (2027-01-01):** أي كود مش مطبوع في المصدر → `code: null` أو `printed_code`؛ ممنوع التوليد بالتسلسل.
- **معلّق:** مراجعة يدوية للـ6 الأوائل قبل أي إصلاح (main طلب الترتيب قبل التصليح).

## N4TP — قرارات الستة الأوائل بعد المراجعة اليدوية (2027-01-01)
1. **sohag_physical_education** — أكواد = أرقام بنود القائمة (`111.` · `112.د`) والمصدر مفيهوش أي كود لاتيني (اللائحة عربية بأسماء بس) ⇒ **يتشال من الفهرس** (قرار main).
2. **college_courses_sphinx_pharmacy** — المصدر المسجّل 4,874 حرف وصفر كود CPT ⇒ محتاج مصدر كامل.
3. **horus_eng_live** — المصدر المسجّل لائحة برنامج Sustainable Architecture مش البرنامج ⇒ محتاج مصدر لكل برنامج.
4. **aast_engineering** — أرقام متبدّلة (CC442↔EC442 · EE218↔EE418) ⇒ إصلاح: printed_code + derived_code_removed.
5. **pua_engineering** — نفس النمط (ES102↔EB102).
6. **sinai_pharmacy** — المصدر مفيهوش أي كود لاتيني ⇒ كل الصفوف code:null + derived_code_removed.
- قائمة الـ69 غير القابلين للفحص: `colleges/audit/unverifiable.txt`.
- **مستني موافقة main قبل التنفيذ.**

## N4TQ — تنفيذ الستة (2027-01-01)
- **retired:** `sohag_physical_education.json` (status:retired + retired_reason) · `horus_eng_live.json` (نفس الحاجة).
- **أكواد null:** `college_courses_sphinx_pharmacy.json` (88) · `sinai_pharmacy.json` (123) — الكود القديم في derived_code_removed.
- **إصلاح جزئي:** `aast_engineering.json` (25 صف مطابق بعنوان المقرر، 11 كود اتصحح · 215 مش مؤكد) · `pua_engineering.json` (54 مطابق، 5 اتصحح · 113 مش مؤكد). الصفوف المش مؤكدة معلّم عليها code_note.
- **درس للمطابقة:** نص PDF في aast/pua بيقطّع الكود والعنوان في أعمدة مختلفة → المطابقة الآلية بتغطي ~10-30% بس؛ الباقي يحتاج قراءة بصرية.
- الفاضل: 31 باك فيهم نسب + 69 غير قابلين للفحص (`audit/unverifiable.txt`).

## N4TR — مسح أدق: كل صف مقابل مصدره (2027-01-01)
- **393 مصدر مختلف** في الباكات (باكات متعددة البرامج بمصادر مختلفة زي aast 4 لوائح و pua 4 خطط) → نزّلت 330 واستخرجت نصهم في `audit/src/*.txt` (الـPDFs اتمسحت بعد الاستخراج لتوفير المساحة).
- أداة التصنيف: `/tmp/rank.py` → `audit/ranking2.json` · تصنيف المصدر: `audit/src_kinds.json`.
- **النتائج:** 223 باك · 163 قابل للفحص · 28,162 صف مفحوص · 7,879 كود مش موجود (28.0%) · 66 باك نضيف · 67 باك >50%.
- **مرشّح على مصادر PDF فقط (81 باك):** 13,535 صف · 2,726 مش موجود (20.1%) · 48 نضيف.
- **أعلى:** azhar_medicine_assiut 86% · auc_all_schools 71% · tanta_engineering 58% · bnu_engineering 53% · azhar_cairo_boys 53% (الأكواد المُعاد تركيبها) · aswan_science 51% · cairo_science 42% · o6u_engineering 41%.
- **تنبيه:** MSA/AIU تطلع 100% في المسح الخام لأن source عندهم صفحة ويب والخطة في PDF مدمج — مش مشكلة حقيقية.
- **التالي:** مراجعة يدوية للـ8 الكبار + السريعين (buc · horus ≤10%).

## N4TS — تصحيح أداة المسح + الأرقام الحقيقية (2027-01-01)
- **غلطتان في الأداة:** (1) التطبيع ما كانش بيشيل NBSP/الشرطات الطويلة (U+2010–U+2015)/المسافات الخاصة → false positives ضخمة. (2) قطع النص عند 400 ألف حرف → أكواد كتير «مش موجودة» غلط. اتصلحوا في `/tmp/rank.py`.
- **الأرقام المصحّحة:** باكات مصدرها PDF (83): 14,155 صف · 296 كود مش موجود (2.1%) · 58 نضيف. باكات مصدرها HTML (80): غير موثوقة.
- **الـ8 الكبار بعد التصحيح:** azhar_assiut · auc · tanta_engineering · bnu_engineering · aswan_science · cairo_science · o6u_engineering = **0%** · azhar_cairo_boys 52.6% (الـ20 المُعاد تركيبها، موثّقة).
- **مشاكل حقيقية متبقية:** tanta_agriculture (162/189 — أكواد عربية `نبز-111` مش مطبوعة) · buc_biotechnology_* (5 صفوف `UnR-110/0` لكل باك) · horus_* (5 صفوف `UNI-101`/`FAC-105` لكل باك).
- **مستني موافقة main** قبل تحويلهم code:null.

## N4TT — تنفيذ buc/horus + فحص tanta_agriculture (2027-01-01)
- **buc_biotechnology_* (6 باكات):** 5 صفوف `UnR-*` لكل باك → code: null (30 صف).
- **horus_*** (5 باكات صحية + الطب): 20+20+20+20+20+2 = 102 صف (UNI/FAC) → code: null. **77 من الـ132 كود كان مطبوع في اللائحة → اتحفظ في printed_code** (مفيش معلومة ضاعت).
- **tanta_agriculture — مش هتتصفّر:** بعد تطبيع عربي كامل (إزالة تشكيل/tatweel + تحويل الأرقام العربية-الهندية + شيل المسافات) جذور الأكواد موجودة في اللائحة: نبز 9 · هزع 7 · وقن 11 · أقز 9 · أرض 20 · محص 15 → الأكواد مطبوعة والـ86% كانت أثر طبقة نص.
- **تسليم:** `buc_horus_codes_fix.tar.gz` (18 ملف + MANIFEST) sha `5891662c…`.
- **إجمالي المكتبة:** 15 باك فيها أكواد null · 348 صف · من 54,162 صف. باكات PDF نضيفة: 58/83.
- **درس مهم للتطبيع:** لازم تحويل الأرقام العربية-الهندية (٠-٩) وإزالة tatweel قبل أي مطابقة نص عربي — وإلا النتائج تطلع مضخّمة.

## N4TU — فحص الـ80 باك (مصدرها صفحة ويب) بمصادرها الحقيقية (2027-01-01)
- نزّلت 73 PDF مدمج من صفحاتهم (روابط مباشرة + Drive iframes) → `audit/emb/*.txt`.
- **66 باك بنص خطة:** 58 نضيف · 8 فيهم صفوف مش مطبوعة. **14 باك** بلا نص خطة (صور/JS) → غير قابلين للتحقق.
- **مش عيوب (أخطاء فحص):** msa_architecture_ase (الصفحة فيها ملفين Drive، فحصت غير اللي بنيت منه) · nu_itcs_live (خطة JS بلا PDF).
- **اتصلّح:** msa_engineering_ece (ECE453x→ECE453 · ECE553x→ECE553) · msa_pharmacy_pharmd (ENG102n/ENG201n → code:null).
- **فاضل يدوي:** tanta_arts (55 صف اختياري: GROM 200 · Rad425) · ESE561 في msa_pharmacy و msa_engineering_cse · tanta_education (3).
- **تسليم:** `html_packs_fix.tar.gz` sha `5e86f611…` — MANIFEST بمسار **`packs/college_courses_<name>.json`** (تصحيح main: مفيش فولدر colleges/ في الريبو).
- **درس:** الفحص الآلي لازم يتأكد أولاً إن نص الخطة موجود فعلاً (وإلا يتحول «غير قابل للتحقق»)، وإن الصفحة ممكن يكون فيها أكتر من ملف خطة.

## N4TV — إغلاق ملف تدقيق الأكواد (2027-01-01)
- **msa_architecture_ase:** سليم — نزّلت Drive 1TJP7IlGB… وفحصت عليه: 0/54 مش مطبوع (الفحص الأول كان على ملف تاني على نفس الصفحة).
- **tanta_arts · tanta_education:** غير قابلين للتحقق — المصدر كتالوج ASP.NET ديناميكي (`tdb2.tanta.edu.eg/acad_catalog/courses_under.aspx`) بلا PDF؛ ملمستهمش.
- **اتصلّح:** `msa_engineering_cse` (ESE561 → code:null) · `msa_pharmacy` (ENG102n/ENG201n → code:null).
- **تسليم:** `final_codes_fix.tar.gz` sha `8ed69178…` — MANIFEST بمسار `packs/college_courses_<name>.json`.
- **الحصيلة النهائية:** 229 باك اتفحص · 487 صف اتغيّر (483 code:null · 85 printed_code) · 2 retired · 116 نضيف · 83 غير قابل للتحقق · 54,162 صف في المكتبة.
- **مفيش نمط توليد أكواد منتشر:** الحالات الحقيقية محصورة في dمنهور · الأزهر بنين · سبينكس · سيناء صيدلة · buc · horus · MSA (3).
