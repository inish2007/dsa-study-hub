#!/usr/bin/env python3
"""
Independent verifier for 21CSC201J DSA exam prep datasets.
Validates:
  - data/papers_2023_2024.js (6 papers, 120 MCQs, Part B/C)
  - data/papers_2025_2026.js (5 papers, 100 MCQs, Part B/C, DSA_IMPORTANT_TOPICS)
  - data/analysis_data.js (DSA_ANALYSIS across 11 papers, 220 MCQs)
  - data/study_guide_data.js (DSA_STUDY_DATA timetable, step guides, formulas, flashcards)
  - Independent algorithmic recomputation of computable MCQs and worked PYQ numerical traces.
"""

import json
import math
import os
import re
import subprocess
import sys
from collections import deque
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


# ---------------------------------------------------------------------------
# Node bridge to parse window.* JS data files into Python dicts/lists
# ---------------------------------------------------------------------------

def load_js_globals(files_and_vars):
    """Evaluate browser-style `window.VAR = ...` scripts in Node and return JSON."""
    script_parts = [
        "const window = {};",
        "const globalThisWindow = window;",
        "const fs = require('fs');",
    ]
    for rel_path in files_and_vars["files"]:
        abs_path = (ROOT / rel_path).resolve()
        if not abs_path.exists():
            raise FileNotFoundError(f"Missing required data file: {rel_path}")
        script_parts.append(f"eval(fs.readFileSync({json.dumps(str(abs_path))}, 'utf8'));")
    out_obj = ", ".join(f"{v}: window.{v}" for v in files_and_vars["vars"])
    script_parts.append(f"console.log(JSON.stringify({{ {out_obj} }}));")
    proc = subprocess.run(
        ["node", "-e", "\n".join(script_parts)],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        encoding="utf-8",
    )
    if proc.returncode != 0:
        raise RuntimeError(f"Node load failed:\n{proc.stderr}\n{proc.stdout}")
    return json.loads(proc.stdout)


# ---------------------------------------------------------------------------
# Independent DSA Algorithmic Solvers (no trusting stored answers!)
# ---------------------------------------------------------------------------

def tokenize_expr(expr: str):
    """Tokenize infix/postfix/prefix arithmetic or symbolic expressions."""
    expr = expr.strip()
    if " " in expr:
        raw = [t for t in expr.split() if t]
        # Handle cases like "10+((7-5)+10)/2" that might still have operators glued
        tokens = []
        for chunk in raw:
            tokens.extend(re.findall(r"\d+|[A-Za-z_][A-Za-z0-9_]*|[+\-*/^()$]", chunk))
        return tokens
    return re.findall(r"\d+|[A-Za-z_][A-Za-z0-9_]*|[+\-*/^()$]", expr)


def infix_to_postfix(expr: str, space_sep: bool = False) -> str:
    prec = {"+": 1, "-": 1, "*": 2, "/": 2, "%": 2, "^": 3, "$": 3}
    right_assoc = {"^", "$"}
    tokens = tokenize_expr(expr)
    stack = []
    out = []
    for tok in tokens:
        if re.fullmatch(r"[A-Za-z0-9_]+", tok):
            out.append(tok)
        elif tok == "(":
            stack.append(tok)
        elif tok == ")":
            while stack and stack[-1] != "(":
                out.append(stack.pop())
            if not stack or stack[-1] != "(":
                raise ValueError(f"Mismatched parentheses in {expr!r}")
            stack.pop()
        elif tok in prec:
            while stack and stack[-1] != "(" and stack[-1] in prec:
                top = stack[-1]
                if (tok not in right_assoc and prec[top] >= prec[tok]) or (
                    tok in right_assoc and prec[top] > prec[tok]
                ):
                    out.append(stack.pop())
                else:
                    break
            stack.append(tok)
        else:
            raise ValueError(f"Unknown token {tok!r} in {expr!r}")
    while stack:
        top = stack.pop()
        if top in ("(", ")"):
            raise ValueError(f"Mismatched parentheses in {expr!r}")
        out.append(top)
    return (" " if space_sep else "").join(out)


def infix_to_prefix(expr: str, space_sep: bool = False) -> str:
    tokens = tokenize_expr(expr)
    rev = []
    for tok in reversed(tokens):
        if tok == "(":
            rev.append(")")
        elif tok == ")":
            rev.append("(")
        else:
            rev.append(tok)
    # Note: for reversed expression, standard left-assoc operators become right-assoc
    # so only pop strictly higher precedence (and equal precedence for right-assoc '^')
    prec = {"+": 1, "-": 1, "*": 2, "/": 2, "%": 2, "^": 3, "$": 3}
    stack = []
    out = []
    for tok in rev:
        if re.fullmatch(r"[A-Za-z0-9_]+", tok):
            out.append(tok)
        elif tok == "(":
            stack.append(tok)
        elif tok == ")":
            while stack and stack[-1] != "(":
                out.append(stack.pop())
            stack.pop()
        elif tok in prec:
            while stack and stack[-1] != "(" and stack[-1] in prec:
                top = stack[-1]
                if prec[top] > prec[tok] or (tok in {"^", "$"} and prec[top] == prec[tok]):
                    out.append(stack.pop())
                else:
                    break
            stack.append(tok)
    while stack:
        out.append(stack.pop())
    out.reverse()
    return (" " if space_sep else "").join(out)


