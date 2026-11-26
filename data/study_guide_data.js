/* 21CSC201J Data Structures and Algorithms - Study Guide Data */
window.DSA_STUDY_DATA = {
  meta: {
    courseCode: "21CSC201J",
    courseTitle: "Data Structures and Algorithms",
    examDate: "2026-11-27",
    internal: 57.80,
    internalMax: 60,
    externalMax: 75,
    externalScaled: 40,
    targets: [
      { label: "Minimum for O Grade (90+)", external: 61, total: 90.33 },
      { label: "Safe O-Grade Target", external: 65, total: 92.47 },
      { label: "Top Band Stretch Target", external: 70, total: 95.13 }
    ]
  },

  liveSprint: {
    updatedAt: "2026-11-27 03:16 IST (Morning Plan)",
    completedTopics: [
      "Unit 5: Dijkstra's Shortest Path, Prim's MST, Kruskal's MST",
      "Unit 4: Binary Tree Traversals & Properties, AVL Tree & Rotations"
    ],
    remainingOrder: [
      {
        step: "03:20 - 04:05 (45m) | Unit 2: Linked Lists & Polynomial LL",
        focus: "SLL insert/delete, DLL 4-pointer update, CLL `tail->next == head`, and `add_polynomials` 3-case merge + tail copy."
      },
      {
        step: "04:05 - 04:50 (45m) | Unit 3: Linked Stack/Queue + Infix->Postfix",
        focus: "Reuse SLL for Linked Stack (`top`) & Linked Queue (`front`/`rear`), trace 2 Infix->Postfix + 1 Eval in Visual Lab, check Circular Queue `(rear+1)%size == front`."
      },
      {
        step: "04:50 - 05:30 (40m) | Unit 1: Theory & C Boilerplate",
        focus: "`malloc`/`calloc`/`realloc`/`free` + 2D matrix DMA, `ptr->member`, self-referential `struct`, Big-O/Omega/Theta definitions + loop counts."
      },
      {
        step: "05:30 - 05:50 (20m) | Quick Bonus: Hashing & BFS/DFS/Topo",
        focus: "`k mod m` (Linear/Quadratic/Double probing) + BFS Queue, DFS Stack, Kahn's 0-indegree Topological Sort."
      },
      {
        step: "05:50 - 07:30 (1h 40m) | Power Rest & Get Ready",
        focus: "Short sleep/rest + breakfast so your trace accuracy stays sharp for the 40-min Part A OMR."
      },
      {
        step: "07:30 - 08:15 (45m) | Final Morning Recall",
        focus: "Formula Sheet blur self-test + Top 16 Exam Traps + 20-MCQ speed drill (no new topics)."
      }
    ]
  },

  timetable: [
    {
      id: "plan-b1",
      unit: 1,
      timeRange: "0:00 - 1:00",
      durationMin: 60,
      title: "Unit 1: Pointers, Structs, DMA & Asymptotic Complexity",
      marksAtStake: "12 to 27 marks (4 MCQs + Q21 8m + occasional Part C 15m)",
      whyMatters: "Q21 (a OR b) in every standard paper tests either asymptotic complexity / loop analysis or dynamic memory allocation (malloc/calloc/realloc/free, 2D matrix, struct pointers). Easy, predictable marks.",
      howToStudy: [
        "Memorize exact syntax of malloc, calloc, realloc, free, and 2D matrix double-pointer allocation.",
        "Drill structure pointer arrow access (ptr->member vs (*ptr).member) and self-referential struct syntax.",
        "Practice formal Big-O, Big-Omega, and Big-Theta definitions plus nested loop counting tables.",
        "Solve the 4 Unit-1 MCQs from 2-3 recent papers to lock C pointer precedence traps (ptr++ vs (*ptr)++)."
      ],
      expectedQuestions: [
        "Explain Big-O, Omega, and Theta notations with graph + formal inequalities, OR analyze nested loop time/space complexity (8m/15m).",
        "Dynamic memory allocation functions with C code for 1D/2D matrix multiplication or struct inventory management (8m).",
        "Self-referential structure definition and pointer arithmetic MCQs (4 x 1m)."
      ],
      practicePyqs: [
        {
          id: "pyq-b1-1",
          ref: "June 2026 Q21(b) (8M)",
          question: "Analyze the time and space complexity of: i = 1; sum = 0; while (i <= n) { j = 1; while (j <= n) { sum = sum + i; j = j + 1; } i = i + 1; }",
          answer: "Outer loop runs $n$ times ($i = 1 \\dots n$). For each $i$, inner loop resets $j=1$ and runs $n$ times ($j = 1 \\dots n$). Total statement executions = $n \\times n = n^2$ iterations, plus constant work $O(1)$ per step, giving Time Complexity = $\\Theta(n^2)$ / $O(n^2)$. Only scalar variables `i`, `j`, `sum`, `n` are allocated, so Auxiliary Space = $O(1)$."
        },
        {
          id: "pyq-b1-2",
          ref: "Dec 2023 Q21 (10M)",
          question: "Find the tight bound for $f(n) = 2n^3 + 3n + 6$ with $g(n) = n^3$, and prove $10n^3 + 20n \\neq O(n^2)$.",
          answer: "For $n \\ge 1$: $2n^3 \\le 2n^3 + 3n + 6 \\le 2n^3 + 3n^3 + 6n^3 = 11n^3$. Choosing $c_1 = 2$, $c_2 = 11$, $n_0 = 1$ proves $f(n) = \\Theta(n^3)$. For contradiction, suppose $10n^3 + 20n \\le c n^2$ for all $n \\ge n_0$. Dividing by $n^2$ gives $10n + 20/n \\le c$, which fails whenever $n > c/10$ (impossible for any fixed constant $c$). Hence $10n^3 + 20n \\neq O(n^2)$."
        }
      ],
      subtasks: [
        { id: "sub-b1-1", label: "Write & trace malloc / calloc / realloc / free + 2D matrix C snippet" },
        { id: "sub-b1-2", label: "Memorize Big-O / Omega / Theta definitions and loop complexity table" },
        { id: "sub-b1-3", label: "Complete 15 Unit-1 MCQs in the All MCQs tab" }
      ]
    },
    {
      id: "plan-b2",
      unit: 2,
      timeRange: "1:00 - 2:15",
      durationMin: 75,
      title: "Unit 2: Arrays, SLL, DLL, CLL, Josephus & Polynomial LL",
      marksAtStake: "12 to 27 marks (4 MCQs + Q22 8m + frequent Part C 15m)",
      whyMatters: "Linked list pointer manipulation (SLL insert/delete, DLL 4-pointer updates) and Polynomial addition using linked lists are among the highest-frequency Part B/C topics across all 11 papers.",
      howToStudy: [
        "Draw box-and-pointer diagrams before memorizing SLL insert (beginning/middle/end) and delete pseudocode.",
        "Practice DLL node insertion/deletion updating exact 4 links (`newNode->prev`, `newNode->next`, `temp->next->prev`, `temp->next`).",
        "Master the 3-way pointer comparison loop in `add_polynomials(polyA, polyB)` (`expA > expB`, `expA < expB`, `expA == expB` + remaining tail copy).",
        "Review Circular Linked List tail->next == head rule, Josephus elimination formula, and Sparse Matrix 3-tuple format `(row, col, value)`."
      ],
      expectedQuestions: [
        "Define polynomial node (`coeff`, `exp`, `next`) and write `add_polynomials(polyA, polyB)` handling unequal exponents (8m or 15m).",
        "Compare SLL vs DLL vs CLL or implement DLL insert/delete at given position with diagrams (8m).",
        "Explain Josephus problem using CLL, or array shift insertion/deletion with complexity (8m or 15m)."
      ],
      practicePyqs: [
        {
          id: "pyq-b2-1",
          ref: "Nov 2025 Q26 (15M)",
          question: "Outline how `add_polynomials(polyA, polyB)` handles terms whose exponents are missing in the other polynomial.",
          answer: "Maintain pointers `p = polyA`, `q = polyB`. While both are non-NULL: if `p->exp > q->exp`, copy `(p->coeff, p->exp)` to result and advance `p`; if `q->exp > p->exp`, copy `(q->coeff, q->exp)` and advance `q`; if equal, insert `(p->coeff + q->coeff, p->exp)` if non-zero and advance both. Once either list ends, run two trailing `while` loops to copy all remaining unmatched nodes from whichever list is still non-NULL in $O(m+n)$ time."
        },
        {
          id: "pyq-b2-2",
          ref: "Dec 2023 Q27 (15M)",
          question: "Given contiguous list `[22, 32, 44, 51, 65, 71, 80]`, delete `44` and then insert `92` at the 4th position. Show state and pseudocode.",
          answer: "Step 1 (Delete `44` at index 2 / 3rd position): shift elements from index 3..6 left by 1 -> `[22, 32, 51, 65, 71, 80]` (`size = 6`). Step 2 (Insert `92` at 4th position, 0-based index `3`): shift elements from index 5 down to 3 right by 1, assign `arr[3] = 92` -> `[22, 32, 51, 92, 65, 71, 80]` (`size = 7`)."
        }
      ],
      subtasks: [
        { id: "sub-b2-1", label: "Trace SLL & DLL insert/delete pointer updates by hand" },
        { id: "sub-b2-2", label: "Write `add_polynomials` 3-case loop + tail-copy logic" },
        { id: "sub-b2-3", label: "Review Josephus CLL & Sparse Matrix 3-tuple table" }
      ]
    },
    {
      id: "plan-b3",
      unit: 3,
      timeRange: "2:15 - 3:15",
      durationMin: 60,
      title: "Unit 3: Stack, Infix-Postfix-Eval, Tower of Hanoi & Circular Queue",
      marksAtStake: "12 to 16 marks (4 MCQs + Q23 8m)",
      whyMatters: "Infix-to-Postfix traces, Postfix evaluations, and Circular Queue `(rear + 1) % size` arithmetic appear almost every single semester and are 100% deterministic numerical marks.",
      howToStudy: [
        "Memorize operator precedence (`^` highest & right-associative > `* / %` left-associative > `+ -` left-associative).",
        "Trace at least 3 infix->postfix tables (`Symbol | Stack | Postfix Output`) and verify in the Visual Lab.",
        "Memorize circular queue conditions: empty `front == -1`, full `(rear + 1) % size == front`, single-element dequeue resets `front = rear = -1`.",
        "Review balanced parentheses algorithm, Tower of Hanoi ($2^n - 1$ moves), and Priority Queue / Deque definitions."
      ],
      expectedQuestions: [
        "Algorithm + tabular trace converting an Infix expression to Postfix (8m).",
        "Circular Queue vs Linear Queue operations & full/empty trace, OR Priority Queue using LL (8m).",
        "Stack push/pop sequence, prefix/postfix MCQ, and circular queue final front/rear MCQ (4 x 1m)."
      ],
      practicePyqs: [
        {
          id: "pyq-b3-1",
          ref: "Nov 2025 Q23(b) (8M)",
          question: "Trace infix-to-postfix conversion for `A + B * C - (D * E) + F`.",
          answer: "Postfix output = `A B C * + D E * - F +`. Key pop moments: `*` pops before `-` (higher precedence), `+` pops before `-` (equal left-assoc), `(D*E)` flushes `*` at `)` giving `D E *`, then `-` pops before final `+`, leaving `F +` at end."
        },
        {
          id: "pyq-b3-2",
          ref: "June 2026 Q12 (1M)",
          question: "Circular queue of size 5, initially `front = rear = -1`. Ops: `Enq(1), Enq(2), Enq(3), Deq(), Enq(4), Enq(5), Deq(), Enq(6)`. Final `front` and `rear`?",
          answer: "After `Enq(1,2,3)`: `front=0, rear=2`. `Deq()`: `front=1, rear=2`. `Enq(4,5)`: `front=1, rear=4`. `Deq()`: `front=2, rear=4`. `Enq(6)`: `rear = (4 + 1) % 5 = 0`. Final answer: `front = 2, rear = 0`."
        }
      ],
      subtasks: [
        { id: "sub-b3-1", label: "Trace 2 Infix->Postfix & 1 Postfix Eval in Step Guide / Visual Lab" },
        { id: "sub-b3-2", label: "Practice Circular Queue wrap-around index problems" },
        { id: "sub-b3-3", label: "Review Tower of Hanoi & Balanced Parentheses stack pseudocode" }
      ]
    },
    {
      id: "plan-b4",
      unit: 4,
      timeRange: "3:15 - 4:35",
      durationMin: 80,
      title: "Unit 4: Binary Trees, BST, AVL Rotations, B-Tree & Hashing",
      marksAtStake: "12 to 27 marks (4 MCQs + Q24 8m + frequent Part C 15m)",
      whyMatters: "Unit 4 gives massive return on effort: BST insertion/deletion, AVL LL/RR/LR/RL rotations, Tree reconstruction from Inorder+Preorder, and Hashing (Linear/Quadratic/Double/Chaining) repeatedly show up in BOTH Part B and Part C.",
      howToStudy: [
        "Master Tree reconstruction: Preorder[0] is root (or Postorder[last] is root); split Inorder around root into left and right subtrees.",
        "Drill BST Deletion's 3 cases (0 children, 1 child, 2 children -> replace with Inorder Successor = min of right subtree).",
        "Memorize AVL Balance Factor `BF = height(L) - height(R)` and imbalance triggers: `BF = +2` with child `>= 0` (LL -> Right Rotate), `BF = +2` with child `< 0` (LR -> Left then Right), `BF = -2` with child `<= 0` (RR -> Left Rotate), `BF = -2` with child `> 0` (RL -> Right then Left).",
        "Practice all 4 Hashing methods: Chaining, Linear `(h+i)%m`, Quadratic `(h+i^2)%m`, Double `(h1+i*h2)%m` and verify mod remainders cleanly."
      ],
      expectedQuestions: [
        "Construct AVL tree step-by-step for given keys showing Balance Factors and every LL/RR/LR/RL rotation (8m/15m).",
        "Insert keys into Hash Table of size N using Linear/Quadratic/Double Hashing and compare clustering (8m/15m).",
        "BST insertion/deletion pseudocode, B-Tree construction (e.g. 3-way B-tree), or Red-Black Tree 5 properties (8m)."
      ],
      practicePyqs: [
        {
          id: "pyq-b4-1",
          ref: "Nov 2025 Q24(a) (8M)",
          question: "Insert keys `13, 1, 6, 11, 10` into a hash table of size $N = 5$ using Linear Probing ($h(k) = k \\bmod 5$).",
          answer: "`13 % 5 = 3 -> slot 3`; `1 % 5 = 1 -> slot 1`; `6 % 5 = 1 (collision) -> slot 2`; `11 % 5 = 1 (collisions at 1,2,3) -> slot 4`; `10 % 5 = 0 -> slot 0`. Final table `[0..4] = [10, 1, 6, 13, 11]`. Average search/insert is $O(1)$ at low load factor $\\alpha$, degrading to $O(n)$ under primary clustering as $\\alpha \\to 1$."
        },
        {
          id: "pyq-b4-2",
          ref: "June 2026 Q16 (1M)",
          question: "Given Inorder `D B E A F C` and Preorder `A B D E C F`, find Postorder traversal.",
          answer: "Root = `A`. Left Inorder = `D B E` (Preorder `B D E` -> Root `B`, Left `D`, Right `E` -> Postorder `D E B`). Right Inorder = `F C` (Preorder `C F` -> Root `C`, Left `F` -> Postorder `F C`). Combined Postorder = `D E B F C A`."
        }
      ],
      subtasks: [
        { id: "sub-b4-1", label: "Trace 1 full AVL insertion set with BF & rotations in Visual Lab" },
        { id: "sub-b4-2", label: "Trace Linear, Quadratic, Double Hashing + Chaining table" },
        { id: "sub-b4-3", label: "Drill Pre/In/Post reconstruction and BST 2-child deletion" }
      ]
    },
    {
      id: "plan-b5",
      unit: 5,
      timeRange: "4:35 - 5:35",
      durationMin: 60,
      title: "Unit 5: Graphs, BFS/DFS, Topological Sort, Prim, Kruskal & Dijkstra",
      marksAtStake: "12 to 27 marks (4 MCQs + Q25 8m + frequent Part C 15m)",
      whyMatters: "Q25 and Part C Q27 heavily feature Dijkstra's shortest path, Kruskal's/Prim's MST, BFS/DFS traces, or Topological Sort. Writing clean distance/edge tables secures full marks reliably.",
      howToStudy: [
        "Memorize Graph representations: Adjacency Matrix ($O(V^2)$ space, $O(1)$ edge check) vs Adjacency List ($O(V+E)$ space).",
        "Write BFS (Queue, shortest unweighted path) vs DFS (Stack/Recursion, cycle detection, topological sort) side-by-side.",
        "Practice Kahn's Topological Sort (compute indegrees, enqueue 0-indegree vertices, decrement neighbor indegrees).",
        "Master Kruskal (sort all edges, add smallest edge avoiding cycle via Union-Find), Prim (grow tree from start vertex picking min-cut edge), and Dijkstra (table with columns per vertex showing `dist[]` updates at each settled min-vertex)."
      ],
      expectedQuestions: [
        "Apply Dijkstra's Algorithm from source vertex `0` or `A` showing distance table at every iteration (8m or 15m).",
        "Find Minimum Spanning Tree using Prim's or Kruskal's algorithm with step-by-step edge list and total cost (8m).",
        "Compare BFS vs DFS with Queue/Stack trace, OR Topological Sort of a DAG with applications (8m)."
      ],
      practicePyqs: [
        {
          id: "pyq-b5-1",
          ref: "Nov 2025 Q27 (15M)",
          question: "Find Dijkstra shortest distances from source `0` in the 9-vertex graph (`0-1:4, 0-7:8, 1-2:8, 1-7:11, 2-3:7, 2-8:2, 2-5:4, 3-4:9, 3-5:14, 4-5:10, 5-6:2, 6-7:1, 6-8:6, 7-8:7`).",
          answer: "Pick order & final `dist[]`: `0(0) -> 1(4) -> 7(8) -> 6(9) -> 5(11) -> 2(12) -> 8(14) -> 3(19) -> 4(21)`. Final distances: `0:0, 1:4, 2:12, 3:19, 4:21, 5:11, 6:9, 7:8, 8:14`."
        },
        {
          id: "pyq-b5-2",
          ref: "Dec 2023 Q26 (10M)",
          question: "Apply Dijkstra from A to C (`A-B:2, A-D:8, B-D:5, B-E:6, D-E:3, D-F:2, E-F:1, E-C:9, F-C:3`).",
          answer: "Settle `A(0)` (`B=2, D=8`); settle `B(2)` (`D=min(8, 2+5)=7, E=8`); settle `D(7)` (`F=7+2=9, E=8`); settle `E(8)` (`F=min(9,8+1)=9, C=8+9=17`); settle `F(9)` (`C=min(17, 9+3)=12`); settle `C(12)`. Shortest cost `A -> C = 12` (via `A-B-D-F-C` or `A-B-E-F-C`)."
        }
      ],
      subtasks: [
        { id: "sub-b5-1", label: "Step through Nov 2025 Q27 Dijkstra & MST presets in Visual Lab" },
        { id: "sub-b5-2", label: "Trace BFS Queue, DFS Stack & Topological Sort indegree table" },
        { id: "sub-b5-3", label: "Complete 15 Unit-5 MCQs in the All MCQs tab" }
      ]
    },
    {
      id: "plan-b6",
      unit: 1,
      timeRange: "5:35 - 6:00",
      durationMin: 25,
      title: "Final Sprint: Formula Blur Self-Test, Retry Wrong MCQs & Exam Templates",
      marksAtStake: "Secures +6 to +10 marks by eliminating silly MCQ & rotation mistakes",
      whyMatters: "25 minutes of active recall right before closing study locks in edge cases (`(rear+1)%size`, `BF` signs, `2^h - 1`, pointer syntax) and verifies exam-sheet structure.",
      howToStudy: [
        "Turn ON 'Hide Answers (Self-Test)' in the Formula Sheet tab and test every complexity and tree bound.",
        "Open All MCQs (220) in 'Retry Wrong' mode to clear every missed question.",
        "Review the Casio fx-991MS modulo & power check recipes in Step & Calc Guide.",
        "Skim the Learn Fast tab's Top 16 Exam Traps and 8M/15M writing templates."
      ],
      expectedQuestions: [
        "All 20 Part-A MCQs in the first 40 minutes (OMR collected at 40th minute — target 18+/20).",
        "5 x 8m Part B + 1 x 15m Part C in remaining 140 minutes (~20 min per 8m question, ~30 min for 15m question)."
      ],
      practicePyqs: [
        {
          id: "pyq-b6-1",
          ref: "Exam Pacing Rule (75 Marks / 180 Mins)",
          question: "How should you allocate 180 minutes across Part A, Part B, and Part C to safely cross 65+/75?",
          answer: "Min 0-35: Solve all 20 Part-A MCQs (OMR collected at min 40, leave 5 min to bubble & verify). Min 40-140: 5 Part-B questions (~20 min each; pick numerical/trace choice when paired against vague essay theory!). Min 140-170: 1 Part-C 15m question with full algorithm + diagram + worked trace. Min 170-180: Verify modulo/Dijkstra sums with calculator."
        }
      ],
      subtasks: [
        { id: "sub-b6-1", label: "Pass Formula Sheet blur self-test across Units 1-5" },
        { id: "sub-b6-2", label: "Clear wrong MCQ queue and review Top Exam Traps" }
      ]
    }
  ],

  stepGuide: [
    {
      id: "sg-asymptotic",
      unit: 1,
      title: "1. Asymptotic Notation & Loop Complexity (Tabular Method)",
      badge: "Unit 1 • High Yield",
      whenToUse: "Use when asked to prove Big-O / Omega / Theta bounds, compare growth rates, or find time and space complexity of given C/pseudocode loops.",
      formulas: [
        "Big-O (Upper Bound): $f(n) = O(g(n)) \\iff \\exists\\, c > 0,\\, n_0 \\ge 1$ such that $0 \\le f(n) \\le c\\cdot g(n)\\; \\forall n \\ge n_0$.",
        "Big-Omega (Lower Bound): $f(n) = \\Omega(g(n)) \\iff \\exists\\, c > 0,\\, n_0 \\ge 1$ such that $0 \\le c\\cdot g(n) \\le f(n)\\; \\forall n \\ge n_0$.",
        "Big-Theta (Tight Bound): $f(n) = \\Theta(g(n)) \\iff c_1\\cdot g(n) \\le f(n) \\le c_2\\cdot g(n)\\; \\forall n \\ge n_0$.",
        "Arithmetic sum: $\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2} = \\Theta(n^2)$; Doubling/Halving loop ($i \\times= 2$ or $n /= 2$): $\\Theta(\\log_2 n)$."
      ],
      steps: [
        "Identify the basic operation inside the innermost block and check all loop control variables.",
        "Build a frequency-count table (`Statement | Cost per step | Execution Count`).",
        "For independent nested loops (`1..n` inside `1..n`), multiply counts: $n \\times n = n^2$.",
        "For dependent nested loops (`j = 1..i` inside `i = 1..n`), write the summation $\\sum_{i=1}^{n} i = n(n+1)/2$.",
        "For multiplicative/divisive loop updates (`i *= 2` or `n /= 2`), solve $2^k = n \\implies k = \\log_2 n$.",
        "Drop lower-order terms and leading constants for final asymptotic class, and count auxiliary variables/arrays separately for Space Complexity."
      ],
      variants: [
        "Proof of Big-Theta: replace every lower-order term with $+k \\cdot n^d$ for $n \\ge 1$ to get $c_2$, and drop positive lower terms to get $c_1$.",
        "Disproving Big-O: assume inequality holds for fixed $c$, isolate $n$ on one side, show $n$ can exceed any constant $c$."
      ],
      examTips: [
        "Do not forget Space Complexity! Iterative nested loops over scalar variables use $O(1)$ space; a recursion of depth $n$ uses $O(n)$ stack space.",
        "In `7n log n + 3n + 20`, dominant term is $n \\log n$, so both $O(n \\log n)$ and $\\Theta(n \\log n)$ hold."
      ],
      calcCheck: "Test your closed-form step count at $n = 10$ on your calculator vs manually summing loop iterations for $n = 4$ or $5$.",
      workedExample: {
        title: "Trace: Dependent Loop Summation",
        trace: [
          "Code: `for(i=1; i<=n; i++) for(j=1; j<=i; j++) count++;`",
          "i=1: 1 time | i=2: 2 times | ... | i=n: n times.",
          "Total `count++` executions = $1 + 2 + \\dots + n = n(n+1)/2 = 0.5n^2 + 0.5n$.",
          "Time Complexity = $\\Theta(n^2)$; Space Complexity = $O(1)$."
        ]
      }
    },
    {
      id: "sg-dma",
      unit: 1,
      title: "2. DMA (1D/2D Matrix) & Structure Pointers in C",
      badge: "Unit 1 • Frequent C Code",
      whenToUse: "Use for questions asking to dynamically allocate 1D arrays, 2D matrices for matrix multiplication, or structure arrays/records via pointers.",
      formulas: [
        "`malloc`: `ptr = (type *)malloc(n * sizeof(type));` (uninitialized / garbage values).",
        "`calloc`: `ptr = (type *)calloc(n, sizeof(type));` (zero-initialized contiguous blocks).",
        "`realloc`: `ptr = (type *)realloc(ptr, new_n * sizeof(type));` (resizes existing heap block).",
        "2D Matrix row pointers: `int **A = (int **)malloc(r * sizeof(int *));` then `A[i] = (int *)malloc(c * sizeof(int));`."
      ],
      steps: [
        "Include `<stdlib.h>` (and `<stdio.h>`, `<string.h>` if using strings).",
        "Declare `struct` (or `typedef struct`) with exact required fields, or self-referential `struct Node *next;`.",
        "Allocate memory using `malloc`/`calloc` and immediately write `if (ptr == NULL) exit(1);` NULL-check.",
        "Access fields via arrow operator `ptr->field` (or `(*(ptr + i)).field` for struct arrays).",
        "For 2D matrix multiplication `C[r1][c2]`, verify `c1 == r2`, initialize `C[i][j] = 0`, and run triple nested loop `i, j, k`.",
        "Free memory in reverse order: first `free(A[i])` for each row `i`, then `free(A)` and set `A = NULL`."
      ],
      variants: [
        "Single-block 2D flattening: `int *A = (int *)malloc(r * c * sizeof(int));` accessed via `A[i * c + j]`.",
        "Inventory / Employee record manager: array of structs resized with `realloc` or linked list nodes created with `malloc`."
      ],
      examTips: [
        "`malloc` and `calloc` both return `void *` — always cast or assign cleanly in C.",
        "`ptr++` advances the pointer by `sizeof(*ptr)` bytes (next element), NOT `(*ptr)++` (which increments the pointed value)."
      ],
      calcCheck: "Verify byte allocation totals: e.g. `10` rows x `5` cols of `4`-byte `int` = `10 x 4` pointer bytes + `50 x 4 = 200` data bytes.",
      workedExample: {
        title: "2D Dynamic Matrix Allocation & Free Template",
        trace: [
          "`int **A = (int **)malloc(r * sizeof(int *));`",
          "`for (int i = 0; i < r; i++) A[i] = (int *)calloc(c, sizeof(int));`",
          "Multiply: `for(i=0;i<r1;i++) for(j=0;j<c2;j++) for(k=0;k<c1;k++) C[i][j] += A[i][k] * B[k][j];`",
          "Free: `for (int i = 0; i < r; i++) free(A[i]); free(A);`"
        ]
      }
    },
    {
      id: "sg-array-sparse",
      unit: 2,
      title: "3. Array List Shift Ops & Sparse Matrix 3-Tuple",
      badge: "Unit 2 • List ADT",
      whenToUse: "Use for contiguous array insertion/deletion at position $k$, or converting a sparse matrix (mostly zeros) to 3-tuple form and transposing.",
      formulas: [
        "Insert at 0-based index `pos` ($0 \\le pos \\le n$): shift elements `i = n-1` down to `pos`: `arr[i+1] = arr[i]`, then `arr[pos] = val; n++;`.",
        "Delete at 0-based index `pos` ($0 \\le pos < n$): shift elements `i = pos` up to `n-2`: `arr[i] = arr[i+1]`, then `n--;`.",
        "Sparse Matrix 3-tuple header row: `[totalRows, totalCols, nonZeroCount]`, followed by `nonZeroCount` rows `[row, col, val]`."
      ],
      steps: [
        "Clarify 0-based vs 1-based position explicitly on your paper (`4th position = index 3`).",
        "Check overflow (`n == CAPACITY`) before insertion or underflow (`n == 0`) before deletion.",
        "Draw the before-array and arrows showing shift direction (RIGHT from tail for insert; LEFT from pos+1 for delete).",
        "For Sparse Matrix: scan row-major (`r = 0..R-1, c = 0..C-1`), list every `M[r][c] != 0` as `(r, c, M[r][c])`.",
        "For Sparse Transpose: swap `row` and `col` in each triple and sort by new row (or use Fast Transpose counting column frequencies)."
      ],
      variants: [
        "Linked-list representation of sparse matrix: node `{ int row, col, val; struct Node *next; }`."
      ],
      examTips: [
        "Worst-case array insertion/deletion at beginning shifts all $n$ elements -> $O(n)$.",
        "Do NOT forget the metadata header row `(R, C, nnz)` at index `0` of the 3-tuple table."
      ],
      calcCheck: "Verify sparse 3-tuple table has exact `nnz + 1` total rows, and verify index shift counts: inserting at index `pos` moves `n - pos` items.",
      workedExample: {
        title: "Sparse Matrix 3-Tuple Example (3x4, 3 non-zeros)",
        trace: [
          "Matrix: `M[0][2]=5, M[1][0]=8, M[2][3]=9`, rest `0`.",
          "Row 0 (header): `[3, 4, 3]`",
          "Row 1: `[0, 2, 5]` | Row 2: `[1, 0, 8]` | Row 3: `[2, 3, 9]`."
        ]
      }
    },
    {
      id: "sg-ll-poly",
      unit: 2,
      title: "4. SLL / DLL / CLL, Josephus & Polynomial Addition",
      badge: "Unit 2 • Very Important",
      whenToUse: "Use for Singly/Doubly/Circular Linked List operations, Josephus survivor elimination, and Polynomial addition/subtraction/multiplication.",
      formulas: [
        "Polynomial node: `struct Poly { int coeff, exp; struct Poly *next; };`.",
        "DLL insertion in middle updates 4 pointers: `new->next = cur->next; new->prev = cur; cur->next->prev = new; cur->next = new;`.",
        "Josephus survivor recurrence (1-based step $k$): $J(1, k) = 1,\\; J(n, k) = ((J(n-1, k) + k - 1) \\bmod n) + 1$."
      ],
      steps: [
        "Always draw labeled node boxes `[data | next]` (or `[prev | data | next]`) showing `BEFORE` and `AFTER` pointer re-wiring.",
        "Handle empty list (`head == NULL`) and position-1 (`head` update) edge cases first.",
        "When deleting in SLL/DLL/CLL, save victim pointer in `temp`, rewire neighbors, then call `free(temp)`.",
        "For Polynomial addition: assume terms are sorted in descending order of `exp`.",
        "Compare `p->exp` vs `q->exp` in a `while (p && q)` loop; copy the larger exponent or add coefficients when exponents match; append remaining tail nodes.",
        "For Josephus with CLL: create circular list `1..n`, advance `k-1` steps from current pointer, unlink & free the `k`-th node until `ptr->next == ptr`."
      ],
      variants: [
        "Polynomial subtraction: identical loop, except subtract `p->coeff - q->coeff` on match and negate remaining `q->coeff` terms.",
        "Circular SLL with `head` only: inserting at beginning/end takes $O(n)$ to find tail (or $O(1)$ if `tail` pointer is maintained)."
      ],
      examTips: [
        "Link `newNode` to the existing chain BEFORE overwriting `head` or `cur->next`, otherwise you lose the rest of the list (memory leak).",
        "In Polynomial addition, skip creating a result node if `p->coeff + q->coeff == 0`."
      ],
      calcCheck: "Verify polynomial sum at $x = 1$: `(sum of coeffs in A) + (sum of coeffs in B)` must equal `(sum of coeffs in A+B)`!",
      workedExample: {
        title: "Trace: Add A = $5x^3 + 4x^1 + 2$ and B = $3x^2 - 4x^1 + 7$",
        trace: [
          "1. `exp 3 > exp 2`: emit `5x^3`, advance A.",
          "2. `exp 1 < exp 2`: emit `3x^2`, advance B.",
          "3. `exp 1 == exp 1`: `4 + (-4) = 0` -> cancel out, advance both.",
          "4. `exp 0 == exp 0`: `2 + 7 = 9` -> emit `9`. Result: $5x^3 + 3x^2 + 9$."
        ]
      }
    },
    {
      id: "sg-infix-eval",
      unit: 3,
      title: "5. Stack, Infix-to-Postfix/Prefix & Postfix Evaluation",
      badge: "Unit 3 • Deterministic Marks",
      whenToUse: "Use whenever converting infix expressions, evaluating postfix/prefix expressions, checking balanced brackets, or solving Tower of Hanoi.",
      formulas: [
        "Precedence (high -> low): `()` > `^` (right-assoc) > `* / %` (left-assoc) > `+ -` (left-assoc).",
        "Tower of Hanoi minimum moves for $n$ disks: $2^n - 1$ moves ($O(2^n)$ time, $O(n)$ recursion space).",
        "Stack Overflow (array size $M$): `top == M - 1`; Underflow: `top == -1`."
      ],
      steps: [
        "Draw a 4-column trace table: `Step | Scanned Symbol | Stack (bottom->top) | Postfix Output`.",
        "If operand (`A..Z` or digit): append directly to Output.",
        "If `(`: push onto Stack. If `)`: pop and append to Output until `(` is popped (discard both parentheses).",
        "If operator `op`: while stack top is operator with `prec(top) > prec(op)` OR (`prec(top) == prec(op)` and `op` is left-associative, i.e. NOT `^`), pop top to Output; then push `op`.",
        "After input ends, pop all remaining operators from Stack to Output.",
        "For Postfix Evaluation: push operands; on binary operator, pop `op2 = pop()` (right operand!) then `op1 = pop()` (left operand!), push `op1 op op2`."
      ],
      variants: [
        "Infix to Prefix: reverse infix (swapping `(` and `)`), run postfix using strict `>` for left-assoc (and `>=` for `^`), then reverse output.",
        "Multi-digit postfix evaluation: tokenize spaces carefully (`12 3 14 * + ...`)."
      ],
      examTips: [
        "CRITICAL ORDER: on subtraction/division/exponent during postfix evaluation, the FIRST popped item is `op2` (right), SECOND popped is `op1` (left): compute `op1 - op2`, NOT `op2 - op1`.",
        "`^` is right-associative: `A ^ B ^ C` means `A ^ (B ^ C)` -> `A B C ^ ^`."
      ],
      calcCheck: "Substitute numbers (e.g. `A=2, B=3, C=4, ...`) into BOTH the original infix expression and your final postfix expression on Casio fx-991MS; both evaluations must match!",
      workedExample: {
        title: "Trace: `A + B * C - (D * E) + F` (Nov 2025 Q23b)",
        trace: [
          "`A` -> Out: `A` | `+` -> Stack: `+` | `B` -> Out: `A B` | `*` -> Stack: `+ *` | `C` -> Out: `A B C`",
          "`-` -> pops `*`, `+` -> Stack: `-`, Out: `A B C * +`",
          "`(` -> Stack: `- (` | `D` -> Out: `A B C * + D` | `*` -> Stack: `- ( *` | `E` -> `... D E`",
          "`)` -> pops `*`, discards `(` -> Stack: `-`, Out: `A B C * + D E *`",
          "`+` -> pops `-` -> Stack: `+`, Out: `A B C * + D E * -` | `F` -> end pop `+` -> `A B C * + D E * - F +`."
        ]
      }
    },
    {
      id: "sg-queue",
      unit: 3,
      title: "6. Linear Queue, Circular Queue, Deque & Priority Queue",
      badge: "Unit 3 • Index Arithmetic",
      whenToUse: "Use for circular queue array traces (`front`/`rear` values after Enqueue/Dequeue sequences) or linked-list Queue / Priority Queue implementation.",
      formulas: [
        "Circular Enqueue: if `front == -1` set `front = rear = 0`; else `rear = (rear + 1) % size`.",
        "Circular Dequeue: if `front == rear` set `front = rear = -1`; else `front = (front + 1) % size`.",
        "Circular Full check (using all slots): `(rear + 1) % size == front`.",
        "Current item count (when non-empty): `((rear - front + size) % size) + 1`."
      ],
      steps: [
        "Draw an indexed array `[0 .. size-1]` (or circular ring diagram) and track `(front, rear)` after every single operation.",
        "Before every Enqueue, explicitly check `(rear + 1) % size == front` (Overflow).",
        "Before every Dequeue, explicitly check `front == -1` (Underflow).",
        "When dequeueing the LAST remaining item (`front == rear`), always reset BOTH `front = -1` and `rear = -1`.",
        "For Priority Queue using LL: insert new node in sorted priority order ($O(n)$ insert, $O(1)$ delete-min/max) or unsorted ($O(1)$ insert, $O(n)$ delete)."
      ],
      variants: [
        "1-slot-sacrificed circular queue: starts `front = rear = 0`, full when `(rear + 1) % size == front`, empty when `front == rear`."
      ],
      examTips: [
        "Read the question carefully to check initial `front` and `rear`: sometimes papers start at `-1, -1` and sometimes mid-array (e.g. `front=2, rear=4`).",
        "In LL queue insertion into an EMPTY queue, BOTH `front` and `rear` pointers change from `NULL` to `newNode`."
      ],
      calcCheck: "Verify wrap-around using `rear - size * Int(rear ÷ size)` when `rear` increments past `size - 1`.",
      workedExample: {
        title: "Trace: Size 5, `front=-1, rear=-1` (June 2026 Q12)",
        trace: [
          "`Enq(1,2,3)` -> `front=0, rear=2`, array `[1, 2, 3, _, _]`",
          "`Deq()` -> `front=1, rear=2` | `Enq(4,5)` -> `front=1, rear=4`, `[_, 2, 3, 4, 5]`",
          "`Deq()` -> `front=2, rear=4` | `Enq(6)` -> `rear=(4+1)%5=0`, `[6, _, 3, 4, 5]` (`front=2, rear=0`)."
        ]
      }
    },
    {
      id: "sg-tree-trav",
      unit: 4,
      title: "7. Binary Tree Traversals & Tree Reconstruction",
      badge: "Unit 4 • 100% Accuracy",
      whenToUse: "Use for Preorder, Inorder, Postorder, Level-order traversals, counting nodes/height, or building a unique binary tree from `(Inorder + Preorder)` or `(Inorder + Postorder)`.",
      formulas: [
        "Preorder: `Root -> Left -> Right` | Inorder: `Left -> Root -> Right` | Postorder: `Left -> Right -> Root`.",
        "Max nodes at level $L$ (root level 1): $2^{L-1}$ (or $2^L$ if root level 0 — check MCQ wording carefully!).",
        "Max nodes in binary tree of height $h$ (edges $h$ vs levels $h$): with root level 1 (height = number of levels $h$), max nodes = $2^h - 1$; with height = max edges $h$, max nodes = $2^{h+1} - 1$."
      ],
      steps: [
        "For traversal of a drawn tree: mark 3 dots around every node (Left = Preorder, Bottom = Inorder, Right = Postorder) and trace counter-clockwise boundary!",
        "For reconstruction from `Inorder` + `Preorder`: pick the FIRST element of `Preorder` as root.",
        "Find that root in `Inorder`; everything left of it forms the Left Subtree, everything right forms the Right Subtree.",
        "Slice the corresponding lengths from `Preorder` and recurse left then right.",
        "For `Inorder` + `Postorder`: pick the LAST element of `Postorder` as root, split `Inorder`, and recurse!",
        "Draw the reconstructed tree clearly, then read off the requested third traversal and double-check node counts."
      ],
      variants: [
        "Preorder + Postorder CANNOT uniquely reconstruct a general binary tree (unless every internal node has 2 children / strict binary tree)."
      ],
      examTips: [
        "Check whether the paper defines root level as `1` (e.g. 'height 5, root at level 1' -> $2^5 - 1 = 31$ nodes) or `0` (edge count)."
      ],
      calcCheck: "Verify max nodes with Casio: `2` `^` `h` `-` `1` `=` (e.g. $2^5 - 1 = 31$). Also verify reconstructed tree length equals original traversal length.",
      workedExample: {
        title: "Trace: Inorder `D B E A F C`, Preorder `A B D E C F`",
        trace: [
          "Root from Preorder[0] = `A` -> Left Inorder `D B E`, Right Inorder `F C`.",
          "Left Subtree root = `B` (Left `D`, Right `E`). Right Subtree root = `C` (Left `F`, Right empty).",
          "Postorder (Left-Right-Root) = `(D E B) (F C) A = D E B F C A`."
        ]
      }
    },
    {
      id: "sg-bst",
      unit: 4,
      title: "8. Binary Search Tree (BST) Search, Insert & Delete",
      badge: "Unit 4 • Core Tree Op",
      whenToUse: "Use when constructing a BST from a key sequence, writing recursive/iterative BST C pseudocode, or deleting nodes with 0, 1, or 2 children.",
      formulas: [
        "BST Invariant: every key in `left` subtree $< \\text{node->key} <$ every key in `right` subtree.",
        "Inorder traversal of any valid BST always produces keys in strictly ASCENDING order.",
        "Average time (balanced): $O(\\log n)$; Worst-case (skewed sorted input): $O(n)$."
      ],
      steps: [
        "Start with empty root (`NULL`); insert keys strictly left-to-right in the given input order.",
        "For each key `k`: compare with current node (`k < node->key` go left, `k > node->key` go right) until reaching `NULL` and attach leaf.",
        "For Deletion Case 1 (Leaf / 0 children): unlink from parent and `free(node)`.",
        "For Deletion Case 2 (1 child): bypass node by attaching its single child directly to its parent, then `free(node)`.",
        "For Deletion Case 3 (2 children): find Inorder Successor (`minValue(node->right)`, leftmost node in right subtree) OR Inorder Predecessor (`maxValue(node->left)`), copy its key into `node`, and recursively delete that successor from the right subtree."
      ],
      variants: [
        "Question asks 'insert keys, then delete X and Y': draw the intermediate tree after insertion AND the updated tree after each deletion."
      ],
      examTips: [
        "Never replace a deleted 2-child node arbitrarily — using Inorder Successor (or Predecessor) guarantees it has at most 1 child, preserving the BST property."
      ],
      calcCheck: "Count total nodes before and after insertion/deletion and read Inorder off your final drawing to verify strict ascending order.",
      workedExample: {
        title: "Trace: BST Insert `45, 39, 56, 12, 34, 78` then Delete `39`",
        trace: [
          "Root `45`. `39 < 45` (left), `56 > 45` (right), `12 < 39` (left of 39), `34 > 12` (right of 12), `78 > 56` (right of 56).",
          "Delete `39` (1 child: `12`): bypass `39` so `45->left = 12` (keeping `34` as `12->right`).",
          "Inorder check: `12, 34, 45, 56, 78` (sorted!)."
        ]
      }
    },
    {
      id: "sg-avl",
      unit: 4,
      title: "9. AVL Tree Insertions & LL / RR / LR / RL Rotations",
      badge: "Unit 4 • Highest Payoff",
      whenToUse: "Use whenever asked to construct an AVL tree from keys, show rotations, or find height / balance factors.",
      formulas: [
        "Balance Factor: $BF(x) = \\text{height}(x.\\text{left}) - \\text{height}(x.\\text{right}) \\in \\{-1, 0, +1\\}$.",
        "LL Imbalance ($BF(z)=+2, BF(z.\\text{left}) \\ge 0$): Single Right Rotation at $z$.",
        "RR Imbalance ($BF(z)=-2, BF(z.\\text{right}) \\le 0$): Single Left Rotation at $z$.",
        "LR Imbalance ($BF(z)=+2, BF(z.\\text{left}) < 0$): Left Rotate `z.left`, then Right Rotate `z`.",
        "RL Imbalance ($BF(z)=-2, BF(z.\\text{right}) > 0$): Right Rotate `z.right`, then Left Rotate `z`."
      ],
      steps: [
        "Insert the next key using normal BST insertion.",
        "Walk upward from the newly inserted node back to the root, updating node heights ($h = 1 + \\max(h_L, h_R)$ where NULL has $h=0$ or $-1$ consistently) and Balance Factors.",
        "Stop at the FIRST (lowest) ancestor `z` where $|BF(z)| = 2$.",
        "Identify the 2-step path from `z` toward the inserted key (`LL`, `RR`, `LR`, or `RL`).",
        "Draw the unbalanced subtree BEFORE rotation (showing `BF = +2/-2`), name the rotation explicitly, and draw the balanced subtree AFTER rotation.",
        "Re-check all BFs in the updated tree (every node must be in `{-1, 0, +1}`) before inserting the next key."
      ],
      variants: [
        "Minimum nodes in AVL tree of height $h$ (if single-node height = 1): $N(1)=1, N(2)=2, N(h) = N(h-1) + N(h-2) + 1$ (e.g. $N(4)=7$ nodes? Let's check: $N(1)=1, N(2)=2, N(3)=4, N(4)=7$; so max height for 7 nodes with edge-height 0 for root is `3`, and with node-count height 1 for root is `4`!)."
      ],
      examTips: [
        "Always check whether a 1-mark MCQ counts height by EDGES (root=0 -> 7 nodes max height 3) or LEVELS (root=1 -> 7 nodes max height 4). On Part B/C drawings, explicitly write `height(NULL) = 0, height(leaf) = 1` at the top so your BF values are unambiguous!"
      ],
      calcCheck: "Verify Fibonacci AVL bound $N(h) = F_{h+2} - 1$: $1, 2, 4, 7, 12, 20, 33...$ and confirm Inorder of your AVL tree after every rotation remains strictly sorted.",
      workedExample: {
        title: "Trace: Insert `11, 22, 33, 44, 55, 66` (Ascending RR chain)",
        trace: [
          "Insert `11, 22, 33`: `11` gets `BF = -2` (RR) -> Left Rotate at `11` -> root `22(11, 33)`.",
          "Insert `44, 55`: `33` gets `BF = -2` (RR) -> Left Rotate at `33` -> `22(11, 44(33, 55))`.",
          "Insert `66`: `22` gets `BF = -2` (`h(11)=1, h(44)=3`, RR) -> Left Rotate at `22` -> root `44(22(11,33), 55(-,66))`."
        ]
      }
    },
    {
      id: "sg-btree-rb",
      unit: 4,
      title: "10. B-Tree, B+ Tree & Red-Black Tree Construction",
      badge: "Unit 4 • Balanced Multiway",
      whenToUse: "Use for order-$m$ / $m$-way B-Tree insertions (like 3-way B-tree in Nov 2025 Q24b), B+ Tree leaf linking, or Red-Black Tree properties and rotations.",
      formulas: [
        "B-Tree of order $m$: max children = $m$, max keys per node = $m - 1$, min children (internal non-root) = $\\lceil m/2 \\rceil$, min keys = $\\lceil m/2 \\rceil - 1$.",
        "For 3-way (Order 3) B-Tree: max `2` keys per node, max `3` children; overflow at `3` keys -> promote middle key!",
        "Red-Black Tree max height with $n$ nodes: $h \\le 2 \\log_2(n + 1)$."
      ],
      steps: [
        "For B-Tree insertion: locate the appropriate LEAF node where the new key belongs in sorted order.",
        "Insert the key in sorted order inside that leaf.",
        "If the node has `<= m - 1` keys, stop. If it overflows (`m` keys), pick the median key, split the remaining keys into left and right children, and promote the median key to the parent (creating a new root if the root splits).",
        "For Red-Black Tree: state all 5 properties (Root is Black; NIL leaves are Black; Red node has Black children; equal Black-Height on every root-to-NIL path).",
        "On RB insert: color new node RED; if parent is RED, check uncle color: RED uncle -> recolor parent, uncle BLACK, grandparent RED; BLACK uncle -> rotate (`LL/RR/LR/RL`) and swap parent/grandparent colors."
      ],
      variants: [
        "B+ Tree: all data pointers live in sorted linked leaves; splitting a leaf copies (does NOT remove) the promoted key up into the index node."
      ],
      examTips: [
        "In a B-Tree, always insert at a LEAF first and split bottom-up (never split downward unless specified as preemptive 2-3-4 split).",
        "A 3-way B-Tree (order 3) holds AT MOST 2 keys per node — a 3rd key triggers immediate median promotion!"
      ],
      calcCheck: "Verify max keys `m - 1` in every node of your final B-Tree drawing and check black-height equality across all root-to-NIL paths in RB Trees.",
      workedExample: {
        title: "Trace: 3-way B-Tree Insert `7, 8, 9, 10, 11` (Nov 2025 Q24b start)",
        trace: [
          "`7, 8` -> `[7, 8]`. Insert `9` -> overflow `[7, 8, 9]` -> promote `8` -> root `[8]` with `[7]` and `[9]`.",
          "Insert `10` -> `[9, 10]`. Insert `11` -> overflow `[9, 10, 11]` -> promote `10` -> root `[8, 10]` with `[7], [9], [11]`."
        ]
      }
    },
    {
      id: "sg-hashing",
      unit: 4,
      title: "11. Hashing: Chaining, Linear/Quadratic Probing, Double Hashing & Rehashing",
      badge: "Unit 4/5 • Must Master",
      whenToUse: "Use whenever inserting keys into a hash table of size $N$ (or $m$), computing load factor, handling collisions, or performing rehashing.",
      formulas: [
        "Division Hash: $h(k) = k \\bmod m$.",
        "Linear Probing: $h_i(k) = (h(k) + i) \\bmod m$ for $i = 0, 1, 2, \\dots$",
        "Quadratic Probing: $h_i(k) = (h(k) + i^2) \\bmod m$ (or $+ c_1 i + c_2 i^2$).",
        "Double Hashing: $h_i(k) = (h_1(k) + i \\cdot h_2(k)) \\bmod m$, where $h_2(k)$ is never $0$ (e.g. $h_2(k) = R - (k \\bmod R)$).",
        "Load Factor: $\\alpha = n / m$ (rehash when $\\alpha > 0.7$ for open addressing -> new size $\\approx$ next prime $\\ge 2m$)."
      ],
      steps: [
        "Write the hash function(s) and table indices `[0 .. m-1]` clearly at the top.",
        "Create a trace table: `Key | h(k) = k mod m | Probe Sequence (i=0,1,...) | Placed Index | Collisions`.",
        "On collision (occupied slot), increment $i = 1, 2, \\dots$ using the exact specified probing formula modulo $m$.",
        "For Separate Chaining, append colliding keys to the linked list at `table[h(k)]` (no secondary probes!).",
        "Draw the final indexed hash table `[0 .. m-1]` and compute Load Factor $\\alpha = n / m$ + total collisions.",
        "Compare clustering briefly if asked: Linear -> primary clustering; Quadratic -> secondary clustering; Double Hashing -> best open-addressing distribution."
      ],
      variants: [
        "Rehashing: allocate prime table size $m' \\ge 2m$, compute NEW $h'(k) = k \\bmod m'$ for every existing element (do NOT copy old indices!)."
      ],
      examTips: [
        "In Double Hashing, ensure $h_2(k) \\neq 0$ and $\\gcd(h_2(k), m) = 1$ so probing visits the entire table.",
        "Never use the old hash size when rehashing — every key MUST be re-hashed with the new prime size."
      ],
      calcCheck: "Check EVERY modulo remainder on Casio fx-991MS using `k - m × Int(k ÷ m)` or `ab/c` fraction key before filling the final table!",
      workedExample: {
        title: "Trace: `13, 1, 6, 11, 10` mod `5` Linear Probing (Nov 2025 Q24a)",
        trace: [
          "`13 % 5 = 3` -> Slot 3 (0 col) | `1 % 5 = 1` -> Slot 1 (0 col)",
          "`6 % 5 = 1` -> Slot 1 busy -> `(1+1)%5 = 2` -> Slot 2 (1 col)",
          "`11 % 5 = 1` -> Slots 1,2,3 busy -> Slot 4 (3 cols) | `10 % 5 = 0` -> Slot 0 (0 col). Final: `[10, 1, 6, 13, 11]`."
        ]
      }
    },
    {
      id: "sg-graph-trav",
      unit: 5,
      title: "12. Graph Representations, BFS, DFS & Topological Sort",
      badge: "Unit 5 • Core Traversal",
      whenToUse: "Use when writing an Adjacency Matrix/List from a graph drawing, tracing BFS/DFS traversal order, classifying DFS edges, or finding a Topological Ordering of a DAG.",
      formulas: [
        "Complete undirected graph edges: $\\frac{n(n-1)}{2}$; directed graph max edges (no self-loops): $n(n-1)$.",
        "BFS uses **Queue** ($O(V + E)$ with Adj List, $O(V^2)$ with Adj Matrix); finds shortest path in unweighted graphs.",
        "DFS uses **Stack / Recursion** ($O(V + E)$); classifies edges into Tree, Back (cycle!), Forward, Cross."
      ],
      steps: [
        "For Adjacency Matrix: list row/column headers in alphabetical/numerical order; put `1` (or edge weight `w`) at `M[u][v]` for directed `u -> v` (and both `M[u][v], M[v][u]` if undirected; `0` or `inf` on missing edges).",
        "For BFS: mark start `visited = true`, enqueue start. Pop front `u`, append to output, enqueue all unvisited neighbors (visit in ascending/alphabetical order) and mark them visited ON ENQUEUE.",
        "For DFS: push start (or call `dfs(u)`). Mark `u` visited on entry, recurse/push unvisited neighbors.",
        "For Topological Sort (Kahn's): compute `indegree[v]` for every vertex; enqueue all vertices with `indegree == 0`; pop `u`, output `u`, decrement `indegree[v]` of neighbors, enqueue any reaching `0`."
      ],
      variants: [
        "Cycle detection: in directed DFS, encountering a Back edge (`u -> v` where `v` is an active ancestor) proves a cycle; in Topological Sort, processed count $< V$ proves a cycle."
      ],
      examTips: [
        "State tie-breaking rule ('neighbors visited alphabetically/numerically') because both BFS/DFS and Topological Sort can have multiple valid orderings!",
        "Mark vertices visited WHEN PUSHED TO THE QUEUE in BFS to prevent duplicate queue entries."
      ],
      calcCheck: "Verify sum of all row entries (in unweighted directed Adj Matrix) equals total edge count $|E|$, and for undirected graphs equals $2|E|$ (Handshaking Lemma).",
      workedExample: {
        title: "Directed Weighted Adjacency Matrix Check (Nov 2025 Q25a)",
        trace: [
          "Count directed arrows carefully (do NOT symmetrize directed graphs!).",
          "Row `u` shows outgoing edges from `u`; non-zero count in row `u` = `outdegree(u)`, in col `v` = `indegree(v)`."
        ]
      }
    },
    {
      id: "sg-mst-dijkstra",
      unit: 5,
      title: "13. MST (Kruskal & Prim) and Dijkstra's Shortest Path",
      badge: "Unit 5 • Guaranteed 8M/15M",
      whenToUse: "Use for minimum cost cabling/road network (MST: Kruskal or Prim) and shortest route / minimum cost from a single source vertex (Dijkstra).",
      formulas: [
        "MST always has exactly $|V| - 1$ edges (for connected graph with $|V|$ vertices).",
        "Dijkstra Relaxation: if `dist[u] + w(u, v) < dist[v]`, update `dist[v] = dist[u] + w(u, v)` and `parent[v] = u`.",
        "Time Complexities: Kruskal $O(E \\log E)$ (Union-Find); Prim / Dijkstra $O((V + E) \\log V)$ with Min-Heap or $O(V^2)$ with matrix."
      ],
      steps: [
        "Kruskal: (1) List ALL edges sorted in ascending order of weight. (2) Pick smallest edge `(u, v)`. (3) Check if `find(u) != find(v)` (no cycle); if no cycle, add edge to MST and `union(u, v)`, else write `REJECT (cycle)`. (4) Stop once $|V|-1$ edges are selected; sum weights.",
        "Prim: (1) Start with `{start}` in visited set $S$. (2) At each step pick minimum-weight edge connecting a vertex IN $S$ to a vertex NOT in $S$. (3) Add vertex & edge; repeat $|V|-1$ times; sum weights.",
        "Dijkstra: (1) Set `dist[src] = 0`, all others `inf`. (2) Draw table with columns: `Step | Picked u (dist) | v0 | v1 | ...`. (3) Select unvisited vertex `u` with minimum `dist[u]`. (4) Relax every unvisited neighbor `v` of `u`. (5) Repeat until all vertices are settled; write final distances + shortest path reconstruction via `parent[]`."
      ],
      variants: [
        "Dijkstra fails if ANY edge has negative weight (Bellman-Ford handles negative edges in $O(VE)$).",
        "MST minimizes total tree weight across all vertices; Dijkstra minimizes path weight from one source to each target (they do NOT always pick the same edges!)."
      ],
      examTips: [
        "In Dijkstra, once a vertex `u` is popped/settled, NEVER revise `dist[u]` (since weights $\\ge 0$).",
        "Always draw the final MST subgraph or shortest-path tree AND explicitly sum the total cost with units."
      ],
      calcCheck: "Verify every MST edge sum twice on Casio fx-991MS (`w1 + w2 + ... =`), and confirm your MST has exactly `|V| - 1` edges. For Dijkstra, trace the selected path weights from source to target and confirm the sum equals `dist[target]`.",
      workedExample: {
        title: "Dijkstra Table Check: Dec 2023 Q26 (A to C)",
        trace: [
          "Init: `A=0, B=inf, C=inf, D=inf, E=inf, F=inf`",
          "Pick `A(0)` -> `B=2, D=8` | Pick `B(2)` -> `D=7, E=8` | Pick `D(7)` -> `F=9, E=8`",
          "Pick `E(8)` -> `F=9, C=17` | Pick `F(9)` -> `C=12` | Pick `C(12)` -> DONE (`A-B-D-F-C = 2+5+2+3 = 12`)."
        ]
      }
    }
  ],

  casioGuide: {
    warning: "IMPORTANT EXAM RULE: The Casio fx-991MS is strictly for checking arithmetic, modular remainders, exponents, and sums on scratch work. Never skip showing manual tables, rotations, and formulas on your answer booklet.",
    setupKeys: [
      { label: "Standard Calculation Mode", keys: ["MODE", "1"], note: "Select COMP mode for regular arithmetic, powers, logs, and fractions." },
      { label: "Mixed Fraction Display (for Modulo)", keys: ["SHIFT", "MODE", "DOWN", "1"], note: "Sets fraction display to a b/c format so division shows quotient and remainder." },
      { label: "Integer Truncation Mode (BASE-Dec)", keys: ["MODE", "3"], note: "Switches to BASE mode (`d` Decimal). Division drops decimals automatically (gives Int(k/m)). Press MODE 1 when done!" }
    ],
    recipes: [
      {
        title: "1. Modulo / Hash Bucket Check: k mod m",
        formula: "$k \\bmod m = k - m \\times \\text{Int}(k \\div m)$",
        keystrokes: [
          "Method A (Universal COMP mode — zero fraction reduction traps): Press [k] [÷] [m] [=]. Read the integer part `q` before the decimal point. Then type [k] [-] [m] [×] [q] [=].",
          "Method B (ab/c Mixed Fraction shortcut): Press [k] [ab/c] [m] [=]. Display reads `q ⌟ r ⌟ m`, where `r` is the remainder (if denominator simplified, multiply `r` by `m ÷ shown_denom`, or just subtract `q × m` from `k`).",
          "Method C (BASE-Dec mode): [MODE] [3], ensure `d` is on screen, type [k] [÷] [m] [=] to get exact `q`, then [k] [-] [m] [×] [Ans] [=] to get exact remainder!"
        ],
        example: "Check `4199 mod 10`: `4199 ÷ 10 = 419.9` (`Int = 419`) -> `4199 - 10 × 419 = 9`. Or `6173 ab/c 10 = 617 ⌟ 3 ⌟ 10` -> remainder `3`.",
        checkUse: "Verifies every Division Hash, Linear Probe wrap, Quadratic Probe, Double Hashing `h2(k)`, and Circular Queue `(rear + 1) % size`."
      },
      {
        title: "2. Binary Tree / Tower of Hanoi / AVL Max Nodes: 2^h - 1",
        formula: "$N_{\\max} = 2^h - 1$ (and level nodes $2^{L-1}$)",
        keystrokes: [
          "Type [2] [^] [h] [-] [1] [=].",
          "For level count (root at level 1): type [2] [^] [(] [L] [-] [1] [)] [=]."
        ],
        example: "Check max nodes for height `5` (June 2026 Q13): [2] [^] [5] [-] [1] [=] -> `31`. Tower of Hanoi 4 disks (June 2025 Q11): `2^4 - 1 = 15`.",
        checkUse: "Prevents off-by-one errors between $2^h$, $2^h - 1$, and $2^{h+1} - 1$ in MCQs."
      },
      {
        title: "3. Tree Height & Asymptotic Logarithm Check: log2(n)",
        formula: "$\\log_2(n) = \\frac{\\log_{10}(n)}{\\log_{10}(2)}$",
        keystrokes: [
          "Type [log] [n] [÷] [log] [2] [=]."
        ],
        example: "Red-Black Tree bound $2 \\cdot \\log_2(n + 1)$ for $n = 15$: [2] [×] [(] [log] [16] [÷] [log] [2] [)] [=] -> `8`.",
        checkUse: "Checks BST/AVL/RB height bounds and compares $n \\log_2 n$ vs $n^2$ for concrete $n$."
      },
      {
        title: "4. Quadratic & Double Hashing Probe Verification",
        formula: "Quad: $(h_0 + i^2) \\bmod m$ | Double: $(h_1 + i \\cdot h_2) \\bmod m$",
        keystrokes: [
          "Compute probe offset numerator `val = h0 + i [x^2]` (or `h1 + i × h2`).",
          "Then verify `(val) - m × Int(val ÷ m)` as in Recipe 1."
        ],
        example: "Table `m = 10`, `h0 = 9`, probe `i = 3`: `9 + 3^2 = 18` -> `18 - 10 × 1 = 8` (slot `8`).",
        checkUse: "Eliminates mental arithmetic slips on multi-collision Quadratic & Double Hashing problems."
      },
      {
        title: "5. Postfix Evaluation & Dijkstra / MST Cost Totals",
        formula: "Stepwise `Ans` chaining and `M+` accumulation",
        keystrokes: [
          "Type each intermediate operation `[=]` and verify it matches your stack top.",
          "For MST total cost: clear memory ([SHIFT] [CLR] [1] [=] or track manually), sum all `|V|-1` chosen edge weights with `[+]` and verify total twice."
        ],
        example: "Nov 2025 Q27 Dijkstra check for path `0 -> 7 -> 6 -> 5 -> 2`: `8 + 1 + 2 + 4 = 15` vs `0 -> 1 -> 2`: `4 + 8 = 12` (`12` wins!).",
        checkUse: "Catches missed shorter paths in Dijkstra and missed addition errors in 8M/15M MST tables."
      }
    ]
  },

  formulas: [
    {
      unit: 1,
      title: "Unit 1: Complexity, Pointers & Dynamic Memory",
      items: [
        { name: "Asymptotic Order Hierarchy", formula: "$O(1) < O(\\log \\log n) < O(\\log n) < O(\\sqrt{n}) < O(n) < O(n \\log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)$", complexityOrNotes: "Essential for ranking MCQ functions" },
        { name: "Big-O / Omega / Theta", formula: "$O$: $f(n) \\le c\\,g(n)$; $\\Omega$: $f(n) \\ge c\\,g(n)$; $\\Theta$: $c_1 g(n) \\le f(n) \\le c_2 g(n)$ for $n \\ge n_0$", complexityOrNotes: "Upper, Lower, Tight bounds" },
        { name: "malloc vs calloc", formula: "`malloc(n * sizeof(T))` (garbage); `calloc(n, sizeof(T))` (zero-filled); return `void *`", complexityOrNotes: "Header: `<stdlib.h>`" },
        { name: "realloc & free", formula: "`p = realloc(p, newSize);` and `free(p); p = NULL;`", complexityOrNotes: "Setting `NULL` prevents dangling pointer" },
        { name: "Structure Pointer Access", formula: "`ptr->member` is identical to `(*ptr).member`", complexityOrNotes: "Dot `.` for struct var; Arrow `->` for pointer" },
        { name: "Row-Major 2D Array Offset", formula: "$\\text{Addr}(A[i][j]) = \\text{Base} + ((i \\cdot C) + j) \\times \\text{sizeof}(T)$", complexityOrNotes: "0-indexed matrix of $R$ rows, $C$ cols" }
      ]
    },
    {
      unit: 2,
      title: "Unit 2: Arrays, Linked Lists & Polynomials",
      items: [
        { name: "Array Access / Insert / Delete", formula: "Random access $O(1)$; Insert/Delete at beginning $O(n)$; End $O(1)$", complexityOrNotes: "Requires contiguous memory & shifting" },
        { name: "SLL Operations", formula: "Insert/Delete at head $O(1)$; Tail insert $O(n)$ (or $O(1)$ with tail ptr); Search $O(n)$", complexityOrNotes: "Count nodes = $O(n)$" },
        { name: "DLL Insertion / Deletion", formula: "4 pointers updated on middle insert/delete; $O(1)$ delete given node pointer", complexityOrNotes: "Needs `prev` + `next` pointers" },
        { name: "Circular Linked List Tail Check", formula: "Last node satisfies `tail->next == head` (no `NULL` terminator)", complexityOrNotes: "Used in round-robin & Josephus" },
        { name: "Josephus Survivor (step $k$)", formula: "$J(1, k) = 1,\\; J(n, k) = ((J(n-1, k) + k - 1) \\bmod n) + 1$", complexityOrNotes: "CLL simulation takes $O(nk)$" },
        { name: "Polynomial Addition", formula: "Merge two sorted lists of `coeff, exp` terms", complexityOrNotes: "Time $O(m + n)$, Space $O(m + n)$" },
        { name: "Sparse Matrix 3-Tuple", formula: "Header `[R, C, nnz]` + `nnz` rows `[row, col, val]`", complexityOrNotes: "Saves space when $nnz < (R \\cdot C - 1)/3$" }
      ]
    },
    {
      unit: 3,
      title: "Unit 3: Stacks, Expressions & Queues",
      items: [
        { name: "Stack Array Conditions", formula: "Empty / Underflow: `top == -1`; Full / Overflow: `top == MAXSIZE - 1`", complexityOrNotes: "Push / Pop / Peek all $O(1)$" },
        { name: "Operator Precedence", formula: "`^` (3, Right-to-Left) > `* / %` (2, Left-to-Right) > `+ -` (1, Left-to-Right)", complexityOrNotes: "Parentheses `()` dictate explicit grouping" },
        { name: "Infix-Postfix Time & Space", formula: "Each token pushed/popped at most once", complexityOrNotes: "Time $O(n)$, Auxiliary Space $O(n)$" },
        { name: "Tower of Hanoi", formula: "$T(n) = 2T(n-1) + 1 = 2^n - 1$ moves", complexityOrNotes: "Time $O(2^n)$, Call-stack Space $O(n)$" },
        { name: "Circular Queue Full & Empty", formula: "Empty: `front == -1`; Full: `(rear + 1) % size == front`", complexityOrNotes: "Advance: `(idx + 1) % size`" },
        { name: "LL Queue Empty Enqueue", formula: "Inserting into empty queue updates BOTH `front` and `rear`", complexityOrNotes: "Enqueue / Dequeue $O(1)$" }
      ]
    },
    {
      unit: 4,
      title: "Unit 4: Trees, BST, AVL, B-Tree & Hashing",
      items: [
        { name: "Binary Tree Node Bounds", formula: "Level $L$ (root=1): max $2^{L-1}$; Height $h$ (root level 1): max $2^h - 1$ nodes; strict tree with $n_0$ leaves has $n_2 = n_0 - 1$ degree-2 nodes", complexityOrNotes: "Internal edges = $N - 1$" },
        { name: "BST Search / Insert / Delete", formula: "Average $O(\\log n)$ (balanced); Worst $O(n)$ (skewed)", complexityOrNotes: "Inorder gives sorted ascending order" },
        { name: "AVL Balance Factor & Height", formula: "$BF = h(L) - h(R) \\in \\{-1, 0, +1\\}$; Max height $\\approx 1.44 \\log_2(n+2)$", complexityOrNotes: "Search / Insert / Delete guaranteed $O(\\log n)$" },
        { name: "AVL Rotation Matrix", formula: "`LL` ($+2, \\ge 0$) -> Right; `RR` ($-2, \\le 0$) -> Left; `LR` ($+2, <0$) -> Left+Right; `RL` ($-2, >0$) -> Right+Left", complexityOrNotes: "Double rotations fix zigzag shapes" },
        { name: "Red-Black Tree Height", formula: "$h \\le 2 \\log_2(n + 1)$", complexityOrNotes: "Max 2 rotations on insert; faster inserts than AVL" },
        { name: "Order-$m$ B-Tree Bounds", formula: "Max children $m$, max keys $m-1$; Min non-root children $\\lceil m/2 \\rceil$, min keys $\\lceil m/2 \\rceil - 1$", complexityOrNotes: "All leaves sit at same depth" },
        { name: "Open Addressing Formulas", formula: "Linear: $(h(k)+i)\\bmod m$; Quad: $(h(k)+i^2)\\bmod m$; Double: $(h_1(k)+i\\cdot h_2(k))\\bmod m$", complexityOrNotes: "Load factor $\\alpha = n / m$" }
      ]
    },
    {
      unit: 5,
      title: "Unit 5: Graphs, Traversals, MST & Shortest Path",
      items: [
        { name: "Graph Edge Bounds", formula: "Undirected complete $K_n$: $n(n-1)/2$; Directed complete: $n(n-1)$", complexityOrNotes: "Tree on $n$ vertices has $n-1$ edges" },
        { name: "BFS vs DFS Complexity", formula: "Adj List: $O(V + E)$; Adj Matrix: $O(V^2)$", complexityOrNotes: "BFS uses Queue; DFS uses Stack" },
        { name: "Topological Sort", formula: "Valid ONLY for Directed Acyclic Graphs (DAG); starts at vertex with `indegree == 0`", complexityOrNotes: "Multiple valid orderings may exist" },
        { name: "Kruskal's MST", formula: "Sort edges ascending + Union-Find cycle check; $O(E \\log E)$", complexityOrNotes: "Best for sparse graphs; picks $|V|-1$ edges" },
        { name: "Prim's MST", formula: "Grow tree from root using Min-Heap; $O((V+E) \\log V)$ or $O(V^2)$", complexityOrNotes: "Dense matrix favors $O(V^2)$ Prim" },
        { name: "Dijkstra's Shortest Path", formula: "Greedy single-source shortest path; $O((V+E) \\log V)$ or $O(V^2)$", complexityOrNotes: "Requires non-negative edge weights ($w \\ge 0$)" }
      ]
    }
  ],

  flashcards: [
    { id: "fc-01", unit: 1, tag: "Pointers", front: "What is the exact difference between `ptr++` and `(*ptr)++` in C?", back: "`ptr++` advances the pointer address to the next element (adds `sizeof(*ptr)` bytes). `(*ptr)++` increments the value stored at that address.", examTip: "Common Unit 1 MCQ trap (Nov 2025 Q4)." },
    { id: "fc-02", unit: 1, tag: "DMA", front: "State the return type and initialization difference between `malloc()` and `calloc()`.", back: "Both return `void *` (or `NULL` on failure). `malloc(bytes)` takes 1 argument and leaves memory uninitialized (garbage); `calloc(n, size)` takes 2 arguments and zero-initializes all bytes.", examTip: "Always include `<stdlib.h>` and `if (p == NULL)`." },
    { id: "fc-03", unit: 1, tag: "Structs", front: "Why MUST a self-referential struct use a pointer (`struct Node *next;`) instead of embedding `struct Node next;`?", back: "Embedding `struct Node` directly causes infinite recursive size expansion at compile time. A pointer has fixed known size (4 or 8 bytes).", examTip: "Tested in June 2026 Q1." },
    { id: "fc-04", unit: 1, tag: "Complexity", front: "Give the formal condition for $f(n) = \\Theta(g(n))$.", back: "There exist positive constants $c_1, c_2 > 0$ and $n_0 \\ge 1$ such that $c_1\\, g(n) \\le f(n) \\le c_2\\, g(n)$ for all $n \\ge n_0$.", examTip: "Draw the upper/lower bounding curves in Q21(a)." },
    { id: "fc-05", unit: 1, tag: "Loops", front: "What is the time complexity of `for (i = 1; i <= n; i *= 2)`?", back: "$O(\\log_2 n)$ because $i$ takes values $1, 2, 4, \\dots, 2^k \\le n$, so $k \\le \\log_2 n$.", examTip: "Same for dividing `n /= 2`." },
    { id: "fc-06", unit: 1, tag: "Loops", front: "What is the time and space complexity of `while(i<=n){ j=1; while(j<=n){ sum+=i; j++; } i++; }`?", back: "Time = $\\Theta(n^2)$ (independent $n \\times n$ iterations); Auxiliary Space = $O(1)$ (only scalar variables).", examTip: "Tested directly in June 2026 Q21(b)." },
    { id: "fc-07", unit: 1, tag: "Structs", front: "How do you access a struct member `id` via a struct pointer `ptr`?", back: "`ptr->id` or `(*ptr).id` (note parentheses around `*ptr` are mandatory because `.` has higher precedence than `*`).", examTip: "June 2025 Q1." },
    { id: "fc-08", unit: 1, tag: "2D DMA", front: "In what order must you `free()` a dynamically allocated `r x c` 2D matrix `int **A`?", back: "First `for (i = 0; i < r; i++) free(A[i]);`, THEN `free(A);` (row buffers first, spine array last).", examTip: "Freeing `A` first causes memory leaks / dangling access." },

    { id: "fc-09", unit: 2, tag: "Arrays vs LL", front: "Why is inserting at the front of an array-based list $O(n)$ while in a Singly Linked List it is $O(1)$?", back: "Array insertion at index 0 shifts all $n$ existing elements right by 1 position ($O(n)$). SLL just creates a node, sets `new->next = head`, and updates `head = new` ($O(1)$).", examTip: "June 2025 Q5 & Q6." },
    { id: "fc-10", unit: 2, tag: "DLL", front: "How many pointers are modified when inserting a node in the middle of a Doubly Linked List?", back: "4 pointers: `new->next`, `new->prev`, `prevNode->next`, and `nextNode->prev`.", examTip: "June 2026 Q7." },
    { id: "fc-11", unit: 2, tag: "DLL vs SLL", front: "Which operation is strictly faster in a Doubly Linked List than a Singly Linked List?", back: "Deleting a node whose pointer/location is already given ($O(1)$ in DLL using `node->prev`, vs $O(n)$ in SLL to scan for the predecessor).", examTip: "Nov 2025 Q8." },
    { id: "fc-12", unit: 2, tag: "CLL", front: "In a Singly Circular Linked List with ONLY a `head` pointer, which operations take $O(n)$?", back: "Insertion at beginning, insertion at end, and deletion at beginning all take $O(n)$ because finding the last node to update `tail->next` requires traversing the full list (only maintaining a `tail` pointer makes them $O(1)$).", examTip: "June 2026 Q6 nuance!" },
    { id: "fc-13", unit: 2, tag: "Polynomial", front: "What are the 3 cases inside `add_polynomials(polyA, polyB)`?", back: "1) `p->exp > q->exp`: copy `p` term, advance `p`; 2) `q->exp > p->exp`: copy `q` term, advance `q`; 3) `p->exp == q->exp`: add coeffs (emit if non-zero), advance both. Follow with tail copy loops.", examTip: "Nov 2025 Q26 (15M)." },
    { id: "fc-14", unit: 2, tag: "Josephus", front: "Which data structure naturally models the Josephus Problem and what is the base recurrence?", back: "Circular Linked List. Recurrence (1-based): $J(1, k) = 1,\\; J(n, k) = ((J(n-1, k) + k - 1) \\bmod n) + 1$.", examTip: "June 2025 Q8 & Q22(b)." },
    { id: "fc-15", unit: 2, tag: "Sparse Matrix", front: "How is a sparse matrix stored in 3-tuple array representation?", back: "Row 0 stores `[totalRows, totalCols, nonZeroCount]`; subsequent rows store `[rowIdx, colIdx, value]` for non-zero entries only.", examTip: "June 2026 Q8." },
    { id: "fc-16", unit: 2, tag: "LL Reversal", front: "What are the optimal time and space complexities to reverse a Singly Linked List iteratively?", back: "Time = $O(n)$, Auxiliary Space = $O(1)$ using three pointers (`prev`, `curr`, `next`).", examTip: "June 2026 Q5." },

    { id: "fc-17", unit: 3, tag: "Stack Overflow", front: "What condition detects Stack Overflow in a 0-indexed array stack of capacity `MAXSIZE`?", back: "`top == MAXSIZE - 1` (and Stack Underflow / Empty is `top == -1`).", examTip: "June 2026 Q10." },
    { id: "fc-18", unit: 3, tag: "Operator Precedence", front: "What makes `^` (exponentiation) special during Infix-to-Postfix conversion?", back: "`^` has highest operator precedence AND is RIGHT-associative. So when `^` meets `^` on the stack top, do NOT pop — push the incoming `^`.", examTip: "Tested in Dec 2023 Q23 `D/E^F`." },
    { id: "fc-19", unit: 3, tag: "Postfix Eval", front: "When evaluating Postfix `A B -`, which popped operand goes on the left of `-`?", back: "Pop `op2 = pop()` (`B`), then `op1 = pop()` (`A`), then push `op1 - op2` (`A - B`). First popped is always the RIGHT operand!", examTip: "Applies to `-`, `/`, `%`, `^`." },
    { id: "fc-20", unit: 3, tag: "Tower of Hanoi", front: "How many moves does Tower of Hanoi require for $n$ disks, and for $n=4$?", back: "$2^n - 1$ moves. For $n = 4$: $2^4 - 1 = 15$ moves. Recursive time $O(2^n)$, auxiliary space $O(n)$.", examTip: "June 2025 Q11 & June 2026 Q22(a)." },
    { id: "fc-21", unit: 3, tag: "Circular Queue", front: "How do you check if a Circular Queue (with `-1` empty convention) is FULL?", back: "`(rear + 1) % size == front`.", examTip: "June 2025 Q12." },
    { id: "fc-22", unit: 3, tag: "Circular Queue", front: "In Circular Queue `Dequeue()`, what special check must run when `front == rear`?", back: "That was the LAST remaining element — set BOTH `front = -1` and `rear = -1` instead of incrementing `front`.", examTip: "Forgetting this leaves ghost pointers." },
    { id: "fc-23", unit: 3, tag: "Queue LL", front: "When inserting into an EMPTY Linked List Queue, which pointers change?", back: "BOTH `front` and `rear` pointers change from `NULL` to point to the new node.", examTip: "Nov 2025 Q12." },
    { id: "fc-24", unit: 3, tag: "Stack Apps", front: "List 4 classic applications that require a Stack.", back: "1) Function calls & recursion, 2) Balanced parentheses checking, 3) Infix-to-Postfix conversion & evaluation, 4) Undo/Browser history & DFS.", examTip: "June 2026 Q9 & Q23(a)." },

    { id: "fc-25", unit: 4, tag: "Tree Bounds", front: "What is the max number of nodes in a binary tree of height 5 (root at level 1) and at level $L$?", back: "Total max nodes = $2^5 - 1 = 31$. Max nodes at level $L$ (root level 1) = $2^{L-1}$.", examTip: "June 2025 Q13 & June 2026 Q13." },
    { id: "fc-26", unit: 4, tag: "Tree Recon", front: "Which pairs of traversals uniquely determine a general binary tree?", back: "`(Inorder + Preorder)` OR `(Inorder + Postorder)`. (`Preorder + Postorder` alone is NOT unique for general binary trees.)", examTip: "Inorder is mandatory to split Left vs Right." },
    { id: "fc-27", unit: 4, tag: "BST", front: "What traversal of a BST outputs sorted ascending order, and how do you delete a 2-child node?", back: "Inorder gives ascending order. Delete a 2-child node by replacing its key with its Inorder Successor (minimum key in right subtree) or Inorder Predecessor, then deleting that replacement node.", examTip: "Nov 2025 Q14." },
    { id: "fc-28", unit: 4, tag: "AVL Rotations", front: "Name the rotation required for inserting `10, 30, 20` vs `30, 20, 10` into an empty AVL tree.", back: "`10, 30, 20` creates `RL` imbalance (double rotation: Right at 30, Left at 10). `30, 20, 10` creates `LL` imbalance (single Right rotation at 30).", examTip: "June 2026 Q14 & June 2025 Q15." },
    { id: "fc-29", unit: 4, tag: "AVL Height", front: "What is the AVL recurrence $N(h)$ for minimum nodes of height $h$?", back: "$N(h) = N(h-1) + N(h-2) + 1$ (with $N(0)=1, N(1)=2$ when root height = 0, giving $N(3)=7$ so max edge-height for 7 nodes is 3; or $N(1)=1, N(2)=2, N(4)=7$ when root height = 1 -> max level-height 4).", examTip: "Nov 2025 Q15 (height 4 with root=1 convention)." },
    { id: "fc-30", unit: 4, tag: "Red-Black Tree", front: "State the 5 Red-Black Tree properties and its maximum height bound.", back: "1) Every node is Red or Black; 2) Root is Black; 3) NIL leaves are Black; 4) Red node has only Black children (no Red-Red); 5) Equal Black-height on all root-to-NIL paths. Max height = $2\\log_2(n+1)$.", examTip: "June 2025 Q16 & Q24(b)." },
    { id: "fc-31", unit: 4, tag: "B-Tree", front: "In an order-$m$ (or $m$-way) B-Tree, what are the max keys and min keys per non-root internal node?", back: "Max children = $m$, max keys = $m - 1$. Min children = $\\lceil m/2 \\rceil$, min keys = $\\lceil m/2 \\rceil - 1$.", examTip: "3-way B-Tree holds max 2 keys/node." },
    { id: "fc-32", unit: 4, tag: "Hashing", front: "Compare Linear Probing, Quadratic Probing, and Double Hashing on clustering.", back: "Linear suffers primary clustering (long contiguous blocks). Quadratic eliminates primary clustering but has secondary clustering (same initial hash probes same sequence). Double Hashing eliminates both!", examTip: "June 2025 Q17 & Q27." },

    { id: "fc-33", unit: 5, tag: "Graph Edges", front: "How many edges exist in a complete undirected graph $K_n$ and in a spanning tree of $n$ vertices?", back: "Complete undirected $K_n$: $n(n-1)/2$ edges. Any spanning tree of $n$ vertices: exactly $n - 1$ edges.", examTip: "Dec 2023 Q19." },
    { id: "fc-34", unit: 5, tag: "BFS vs DFS", front: "Which traversal uses a Queue and finds unweighted shortest paths, vs uses a Stack and detects cycles?", back: "BFS uses a Queue and finds unweighted shortest paths (number of edges). DFS uses a Stack/Recursion and detects cycles, connected components, and topological sort.", examTip: "June 2026 Q17." },
    { id: "fc-35", unit: 5, tag: "DFS Edges", front: "In a directed graph DFS, what edge classification detects a cycle?", back: "A **Back edge** $(u \\to v)$ where $v$ is an active ancestor of $u$ on the current recursion stack.", examTip: "June 2026 Q19." },
    { id: "fc-36", unit: 5, tag: "Topological Sort", front: "Which vertices are eligible first in Topological Sort, and what graph type is required?", back: "Vertices with `indegree == 0`. Graph MUST be a Directed Acyclic Graph (DAG), and multiple valid topological orders can exist.", examTip: "Nov 2025 Q19 & June 2025 Q18." },
    { id: "fc-37", unit: 5, tag: "Kruskal", front: "Which data structure does Kruskal's algorithm use to detect cycles efficiently in $O(E \\log E)$?", back: "Disjoint Set Union (Union-Find) with path compression and union by rank.", examTip: "June 2025 Q19." },
    { id: "fc-38", unit: 5, tag: "Prim", front: "How does Prim's MST selection rule differ from Kruskal's?", back: "Kruskal picks the global minimum-weight edge anywhere (avoiding cycles), forming a forest until connected. Prim grows ONE connected tree from a start vertex by picking the cheapest edge crossing from visited to unvisited vertices.", examTip: "Both produce an MST of identical minimum weight." },
    { id: "fc-39", unit: 5, tag: "Dijkstra", front: "Which data structure optimizes Dijkstra's algorithm, and when does Dijkstra fail?", back: "A Priority Queue (Min-Heap) gives $O((V+E)\\log V)$. Dijkstra FAILS if the graph contains any negative edge weights.", examTip: "June 2025 Q20 & June 2026 Q18." },
    { id: "fc-40", unit: 5, tag: "TSP vs MST", front: "In Part-A PYQs, how do SRM papers categorize Minimum Spanning Tree vs Traveling Salesman?", back: "MST connects all cities/nodes with minimum total cable/road cost without cycles (Prim/Kruskal). TSP (finding a min-cost Hamiltonian tour) is often solved/approximated via MST or DP (note Nov 2025 Q18 asks TSP MCQ!).", examTip: "Check Nov 2025 Q18 & June 2026 Q20." }
  ],

  crash: {
    unitSummaries: [
      {
        unit: 1,
        title: "Unit 1 Crash Sheet (Pointers, DMA & Complexity)",
        mustKnow: [
          "Return type of `malloc()`/`calloc()` is `void *` (header `<stdlib.h>`). `calloc` zeroes memory; `malloc` leaves garbage.",
          "Self-referential struct uses a pointer `struct Node *next;` to prevent infinite recursive size.",
          "Arrow `ptr->field` == `(*ptr).field`. Pointer increment `ptr++` moves by `sizeof(*ptr)` bytes.",
          "Time complexity rules: single loop = $O(n)$, nested independent = $O(n^2)$, halving/doubling = $O(\\log n)$, dependent inner `1..i` = $O(n^2)$."
        ],
        mustWriteCode: [
          "2D Matrix DMA: `int **A = (int **)malloc(r * sizeof(int *)); for(i=0;i<r;i++) A[i]=(int *)calloc(c,sizeof(int));`",
          "Free 2D: `for(i=0;i<r;i++) free(A[i]); free(A);`"
        ]
      },
      {
        unit: 2,
        title: "Unit 2 Crash Sheet (Linked Lists & Polynomials)",
        mustKnow: [
          "Array insert/delete at beginning = $O(n)$ shifts; SLL insert/delete at head = $O(1)$.",
          "DLL middle insert/delete touches 4 pointers (`prev`/`next` of new node + both neighbors) and supports $O(1)$ delete given node pointer.",
          "Circular LL end condition: `temp->next == head`. Josephus uses CLL.",
          "Sparse matrix 3-tuple header `[rows, cols, nnz]` followed by `[r, c, val]`."
        ],
        mustWriteCode: [
          "`add_polynomials(polyA, polyB)`: `while(p && q)` compare `p->exp` vs `q->exp` (3 branches: `>`, `<`, `==`), then two trailing `while` loops for leftovers."
        ]
      },
      {
        unit: 3,
        title: "Unit 3 Crash Sheet (Stacks & Queues)",
        mustKnow: [
          "Array stack overflow: `top == MAXSIZE - 1`; empty: `top == -1`.",
          "Precedence: `^` (Right-assoc) > `* / %` (Left-assoc) > `+ -` (Left-assoc).",
          "Postfix eval: pop `op2` FIRST, `op1` SECOND, push `op1 op op2`.",
          "Tower of Hanoi: $2^n - 1$ moves ($15$ for $n=4$).",
          "Circular queue: Full `(rear+1)%size == front`, Empty `front == -1`, reset both to `-1` when `front == rear` is dequeued."
        ],
        mustWriteCode: [
          "Circular Enqueue: `if(front==-1) front=rear=0; else rear=(rear+1)%SIZE; q[rear]=x;`"
        ]
      },
      {
        unit: 4,
        title: "Unit 4 Crash Sheet (Trees, AVL, B-Tree & Hashing)",
        mustKnow: [
          "Max nodes at level $L$ (root=1): $2^{L-1}$; total max in height $h$: $2^h - 1$.",
          "Tree reconstruction needs Inorder + (Preorder or Postorder).",
          "BST Inorder = sorted ascending. 2-child BST delete -> replace with Inorder Successor (min of right subtree).",
          "AVL `BF = h(L) - h(R)` in `{-1, 0, +1}`; `LL->Right`, `RR->Left`, `LR->Left+Right`, `RL->Right+Left`.",
          "RB Tree max height $2\\log_2(n+1)$. 3-way B-Tree max 2 keys/node.",
          "Hashing: Linear `(h+i)%m` (primary clustering), Quad `(h+i^2)%m` (secondary clustering), Double `(h1+i*h2)%m` (best open addressing)."
        ],
        mustWriteCode: [
          "AVL Right Rotate (`y` with left child `x`): `T2 = x->right; x->right = y; y->left = T2;` then update heights of `y` then `x`."
        ]
      },
      {
        unit: 5,
        title: "Unit 5 Crash Sheet (Graphs, MST & Dijkstra)",
        mustKnow: [
          "Complete undirected graph $K_n$: $n(n-1)/2$ edges. Spanning tree: $n - 1$ edges.",
          "BFS = Queue (shortest unweighted path); DFS = Stack/Recursion (Back edge = cycle).",
          "Topological Sort = DAG only, starts from `indegree == 0`, multiple orders possible.",
          "Kruskal = sorted edges + Disjoint Set (Union-Find), $O(E \\log E)$.",
          "Prim = grow tree from 1 vertex choosing min cut edge.",
          "Dijkstra = Min-Heap / `dist[]` table, non-negative weights only ($w \\ge 0$)."
        ],
        mustWriteCode: [
          "Dijkstra Relax: `if (!vis[v] && dist[u] + w < dist[v]) { dist[v] = dist[u] + w; parent[v] = u; }`"
        ]
      }
    ],

    topTraps: [
      { unit: 1, trap: "Assuming `calloc` takes 1 argument or `malloc` initializes to 0", fix: "`malloc(size)` takes 1 arg (garbage); `calloc(n, size)` takes 2 args (zeroed)." },
      { unit: 1, trap: "Confusing `ptr++` with `(*ptr)++`", fix: "`ptr++` shifts pointer to next element; `(*ptr)++` increments the target integer." },
      { unit: 1, trap: "Forgetting Space Complexity in loop analysis", fix: "Always state BOTH Time (e.g. $O(n^2)$) and Auxiliary Space (e.g. $O(1)$)." },
      { unit: 2, trap: "Losing the list head while inserting at front of SLL", fix: "Always set `newNode->next = head;` BEFORE `head = newNode;`." },
      { unit: 2, trap: "Stopping polynomial addition when one list ends", fix: "Always include two trailing `while` loops to copy leftover unmatched terms." },
      { unit: 2, trap: "Forgetting the header row in Sparse Matrix 3-tuple", fix: "Row 0 must be `[rows, cols, nnz]`." },
      { unit: 3, trap: "Popping `^` when another `^` arrives on infix-to-postfix stack", fix: "`^` is RIGHT-associative: push `^` onto `^`, only pop strictly higher precedence (none)." },
      { unit: 3, trap: "Evaluating `A B -` as `B - A`", fix: "Pop `op2` first (`B`), `op1` second (`A`), compute `op1 - op2` (`A - B`)." },
      { unit: 3, trap: "Leaving `front` unchanged when Circular Queue becomes empty", fix: "If `front == rear` during `Dequeue()`, reset BOTH `front = -1` and `rear = -1`." },
      { unit: 4, trap: "Mixing up AVL `LR` vs `RL` rotation order", fix: "Read the two letters from parent->child: `LR` means Left-rotate child first, then Right-rotate parent!" },
      { unit: 4, trap: "Using Preorder + Postorder to reconstruct a general tree", fix: "General binary tree reconstruction REQUIRES Inorder + (Preorder or Postorder)." },
      { unit: 4, trap: "Double Hashing `h2(k)` returning 0", fix: "Never let `h2(k) == 0` (infinite probe loop!). Use `R - (k % R)` or `1 + (k % (m - 1))`." },
      { unit: 4, trap: "Keeping old hash indices during Rehashing", fix: "Rehash every element using the NEW table size $m'$ (`k % m'`)." },
      { unit: 5, trap: "Symmetrizing a directed graph's Adjacency Matrix", fix: "For directed edge `u -> v`, set ONLY `M[u][v] = w`, NOT `M[v][u]`." },
      { unit: 5, trap: "Applying Dijkstra on graphs with negative edge weights", fix: "Dijkstra requires $w \\ge 0$; negative weights can violate greedy settlement (use Bellman-Ford)." },
      { unit: 5, trap: "Confusing Prim/Kruskal MST with Dijkstra Shortest Path Tree", fix: "MST minimizes sum of ALL edges in the spanning tree; Dijkstra minimizes path cost from ONE source to each vertex." }
    ],

    writingTemplates: [
      {
        title: "Template A: 8-Mark Code / Data Structure Question (e.g. DMA, SLL/DLL, Stack/Queue)",
        marks: "8 Marks",
        steps: [
          "1. Definition & Real-World Scenario (2 lines + 1 diagram box showing memory/pointers).",
          "2. Structure / Node Declaration (`struct` definition with exact types).",
          "3. Algorithm / Pseudocode for requested operations (bulleted numbered steps with overflow/underflow/NULL guards).",
          "4. Clean C Function(s) implementing the core operations.",
          "5. Time & Space Complexity table (Best / Average / Worst) + 1 mini dry-run example."
        ]
      },
      {
        title: "Template B: 8-Mark Numerical / Trace Question (e.g. Infix->Postfix, AVL, Hashing, MST)",
        marks: "8 Marks",
        steps: [
          "1. State the exact Rule / Formula (precedence table, $BF = h_L - h_R$, $h(k) = k \\bmod m$, or relaxation rule).",
          "2. Draw the Initial State (empty stack/table, or input graph).",
          "3. Present a clean Step-by-Step Trace Table (every symbol, every key probe, every rotation labeled `LL/RR/LR/RL`, or every vertex settled).",
          "4. Box the Final Result Diagram/Array clearly + state Total Cost / Final Expression / Load Factor.",
          "5. Write 2 lines on Time/Space Complexity & Comparison (e.g., clustering or cycle check)."
        ]
      },
      {
        title: "Template C: 15-Mark Part C Question (e.g. Polynomial Add, Dijkstra 9-node, System Design)",
        marks: "15 Marks",
        steps: [
          "1. Problem Formulation & Data Structure Design (draw node layout or graph representation + justify why chosen over arrays).",
          "2. Full Algorithm / Pseudocode covering ALL edge cases (e.g., unequal exponents, negative/empty checks, initialization).",
          "3. Detailed Worked Trace on the given dataset (complete iteration table showing every update, intermediate tree, or bucket shift).",
          "4. Complexity Analysis ($O, \\Omega, \\Theta$ time & auxiliary space) + Trade-off Comparison (e.g. vs arrays / vs Bellman-Ford / vs Chaining).",
          "5. Final Verified Output boxed cleanly at the bottom."
        ]
      },
      {
        title: "Template D: 40-Minute Part A OMR Strategy (20 x 1 = 20 Marks)",
        marks: "20 Marks",
        steps: [
          "1. Remember OMR sheet is collected at the 40th minute — leave minutes 35-40 purely for bubbling and re-verifying Q1-Q20.",
          "2. Answer fast conceptual definitions first (Units 1-5), flagging trace questions (circular queue, postfix, tree traversal, hashing) for a calm 60-second scratchpad trace.",
          "3. Use your scratchpad for `(rear+1)%size`, `In+Pre` root splitting, and `h(k)` tables — never do 6-step traces purely in your head."
        ]
      }
    ]
  }
};
