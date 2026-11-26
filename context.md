# 21CSC201J DSA Exam Prep — Context (`context.md`)

**Last Updated:** 2026-11-27 03:11 IST  
**Exam Date:** 2026-11-27 (Today)  
**Course:** `21CSC201J` — Data Structures and Algorithms (SRM IST, B.Tech/M.Tech Integrated, Sem 3)

---

## Live Links & Repository
- **Study Hub:** https://inish2007.github.io/dsa-study-hub/
- **Interactive Visual Lab:** https://inish2007.github.io/dsa-study-hub/revision.html
- **Printable YouTube Plan PDF:** https://inish2007.github.io/dsa-study-hub/dsa_youtube_watch_plan.pdf
- **GitHub Repo:** https://github.com/inish2007/dsa-study-hub (branch: `main`)
- **Local Folder:** `c:\Users\K INISH KUMAR\Downloads\sem 3 exam\dsa`

---

## Grade Target Math (`57.80 / 60` Internal)
- Formula: `Total_100 = 57.80 + (External_75 / 75) * 40`
- **Minimum for Solid O Grade (`>= 90.00 / 100`):** **61 / 75** (`90.33 / 100`)
- **Safe Target (`65 / 75`):** `92.47 / 100`
- **Stretch Target (`70 / 75`):** `95.13 / 100`

---

## Source Files Analyzed (8 PDFs -> 11 Distinct Papers, 220 MCQs, 128 Part B/C)
1. `Important Topics.pdf` (Units 1–5 markers)
2. `PYQ May 2023.pdf` (`27MF3-21CSC201J`)
3. `PYQ Dec 2023.pdf` (`05DA3-21CSC201J` — `4 x 10 = 40` Part B variant)
4. `PYQ Nov 2024.pdf` (`27NF321CSC201J`)
5. `PYQ Jun 2025.pdf` (`03JF3-21CSC201J`)
6. `PYQ Nov 2025.pdf` (`26NA3-21CSC201J`)
7. `PYQ May 2026.pdf` (header: `JUNE 2026`, `01JF3-21CSC201J`)
8. `PYQ Master PDF.pdf` (32 pages — includes 5 extra papers: `July 2023`, `May 2024`, `July 2024`, `July 2025 26JA3`, `July 2025 18JA3`)

---

## Current Study Progress (Updated 03:11 AM)
### Completed
- **Unit 5:** Dijkstra's Shortest Path, Prim's MST, Kruskal's MST
- **Unit 4:** Binary Tree Traversals & Properties, AVL Tree & Rotations

### Remaining Focus Queue (Priority Order)
1. **Unit 3 — Infix to Postfix & Postfix Evaluation** (highest ROI: 10/11 papers, purely mechanical trace table; plus Circular Queue `(rear+1)%size == front` quick check)
2. **Unit 2 — Linked Lists (SLL/DLL/CLL) & Polynomial Addition** (11/11 papers for LL, 7/11 for Polynomial; memorize 4-pointer DLL update + 3-branch `add_polynomials`)
3. **Unit 1 — Theory & Boilerplate** (11/11 papers; `malloc`/`calloc`/`realloc`/`free`, 2D matrix DMA, `ptr->member`, self-referential `struct`, Big-O/Omega/Theta definitions & loop counts)
4. **Quick Bonus (if 15 mins left):** Unit 4 Hashing (`k mod m`, Linear/Quadratic/Double) — 11/11 papers, very fast to check!

---

## Project Architecture
- `index.html`, `styles.css`, `app.js` — OLED `#000000` Study Hub (8 tabs + sticky Pomodoro + `localStorage`)
- `revision.html`, `lab.css`, `lab.js` — Interactive Visual Lab (6 step-by-step SVG simulators + 5 Unit Revision Sheets)
- `data/papers_2023_2024.js`, `data/papers_2025_2026.js` — All 220 MCQs + 128 Part B/C questions
- `data/analysis_data.js` — Paper pattern, frequency table, ROI rankings, skip-safety
- `data/videos_data.js`, `dsa_youtube_watch_plan.pdf` — Curated YouTube plan (Jenny's Lectures, Abdul Bari, Neso Academy, Gate Smashers)
- `data/study_guide_data.js` — Timetable, 13-type Step Guide + Casio fx-991MS guide, Formula Sheet, 40 SM-2 Flashcards, Learn Fast
- `scripts/analyze_pyqs.py`, `scripts/verify_all.py`, `scripts/verify_site.mjs`, `scripts/verify_pdf.py` — Reproducible analysis & verification suite
