#!/usr/bin/env python3
"""
Analyze all 11 21CSC201J DSA past question papers (220 MCQs + 128 Part B/C long questions)
from data/papers_2023_2024.js and data/papers_2025_2026.js to generate data/analysis_data.js.
"""

from __future__ import annotations

import json
import os
import subprocess
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_PATH = os.path.join(ROOT, "data", "analysis_data.js")

RECENT_PAPER_IDS = {"jun2025", "jul2025a", "jul2025b", "nov2025", "jun2026"}

# Canonical syllabus topic definitions: (canonical_name, primary_unit, difficulty_tier, tier_label, roi_note)
# difficulty_tier: 1 = Easiest / Mechanical, 2 = Moderate, 3 = Tricky / Detailed
CANONICAL_META = {
    "Asymptotic Notations & Complexity": (
        1,
        1,
        "Easy",
        "Guaranteed Big-O/Omega/Theta theory or loop-count tabular trace; appears in nearly every paper across Part A, B, and C.",
    ),
    "Structures, Pointers & DMA": (
        1,
        1,
        "Easy",
        "Predictable C struct + `malloc`/`calloc`/`realloc` syntax and 2D matrix allocation; high Part A + Q21 frequency.",
    ),
    "Data Structures Basics & ADT": (
        1,
        1,
        "Easy",
        "Quick definitions (linear vs non-linear, ADT, sorting complexity comparisons) appearing mostly in Part A MCQs.",
    ),
    "Linked Lists (SLL / DLL / CLL)": (
        2,
        1,
        "Easy",
        "Core SLL/DLL/CLL pointer manipulation and array-vs-LL comparison; standard Q22 staple and frequent Part A MCQs.",
    ),
    "Polynomial Manipulation (Linked List)": (
        2,
        2,
        "Medium",
        "Two-pointer polynomial add/sub algorithm repeatedly tested for 8m and 15m; one template solves all variants.",
    ),
    "Array List, Sparse Matrix & Shifts": (
        2,
        1,
        "Easy",
        "Contiguous insertion shifts and sparse 3-tuple storage; straightforward array indexing logic.",
    ),
    "Josephus Problem (Circular LL)": (
        2,
        2,
        "Medium",
        "Appears in MCQs and Q22b; verify elimination sequence carefully by circular step count.",
    ),
    "Stack Operations & Balancing Symbols": (
        3,
        1,
        "Easy",
        "Array/LL push-pop algorithms, overflow/underflow checks, and bracket matching; fast 8-mark bank.",
    ),
    "Infix, Postfix, Prefix & Evaluation": (
        3,
        1,
        "Easy",
        "Mechanical operator-stack conversion and numeric postfix evaluation; highest-ROI scoring numerical in Unit 3.",
    ),
    "Queues, Circular Queue, Deque & Priority Queue": (
        3,
        1,
        "Easy",
        "Modulo wrap `(rear+1)%size == front`, Deque front/rear rules, and Priority Queue heap/LL operations.",
    ),
    "Recursion & Tower of Hanoi": (
        3,
        1,
        "Easy",
        "`2^n - 1` move count and 3-peg recursive template; quick MCQs plus occasional 8m appearance.",
    ),
    "Binary Tree Properties & Traversals": (
        4,
        1,
        "Easy",
        "Preorder/Inorder/Postorder/Level-order traces and tree node/height formulas; near-automatic MCQ & long-question marks.",
    ),
    "Binary Search Tree (BST)": (
        4,
        1,
        "Easy",
        "Insertion, 3-case deletion (0/1/2 children), and sorted Inorder check; very reliable 8m/15m scoring.",
    ),
    "AVL Tree & Rotations": (
        4,
        2,
        "Medium",
        "Balance factor `h(L)-h(R)` and LL/RR/LR/RL rotations; appears very frequently in Q24/MCQs, watch double rotations.",
    ),
    "Hashing & Collision Resolution": (
        4,
        1,
        "Easy",
        "Modulo division, chaining, linear/quadratic probing, double hashing, and rehashing; huge Part B + 15m Part C presence across U4/U5.",
    ),
    "B-Tree, B+ Tree & Red-Black Tree": (
        4,
        3,
        "Hard",
        "Order-m B/B+ Tree splits & deletions or RB-tree 5 invariants; tedious by hand, often paired against BST/Hashing in OR.",
    ),
    "Graphs, Representations, BFS & DFS": (
        5,
        1,
        "Easy",
        "Adjacency matrix/list, queue-based BFS, and stack-based DFS traces; straightforward and ubiquitous.",
    ),
    "Dijkstra's Shortest Path": (
        5,
        2,
        "Medium",
        "Dominant 15-mark Part C question plus Q25b/MCQs; clean distance-relaxation table virtually guarantees 13-15/15.",
    ),
    "Minimum Spanning Tree (Prim & Kruskal)": (
        5,
        2,
        "Medium",
        "Sorted edge picking (Kruskal) vs vertex cut growth (Prim); very frequent in Q25/Part C and Part A.",
    ),
    "Topological Sorting (DAG)": (
        5,
        2,
        "Medium",
        "Kahn's 0-indegree queue removal on DAGs; appears regularly in Q25b and Part A.",
    ),
}