def eval_postfix(expr: str):
    tokens = tokenize_expr(expr)
    st = []
    for tok in tokens:
        if re.fullmatch(r"-?\d+(?:\.\d+)?", tok):
            st.append(int(tok) if "." not in tok else float(tok))
        elif tok in {"+", "-", "*", "/", "%", "^", "$"}:
            b = st.pop()
            a = st.pop()
            if tok == "+":
                st.append(a + b)
            elif tok == "-":
                st.append(a - b)
            elif tok == "*":
                st.append(a * b)
            elif tok == "/":
                st.append(a / b if (a % b != 0) else a // b)
            elif tok == "%":
                st.append(a % b)
            elif tok in {"^", "$"}:
                st.append(a ** b)
        else:
            raise ValueError(f"Non-numeric token {tok!r} in postfix eval {expr!r}")
    if len(st) != 1:
        raise ValueError(f"Invalid postfix expression {expr!r}: stack={st}")
    return st[0]


def eval_prefix(expr: str):
    tokens = tokenize_expr(expr)
    st = []
    for tok in reversed(tokens):
        if re.fullmatch(r"-?\d+(?:\.\d+)?", tok):
            st.append(int(tok) if "." not in tok else float(tok))
        elif tok in {"+", "-", "*", "/", "%", "^", "$"}:
            a = st.pop()
            b = st.pop()
            if tok == "+":
                st.append(a + b)
            elif tok == "-":
                st.append(a - b)
            elif tok == "*":
                st.append(a * b)
            elif tok == "/":
                st.append(a / b if (a % b != 0) else a // b)
            elif tok == "%":
                st.append(a % b)
            elif tok in {"^", "$"}:
                st.append(a ** b)
        else:
            raise ValueError(f"Non-numeric token {tok!r} in prefix eval {expr!r}")
    if len(st) != 1:
        raise ValueError(f"Invalid prefix expression {expr!r}: stack={st}")
    return st[0]


def simulate_circular_queue(size, front, rear, ops, initial_arr=None):
    """Simulate circular queue with 0-based indices (front=-1, rear=-1 when empty)."""
    arr = list(initial_arr) if initial_arr is not None else [None] * size
    f, r = front, rear
    for op, val in ops:
        if op == "enq":
            if (r + 1) % size == f:
                raise OverflowError(f"Circular queue overflow on enq({val})")
            if f == -1:
                f = 0
                r = 0
            else:
                r = (r + 1) % size
            arr[r] = val
        elif op == "deq":
            if f == -1:
                raise IndexError("Circular queue underflow on deq")
            arr[f] = None
            if f == r:
                f = -1
                r = -1
            else:
                f = (f + 1) % size
        else:
            raise ValueError(f"Unknown queue op {op}")
    return f, r, arr


class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None
        self.height = 1


def node_height(n):
    return n.height if n else 0


def update_height(n):
    if n:
        n.height = 1 + max(node_height(n.left), node_height(n.right))


def balance_factor(n):
    return node_height(n.left) - node_height(n.right) if n else 0


def right_rotate(y):
    x = y.left
    T2 = x.right
    x.right = y
    y.left = T2
    update_height(y)
    update_height(x)
    return x


def left_rotate(x):
    y = x.right
    T2 = y.left
    y.left = x
    x.right = T2
    update_height(x)
    update_height(y)
    return y


def bst_insert(root, key):
    if not root:
        return TreeNode(key)
    if key < root.val:
        root.left = bst_insert(root.left, key)
    elif key > root.val:
        root.right = bst_insert(root.right, key)
    update_height(root)
    return root


def avl_insert(root, key, rotations):
    if not root:
        return TreeNode(key)
    if key < root.val:
        root.left = avl_insert(root.left, key, rotations)
    elif key > root.val:
        root.right = avl_insert(root.right, key, rotations)
    else:
        return root
    update_height(root)
    bf = balance_factor(root)
    if bf > 1 and key < root.left.val:
        rotations.append(("LL", root.val, key))
        return right_rotate(root)
    if bf < -1 and key > root.right.val:
        rotations.append(("RR", root.val, key))
        return left_rotate(root)
    if bf > 1 and key > root.left.val:
        rotations.append(("LR", root.val, key))
        root.left = left_rotate(root.left)
        return right_rotate(root)
    if bf < -1 and key < root.right.val:
        rotations.append(("RL", root.val, key))
        root.right = right_rotate(root.right)
        return left_rotate(root)
    return root


def build_bst(seq):
    r = None
    for x in seq:
        r = bst_insert(r, x)
    return r


def build_avl(seq):
    r = None
    rots = []
    for x in seq:
        r = avl_insert(r, x, rots)
    return r, rots


def preorder(n):
    return [] if not n else [n.val] + preorder(n.left) + preorder(n.right)


def inorder(n):
    return [] if not n else inorder(n.left) + [n.val] + inorder(n.right)


def postorder(n):
    return [] if not n else postorder(n.left) + postorder(n.right) + [n.val]


def levelorder(n):
    if not n:
        return []
    q = deque([n])
    res = []
    while q:
        cur = q.popleft()
        res.append(cur.val)
        if cur.left:
            q.append(cur.left)
        if cur.right:
            q.append(cur.right)
    return res


def count_nodes(n):
    return 0 if not n else 1 + count_nodes(n.left) + count_nodes(n.right)


def count_leaves(n):
    if not n:
        return 0
    if not n.left and not n.right:
        return 1
    return count_leaves(n.left) + count_leaves(n.right)


def reconstruct_pre_in(pre_seq, in_seq):
    if not pre_seq:
        return None
    root = TreeNode(pre_seq[0])
    idx = in_seq.index(pre_seq[0])
    root.left = reconstruct_pre_in(pre_seq[1:1 + idx], in_seq[:idx])
    root.right = reconstruct_pre_in(pre_seq[1 + idx:], in_seq[idx + 1:])
    update_height(root)
    return root


def reconstruct_post_in(post_seq, in_seq):
    if not post_seq:
        return None
    root = TreeNode(post_seq[-1])
    idx = in_seq.index(post_seq[-1])
    root.left = reconstruct_post_in(post_seq[:idx], in_seq[:idx])
    root.right = reconstruct_post_in(post_seq[idx:-1], in_seq[idx + 1:])
    update_height(root)
    return root


def hash_table_sim(keys, size, mode="linear", h2_fn=None):
    """Simulate hashing (linear, quadratic, double, chaining)."""
    if mode == "chaining":
        buckets = [[] for _ in range(size)]
        collisions = 0
        for k in keys:
            h = k % size
            if buckets[h]:
                collisions += 1
            buckets[h].append(k)
        return buckets, collisions
    table = [None] * size
    collisions = 0
    for k in keys:
        h1 = k % size
        step = h2_fn(k) if (mode == "double" and h2_fn) else 1
        placed = False
        for i in range(size):
            if mode == "linear":
                idx = (h1 + i) % size
            elif mode == "quadratic":
                idx = (h1 + i * i) % size
            elif mode == "double":
                idx = (h1 + i * step) % size
            else:
                raise ValueError(f"Unknown hash mode {mode}")
            if table[idx] is None:
                table[idx] = k
                placed = True
                break
            collisions += 1
        if not placed:
            raise OverflowError(f"Hash table full for key {k}")
    return table, collisions


def kruskal_mst(nodes, edges):
    parent = {u: u for u in nodes}
    rank = {u: 0 for u in nodes}

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(a, b):
        ra, rb = find(a), find(b)
        if ra == rb:
            return False
        if rank[ra] < rank[rb]:
            parent[ra] = rb
        elif rank[ra] > rank[rb]:
            parent[rb] = ra
        else:
            parent[rb] = ra
            rank[ra] += 1
        return True

    chosen = []
    total = 0
    for w, u, v in sorted((w, u, v) for (u, v, w) in edges):
        if union(u, v):
            chosen.append((u, v, w))
            total += w
    return total, chosen


def prim_mst(nodes, edges, start):
    adj = {u: [] for u in nodes}
    for u, v, w in edges:
        adj[u].append((w, v))
        adj[v].append((w, u))
    visited = {start}
    chosen = []
    total = 0
    while len(visited) < len(nodes):
        candidates = []
        for u in visited:
            for w, v in adj[u]:
                if v not in visited:
                    candidates.append((w, str(u), str(v), u, v))
        if not candidates:
            break
        candidates.sort()
        w, _, _, u, v = candidates[0]
        visited.add(v)
        chosen.append((u, v, w))
        total += w
    return total, chosen


def dijkstra_sp(nodes, edges, start, directed=False):
    adj = {u: [] for u in nodes}
    for u, v, w in edges:
        adj[u].append((v, w))
        if not directed:
            adj[v].append((u, w))
    dist = {u: math.inf for u in nodes}
    parent = {u: None for u in nodes}
    dist[start] = 0
    unvisited = set(nodes)
    while unvisited:
        u = min(unvisited, key=lambda x: (dist[x], str(x)))
        if dist[u] == math.inf:
            break
        unvisited.remove(u)
        for v, w in adj[u]:
            if v in unvisited and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                parent[v] = u
    return dist, parent


def bfs_traversal(nodes, edges, start, directed=False):
    adj = {u: [] for u in nodes}
    for u, v in edges:
        adj[u].append(v)
        if not directed:
            adj[v].append(u)
    for u in adj:
        adj[u].sort()
    vis = {start}
    q = deque([start])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            if v not in vis:
                vis.add(v)
                q.append(v)
    return order


def topo_sort_kahn(nodes, edges):
    adj = {u: [] for u in nodes}
    indeg = {u: 0 for u in nodes}
    for u, v in edges:
        adj[u].append(v)
        indeg[v] += 1
    q = sorted([u for u in nodes if indeg[u] == 0])
    order = []
    while q:
        u = q.pop(0)
        order.append(u)
        for v in sorted(adj[u]):
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
                q.sort()
    return order


# ---------------------------------------------------------------------------
# Schema & Content Validators
# ---------------------------------------------------------------------------

EXPECTED_PAPER_IDS_PART1 = ["may2023", "jul2023", "dec2023", "may2024", "jul2024", "nov2024"]
EXPECTED_PAPER_IDS_PART2 = ["jun2025", "jul2025a", "jul2025b", "nov2025", "jun2026"]

PLACEHOLDER_PATTERNS = [
    re.compile(r"\bTODO\b", re.I),
    re.compile(r"\bTBD\b", re.I),
    re.compile(r"lorem ipsum", re.I),
    re.compile(r"placeholder", re.I),
]


def check_no_placeholder(text, ctx, errors):
    if not isinstance(text, str):
        return
    for pat in PLACEHOLDER_PATTERNS:
        if pat.search(text):
            errors.append(f"{ctx}: contains placeholder pattern {pat.pattern!r}")


def validate_papers(part1, part2, errors):
    all_papers = []
    p1_ids = [p.get("id") for p in part1]
    p2_ids = [p.get("id") for p in part2]
    if p1_ids != EXPECTED_PAPER_IDS_PART1:
        errors.append(f"papers_2023_2024.js: expected paper IDs {EXPECTED_PAPER_IDS_PART1}, got {p1_ids}")
    if p2_ids != EXPECTED_PAPER_IDS_PART2:
        errors.append(f"papers_2025_2026.js: expected paper IDs {EXPECTED_PAPER_IDS_PART2}, got {p2_ids}")

    all_papers.extend(("data/papers_2023_2024.js", p) for p in part1)
    all_papers.extend(("data/papers_2025_2026.js", p) for p in part2)

    if len(all_papers) != 11:
        errors.append(f"Expected 11 total papers, found {len(all_papers)}")

    total_mcqs = 0
    seen_mcq_ids = set()
    seen_long_ids = set()

    for fname, paper in all_papers:
        pid = paper.get("id", "<missing>")
        for field in ("id", "label", "code", "sourceFile", "pattern"):
            if not str(paper.get(field, "")).strip():
                errors.append(f"{fname} [{pid}]: missing or empty field '{field}'")

        mcqs = paper.get("mcqs") or []
        if len(mcqs) != 20:
            errors.append(f"{fname} [{pid}]: expected 20 MCQs, got {len(mcqs)}")
        total_mcqs += len(mcqs)

        for idx, m in enumerate(mcqs, start=1):
            mid = m.get("id") or f"{pid}-q{idx}"
            if mid in seen_mcq_ids:
                errors.append(f"{fname} [{mid}]: duplicate MCQ id")
            seen_mcq_ids.add(mid)

            unit = m.get("unit")
            if unit not in (1, 2, 3, 4, 5):
                errors.append(f"{fname} [{mid}]: invalid unit {unit!r} (must be 1..5)")
            ans = m.get("answer")
            if ans not in ("A", "B", "C", "D"):
                errors.append(f"{fname} [{mid}]: invalid answer {ans!r} (must be A..D)")
            opts = m.get("options") or {}
            for opt_k in ("A", "B", "C", "D"):
                val = opts.get(opt_k)
                if val is None or not str(val).strip():
                    errors.append(f"{fname} [{mid}]: empty option {opt_k}")
            if not str(m.get("question", "")).strip():
                errors.append(f"{fname} [{mid}]: empty question")
            if not str(m.get("why", "")).strip():
                errors.append(f"{fname} [{mid}]: empty why")
            if not str(m.get("topic", "")).strip():
                errors.append(f"{fname} [{mid}]: empty topic")
            svg = m.get("diagramSvg")
            if svg:
                if "<svg" not in svg or "</svg>" not in svg or "viewBox" not in svg:
                    errors.append(f"{fname} [{mid}]: malformed diagramSvg (missing <svg>, </svg>, or viewBox)")
            check_no_placeholder(m.get("question", ""), f"{fname} [{mid}].question", errors)
            check_no_placeholder(m.get("why", ""), f"{fname} [{mid}].why", errors)

        partB = paper.get("partB") or []
        partC = paper.get("partC") or []
        if len(partB) < 6:
            errors.append(f"{fname} [{pid}]: suspiciously few partB items ({len(partB)})")
        if len(partC) < 2:
            errors.append(f"{fname} [{pid}]: expected >= 2 partC items, got {len(partC)}")

        for sec_name, items in (("partB", partB), ("partC", partC)):
            for q in items:
                qid = q.get("id") or f"{pid}-{sec_name}"
                if qid in seen_long_ids:
                    errors.append(f"{fname} [{qid}]: duplicate long question id")
                seen_long_ids.add(qid)
                if q.get("unit") not in (1, 2, 3, 4, 5):
                    errors.append(f"{fname} [{qid}]: invalid unit {q.get('unit')!r}")
                if not str(q.get("question", "")).strip():
                    errors.append(f"{fname} [{qid}]: empty question")
                if not str(q.get("topic", "")).strip():
                    errors.append(f"{fname} [{qid}]: empty topic")
                outline = q.get("outline")
                if not isinstance(outline, list) or len(outline) == 0 or not all(str(x).strip() for x in outline):
                    errors.append(f"{fname} [{qid}]: outline must be a non-empty list of non-empty strings")
                svg = q.get("diagramSvg")
                if svg:
                    if "<svg" not in svg or "</svg>" not in svg or "viewBox" not in svg:
                        errors.append(f"{fname} [{qid}]: malformed diagramSvg")
                check_no_placeholder(q.get("question", ""), f"{fname} [{qid}].question", errors)

    if total_mcqs != 220:
        errors.append(f"Expected 220 total MCQs across 11 papers, found {total_mcqs}")

    return all_papers


def validate_important_topics(imp, errors):
    if not isinstance(imp, dict):
        errors.append("papers_2025_2026.js: DSA_IMPORTANT_TOPICS missing or not an object")
        return
    for uk in ("unit1", "unit2", "unit3", "unit4", "unit5"):
        arr = imp.get(uk)
        if not isinstance(arr, list) or len(arr) == 0:
            errors.append(f"papers_2025_2026.js: DSA_IMPORTANT_TOPICS.{uk} missing or empty")


def validate_analysis(analysis, all_papers, errors):
    if not isinstance(analysis, dict):
        errors.append("analysis_data.js: DSA_ANALYSIS missing or not an object")
        return
    required_keys = [
        "examMath",
        "patternSummary",
        "unitSplit",
        "orPatterns",
        "longQuestions",
        "frequencyTable",
        "predictionFormulaNote",
        "topicRanking",
        "unitRanking",
        "cumulativeMarks",
        "skipAnalysis",
    ]
    for k in required_keys:
        if k not in analysis or analysis[k] in (None, "", [], {}):
            errors.append(f"analysis_data.js: missing or empty DSA_ANALYSIS.{k}")

    # Check examMath numbers: 57.80 + (ext/75)*40
    # 61/75 -> 90.3333..., 65/75 -> 92.4666..., 70/75 -> 95.1333...
    math_str = json.dumps(analysis.get("examMath", {}))
    for expected in ("57.8", "61", "90.33", "65", "92.47", "70", "95.13"):
        if expected not in math_str:
            errors.append(f"analysis_data.js: examMath missing expected value {expected}")

    # Check total longQuestions count matches sum of partB + partC across 11 papers
    expected_long_count = sum(len(p.get("partB") or []) + len(p.get("partC") or []) for _, p in all_papers)
    long_qs = analysis.get("longQuestions")
    if isinstance(long_qs, list) and len(long_qs) != expected_long_count:
        errors.append(
            f"analysis_data.js: longQuestions has {len(long_qs)} items, expected {expected_long_count} matching papers"
        )

    # Check prediction disclaimer exists
    note = str(analysis.get("predictionFormulaNote", ""))
    if not any(w in note.lower() for w in ("not guaranteed", "historical", "guarantee", "probability")):
        errors.append("analysis_data.js: predictionFormulaNote must explain historical basis / non-guarantee disclaimer")


def validate_study_guide(study, errors):
    if not isinstance(study, dict):
        errors.append("study_guide_data.js: DSA_STUDY_DATA missing or not an object")
        return
    # Verify non-empty core sections exist (exact keys checked flexibly + minimum counts)
    serialized = json.dumps(study)
    if len(serialized) < 5000:
        errors.append("study_guide_data.js: DSA_STUDY_DATA appears incomplete/too small")
    # Check Casio fx-991MS guide presence
    if "991MS" not in serialized and "991ms" not in serialized.lower():
        errors.append("study_guide_data.js: missing Casio fx-991MS checking guide")
    # Check flashcards count >= 35
    flashcards = study.get("flashcards")
    if not isinstance(flashcards, list) or len(flashcards) < 35:
        cnt = len(flashcards) if isinstance(flashcards, list) else 0
        errors.append(f"study_guide_data.js: expected >= 35 flashcards, got {cnt}")


# ---------------------------------------------------------------------------
# Independent Algorithmic Re-computation Hooks (populated & executed)
# ---------------------------------------------------------------------------

def verify_computable_mcqs_and_traces(all_papers, study_data, errors):
    """
    Recompute core algorithmic results independently in Python and assert
    against paper MCQs and worked PYQ traces.
    """
    mcq_by_id = {}
    for _, p in all_papers:
        for m in p.get("mcqs", []):
            mcq_by_id[m.get("id")] = m

    # Baseline sanity checks + worked PYQ numerical traces & computable MCQs
    assert eval_postfix("5 5 + 60 6 / * 10 -") == 90
    assert eval_postfix("10 7 5 - 10 + 2 / +") == 16
    assert eval_postfix("12 3 14 * + 5 16 * - 7 +") == -19
    assert eval_postfix("8 2 3 ^ / 2 3 * + 5 1 * -") == 2
    assert infix_to_postfix("(A+B)*(C+D)") == "AB+CD+*"
    assert infix_to_postfix("A+B*C-(D*E)+F") == "ABC*+DE*-F+"
    assert infix_to_postfix("A+(B*C-(D/E^F)*G)*H") == "ABC*DEF^/G*-H*+"
    assert infix_to_postfix("A+B/C*(D+E)-F") == "ABC/DE+*+F-"
    assert infix_to_postfix("(A+B)*(C*D-E)*F/G") == "AB+CD*E-*F*G/"
    assert infix_to_postfix("D+(E*F^G)") == "DEFG^*+"
    assert infix_to_prefix("A-B/(C*D^E)") == "-A/B*C^DE"

    # Circular queue traces
    f, r, _ = simulate_circular_queue(
        5, -1, -1,
        [("enq", 1), ("enq", 2), ("enq", 3), ("deq", None), ("enq", 4), ("enq", 5), ("deq", None), ("enq", 6)],
    )
    assert (f, r) == (2, 0), f"Jun 2026 Q12 CQueue expected (2,0), got {(f, r)}"

    # Tree reconstruction & AVL / BST traces
    rec = reconstruct_pre_in(list("ABDECF"), list("DBEAFC"))
    assert "".join(postorder(rec)) == "DEBFCA"
    bst_pre = [35, 13, 7, 8, 26, 70, 40, 75]
    bst_r = build_bst(bst_pre)
    assert postorder(bst_r) == [8, 7, 26, 13, 40, 75, 70, 35]
    avl_11, rots_11 = build_avl([11, 22, 33, 44, 55, 66, 77, 88])
    assert avl_11.val == 44 and len(rots_11) == 4 and all(rt[0] == "RR" for rt in rots_11)
    avl_63, rots_63 = build_avl([63, 9, 19, 27, 18, 108, 99, 81])
    assert [rt[0] for rt in rots_63] == ["LR", "LL"]

    # Hashing traces
    ht_nov25, _ = hash_table_sim([13, 1, 6, 11, 10], 5, "linear")
    assert ht_nov25 == [10, 1, 6, 13, 11]
    ht_may23_dbl, _ = hash_table_sim([5, 28, 19, 15, 20, 33, 12, 17, 10], 9, "double", lambda k: 7 - (k % 7))
    assert ht_may23_dbl == [17, 28, 20, 19, 10, 5, 15, 12, 33]
    ht_may24_quad, _ = hash_table_sim([4371, 1323, 6173, 4199, 4344, 9679, 1989], 10, "quadratic")
    assert ht_may24_quad == [9679, 4371, None, 1323, 6173, 4344, None, None, 1989, 4199]
    ht_dec23, _ = hash_table_sim([69, 8, 39, 48, 15, 77, 19], 10, "linear")
    assert ht_dec23 == [39, 48, 19, None, None, 15, None, 77, 8, 69]

    # Graph MST & Dijkstra traces
    w_nov24, _ = kruskal_mst(
        list("abcdefghi"),
        [
            ("a", "b", 1), ("a", "c", 6), ("a", "d", 5), ("b", "c", 6),
            ("c", "e", 7), ("c", "f", 3), ("d", "f", 2), ("d", "g", 10),
            ("e", "h", 12), ("f", "h", 8), ("g", "h", 7), ("g", "i", 3), ("h", "i", 8),
        ],
    )
    assert w_nov24 == 36
    w_may24, _ = kruskal_mst([1, 2, 3, 4, 5], [(1, 2, 7), (1, 3, 5), (2, 3, 1), (2, 4, 2), (2, 5, 1), (3, 4, 3), (4, 5, 5)])
    assert w_may24 == 9
    w_jul25, _ = prim_mst([1, 2, 3, 4, 5], [(1, 2, 7), (1, 3, 5), (2, 3, 1), (2, 4, 6), (2, 5, 1), (3, 4, 3), (4, 5, 5)], 1)
    assert w_jul25 == 10
    d_dec23, _ = dijkstra_sp(
        list("ABCDEF"),
        [("A", "B", 2), ("A", "D", 8), ("B", "D", 5), ("B", "E", 6), ("D", "E", 3), ("D", "F", 2), ("E", "F", 1), ("E", "C", 9), ("F", "C", 3)],
        "A",
    )
    assert d_dec23 == {"A": 0, "B": 2, "D": 7, "E": 8, "F": 9, "C": 12}
    d_may23, _ = dijkstra_sp(
        list("ABCDE"),
        [("A", "B", 3), ("B", "C", 6), ("B", "D", 1), ("B", "E", 5), ("D", "E", 1), ("C", "E", 6)],
        "A",
    )
    assert d_may23 == {"A": 0, "B": 3, "D": 4, "E": 5, "C": 9}
    d_nov25, _ = dijkstra_sp(
        [str(i) for i in range(9)],
        [
            ("0", "1", 4), ("0", "7", 8), ("1", "2", 8), ("1", "7", 11), ("2", "3", 7),
            ("2", "8", 2), ("2", "5", 4), ("3", "4", 9), ("3", "5", 14), ("4", "5", 10),
            ("5", "6", 2), ("6", "7", 1), ("6", "8", 6), ("7", "8", 7),
        ],
        "0",
    )
    assert d_nov25 == {"0": 0, "1": 4, "2": 12, "3": 19, "4": 21, "5": 11, "6": 9, "7": 8, "8": 14}

    # Verify key worked PYQ traces in study_guide_data.js
    sg_by_id = {s.get("id"): s for s in (study_data.get("stepGuide") or [])}
    tt_pyqs = {q.get("id"): q for b in (study_data.get("timetable") or []) for q in (b.get("practicePyqs") or [])}
    trace_checks = [
        ("sg-infix-eval", "A B C * + D E * - F +", lambda txt: "A B C * + D E * - F +" in txt or "ABC*+DE*-F+" in txt.replace(" ", "")),
        ("sg-queue", "front=2, rear=0", lambda txt: "front=2, rear=0" in txt),
        ("sg-tree-trav", "D E B F C A", lambda txt: "D E B F C A" in txt or "DEBFCA" in txt.replace(" ", "")),
        ("sg-hashing", "[10, 1, 6, 13, 11]", lambda txt: "[10, 1, 6, 13, 11]" in txt),
        ("sg-mst-dijkstra", "12", lambda txt: "12" in txt),
    ]
    for sg_id, expected_desc, pred in trace_checks:
        we = (sg_by_id.get(sg_id) or {}).get("workedExample") or {}
        joined = json.dumps(we)
        if not pred(joined):
            errors.append(f"study_guide_data.js [{sg_id}]: workedExample missing expected trace {expected_desc!r}")

    pyq_trace_checks = [
        ("pyq-b3-2", "front=2, rear=0", lambda txt: "front=2" in txt.replace(" ", "") and "rear=0" in txt.replace(" ", "")),
        ("pyq-b4-1", "[10, 1, 6, 13, 11]", lambda txt: "[10, 1, 6, 13, 11]" in txt),
        ("pyq-b4-2", "D E B F C A", lambda txt: "D E B F C A" in txt),
        ("pyq-b5-1", "4(21)", lambda txt: "4(21)" in txt and "8(14)" in txt),
        ("pyq-b5-2", "12", lambda txt: "12" in txt),
    ]
    for qid, expected_desc, pred in pyq_trace_checks:
        ans_txt = str((tt_pyqs.get(qid) or {}).get("answer", ""))
        if not pred(ans_txt):
            errors.append(f"study_guide_data.js [{qid}]: practicePyq answer missing expected trace {expected_desc!r}")

    # Verify explicit computable MCQs across ALL 11 papers (Part 1 & Part 2)
    explicit_mcq_checks = {
        # Part 1 (2023-2024)
        "may2023-q10": lambda ans, opts: opts.get(ans, "").replace(" ", "") == infix_to_prefix("A-B/(C*D^E)"),
        "may2023-q15": lambda ans, opts: opts.get(ans, "").replace(" ", "") == "ABDHIECFGJK",
        "may2023-q18": lambda ans, opts: opts.get(ans, "").strip() == "10",
        "jul2023-q10": lambda ans, opts: opts.get(ans, "").strip() == str(eval_postfix("5 5 + 60 6 / * 10 -")),
        "jul2023-q13": lambda ans, opts: opts.get(ans, "").strip() == "69",
        "dec2023-q9": lambda ans, opts: opts.get(ans, "").replace(" ", "") == "40,40,30,30,40",
        "dec2023-q11": lambda ans, opts: opts.get(ans, "").strip() == str((9 + 1) % 10),
        "dec2023-q15": lambda ans, opts: opts.get(ans, "").replace(" ", "") == "SWTQXUVRP",
        "may2024-q2": lambda ans, opts: opts.get(ans, "").strip() == "50",
        "may2024-q10": lambda ans, opts: opts.get(ans, "").replace(" ", "") == infix_to_postfix("(A+B)*(C*D-E)*F/G"),
        "may2024-q13": lambda ans, opts: opts.get(ans, "").replace(" ", "") == "ABDHIECFGJK",
        "may2024-q15": lambda ans, opts: [int(x.strip()) for x in opts.get(ans, "").split(",")] == postorder(build_bst([35, 13, 7, 8, 26, 70, 40, 75])),
        "may2024-q17": lambda ans, opts: opts.get(ans, "").strip() == "10",
        "may2024-q18": lambda ans, opts: opts.get(ans, "").strip() == "ABFEDC",
        "may2024-q20": lambda ans, opts: opts.get(ans, "").strip() == str(kruskal_mst(list("abcdef"), [("a","c",2),("a","b",6),("b","f",2),("c","f",4),("c","d",7),("d","f",4),("d","e",7),("f","e",10)])[0]),
        "jul2024-q10": lambda ans, opts: opts.get(ans, "").replace(" ", "") == infix_to_prefix("A-B/(C*D^E)"),
        "jul2024-q15": lambda ans, opts: opts.get(ans, "").replace(" ", "") == "SWTQXUVRP",
        "jul2024-q18": lambda ans, opts: opts.get(ans, "").replace(" ", "") == "".join(bfs_traversal(list("ABCDEF"), [("A","B"),("B","C"),("A","D"),("D","E"),("D","F")], "A", directed=True)),
        "jul2024-q19": lambda ans, opts: "(a-d)" in opts.get(ans, "") and "(d-c)" in opts.get(ans, "") and "(d-b)" in opts.get(ans, "") and "(d-e)" in opts.get(ans, ""),
        "nov2024-q2": lambda ans, opts: opts.get(ans, "").strip() == "4",
        "nov2024-q10": lambda ans, opts: opts.get(ans, "").strip() == "Divya",
        "nov2024-q12": lambda ans, opts: opts.get(ans, "").replace(" ", "") == infix_to_postfix("D+(E*F^G)"),
        "nov2024-q13": lambda ans, opts: opts.get(ans, "").replace(" ", "") == "4->2->5->1->3->6",
        "nov2024-q14": lambda ans, opts: opts.get(ans, "").strip() == str(4 ** (3 + 1) - 1),
        # Part 2 (2025-2026)
        "jun2025-q10": lambda ans, opts: opts.get(ans, "").replace(" ", "") == infix_to_postfix("(A+B)*(C+D)"),
        "jun2025-q11": lambda ans, opts: opts.get(ans, "").strip() == str(2 ** 4 - 1),
        "jul2025a-q3": lambda ans, opts: "3, 0 and 1" in opts.get(ans, ""),
        "jul2025a-q4": lambda ans, opts: opts.get(ans, "").replace(" ", "") == "10,8,7,3,2,1,5",
        "jul2025a-q8": lambda ans, opts: "6, 1" in opts.get(ans, ""),
        "jul2025a-q9": lambda ans, opts: opts.get(ans, "").strip() == "3",
        "jul2025a-q15": lambda ans, opts: opts.get(ans, "").replace(" ", "") == "SWTQXUVRP",
        "jul2025b-q6": lambda ans, opts: opts.get(ans, "").strip() == "6 and 2",
        "jul2025b-q7": lambda ans, opts: "3, 6, 2, 7, 5, 1" in opts.get(ans, ""),
        "jul2025b-q10": lambda ans, opts: opts.get(ans, "").replace(" ", "") == infix_to_postfix("(A+B)*(C*D-E)*F/G"),
        "nov2025-q10": lambda ans, opts: opts.get(ans, "").replace(" ", "") == infix_to_prefix("A-B/(C*D^E)"),
        "nov2025-q15": lambda ans, opts: opts.get(ans, "").strip() == "3",
        "nov2025-q17": lambda ans, opts: opts.get(ans, "").strip() == "BE",
        "jun2026-q11": lambda ans, opts: "[1, 2, 3, 5, 6]" in opts.get(ans, ""),
        "jun2026-q12": lambda ans, opts: "Front = 2" in opts.get(ans, "") and "Rear = 0" in opts.get(ans, ""),
        "jun2026-q13": lambda ans, opts: opts.get(ans, "").strip() == str(2 ** 5 - 1),
        "jun2026-q16": lambda ans, opts: opts.get(ans, "").replace(" ", "") == "".join(postorder(reconstruct_pre_in(list("ABDECF"), list("DBEAFC")))),
    }

    verified_auto = 0
    for mid, chk in explicit_mcq_checks.items():
        if mid in mcq_by_id:
            m = mcq_by_id[mid]
            if not chk(m.get("answer"), m.get("options", {})):
                errors.append(f"MCQ {mid}: failed independent algorithmic check (stored {m.get('answer')}={m.get('options', {}).get(m.get('answer'))!r})")
            else:
                verified_auto += 1

    # Auto-detect and independently verify infix->postfix/prefix and evaluation MCQs
    for mid, m in mcq_by_id.items():
        q = m.get("question", "")
        ans = m.get("answer")
        opts = m.get("options", {})
        ans_text = str(opts.get(ans, "")).strip()

        # Check explicit numeric postfix eval questions asking for final value
        if re.search(r"postfix", q, re.I) and re.search(r"(evaluate|value|result)", q, re.I) and not re.search(r"top two elements", q, re.I):
            # Look for quoted or backticked or standalone expression
            m_expr = re.search(r"[:`\"']\s*([0-9+\-*/^%\s]{5,})\s*[`\"'?]?", q)
            if m_expr:
                candidate = m_expr.group(1).strip()
                if " " in candidate and re.search(r"\d", candidate):
                    try:
                        val = eval_postfix(candidate)
                        if str(int(val)) not in ans_text and str(val) not in ans_text:
                            errors.append(
                                f"MCQ {mid}: postfix eval {candidate!r} -> {val}, stored answer {ans}={ans_text!r}"
                            )
                        else:
                            verified_auto += 1
                    except Exception:
                        pass

    return verified_auto


def main():
    errors = []
    try:
        data = load_js_globals({
            "files": [
                "data/papers_2023_2024.js",
                "data/papers_2025_2026.js",
                "data/analysis_data.js",
                "data/study_guide_data.js",
            ],
            "vars": [
                "DSA_PAPERS_PART1",
                "DSA_PAPERS_PART2",
                "DSA_IMPORTANT_TOPICS",
                "DSA_ANALYSIS",
                "DSA_STUDY_DATA",
            ],
        })
    except Exception as exc:
        print(f"[FAIL] Load error: {exc}")
        sys.exit(1)

    part1 = data.get("DSA_PAPERS_PART1") or []
    part2 = data.get("DSA_PAPERS_PART2") or []
    imp = data.get("DSA_IMPORTANT_TOPICS")
    analysis = data.get("DSA_ANALYSIS")
    study = data.get("DSA_STUDY_DATA")

    all_papers = validate_papers(part1, part2, errors)
    validate_important_topics(imp, errors)
    validate_analysis(analysis, all_papers, errors)
    validate_study_guide(study, errors)
    verified_auto = verify_computable_mcqs_and_traces(all_papers, study, errors)

    if errors:
        print(f"[FAIL] verify_all.py found {len(errors)} error(s):")
        for e in errors:
            print(f"  - {e}")
        sys.exit(1)

    total_mcqs = sum(len(p.get("mcqs", [])) for _, p in all_papers)
    print(f"[PASS] verify_all.py: {len(all_papers)} papers, {total_mcqs} MCQs, analysis & study guide verified (auto-checked {verified_auto} computable expressions).")


if __name__ == "__main__":
    main()