def load_papers():
    js_code = (
        "global.window = {};"
        "require('./data/papers_2023_2024.js');"
        "require('./data/papers_2025_2026.js');"
        "console.log(JSON.stringify([...window.DSA_PAPERS_PART1, ...window.DSA_PAPERS_PART2]));"
    )
    raw = subprocess.check_output(["node", "-e", js_code], cwd=ROOT, text=True)
    return json.loads(raw)


def classify_long_mode(q):
    if not q.get("isNumerical"):
        return "Pure Theory"
    text = (q.get("question") or "").lower()
    theory_cues = (
        "write an algorithm",
        "write algorithm",
        "write the algorithm",
        "write appropriate algorithm",
        "write the pseudocode",
        "write pseudocode",
        "recommend an algorithm",
        "show the procedure",
        "what are ",
        "explain ",
        "define ",
        "describe ",
        "discuss ",
        "compare",
        "justify",
        "enumerate the rules",
        "rules for deletion",
        "illustrate how",
        "advantages and disadvantages",
        "prove that",
    )
    if any(cue in text for cue in theory_cues):
        return "Mixed"
    return "Pure Numerical"


def map_question_topics(q, is_long=False):
    """
    Map a question to one or more (canonical_topic, mark_weight) pairs.
    Multi-part Part C questions split their marks across their constituent topics so
    totalMarks per topic reflects true syllabus weight without overcounting.
    """
    qid = q.get("id", "")
    topic = (q.get("topic") or "").lower()
    text = (q.get("question") or "").lower()
    marks = q.get("marks", 1 if not is_long else 8)

    # Explicit multi-topic splits observed in the 11 papers
    if qid == "may2023-q24b":
        return [("B-Tree, B+ Tree & Red-Black Tree", 5), ("AVL Tree & Rotations", 3)]
    if qid == "jul2024-q27":
        return [("Hashing & Collision Resolution", 8), ("Graphs, Representations, BFS & DFS", 7)]
    if qid == "jul2025b-q26":
        return [("Queues, Circular Queue, Deque & Priority Queue", 8), ("Binary Tree Properties & Traversals", 7)]
    if qid == "jul2025b-q27":
        return [("B-Tree, B+ Tree & Red-Black Tree", 8), ("Minimum Spanning Tree (Prim & Kruskal)", 7)]
    if qid == "jun2026-q26":
        return [("Structures, Pointers & DMA", 8), ("Asymptotic Notations & Complexity", 7)]
    if qid == "jun2026-q27":
        return [
            ("Dijkstra's Shortest Path", 4),
            ("Minimum Spanning Tree (Prim & Kruskal)", 4),
            ("AVL Tree & Rotations", 4),
            ("Hashing & Collision Resolution", 3),
        ]
    if qid == "nov2024-q27":
        return [("Binary Search Tree (BST)", 7), ("AVL Tree & Rotations", 8)]
    if qid == "jul2025a-q26":
        return [("Binary Search Tree (BST)", 8), ("Data Structures Basics & ADT", 7)]
    if qid == "jul2023-q22a":
        return [("Linked Lists (SLL / DLL / CLL)", 4), ("Array List, Sparse Matrix & Shifts", 4)]
    if qid == "may2024-q22b":
        return [("Linked Lists (SLL / DLL / CLL)", 4), ("Polynomial Manipulation (Linked List)", 4)]

    # Single-topic matching
    if "dijkstra" in topic or "shortest path" in text and "dijkstra" in text:
        return [("Dijkstra's Shortest Path", marks)]
    if "topological" in topic:
        return [("Topological Sorting (DAG)", marks)]
    if "kruskal" in topic or "prim" in topic or "minimum spanning" in topic or "spanning tree" in topic or "mst" in topic:
        return [("Minimum Spanning Tree (Prim & Kruskal)", marks)]
    if "bfs" in topic or "dfs" in topic or "graph" in topic or "adjacency" in topic or "depth-first" in topic:
        return [("Graphs, Representations, BFS & DFS", marks)]
    if "hash" in topic or "probing" in topic or "chaining" in topic or "collision" in topic or "rehash" in topic:
        return [("Hashing & Collision Resolution", marks)]
    if "b+ tree" in topic or "b-tree" in topic or "b tree" in topic or "red-black" in topic:
        return [("B-Tree, B+ Tree & Red-Black Tree", marks)]
    if "avl" in topic:
        return [("AVL Tree & Rotations", marks)]
    if "bst" in topic or "binary search tree" in topic:
        return [("Binary Search Tree (BST)", marks)]
    if "tree" in topic or "traversal" in topic:
        return [("Binary Tree Properties & Traversals", marks)]
    if "hanoi" in topic or "recursion" in topic:
        return [("Recursion & Tower of Hanoi", marks)]
    if "infix" in topic or "postfix" in topic or "prefix" in topic or "expression evaluation" in topic:
        return [("Infix, Postfix, Prefix & Evaluation", marks)]
    if "queue" in topic or "deque" in topic or "circular buffer" in topic or "call logs" in topic:
        return [("Queues, Circular Queue, Deque & Priority Queue", marks)]
    if "stack" in topic or "balancing" in topic or "overflow" in topic:
        return [("Stack Operations & Balancing Symbols", marks)]
    if "josephus" in topic:
        return [("Josephus Problem (Circular LL)", marks)]
    if "polynomial" in topic:
        return [("Polynomial Manipulation (Linked List)", marks)]
    if "sparse" in topic or "shift" in topic or "contiguous array" in topic or "row sum" in topic:
        return [("Array List, Sparse Matrix & Shifts", marks)]
    if "linked list" in topic or "singly" in topic or "doubly" in topic or "circular linked" in topic or "sll" in topic or "cursor" in topic:
        return [("Linked Lists (SLL / DLL / CLL)", marks)]
    if "asymptotic" in topic or "complexity" in topic or "tabular" in topic or "sorting" in topic:
        if "sorting" in topic:
            return [("Data Structures Basics & ADT", marks)]
        return [("Asymptotic Notations & Complexity", marks)]
    if "struct" in topic or "pointer" in topic or "dynamic" in topic or "malloc" in topic or "matrix" in topic:
        return [("Structures, Pointers & DMA", marks)]
    if "array" in topic or "adt" in topic or "classification" in topic:
        return [("Data Structures Basics & ADT", marks)]

    # Fallback by unit
    unit_fallback = {
        1: "Structures, Pointers & DMA",
        2: "Linked Lists (SLL / DLL / CLL)",
        3: "Stack Operations & Balancing Symbols",
        4: "Binary Tree Properties & Traversals",
        5: "Graphs, Representations, BFS & DFS",
    }
    return [(unit_fallback[q.get("unit", 1)], marks)]


def build_analysis(papers):
    # 1. Exam Math
    milestones = []
    for ext in [55, 60, 61, 65, 70, 75]:
        scaled = round(ext * 40 / 75, 2)
        total = round(57.80 + scaled, 2)
        grade = "O (Outstanding)" if total >= 90 else ("A+" if total >= 81 else "A")
        milestones.append({"external": ext, "scaled40": scaled, "final100": total, "grade": grade})

    exam_math = {
        "internal": 57.80,
        "internalMax": 60,
        "externalMax": 75,
        "externalScale": 40,
        "perMarkImpact": round(40 / 75, 4),
        "minExternalForO": 61,
        "minFinalForO": 90.33,
        "targetSafe": {"external": 65, "scaled": 34.67, "final": 92.47},
        "targetStretch": {"external": 70, "scaled": 37.33, "final": 95.13},
        "formula": "Final_100 = 57.80 + (External_75 * 40) / 75",
        "milestones": milestones,
    }

    # 2. Pattern Summary & MCQ Unit/CO checks
    mcq_unit_totals = {u: 0 for u in range(1, 6)}
    mcq_co_totals = {c: 0 for c in range(1, 6)}
    deviating_papers = []
    for p in papers:
        u_counts = {u: 0 for u in range(1, 6)}
        c_counts = {c: 0 for c in range(1, 6)}
        for m in p["mcqs"]:
            u_counts[m["unit"]] += 1
            mcq_unit_totals[m["unit"]] += 1
            co_val = m.get("co", m["unit"])
            if co_val in c_counts:
                c_counts[co_val] += 1
                mcq_co_totals[co_val] += 1
        if any(v != 4 for v in u_counts.values()) or u_counts != c_counts:
            deviating_papers.append(
                f"{p['label']}: syllabus units {u_counts} vs printed COs {c_counts}"
            )

    notes = [
        "Dec 2023 uses 4x10 (any 4 of 6: Q21-Q26) in Part B instead of 5x8 (a OR b), plus Q27 OR Q28 in Part C.",
        "Hashing CO/Unit crossover: Hashing appears under Unit 5 / CO5 in Dec 2023 (Q25, Q28), Jul 2024 (Q27), Nov 2024 (Q25b), Jun 2025 (Q17, Q27 CO5), and Jul 2025 26JA3 (Q3 CO5), and under Unit 4 in the syllabus & other papers.",
    ] + deviating_papers

    pattern_summary = {
        "totalPapers": len(papers),
        "totalMcqs": sum(len(p["mcqs"]) for p in papers),
        "totalLongQuestions": sum(len(p["partB"]) + len(p["partC"]) for p in papers),
        "standard": "10 of 11 papers: Part A 20x1 = 20M (OMR first 40 min) + Part B 5x8 = 40M (Q21-Q25 each a OR b) + Part C 1x15 = 15M (Q26 OR Q27) = 75 Marks.",
        "dec2023": "December 2023 (05DA3): Part A 20x1 = 20M + Part B 4x10 = 40M (answer ANY 4 of 6: Q21-Q26) + Part C 1x15 = 15M (Q27 OR Q28) = 75 Marks.",
        "mcqPerUnit": (
            f"Average 4.0 MCQs/unit across 220 MCQs (Unit totals: U1={mcq_unit_totals[1]}, U2={mcq_unit_totals[2]}, "
            f"U3={mcq_unit_totals[3]}, U4={mcq_unit_totals[4]}, U5={mcq_unit_totals[5]}). "
            "Hashing frequently shifts between Unit 4 (CO4) and Unit 5 (CO5) across older vs newer papers."
        ),
        "mcqUnitTotals": mcq_unit_totals,
        "mcqCoTotals": mcq_co_totals,
        "notes": notes,
    }

    # 3. Collect all 128 longQuestions + Unit Split (Pure Theory / Pure Numerical / Mixed)
    long_questions = []
    unit_stats = {
        u: {"unit": u, "pureTheory": 0, "pureNumerical": 0, "mixed": 0, "totalLong": 0, "totalMcq": mcq_unit_totals[u], "totalMarks": 0}
        for u in range(1, 6)
    }

    for p in papers:
        for sec_name, lst in [("Part B", p["partB"]), ("Part C", p["partC"])]:
            for q in lst:
                mode = classify_long_mode(q)
                u = q["unit"]
                unit_stats[u]["totalLong"] += 1
                unit_stats[u]["totalMarks"] += q["marks"]
                if mode == "Pure Theory":
                    unit_stats[u]["pureTheory"] += 1
                elif mode == "Pure Numerical":
                    unit_stats[u]["pureNumerical"] += 1
                else:
                    unit_stats[u]["mixed"] += 1

                mapped = map_question_topics(q, is_long=True)
                long_questions.append({
                    "id": q["id"],
                    "paperId": p["id"],
                    "paperLabel": p["label"],
                    "section": sec_name,
                    "qNum": q["qNum"],
                    "orGroup": q["orGroup"],
                    "choiceLabel": q.get("choiceLabel", ""),
                    "marks": q["marks"],
                    "unit": u,
                    "topic": q["topic"],
                    "canonicalTopic": mapped[0][0],
                    "mode": mode,
                    "isNumerical": bool(q.get("isNumerical")),
                    "question": q["question"],
                })

    unit_notes = {
        1: "Heavily theory/C-code (Structs, Pointers, DMA, Big-O); occasional loop complexity trace (Nov 2024, Jun 2026, Dec 2023).",
        2: "Mostly C algorithm/theory (SLL, DLL, CLL, Polynomial, Array shifts); numerical array/poly traces in Dec 2023 & Jul 2025.",
        3: "Balanced theory + mechanical traces (Infix->Postfix, Postfix Eval, Circular Queue simulation).",
        4: "Dominated by numerical/mixed constructions (AVL, BST, B/B+ Tree, Hashing); pure theory only in Jul 2023 & Jun 2025.",
        5: "Strongly numerical/mixed (Dijkstra, Prim, Kruskal, BFS/DFS, Topo Sort); hashing also crosses into Q25/Part C in 2023-24.",
    }
    unit_split = []
    for u in range(1, 6):
        s = unit_stats[u]
        s["note"] = unit_notes[u]
        unit_split.append(s)

    # 4. Exact (a) OR (b) pairing patterns (slot summaries + all 11 papers)
    slot_buckets = {str(g): {"a": [], "b": []} for g in range(21, 26)}
    partc_pairs = []
    per_paper_rows = []
    for p in papers:
        by_group = defaultdict(list)
        for b in p["partB"]:
            by_group[str(b["orGroup"])].append(b)
        if p["id"] == "dec2023":
            b_summary = "; ".join(f"Q{b['qNum']}: {b['topic']} (U{b['unit']})" for b in p["partB"])
            c_summary = " OR ".join(f"Q{c['qNum']}: {c['topic']} (U{c['unit']})" for c in p["partC"])
            per_paper_rows.append({
                "question": f"{p['label']} (4 of 6)",
                "choiceA": "Q21-Q23: " + "; ".join(f"Q{b['qNum']} {b['topic']}" for b in p["partB"][:3]),
                "choiceB": "Q24-Q26: " + "; ".join(f"Q{b['qNum']} {b['topic']}" for b in p["partB"][3:]),
                "trend": f"Part C: {c_summary}",
            })
            partc_pairs.append(f"{p['label']}: {c_summary}")
            continue

        for g in ["21", "22", "23", "24", "25"]:
            pair = by_group.get(g, [])
            if len(pair) == 2:
                slot_buckets[g]["a"].append(f"{pair[0]['topic']} (U{pair[0]['unit']})")
                slot_buckets[g]["b"].append(f"{pair[1]['topic']} (U{pair[1]['unit']})")

        def fmt_pair(g):
            pair = by_group.get(g, [])
            if len(pair) == 2:
                return f"{pair[0]['topic']} (U{pair[0]['unit']}) OR {pair[1]['topic']} (U{pair[1]['unit']})"
            return "-"

        c_summary = " OR ".join(f"Q{c['qNum']} {c['topic']} (U{c['unit']})" for c in p["partC"])
        partc_pairs.append(f"{p['label']}: {c_summary}")
        per_paper_rows.append({
            "question": p["label"],
            "choiceA": f"Q21: {fmt_pair('21')} | Q22: {fmt_pair('22')} | Q23: {fmt_pair('23')}",
            "choiceB": f"Q24: {fmt_pair('24')} | Q25: {fmt_pair('25')}",
            "trend": f"Part C: {c_summary}",
        })

    or_patterns = [
        {
            "question": "Q21 (Unit 1, 10 papers)",
            "choiceA": "DMA / 2D Matrix / Dynamic Arrays / Structs & Pointers",
            "choiceB": "Asymptotic Notations / Structs with Pointers / Complexity Trace",
            "trend": "Almost always pairs Structures/DMA vs Asymptotic Complexity (Jul 2024 Q21a crossed into Array Shifts).",
        },
        {
            "question": "Q22 (Unit 2, 10 papers)",
            "choiceA": "Polynomial Add/Sub (LL) / SLL Ops / Array Insertion Shifts",
            "choiceB": "Doubly Linked List Deletion / Josephus / SLL/Array Ops",
            "trend": "Pairs LL/Polynomial vs Array/DLL; anomaly in Jun 2026 where Q22a was Tower of Hanoi (U3) OR Q22b DLL (U2).",
        },
        {
            "question": "Q23 (Unit 3, 10 papers)",
            "choiceA": "Infix->Postfix / Evaluation / Stack Array / Queue / Priority Queue",
            "choiceB": "Linked Stack / Circular Queue / Deque / Linked Queue",
            "trend": "8 of 10 papers feature Infix/Postfix/Eval on one side; anomalies: May 2024 Q23b AVL (U4), Jun 2026 Q23b Dynamic Records (U2).",
        },
        {
            "question": "Q24 (Unit 4, 10 papers)",
            "choiceA": "BST Ops / AVL Tree Construction / Binary Tree Memory / Hashing",
            "choiceB": "AVL Rotations / B-Tree / B+ Tree / Red-Black Tree / Hashing",
            "trend": "9 of 10 papers feature BST or AVL on at least one branch; Nov 2024 Q24b crossed into MST (U5).",
        },
        {
            "question": "Q25 (Unit 5, 10 papers)",
            "choiceA": "Graph Representations / BFS / DFS / Dijkstra / MST",
            "choiceB": "Prim / Kruskal / Topological Sort / BFS (Nov 2024 Q25b: Hashing)",
            "trend": "Typically pairs Traversal/Representation vs MST/Topological Sort/Dijkstra.",
        },
        {
            "question": "Part C (Q26 OR Q27, 15m)",
            "choiceA": "Frequently Hashing (6 papers) or Unit 1/2/3/4 Core (BST/AVL, Queue, Poly, Complexity)",
            "choiceB": "Frequently Dijkstra's Shortest Path (6 papers) or MST / Hashing / Trees",
            "trend": "Dijkstra appears in Part C of 6/11 papers (May 23, May 24, Jul 24, Jul 25a, Nov 25, Jun 26) and Hashing in 6/11 papers!",
        },
    ] + per_paper_rows

    # 5. Frequency Table (X of 11)
    freq_map = defaultdict(lambda: {
        "papers": [],
        "paper_set": set(),
        "mcqCount": 0,
        "longCount": 0,
        "totalMarks": 0,
        "recentPapers": set(),
    })

    for p in papers:
        pid = p["id"]
        plabel = p["label"]
        for m in p["mcqs"]:
            for cname, mw in map_question_topics(m, is_long=False):
                rec = freq_map[cname]
                rec["mcqCount"] += 1
                rec["totalMarks"] += mw
                if pid not in rec["paper_set"]:
                    rec["paper_set"].add(pid)
                    rec["papers"].append(plabel)
                if pid in RECENT_PAPER_IDS:
                    rec["recentPapers"].add(pid)
        for q in p["partB"] + p["partC"]:
            for cname, mw in map_question_topics(q, is_long=True):
                rec = freq_map[cname]
                rec["longCount"] += 1
                rec["totalMarks"] += mw
                if pid not in rec["paper_set"]:
                    rec["paper_set"].add(pid)
                    rec["papers"].append(plabel)
                if pid in RECENT_PAPER_IDS:
                    rec["recentPapers"].add(pid)

    frequency_table = []
    total_papers = len(papers)
    for cname, rec in freq_map.items():
        unit, diff_tier, diff_label, roi_note = CANONICAL_META[cname]
        cnt = len(rec["paper_set"])
        recent_cnt = len(rec["recentPapers"])
        # Prediction score (0-100): paper frequency (55%) + long question recurrence (20%) + total marks weight (15%) + recent 2025-26 recurrence (10%)
        score = round(
            (cnt / total_papers) * 55
            + min(rec["longCount"] / 12.0, 1.0) * 20
            + min(rec["totalMarks"] / 120.0, 1.0) * 15
            + (recent_cnt / len(RECENT_PAPER_IDS)) * 10,
            1,
        )
        frequency_table.append({
            "topic": cname,
            "unit": unit,
            "difficulty": diff_label,
            "papers": rec["papers"],
            "count": cnt,
            "totalPapers": total_papers,
            "xOfY": f"{cnt} of {total_papers}",
            "mcqCount": rec["mcqCount"],
            "longCount": rec["longCount"],
            "totalMarks": rec["totalMarks"],
            "recentCount": recent_cnt,
            "predictionScore": score,
        })

    frequency_table.sort(key=lambda r: (-r["predictionScore"], -r["totalMarks"], r["unit"], r["topic"]))

    prediction_note = (
        "DISCLAIMER: Frequency counts (X of 11) and Prediction Scores are strictly descriptive statistics from the 11 historical "
        "21CSC201J papers (May 2023 - June 2026) and do NOT guarantee future exam questions. "
        "Score formula (0-100) = 55*(Papers/11) + 20*min(LongQs/12, 1) + 15*min(TotalMarks/120, 1) + 10*(Recent5Papers/5)."
    )

    # 6. Topic Ranking ("easy + high marks" -> "hard + low marks")
    topic_ranking_items = []
    for r in frequency_table:
        cname = r["topic"]
        unit, diff_tier, diff_label, roi_note = CANONICAL_META[cname]
        # ROI rank favors Easy (tier 1) + high marks & paper coverage, pushing Hard/low-marks down
        roi_score = round((r["predictionScore"] * 0.7 + min(r["totalMarks"], 140) * 0.25) / (1.0 + (diff_tier - 1) * 0.45), 1)
        topic_ranking_items.append((
            -roi_score,
            diff_tier,
            {
                "unit": unit,
                "topic": cname,
                "difficulty": diff_label,
                "xOfY": r["xOfY"],
                "totalMarks": r["totalMarks"],
                "roiScore": roi_score,
                "rationale": f"{diff_label} | {r['xOfY']} papers ({r['longCount']} long, {r['mcqCount']} MCQ, {r['totalMarks']}m raw). {roi_note}",
            },
        ))
    topic_ranking_items.sort(key=lambda x: (x[0], x[1]))
    topic_ranking = []
    for idx, (_, _, item) in enumerate(topic_ranking_items, 1):
        item["rank"] = idx
        topic_ranking.append(item)

    # 7. Unit Ranking (Easiest -> Hardest)
    unit_ranking = [
        {
            "rank": 1,
            "unit": 3,
            "difficulty": "Easiest + Highest ROI",
            "reason": "Purely mechanical traces (Infix->Postfix, Postfix Eval, Circular Queue modulo, Stack ops, Tower of Hanoi 2^n-1). Minimal C syntax traps.",
        },
        {
            "rank": 2,
            "unit": 1,
            "difficulty": "Easy",
            "reason": "Predictable Big-O/Omega/Theta definitions + `struct`/`malloc`/`calloc` boilerplate. High Part A + Q21 certainty (~12-27 marks).",
        },
        {
            "rank": 3,
            "unit": 2,
            "difficulty": "Easy-Medium",
            "reason": "SLL/DLL/CLL pointer relinking + Polynomial linked-list merge template + array shifts; watch NULL/head edge cases.",
        },
        {
            "rank": 4,
            "unit": 5,
            "difficulty": "Medium",
            "reason": "Dijkstra table, Prim/Kruskal MST, BFS/DFS, Topological Sort — deterministic once traced, and Dijkstra owns 6/11 Part C (15m) slots!",
        },
        {
            "rank": 5,
            "unit": 4,
            "difficulty": "Hardest (but mandatory OR + huge marks)",
            "reason": "Largest scope: Tree traversals & BST (easy), Hashing (easy-medium), AVL rotations (medium), plus tedious B-Tree/B+ Tree/RB-Tree (hard). Use OR choices wisely.",
        },
    ]

    # 8. Cumulative Reachable Marks Ladder (realistic marks reachable at each cutoff)
    cumulative_marks = [
        {
            "stage": "Hour 1-2 (Core Floor)",
            "scope": "U1 (Asymptotic + Structs/DMA) + U3 (Infix/Postfix/Eval + Circular Queue + Stack)",
            "marks": "24 / 75 floor (8 MCQ + 16 Part B; up to 39/75 when U1/U3 hits Part C)",
        },
        {
            "stage": "Hour 3 (Graph & MST Power)",
            "scope": "+ U5 (Dijkstra 15m + BFS/DFS + Prim/Kruskal + Topo Sort)",
            "marks": "51 / 75 (+4 MCQ + 8 Part B Q25 + 15 Part C)",
        },
        {
            "stage": "Hour 4-5 (O-Grade Cutoff >= 61)",
            "scope": "+ U2 (SLL/DLL/CLL + Polynomial) + U4 Core (Traversals, BST, Hashing)",
            "marks": "~65 / 75 realistic (74/75 max scope; >=61/75 O-grade = 92.5/100)",
        },
        {
            "stage": "Hour 6 (Buffer -> Stretch 70+)",
            "scope": "+ U4 AVL Rotations + B-Tree/B+ Tree basics + U2/U3 edge cases (Josephus, Deque, Hanoi)",
            "marks": "70 - 75 / 75 (95.1 - 97.8 / 100 safe O-grade cushion)",
        },
    ]

    # 9. Skip-Safety Analysis (Units 1-5 across all 11 papers)
    # Check OR coverage per unit across the 10 standard papers + Dec 2023
    skip_analysis = []
    unit_skip_details = {
        1: (
            "Mandatory Q21 (a OR b) in 10/11 papers (both sides U1, except Jul 2024 Q21a Array Shifts). Also Part C Q26 in Jun 2025 & Jun 2026. Dec 2023 lets you skip Q21 in Part B.",
            "DO NOT SKIP Unit 1: skipping loses ~4 MCQs + 8m Q21 = 12 marks immediately (drops ceiling from 75 to 63, zero margin for O grade).",
            "Keep: `ptr->member`, `malloc`/`calloc`/`realloc`/`free`, self-referential `struct`, Big-O/Omega/Theta definitions & loop counts.",
        ),
        2: (
            "Mandatory Q22 (a OR b) in 10/11 papers (both sides U2 in 9/10; Jun 2026 Q22a is Tower of Hanoi U3 OR Q22b DLL U2, and Q23b is Dynamic Records U2). Part C in Dec 23, Nov 24, Nov 25.",
            "CANNOT skip full Unit 2 safely: costs ~4 MCQs + 8m Q22 = 12 marks (unless Dec 2023 format). Inside Unit 2, you CAN skip Sparse Matrix code / Josephus proof if you master SLL/DLL/Polynomial!",
            "Keep: SLL insert/delete `O(1)` head vs `O(n)` array shift, DLL 4-pointer update, CLL `last->next == head`, Polynomial add merge, Josephus step trace.",
        ),
        3: (
            "Mandatory Q23 (a OR b) in 10/11 papers (both sides U3 in 8/10; May 2024 Q23b is AVL U4, Jun 2026 Q23b is U2 Records). Part C in Jul 23 & Jul 25 (18JA3).",
            "DO NOT SKIP Unit 3 (it's the easiest unit!). Skipping loses 4 MCQs + 8m Q23 = 12 easy marks. Inside Unit 3, OR almost always lets you pick Infix/Postfix/Eval over Deque/Priority Queue.",
            "Keep: Stack `top == MAX-1` / `-1`, Infix->Postfix & Postfix eval trace, Circular Queue `(rear+1)%size == front`, Hanoi `2^n - 1`.",
        ),
        4: (
            "Mandatory Q24 (a OR b) in 10/11 papers + Part C in 7/11 papers (Hashing/BST/AVL/B-Tree). Note Nov 2024 Q24b crossed to MST (U5) OR Q24a BST (U4).",
            "CANNOT skip full Unit 4 (costs ~4-5 MCQs + 8m Q24 = 12-13 marks + Part C option!). HOWEVER, `(a) OR (b)` reliably lets you SKIP heavy B-Tree/B+ Tree/RB-Tree long construction if you master BST + AVL + Hashing!",
            "Keep: Max nodes `2^h-1` / `2^L`, full binary tree `2n-1` nodes, Pre/In/Post traversals, BST sorted Inorder, AVL BF & LL/RR/LR/RL rotations, Linear/Quadratic probing & Chaining.",
        ),
        5: (
            "Mandatory Q25 (a OR b) in 10/11 papers + Part C in 7/11 papers (Dijkstra/MST/BFS-DFS). Nov 2024 Q25b crossed to Hashing.",
            "DO NOT SKIP Unit 5: loses ~4 MCQs + 8m Q25 + highest-frequency 15m Part C (Dijkstra) = up to 27 marks at stake!",
            "Keep: BFS (Queue, `O(V+E)`, unweighted shortest path), DFS (Stack, `O(V^2)` matrix), Kahn's Topological Sort (0 in-degree, DAG only), Kruskal (Union-Find, sorted edges), Prim (cut min edge), Dijkstra (Min-Heap, non-negative weights).",
        ),
    }
    for u in range(1, 6):
        cov, warn, mins = unit_skip_details[u]
        skip_analysis.append({
            "unit": u,
            "orCoverage": cov,
            "warning": warn,
            "minFacts": mins,
        })

    return {
        "examMath": exam_math,
        "patternSummary": pattern_summary,
        "unitSplit": unit_split,
        "orPatterns": or_patterns,
        "longQuestions": long_questions,
        "frequencyTable": frequency_table,
        "predictionFormulaNote": prediction_note,
        "topicRanking": topic_ranking,
        "unitRanking": unit_ranking,
        "cumulativeMarks": cumulative_marks,
        "skipAnalysis": skip_analysis,
    }


def main():
    papers = load_papers()
    analysis = build_analysis(papers)
    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        f.write("// Auto-generated by scripts/analyze_pyqs.py from all 11 21CSC201J PYQ papers.\n")
        f.write("window.DSA_ANALYSIS = ")
        json.dump(analysis, f, indent=2, ensure_ascii=False)
        f.write(";\n")
    print(f"Wrote {OUT_PATH}")
    print(f"Papers: {analysis['patternSummary']['totalPapers']}, MCQs: {analysis['patternSummary']['totalMcqs']}, LongQs: {analysis['patternSummary']['totalLongQuestions']}")
    print("Unit split:")
    for u in analysis["unitSplit"]:
        print(f"  U{u['unit']}: Theory={u['pureTheory']}, Numerical={u['pureNumerical']}, Mixed={u['mixed']}, Long={u['totalLong']}, MCQ={u['totalMcq']}")
    print("Top 10 frequencyTable:")
    for r in analysis["frequencyTable"][:10]:
        print(f"  U{r['unit']} {r['topic']}: {r['xOfY']} | {r['totalMarks']}m | score={r['predictionScore']}")


if __name__ == "__main__":
    main()
