window.DSA_PAPERS_PART1 = [
  {
    "id": "may2023",
    "label": "May 2023",
    "code": "27MF3-21CSC201J",
    "sourceFile": "PYQ May 2023.pdf",
    "pattern": "20x1 + 5x8 (a OR b) + 1x15 (any 1 of 2) = 75 Marks",
    "mcqs": [
      {
        "id": "may2023-q1",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 1,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Arrays in C",
        "question": "How do you instantiate an array in C?",
        "diagramSvg": null,
        "options": {
          "A": "int Arr[ ] = New int (3);",
          "B": "int Arr [ 3];",
          "C": "int Arr[ ] = new int[3];",
          "D": "int Arr( ) = New int [3];"
        },
        "answer": "B",
        "why": "C does not have a `new` / `New` operator (those are C++/Java-style constructs). `int Arr[3];` is the only valid C array declaration."
      },
      {
        "id": "may2023-q2",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 2,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Arrays",
        "question": "Elements in an array are accessed",
        "diagramSvg": null,
        "options": {
          "A": "Randomly",
          "B": "Sequentially",
          "C": "Exponentially",
          "D": "Logarithmically"
        },
        "answer": "A",
        "why": "Because array elements occupy contiguous memory, `base + i * sizeof(type)` gives \\(O(1)\\) random (direct) access to any index."
      },
      {
        "id": "may2023-q3",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 3,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Classification of Data Structures",
        "question": "Which of the following data structure is non linear type?",
        "diagramSvg": null,
        "options": {
          "A": "Strings",
          "B": "Lists",
          "C": "Stacks",
          "D": "Hierarchical"
        },
        "answer": "D",
        "why": "Strings, lists, and stacks organize elements sequentially (linear), whereas hierarchical data structures such as trees and graphs are non-linear."
      },
      {
        "id": "may2023-q4",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 4,
        "unit": 1,
        "co": 1,
        "bl": 2,
        "topic": "Structures with Pointers",
        "question": "What will be the output of the following code?\nstruct student\n{\nCHAR *C;\n};\nvoid main( )\n{\nstruct student *S ;\nS->C = \"HELLO\";\nprintf(\"%S\", S->C);\n}",
        "diagramSvg": null,
        "options": {
          "A": "Hello",
          "B": "Segmentation fault",
          "C": "Runtime error",
          "D": "Nothing"
        },
        "answer": "B",
        "why": "Pointer `S` is declared without allocating memory (`malloc`) or pointing to a `struct student` variable. Dereferencing uninitialized `S->C` causes a segmentation fault at runtime."
      },
      {
        "id": "may2023-q5",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 5,
        "unit": 2,
        "co": 1,
        "bl": 1,
        "topic": "Linked List Benefits",
        "question": "Linked list data structure offers considerable saving in _____________",
        "diagramSvg": null,
        "options": {
          "A": "Computational time",
          "B": "Space utilization",
          "C": "Space utilization and computational time",
          "D": "Speed utilization"
        },
        "answer": "C",
        "why": "Dynamic allocation avoids unused pre-allocated array space, and insertions/deletions avoid shifting elements, saving both space utilization and computational time."
      },
      {
        "id": "may2023-q6",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 6,
        "unit": 2,
        "co": 2,
        "bl": 1,
        "topic": "Doubly Linked List",
        "question": "Which of the following is false about a doubly linked list?",
        "diagramSvg": null,
        "options": {
          "A": "We can navigate in both the directions",
          "B": "It requires more space than a singly linked list",
          "C": "The insertion and deletion of a node take a bit longer time",
          "D": "Implementing a doubly linked list is easier than singly linked list"
        },
        "answer": "D",
        "why": "A doubly linked list maintains both `prev` and `next` pointers (requiring up to 4 pointer updates on insert/delete), making its implementation more complex than a singly linked list."
      },
      {
        "id": "may2023-q7",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 7,
        "unit": 2,
        "co": 2,
        "bl": 1,
        "topic": "Circular Linked List",
        "question": "Which of the following is false about a circular linked list?",
        "diagramSvg": null,
        "options": {
          "A": "Every node has a successor",
          "B": "Time complexity of inserting a new node at the head of the list is O(1)",
          "C": "The complexity for deleting the last node is O(n).",
          "D": "We can traverse the whole circular linked list, starting from any point"
        },
        "answer": "B",
        "why": "In a standard head-only circular singly linked list, inserting at the head requires traversing \\(O(n)\\) to find the last node so its `next` pointer can point to the new head."
      },
      {
        "id": "may2023-q8",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 8,
        "unit": 2,
        "co": 2,
        "bl": 2,
        "topic": "Linked List Applications",
        "question": "Which of these is not an application of a linked list?",
        "diagramSvg": null,
        "options": {
          "A": "To implement file system",
          "B": "For separate chaining in hash-tables",
          "C": "To implement non-binary trees",
          "D": "Random access of elements"
        },
        "answer": "D",
        "why": "Linked lists only support sequential traversal in \\(O(n)\\) time; they cannot provide \\(O(1)\\) random access by index."
      },
      {
        "id": "may2023-q9",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 9,
        "unit": 3,
        "co": 3,
        "bl": 1,
        "topic": "Stack Applications",
        "question": "The data structure required to check whether an expression contains balanced parenthesis is",
        "diagramSvg": null,
        "options": {
          "A": "Stack",
          "B": "Queue",
          "C": "Array",
          "D": "Tree"
        },
        "answer": "A",
        "why": "Opening brackets are pushed onto a stack and matched/popped in LIFO order when each closing bracket is scanned."
      },
      {
        "id": "may2023-q10",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 10,
        "unit": 3,
        "co": 3,
        "bl": 2,
        "topic": "Infix to Prefix Conversion",
        "question": "The prefix form of A-B / (C*D^E) is?",
        "diagramSvg": null,
        "options": {
          "A": "-/*^ACBDE",
          "B": "-ABCD * ^DE",
          "C": "-A/B*C^DE",
          "D": "-A/BC*^DE"
        },
        "answer": "C",
        "why": "Evaluating by precedence: `D^E` -> `^DE`, `C*(^DE)` -> `*C^DE`, `B/(*C^DE)` -> `/B*C^DE`, and `A-(/B*C^DE)` -> `-A/B*C^DE`."
      },
      {
        "id": "may2023-q11",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 11,
        "unit": 3,
        "co": 3,
        "bl": 1,
        "topic": "Queue Fundamentals",
        "question": "A queue follows __________",
        "diagramSvg": null,
        "options": {
          "A": "FIFO (First in First Out) principle",
          "B": "LIFO (Last in First Out) principle",
          "C": "Ordered array",
          "D": "Linear tree"
        },
        "answer": "A",
        "why": "Elements are inserted at the rear and removed from the front in First-In First-Out (FIFO) order."
      },
      {
        "id": "may2023-q12",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 12,
        "unit": 3,
        "co": 2,
        "bl": 1,
        "topic": "Linear Queue Array Full Condition",
        "question": "A normal queue, if implemented using an array of size max-size gets full when?",
        "diagramSvg": null,
        "options": {
          "A": "Rear = Max - size - 1",
          "B": "Front = (rear + 1) mod max size",
          "C": "Front = Rear + 1",
          "D": "Rear = Front"
        },
        "answer": "A",
        "why": "In a 0-indexed normal (linear) array queue of capacity `max-size`, valid indices run from `0` to `max-size - 1`, so overflow occurs when `Rear == max-size - 1`."
      },
      {
        "id": "may2023-q13",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 13,
        "unit": 3,
        "co": 3,
        "bl": 1,
        "topic": "Queue Definition",
        "question": "A linear list of elements in which deletion can be done from one end (front) and insertion can take place only at the other end (rear) is known as ___________.",
        "diagramSvg": null,
        "options": {
          "A": "Queue",
          "B": "Stack",
          "C": "Tree",
          "D": "Linked list"
        },
        "answer": "A",
        "why": "Insertion at `rear` and deletion at `front` defines the Queue ADT."
      },
      {
        "id": "may2023-q14",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 14,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "Binary Tree Definitions",
        "question": "What is a full binary tree?",
        "diagramSvg": null,
        "options": {
          "A": "Each node has exactly zero or two children",
          "B": "Each node has exactly two children",
          "C": "All the leaves are at the same level",
          "D": "Each node has exactly one or two children"
        },
        "answer": "A",
        "why": "In a full (strict/proper) binary tree, every node has either 0 children (leaf) or 2 children (internal node) — never 1 child."
      },
      {
        "id": "may2023-q15",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 15,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "Binary Tree Traversals",
        "question": "For the binary tree, find the pre order traversal sequence.",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 340 210\" width=\"340\" height=\"210\" role=\"img\" aria-label=\"may23-q15 diagram\"><line x1=\"157.3\" y1=\"35.8\" x2=\"117.7\" y2=\"66.2\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"182.7\" y1=\"35.8\" x2=\"222.3\" y2=\"66.2\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"95.2\" y1=\"88.7\" x2=\"74.8\" y2=\"115.3\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"113.9\" y1=\"89.3\" x2=\"131.1\" y2=\"114.7\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"57.2\" y1=\"142.0\" x2=\"42.8\" y2=\"168.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"72.8\" y1=\"142.0\" x2=\"87.2\" y2=\"168.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"226.1\" y1=\"89.3\" x2=\"208.9\" y2=\"114.7\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"244.8\" y1=\"88.7\" x2=\"265.2\" y2=\"115.3\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"267.2\" y1=\"142.0\" x2=\"252.8\" y2=\"168.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"282.8\" y1=\"142.0\" x2=\"297.2\" y2=\"168.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"170\" cy=\"26\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"170\" y=\"26\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><circle cx=\"105\" cy=\"76\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"105\" y=\"76\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><circle cx=\"235\" cy=\"76\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"235\" y=\"76\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><circle cx=\"65\" cy=\"128\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"65\" y=\"128\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><circle cx=\"140\" cy=\"128\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"140\" y=\"128\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><circle cx=\"200\" cy=\"128\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"200\" y=\"128\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><circle cx=\"275\" cy=\"128\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"275\" y=\"128\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><circle cx=\"35\" cy=\"182\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"35\" y=\"182\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text><circle cx=\"95\" cy=\"182\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"95\" y=\"182\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">I</text><circle cx=\"245\" cy=\"182\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"245\" y=\"182\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">J</text><circle cx=\"305\" cy=\"182\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"305\" y=\"182\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">K</text></svg>",
        "options": {
          "A": "H I D E G F J K G C A",
          "B": "H D I B E A F C J G K",
          "C": "A B D H I E C F G J K",
          "D": "A B C D E F G H I J K"
        },
        "answer": "C",
        "why": "Pre-order (Root-Left-Right) visits `A`, then left subtree `B -> D -> H -> I -> E`, then right subtree `C -> F -> G -> J -> K`."
      },
      {
        "id": "may2023-q16",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 16,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "Hashing / Direct Addressing",
        "question": "What is direct addressing?",
        "diagramSvg": null,
        "options": {
          "A": "Distinct array position for every possible key",
          "B": "Fewer array positions than keys",
          "C": "Fewer keys than array positions",
          "D": "Same array position for all keys"
        },
        "answer": "A",
        "why": "A direct-address table reserves a unique slot `T[k]` for every key `k` in the key universe \\(U\\), giving \\(O(1)\\) worst-case lookup."
      },
      {
        "id": "may2023-q17",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 17,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "Hash Tables",
        "question": "What data organization method is used in Hash tables?",
        "diagramSvg": null,
        "options": {
          "A": "Stack",
          "B": "Array",
          "C": "Linked list",
          "D": "Queue"
        },
        "answer": "B",
        "why": "A hash table uses a contiguous bucket array indexed directly by the computed hash value `h(key)`."
      },
      {
        "id": "may2023-q18",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 18,
        "unit": 5,
        "co": 5,
        "bl": 1,
        "topic": "Graph Representation",
        "question": "What would be the number of zeros in the adjacency matrix of the given graph?",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 154\" width=\"220\" height=\"154\" role=\"img\" aria-label=\"may23-q18 diagram\"><line x1=\"55.0\" y1=\"49.0\" x2=\"55.0\" y2=\"105.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"72.0\" y1=\"122.0\" x2=\"148.0\" y2=\"122.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"165.0\" y1=\"49.0\" x2=\"165.0\" y2=\"105.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"55\" cy=\"32\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"55\" y=\"32\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><circle cx=\"165\" cy=\"32\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"165\" y=\"32\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><circle cx=\"55\" cy=\"122\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"55\" y=\"122\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><circle cx=\"165\" cy=\"122\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"165\" y=\"122\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">4</text></svg>",
        "options": {
          "A": "10",
          "B": "6",
          "C": "16",
          "D": "0"
        },
        "answer": "A",
        "why": "The 4-vertex undirected graph has 3 edges (`1-3`, `3-4`, `2-4`). Its \\(4 \\times 4 = 16\\) adjacency matrix has \\(3 \\times 2 = 6\\) ones and \\(16 - 6 = 10\\) zeros."
      },
      {
        "id": "may2023-q19",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 19,
        "unit": 5,
        "co": 5,
        "bl": 1,
        "topic": "Minimum Spanning Tree Applications",
        "question": "The traveling salesman problem can be solved using ___________",
        "diagramSvg": null,
        "options": {
          "A": "A spanning tree",
          "B": "A minimum spanning tree",
          "C": "Bellman - Ford algorithm",
          "D": "DFS traversal"
        },
        "answer": "B",
        "why": "A Minimum Spanning Tree provides the standard lower bound and 2-approximation tour construction (preorder walk of MST) for metric TSP."
      },
      {
        "id": "may2023-q20",
        "paperId": "may2023",
        "paperLabel": "May 2023",
        "qNum": 20,
        "unit": 5,
        "co": 5,
        "bl": 1,
        "topic": "Dijkstra's Algorithm",
        "question": "DIJKSTRA's algorithm is used to solve _____ problem",
        "diagramSvg": null,
        "options": {
          "A": "All pair shortest path",
          "B": "Single source shortest path",
          "C": "Network flow",
          "D": "Sorting"
        },
        "answer": "B",
        "why": "Dijkstra's greedy algorithm computes shortest paths from one source vertex to all other vertices in a graph with non-negative edge weights."
      }
    ],
    "partB": [
      {
        "id": "may2023-q21a",
        "qNum": "21a",
        "orGroup": "21",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 1,
        "topic": "2D Array & Matrix Multiplication",
        "question": "Define a function to multiply two m x n matrices and return the resultant matrix.",
        "diagramSvg": null,
        "outline": [
          "State dimension compatibility: to multiply two matrices \\(A_{m \\times n}\\) and \\(B_{p \\times q}\\), require \\(n = p\\) (for two \\(m \\times n\\) matrices, both must be square \\(m = n\\)); result has size \\(m \\times q\\).",
          "Allocate the resultant matrix dynamically using `malloc` (`int **C`) so it remains valid after returning from the function.",
          "Write nested loops `for(i=0;i<m;i++) for(j=0;j<q;j++) { C[i][j]=0; for(k=0;k<n;k++) C[i][j]+=A[i][k]*B[k][j]; }` and `return C;`.",
          "Note time complexity \\(O(m \\cdot n \\cdot q)\\) (or \\(O(n^3)\\) for \\(n \\times n\\)) and space complexity \\(O(m \\cdot q)\\)."
        ],
        "isNumerical": false
      },
      {
        "id": "may2023-q21b",
        "qNum": "21b",
        "orGroup": "21",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 1,
        "topic": "Asymptotic Notations",
        "question": "How mathematical notations are used to measure the complexity of the algorithm? Explain different notations used.",
        "diagramSvg": null,
        "outline": [
          "Explain why asymptotic analysis measures growth rate as \\(n \\to \\infty\\) independently of hardware/compiler.",
          "Define Big-Oh \\(O(g(n))\\): upper bound \\(0 \\le f(n) \\le c \\cdot g(n)\\ \\forall n \\ge n_0\\) (worst-case bound) with graph & example.",
          "Define Big-Omega \\(\\Omega(g(n))\\): lower bound \\(0 \\le c \\cdot g(n) \\le f(n)\\ \\forall n \\ge n_0\\) (best-case bound) with graph & example.",
          "Define Big-Theta \\(\\Theta(g(n))\\): tight bound \\(c_1 g(n) \\le f(n) \\le c_2 g(n)\\) (plus brief mention of Little-o / Little-omega) and standard growth hierarchy."
        ],
        "isNumerical": false
      },
      {
        "id": "may2023-q22a",
        "qNum": "22a",
        "orGroup": "22",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 2,
        "topic": "Polynomial Subtraction using Linked List",
        "question": "Write an algorithm to demonstrate a polynomial equation using linked list for subtraction of two polynomials equations.",
        "diagramSvg": null,
        "outline": [
          "Define node structure: `struct PolyNode { int coeff; int exp; struct PolyNode *next; };`.",
          "Maintain pointers `p = poly1`, `q = poly2` sorted in descending exponent order; compute `poly1 - poly2`.",
          "While `p != NULL && q != NULL`: if `p->exp > q->exp`, append `(p->coeff, p->exp)` and advance `p`; if `p->exp < q->exp`, append `(-q->coeff, q->exp)` and advance `q`; if `p->exp == q->exp`, compute `diff = p->coeff - q->coeff`, append if `diff != 0`, and advance both.",
          "Copy remaining terms of `p` as-is and negate coefficients of remaining terms of `q`; trace a quick example like \\((5x^2 + 3x + 2) - (2x^2 + 4x - 1) = 3x^2 - x + 3\\)."
        ],
        "isNumerical": false
      },
      {
        "id": "may2023-q22b",
        "qNum": "22b",
        "orGroup": "22",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 2,
        "topic": "Array Insertion with Minimum Shifts",
        "question": "Consider an array A[1:n]. Given a position, write an algorithm to insert an element in the array. If the position is empty, the element is inserted easily. If the position is already occupied the element should be inserted with the minimum number of shifts (Note: The elements can shift to the left or to the right to make the minimum number of moves).",
        "diagramSvg": null,
        "outline": [
          "Check bounds (`1 <= pos <= n`). If `A[pos]` is empty/sentinel, directly set `A[pos] = val` in \\(O(1)\\) (0 shifts).",
          "If `A[pos]` is occupied, scan leftward for nearest empty slot `L < pos` (cost `pos - L` left shifts) and rightward for nearest empty slot `R > pos` (cost `R - pos` right shifts).",
          "Compare `pos - L` vs `R - pos` (ignoring unavailable side if full on that side); if both sides are full, report overflow.",
          "Shift elements one step toward the closer empty slot (`for i = L to pos-1: A[i]=A[i+1]` or `for i = R downto pos+1: A[i]=A[i-1]`), then place `A[pos] = val`."
        ],
        "isNumerical": false
      },
      {
        "id": "may2023-q23a",
        "qNum": "23a",
        "orGroup": "23",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 3,
        "topic": "Infix to Postfix Conversion",
        "question": "Write an algorithm to convert an infix expression to a postfix expression. Trace the algorithm to convert the infix expression a+b * c/d+e/f to a postfix expression.",
        "diagramSvg": null,
        "outline": [
          "State precedence (`^` > `*`,`/` > `+`,`-`) and left-to-right associativity for `+,-,*,/`, using an operator stack.",
          "Algorithm: operands go directly to output; `(` is pushed; `)` pops until `(`; operators pop stack while top has higher or equal precedence (for left-assoc), then push current operator; pop remaining stack at end.",
          "Trace `a + b * c / d + e / f` token by token: `a` -> `a`; `+` push `[+]`; `b` -> `ab`; `*` push `[+, *]`; `c` -> `abc`; `/` pops `*` -> `abc*`, push `[+, /]`; `d` -> `abc*d`; `+` pops `/` and `+` -> `abc*d/+`, push `[+]`; `e` -> `abc*d/+e`; `/` push `[+, /]`; `f` -> `abc*d/+ef`; end pops `/`, `+`.",
          "Final Postfix Expression: `abc*d/+ef/+`."
        ],
        "isNumerical": true
      },
      {
        "id": "may2023-q23b",
        "qNum": "23b",
        "orGroup": "23",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 3,
        "topic": "Linked Stack (Push & Pop)",
        "question": "Give algorithms for push and pop operations on stack using a linked list with suitable pictorial representations.",
        "diagramSvg": null,
        "outline": [
          "Define node `struct Node { int data; struct Node *next; };` with `top = NULL` representing the head of the singly linked list.",
          "`push(val)`: allocate `newNode`, check `NULL` overflow, set `newNode->data = val`, `newNode->next = top`, `top = newNode` in \\(O(1)\\).",
          "`pop()`: check underflow (`top == NULL`), save `temp = top`, read `val = top->data`, update `top = top->next`, `free(temp)` in \\(O(1)\\).",
          "Draw box-and-pointer diagram before and after `push` and `pop` at `top`."
        ],
        "isNumerical": false
      },
      {
        "id": "may2023-q24a",
        "qNum": "24a",
        "orGroup": "24",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 4,
        "topic": "BST Insertion & Deletion Algorithms",
        "question": "Write appropriate algorithm for inserting and deleting a node in a binary search tree.",
        "diagramSvg": null,
        "outline": [
          "State BST invariant (`left < root < right`) and node struct (`data`, `left`, `right`).",
          "`insert(root, key)`: if `root == NULL` create node; else recurse left if `key < root->data`, right if `key > root->data`.",
          "`delete(root, key)` handling all 3 cases: (1) leaf node -> free and return `NULL`; (2) one child -> return non-null child; (3) two children -> find inorder successor (`minValueNode(root->right)`), copy its key, and delete successor from `root->right`.",
          "Illustrate each deletion case briefly with a small tree diagram and mention \\(O(h)\\) complexity."
        ],
        "isNumerical": false
      },
      {
        "id": "may2023-q24b",
        "qNum": "24b",
        "orGroup": "24",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 4,
        "topic": "B+ Tree Construction & BST vs AVL",
        "question": "i. Create a B+tree of order - 5 for the following data arriving in sequence 90, 27, 7, 9, 18, 21, 3, 4, 16, 11, 21, 72 (4 Marks)\nii. Compare BST with AVL tree. (4 Marks)",
        "diagramSvg": null,
        "outline": [
          "(i) Order \\(m = 5\\) means max keys per node = \\(4\\), min keys in non-root leaf = \\(2\\). Insert `90, 27, 7, 9` -> leaf `[7, 9, 27, 90]`. Inserting `18` overflows `[7, 9, 18, 27, 90]`: split at middle key `18` -> root `[18]`, leaves `[7, 9]` and `[18, 27, 90]` (leaf copy retained).",
          "Insert `21, 3, 4, 16` -> left leaf overflows `[3, 4, 7, 9, 16]`, split & promote `7` -> root `[7, 18]`, leaves `[3, 4]`, `[7, 9, 16]`, `[18, 21, 27, 90]`.",
          "Insert `11`, duplicate `21` (if allowed in leaf) -> `[18, 21, 21, 27, 90]` overflows, split & promote `21` -> root `[7, 18, 21]`, leaves `[3, 4]`, `[7, 9, 11, 16]`, `[18, 21]`, `[21, 27, 90]` (or `[18, 21]`, `[21, 27, 72, 90]` after `72`; if duplicates skipped, `[18, 21, 27, 72, 90]` splits promoting `27` -> root `[7, 18, 27]`, leaves `[18, 21]` and `[27, 72, 90]`). State duplicate-handling assumption clearly.",
          "(ii) Compare BST vs AVL: height (worst-case \\(O(n)\\) skewed vs \\(O(\\log n)\\) balanced), balance factor \\(BF \\in \\{-1,0,1\\}\\), rotations overhead on insert/delete, search efficiency."
        ],
        "isNumerical": true
      },
      {
        "id": "may2023-q25a",
        "qNum": "25a",
        "orGroup": "25",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 5,
        "topic": "Graph Adjacency List & Matrix",
        "question": "Consider the graph given below show its adjacency list and adjacency matrix in the memory.",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 240 160\" width=\"240\" height=\"160\" role=\"img\" aria-label=\"may23-q25a diagram\"><defs><marker id=\"arr-may23-q25a\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\"><path d=\"M 0 1.5 L 9 5 L 0 8.5 z\" fill=\"#94a3b8\"/></marker></defs><line x1=\"72.0\" y1=\"34.0\" x2=\"165.0\" y2=\"34.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may23-q25a)\"/><line x1=\"55.0\" y1=\"51.0\" x2=\"55.0\" y2=\"106.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may23-q25a)\"/><line x1=\"171.1\" y1=\"43.8\" x2=\"71.3\" y2=\"114.4\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may23-q25a)\"/><line x1=\"185.0\" y1=\"51.0\" x2=\"185.0\" y2=\"106.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may23-q25a)\"/><line x1=\"72.0\" y1=\"126.0\" x2=\"165.0\" y2=\"126.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may23-q25a)\"/><line x1=\"171.1\" y1=\"116.2\" x2=\"71.3\" y2=\"45.6\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may23-q25a)\"/><circle cx=\"55\" cy=\"34\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"55\" y=\"34\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><circle cx=\"185\" cy=\"34\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"185\" y=\"34\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><circle cx=\"55\" cy=\"126\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"55\" y=\"126\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><circle cx=\"185\" cy=\"126\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"185\" y=\"126\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text></svg>",
        "outline": [
          "List directed edges from the diagram (4 vertices A, B, C, D): `A->B`, `A->C`, `B->C`, `B->D`, `C->D`, `D->A`.",
          "Build \\(4 \\times 4\\) Adjacency Matrix (rows/cols A, B, C, D): Row A=`[0,1,1,0]`, Row B=`[0,0,1,1]`, Row C=`[0,0,0,1]`, Row D=`[1,0,0,0]`.",
          "Build Adjacency List in memory: `A -> B -> C -> NULL`; `B -> C -> D -> NULL`; `C -> D -> NULL`; `D -> A -> NULL`.",
          "Compare \\(O(V^2)\\) matrix space vs \\(O(V+E)\\) list space."
        ],
        "isNumerical": true
      },
      {
        "id": "may2023-q25b",
        "qNum": "25b",
        "orGroup": "25",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 5,
        "topic": "Kruskal's Algorithm",
        "question": "Illustrate Kruskal's algorithm to find the minimum spanning tree of a graph.",
        "diagramSvg": null,
        "outline": [
          "State Kruskal's greedy rule: sort all edges in ascending order of weight and add edges that do not form a cycle (checked via Disjoint Set Union-Find) until \\(V - 1\\) edges are selected.",
          "Write clear pseudocode using `Find(u)` and `Union(u, v)`.",
          "Trace step-by-step on a clean 5-6 vertex weighted graph example showing accepted and rejected (cycle-forming) edges and total MST cost.",
          "State time complexity \\(O(E \\log E)\\)."
        ],
        "isNumerical": false
      }
    ],
    "partC": [
      {
        "id": "may2023-q26",
        "qNum": "26",
        "orGroup": "26-27",
        "marks": 15,
        "unit": 4,
        "topic": "Hashing: Chaining, Linear & Double Hashing",
        "question": "Consider a hash table with 9 slots. The hash function is h(k) = k mod 9. The following keys are inserted in order 5, 28, 19, 15, 20, 33, 12, 17, 10. Draw the contents of the hash table when the collisions are solved by\ni. Chaining\nii. Linear probing\niii. Double hashing. The second hash function h_2(x) = 7 - (x%7).",
        "diagramSvg": null,
        "outline": [
          "Compute base hashes `k mod 9`: `5->5`, `28->1`, `19->1`, `15->6`, `20->2`, `33->6`, `12->3`, `17->8`, `10->1`.",
          "(i) Chaining: `0: []`, `1: [28 -> 19 -> 10]`, `2: [20]`, `3: [12]`, `4: []`, `5: [5]`, `6: [15 -> 33]`, `7: []`, `8: [17]`.",
          "(ii) Linear Probing (`(h(k)+i) mod 9`): `5@5`, `28@1`, `19@2`, `15@6`, `20@3`, `33@7`, `12@4`, `17@8`, `10@0` -> Final array `[10, 28, 19, 20, 12, 5, 15, 33, 17]`.",
          "(iii) Double Hashing (`(h1 + j*h2) mod 9`, `h2(x) = 7 - (x%7)`): `5@5`; `28@1`; `19` (`h1=1, h2=2 -> 3`); `15@6`; `20@2`; `33` (`h1=6, h2=2 -> 8`); `12` (`h1=3, h2=2 -> 3,5,7 -> 7`); `17` (`h1=8, h2=4 -> 8,3,7,2,6,1,5,0 -> 0`); `10` (`h1=1, h2=4 -> 1,5,0,4 -> 4`) -> Final array `[17, 28, 20, 19, 10, 5, 15, 12, 33]`."
        ],
        "isNumerical": true
      },
      {
        "id": "may2023-q27",
        "qNum": "27",
        "orGroup": "26-27",
        "marks": 15,
        "unit": 5,
        "topic": "Dijkstra's Shortest Path",
        "question": "Apply an appropriate algorithm to find the shortest path from 'A' to every other node of A. For the given graph.",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 220\" width=\"260\" height=\"220\" role=\"img\" aria-label=\"may23-q27 diagram\"><defs><marker id=\"arr-may23-q27\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\"><path d=\"M 0 1.5 L 9 5 L 0 8.5 z\" fill=\"#94a3b8\"/></marker></defs><line x1=\"135.5\" y1=\"40.7\" x2=\"69.5\" y2=\"89.3\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"84.5\" y=\"48.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"92.5\" y=\"57.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><line x1=\"73.0\" y1=\"100.0\" x2=\"179.0\" y2=\"100.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may23-q27)\"/><rect x=\"119.5\" y=\"77.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"127.5\" y=\"86.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><line x1=\"70.5\" y1=\"109.1\" x2=\"181.9\" y2=\"174.4\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may23-q27)\"/><rect x=\"123.5\" y=\"123.5\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"131.5\" y=\"132.5\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><line x1=\"55.0\" y1=\"118.0\" x2=\"55.0\" y2=\"167.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"31.0\" y=\"133.5\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"39.0\" y=\"142.5\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">6</text><line x1=\"200.0\" y1=\"118.0\" x2=\"200.0\" y2=\"164.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may23-q27)\"/><rect x=\"208.0\" y=\"133.5\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"216.0\" y=\"142.5\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><line x1=\"73.0\" y1=\"185.0\" x2=\"179.0\" y2=\"185.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may23-q27)\"/><rect x=\"119.5\" y=\"191.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"127.5\" y=\"200.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">6</text><circle cx=\"150\" cy=\"30\" r=\"18\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"150\" y=\"30\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><circle cx=\"55\" cy=\"100\" r=\"18\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"55\" y=\"100\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><circle cx=\"200\" cy=\"100\" r=\"18\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"200\" y=\"100\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><circle cx=\"55\" cy=\"185\" r=\"18\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"55\" y=\"185\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><circle cx=\"200\" cy=\"185\" r=\"18\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"200\" y=\"185\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text></svg>",
        "outline": [
          "Use Dijkstra's algorithm from source `A`: initialize `dist = {A:0, B:inf, C:inf, D:inf, E:inf}`.",
          "Step 1 (Pick `A`, dist 0): relax `A-B (3)` -> `dist[B]=3` (`pred=A`).",
          "Step 2 (Pick `B`, dist 3): relax `B->D (1)` -> `dist[D]=4`, `B->E (5)` -> `dist[E]=8`, `B-C (6)` -> `dist[C]=9`.",
          "Step 3 (Pick `D`, dist 4): relax `D->E (1)` -> `dist[E] = min(8, 4+1) = 5` (`pred=D`).",
          "Step 4 (Pick `E`, dist 5): no outgoing edges; Step 5 (Pick `C`, dist 9): `C->E` gives `9+6=15 > 5`.",
          "Final shortest distances from `A`: `A=0`, `B=3 (A->B)`, `D=4 (A->B->D)`, `E=5 (A->B->D->E)`, `C=9 (A->B->C)`."
        ],
        "isNumerical": true
      }
    ]
  },
  {
    "id": "jul2023",
    "label": "July 2023",
    "code": "12JF3-21CSC201J",
    "sourceFile": "PYQ Master PDF.pdf (pp. 29-32)",
    "pattern": "20x1 + 5x8 (a OR b) + 1x15 (any 1 of 2) = 75 Marks",
    "mcqs": [
      {
        "id": "jul2023-q1",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 1,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Pointers in C",
        "question": "__________ is a variable that stores the address of another variable.",
        "diagramSvg": null,
        "options": {
          "A": "Local variable",
          "B": "global variable",
          "C": "auto variable",
          "D": "pointer variable"
        },
        "answer": "D",
        "why": "A pointer variable holds the memory address of another variable."
      },
      {
        "id": "jul2023-q2",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 2,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Time & Space Complexity",
        "question": "What is the best case time complexity of Linear search?",
        "diagramSvg": null,
        "options": {
          "A": "O(n)",
          "B": "O(1)",
          "C": "O(nlogn)",
          "D": "O(logn)"
        },
        "answer": "B",
        "why": "If the target is found at index 0 on the very first comparison, linear search finishes in \\(O(1)\\) time."
      },
      {
        "id": "jul2023-q3",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 3,
        "unit": 1,
        "co": 3,
        "bl": 1,
        "topic": "Classification of Data Structures",
        "question": "Which of the following data structure is non linear type?",
        "diagramSvg": null,
        "options": {
          "A": "string",
          "B": "list",
          "C": "Tree",
          "D": "Stack"
        },
        "answer": "C",
        "why": "A Tree is a hierarchical non-linear data structure, whereas strings, lists, and stacks are linear."
      },
      {
        "id": "jul2023-q4",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 4,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Arrays",
        "question": "Elements in an array are accessed ___________",
        "diagramSvg": null,
        "options": {
          "A": "randomly",
          "B": "sequentially",
          "C": "exponentially",
          "D": "logarithmically"
        },
        "answer": "A",
        "why": "Contiguous indexing allows direct \\(O(1)\\) random access to any element `arr[i]`."
      },
      {
        "id": "jul2023-q5",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 5,
        "unit": 2,
        "co": 2,
        "bl": 1,
        "topic": "Linked List Benefits",
        "question": "The primary benefit of the Linked List data structure is ___________",
        "diagramSvg": null,
        "options": {
          "A": "computation time",
          "B": "space utilisation",
          "C": "space utilisation and computation time",
          "D": "speed than array ds"
        },
        "answer": "C",
        "why": "Linked lists save space by growing dynamically without fixed over-allocation and save time on insertions/deletions by avoiding array shifts."
      },
      {
        "id": "jul2023-q6",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 6,
        "unit": 2,
        "co": 2,
        "bl": 2,
        "topic": "Doubly Linked List Structure",
        "question": "Find the correct code for the following node structure.",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 64\" width=\"260\" height=\"64\" role=\"img\" aria-label=\"Doubly linked list node diagram\"><rect x=\"10\" y=\"12\" width=\"80\" height=\"40\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"90\" y=\"12\" width=\"80\" height=\"40\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"170\" y=\"12\" width=\"80\" height=\"40\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"50\" y=\"32\" fill=\"#e2e8f0\" font-size=\"14\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">Prev*</text><text x=\"130\" y=\"32\" fill=\"#e2e8f0\" font-size=\"14\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">Data</text><text x=\"210\" y=\"32\" fill=\"#e2e8f0\" font-size=\"14\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">Next*</text></svg>",
        "options": {
          "A": "struct node {struct node *prev;int data;struct node *next;}",
          "B": "struct node { struct node prev; int data; struct node next;}",
          "C": "struct node { int *prev; int data; int *next;}",
          "D": "struct node { struct node *prev; struct node data; struct node *next;}"
        },
        "answer": "A",
        "why": "A doubly linked list node stores an integer `data` field and two self-referential pointers `struct node *prev` and `struct node *next`."
      },
      {
        "id": "jul2023-q7",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 7,
        "unit": 2,
        "co": 2,
        "bl": 2,
        "topic": "Circular Linked List",
        "question": "Find the concept which is right for the below condition.\n\"Any node can be a starting point. We can traverse the whole list by starting from any point. We just need to stop when the first visited node is visited again\".",
        "diagramSvg": null,
        "options": {
          "A": "Singly linked list",
          "B": "array",
          "C": "Circular linked list",
          "D": "stack"
        },
        "answer": "C",
        "why": "Because the tail links back to the head, a circular linked list forms a cycle allowing full traversal from any starting node."
      },
      {
        "id": "jul2023-q8",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 8,
        "unit": 2,
        "co": 2,
        "bl": 1,
        "topic": "Arrays",
        "question": "_______ is a collection of similar type of data items.",
        "diagramSvg": null,
        "options": {
          "A": "array",
          "B": "table",
          "C": "record",
          "D": "structure"
        },
        "answer": "A",
        "why": "An array stores homogeneous elements (all of the same data type) in contiguous memory locations."
      },
      {
        "id": "jul2023-q9",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 9,
        "unit": 3,
        "co": 3,
        "bl": 1,
        "topic": "Stack Fundamentals",
        "question": "Which data structure follows LIFO concept?",
        "diagramSvg": null,
        "options": {
          "A": "queue",
          "B": "array",
          "C": "stack",
          "D": "deque"
        },
        "answer": "C",
        "why": "A stack inserts and deletes only at the `top`, enforcing Last-In First-Out (LIFO) order."
      },
      {
        "id": "jul2023-q10",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 10,
        "unit": 3,
        "co": 3,
        "bl": 2,
        "topic": "Postfix Evaluation",
        "question": "The result evaluating the postfix expression 5 5+60 6/*10- is _____ .",
        "diagramSvg": null,
        "options": {
          "A": "110",
          "B": "90",
          "C": "80",
          "D": "60"
        },
        "answer": "B",
        "why": "Trace: `5 + 5 = 10`, `60 / 6 = 10`, `10 * 10 = 100`, `100 - 10 = 90`."
      },
      {
        "id": "jul2023-q11",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 11,
        "unit": 3,
        "co": 3,
        "bl": 1,
        "topic": "Queue Operations",
        "question": "In Queues, we can insert an element at ___ end and can delete an element at ___ end.",
        "diagramSvg": null,
        "options": {
          "A": "REAR,FRONT",
          "B": "FRONT,REAR",
          "C": "TOP,BOTTOM",
          "D": "BOTTOM, TOP"
        },
        "answer": "A",
        "why": "Enqueue happens at the `REAR` end and dequeue happens at the `FRONT` end."
      },
      {
        "id": "jul2023-q12",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 12,
        "unit": 3,
        "co": 3,
        "bl": 2,
        "topic": "Stack Using Queues",
        "question": "How many queues are needed to implement a stack Data Structure? Consider there is no other Data Structure available like array and linked list.",
        "diagramSvg": null,
        "options": {
          "A": "1",
          "B": "3",
          "C": "2",
          "D": "4"
        },
        "answer": "C",
        "why": "Two queues (`q1` and `q2`) are required in standard queue-based stack simulation so elements can be transferred to reverse FIFO into LIFO order."
      },
      {
        "id": "jul2023-q13",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 13,
        "unit": 4,
        "co": 4,
        "bl": 2,
        "topic": "Binary Search Tree Construction",
        "question": "While Inserting the elements 71, 65, 84, 69 in an empty Binary Search Tree (BST) in the sequence shown, the element in the lowest level is _________ .",
        "diagramSvg": null,
        "options": {
          "A": "65",
          "B": "84",
          "C": "69",
          "D": "71"
        },
        "answer": "C",
        "why": "`71` is the root (level 0), `65` is left child (level 1), `84` is right child (level 1), and `69` is right child of `65` (level 2, the lowest level)."
      },
      {
        "id": "jul2023-q14",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 14,
        "unit": 4,
        "co": 4,
        "bl": 2,
        "topic": "AVL Tree Balance Property",
        "question": "An AVL tree is a self - balancing binary search tree, in which the heights of the two child sub trees of any node differ by",
        "diagramSvg": null,
        "options": {
          "A": "Atleast one",
          "B": "0",
          "C": "Exactly one",
          "D": "Atmost one"
        },
        "answer": "D",
        "why": "Every node in an AVL tree maintains a balance factor \\(h_L - h_R \\in \\{-1, 0, +1\\}\\), meaning heights differ by at most one."
      },
      {
        "id": "jul2023-q15",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 15,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "Binary Tree Definitions",
        "question": "What is full binary tree?",
        "diagramSvg": null,
        "options": {
          "A": "Each node has exactly zero or two children",
          "B": "Each node has exactly two children",
          "C": "All the leaves are at the same level",
          "D": "Each node has exactly one or two children"
        },
        "answer": "A",
        "why": "A full binary tree requires every node to have 0 or 2 children (no single-child nodes)."
      },
      {
        "id": "jul2023-q16",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 16,
        "unit": 4,
        "co": 4,
        "bl": 2,
        "topic": "BST Traversal",
        "question": "If \"in order\" traversal is performed in BST, then the resultant is __________ .",
        "diagramSvg": null,
        "options": {
          "A": "Elements are in non-increasing order",
          "B": "Elements are in decreasing order",
          "C": "Elements are in increasing order",
          "D": "Elements are in random order"
        },
        "answer": "C",
        "why": "In-order traversal (`Left - Root - Right`) visits keys of a Binary Search Tree in ascending (increasing) sorted order."
      },
      {
        "id": "jul2023-q17",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 17,
        "unit": 5,
        "co": 5,
        "bl": 1,
        "topic": "Graph Terminology",
        "question": "A graph with all vertices having equal degree is known as a ______________ .",
        "diagramSvg": null,
        "options": {
          "A": "Multi Graph",
          "B": "Complete Graph",
          "C": "Simple Graph",
          "D": "Regular Graph"
        },
        "answer": "D",
        "why": "A graph in which every vertex has the exact same degree \\(k\\) is called a \\(k\\)-regular graph."
      },
      {
        "id": "jul2023-q18",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 18,
        "unit": 5,
        "co": 5,
        "bl": 2,
        "topic": "Graph Traversal (BFS)",
        "question": "Which data structure is used to traverse the graph by using Breadth First Search",
        "diagramSvg": null,
        "options": {
          "A": "stack",
          "B": "queue",
          "C": "Array",
          "D": "List"
        },
        "answer": "B",
        "why": "BFS explores vertices level by level using a FIFO Queue."
      },
      {
        "id": "jul2023-q19",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 19,
        "unit": 5,
        "co": 5,
        "bl": 1,
        "topic": "Graph Terminology",
        "question": "_________ is a graph with no cycles.",
        "diagramSvg": null,
        "options": {
          "A": "weighted graph",
          "B": "cyclic graph",
          "C": "acyclic graph",
          "D": "connected graph"
        },
        "answer": "C",
        "why": "A graph containing zero cycles is an acyclic graph."
      },
      {
        "id": "jul2023-q20",
        "paperId": "jul2023",
        "paperLabel": "July 2023",
        "qNum": 20,
        "unit": 5,
        "co": 5,
        "bl": 2,
        "topic": "Hash Table Complexity",
        "question": "Identify the data structure that performs insertion, deletion with an average time complexity of O(1).",
        "diagramSvg": null,
        "options": {
          "A": "stack",
          "B": "hash table",
          "C": "List",
          "D": "queue"
        },
        "answer": "B",
        "why": "With a good hash function and bounded load factor, a hash table supports search, insertion, and deletion in \\(O(1)\\) average time."
      }
    ],
    "partB": [
      {
        "id": "jul2023-q21a",
        "qNum": "21a",
        "orGroup": "21",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 1,
        "topic": "2D Array Matrix Addition",
        "question": "Write a program to add two nxn matrices and return the resultant matrix.",
        "diagramSvg": null,
        "outline": [
          "Read dimension `n` and dynamically allocate `int **A`, `**B`, `**C` of size \\(n \\times n\\) (so `C` can be safely returned from a function).",
          "Loop `for(i=0; i<n; i++) for(j=0; j<n; j++) C[i][j] = A[i][j] + B[i][j];`.",
          "Print the resultant matrix in `main` and `free()` allocated memory.",
          "Time complexity: \\(O(n^2)\\); Auxiliary space: \\(O(n^2)\\)."
        ],
        "isNumerical": false
      },
      {
        "id": "jul2023-q21b",
        "qNum": "21b",
        "orGroup": "21",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 1,
        "topic": "Structures in C",
        "question": "Write pseudo code to perform result processing of a student. The student structure contains the following fields.\ni) name\nii) no\niii) Mark1, Mark2, Mark3",
        "diagramSvg": null,
        "outline": [
          "Define `struct Student { char name[50]; int no; float mark1, mark2, mark3, total, avg; char grade; };`.",
          "Read array of `n` students (`struct Student s[n]` or pointer `s + i`).",
          "Compute `total = mark1 + mark2 + mark3`, `avg = total / 3.0`, and assign pass/fail or grade based on marks/average.",
          "Display formatted student result table."
        ],
        "isNumerical": false
      },
      {
        "id": "jul2023-q22a",
        "qNum": "22a",
        "orGroup": "22",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 2,
        "topic": "Linked List vs Array & Array Insert",
        "question": "i. Write the advantages and disadvantages of Linked List over array. (4 Marks)\nii. Write a pseudocode to insert an element in an array at the end. (4 Marks)",
        "diagramSvg": null,
        "outline": [
          "(i) Advantages of Linked List: dynamic size (no pre-allocation waste or overflow until heap exhausted), \\(O(1)\\) insertion/deletion without shifting elements.",
          "(i) Disadvantages: extra pointer memory per node, \\(O(n)\\) sequential access only (no random access), poorer CPU cache locality.",
          "(ii) End insertion pseudocode: check `if (n >= MAX) print \"Overflow\"`; otherwise `A[n] = val; n = n + 1;` (in 0-based indexing) in \\(O(1)\\) time."
        ],
        "isNumerical": false
      },
      {
        "id": "jul2023-q22b",
        "qNum": "22b",
        "orGroup": "22",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 2,
        "topic": "Singly Linked List Operations",
        "question": "Discuss and demonstrate an algorithm for the following operations in a singly linked list.\ni) Insert an element at the end\nii) Delete an element from beginning",
        "diagramSvg": null,
        "outline": [
          "(i) Insert at end: create `newNode(val)` with `newNode->next = NULL`. If `head == NULL`, `head = newNode`; else traverse `temp = head` while `temp->next != NULL`, then `temp->next = newNode` (\\(O(n)\\)).",
          "(ii) Delete from beginning: check `head == NULL` (underflow). Else `temp = head; head = head->next; free(temp);` (\\(O(1)\\)).",
          "Show pointer diagrams before and after both operations on a 3-node list."
        ],
        "isNumerical": false
      },
      {
        "id": "jul2023-q23a",
        "qNum": "23a",
        "orGroup": "23",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 3,
        "topic": "Stack Array Implementation",
        "question": "Write an algorithm for Push and Pop operations on Stack using array implementation.",
        "diagramSvg": null,
        "outline": [
          "Initialize `stack[MAX]`, `top = -1`.",
          "`PUSH(item)`: check `if (top == MAX - 1)` -> Overflow; else `top = top + 1; stack[top] = item;` (\\(O(1)\\)).",
          "`POP()`: check `if (top == -1)` -> Underflow; else `item = stack[top]; top = top - 1; return item;` (\\(O(1)\\)).",
          "Include `PEEK()`/`DISPLAY()` and a small trace diagram."
        ],
        "isNumerical": false
      },
      {
        "id": "jul2023-q23b",
        "qNum": "23b",
        "orGroup": "23",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 3,
        "topic": "Circular Queue Operations",
        "question": "Explain the addition and deletion operations performed on a circular queue with necessary algorithms.",
        "diagramSvg": null,
        "outline": [
          "Initialize `front = -1, rear = -1` on `CQ[MAX]`. Full condition: `(rear + 1) % MAX == front`; Empty condition: `front == -1`.",
          "`ENQUEUE(x)`: if full -> Overflow; if `front == -1`, set `front = rear = 0`; else `rear = (rear + 1) % MAX`; assign `CQ[rear] = x`.",
          "`DEQUEUE()`: if `front == -1` -> Underflow; read `x = CQ[front]`; if `front == rear`, reset `front = rear = -1`; else `front = (front + 1) % MAX`.",
          "Show wrap-around trace on a 4-slot circular array."
        ],
        "isNumerical": false
      },
      {
        "id": "jul2023-q24a",
        "qNum": "24a",
        "orGroup": "24",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 4,
        "topic": "AVL Tree Rotations",
        "question": "Write the purpose of Rotation operation in AVL tree. Explain the types of rotations with example.",
        "diagramSvg": null,
        "outline": [
          "Purpose: restore the AVL height-balance invariant \\(BF(u) = h(u.left) - h(u.right) \\in \\{-1, 0, +1\\}\\) after insertion or deletion, guaranteeing \\(O(\\log n)\\) height.",
          "Single rotations: LL (Right Rotation on `30 -> 20 -> 10`) and RR (Left Rotation on `10 -> 20 -> 30`).",
          "Double rotations: LR (Left on child, then Right on node: `30 -> 10 -> 20`) and RL (Right on child, then Left on node: `10 -> 30 -> 20`).",
          "Show parent/child pointer updates and updated balance factors."
        ],
        "isNumerical": false
      },
      {
        "id": "jul2023-q24b",
        "qNum": "24b",
        "orGroup": "24",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 4,
        "topic": "BST Insertion & Deletion",
        "question": "Write an algorithm for inserting and deleting a node in a binary search tree with example.",
        "diagramSvg": null,
        "outline": [
          "`insert(root, key)`: base case allocates new node; recursively attach to `root->left` (`key < root->data`) or `root->right` (`key > root->data`).",
          "`delete(root, key)`: cover 0-child (leaf), 1-child (bypass), and 2-child (replace with inorder successor `min(root->right)` and delete successor) cases.",
          "Trace insertion of `50, 30, 70, 20, 40, 60, 80` and deletion of `20` (leaf), `30` (1-child if `40` only), and `50` (2-children)."
        ],
        "isNumerical": false
      },
      {
        "id": "jul2023-q25a",
        "qNum": "25a",
        "orGroup": "25",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 5,
        "topic": "Graph Representations",
        "question": "Explain the various representation of graph with your own example in detail.",
        "diagramSvg": null,
        "outline": [
          "Adjacency Matrix (\\(V \\times V\\) 2D array: `A[i][j] = 1` or weight `w`): \\(O(1)\\) edge check, \\(O(V^2)\\) space — best for dense graphs.",
          "Adjacency List (array of \\(V\\) linked lists storing neighbors & weights): \\(O(V + E)\\) space — best for sparse graphs.",
          "Also mention Incidence Matrix (\\(V \\times E\\)) or Edge List; illustrate both Matrix and List on a 4-vertex sample graph."
        ],
        "isNumerical": false
      },
      {
        "id": "jul2023-q25b",
        "qNum": "25b",
        "orGroup": "25",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 5,
        "topic": "Minimum Spanning Tree (Kruskal's)",
        "question": "Describe Minimum Spanning Tree Problem. Explain how to determine minimum cost spanning tree with an example (Use Kruskal's Algorithm).",
        "diagramSvg": null,
        "outline": [
          "Define MST: a cycle-free connected subgraph spanning all \\(V\\) vertices with \\(V - 1\\) edges and minimum total edge weight.",
          "Kruskal's algorithm: sort edges non-decreasingly, pick lightest edge if `Find(u) != Find(v)` (no cycle), `Union(u, v)` until \\(V - 1\\) edges chosen.",
          "Step-by-step table on a 5-vertex weighted graph showing weight, action (Accept/Reject), and final MST cost."
        ],
        "isNumerical": false
      }
    ],
    "partC": [
      {
        "id": "jul2023-q26",
        "qNum": "26",
        "orGroup": "26-27",
        "marks": 15,
        "unit": 3,
        "topic": "Queue / Circular Buffer Simulation (Call Logs)",
        "question": "Simulate the call logs in the mobile using an appropriate data structure. The Call Logs can store the telephone number, name of the 10 most recent callers. Once the limit of 10 is reached, and another call is made, the least recent number is deleted to make room for the recent number. (Illustrate with your own example)",
        "diagramSvg": null,
        "outline": [
          "Choose a Circular Queue (bounded FIFO buffer of capacity 10) or Doubly Linked List with size limit 10 storing `{phoneNumber, callerName}` records.",
          "Explain enqueue/overwrite rule: while `count < 10`, insert at `(rear + 1) % 10`; when `count == 10`, delete the oldest entry at `front` (`front = (front + 1) % 10`) and insert new call at `(rear + 1) % 10`.",
          "Provide complete struct definition and C/pseudocode for `addCall(number, name)` and `displayRecentLogs()` (newest-to-oldest or oldest-to-newest).",
          "Trace 12 sample calls (`C1..C12`) explicitly showing `front`, `rear`, eviction of `C1` when `C11` arrives and `C2` when `C12` arrives."
        ],
        "isNumerical": true
      },
      {
        "id": "jul2023-q27",
        "qNum": "27",
        "orGroup": "26-27",
        "marks": 15,
        "unit": 4,
        "topic": "Hashing: Separate Chaining & Linear Probing",
        "question": "Compute the contents of a hash table of 5 entries using separate chaining method, how to insert the following data 28, 18, 13, 20, 25.Show all computation clearly. Also use Linear probing method to handle collision technique.",
        "diagramSvg": null,
        "outline": [
          "Hash function for table size \\(m = 5\\): `h(k) = k mod 5`. Compute: `h(28)=3`, `h(18)=3`, `h(13)=3`, `h(20)=0`, `h(25)=0`.",
          "Separate Chaining: `Slot 0: [20 -> 25]`, `Slot 1: NULL`, `Slot 2: NULL`, `Slot 3: [28 -> 18 -> 13]`, `Slot 4: NULL`.",
          "Linear Probing (`(h(k)+i) mod 5`): `28 -> 3`; `18 -> 3(occ)->4`; `13 -> 3(occ)->4(occ)->0`; `20 -> 0(occ)->1`; `25 -> 0(occ)->1(occ)->2`.",
          "Final Linear Probing Table: `[13, 20, 25, 28, 18]` (load factor `1.0`, total probes computed clearly)."
        ],
        "isNumerical": true
      }
    ]
  },
  {
    "id": "dec2023",
    "label": "December 2023",
    "code": "05DA3-21CSC201J",
    "sourceFile": "PYQ Dec 2023.pdf",
    "pattern": "20x1 + 4x10 (any 4 of 6) + 1x15 (any 1 of 2) = 75 Marks",
    "mcqs": [
      {
        "id": "dec2023-q1",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 1,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Asymptotic Analysis",
        "question": "We can certainly get a conclusion about an algorithm's __________ scenario from asymptotic analysis.",
        "diagramSvg": null,
        "options": {
          "A": "best case",
          "B": "best case, average case, and worst case",
          "C": "worst case",
          "D": "average case"
        },
        "answer": "B",
        "why": "Asymptotic notations allow expressing best-case (\\(\\Omega\\)), average-case, and worst-case (\\(O\\)) growth bounds of an algorithm."
      },
      {
        "id": "dec2023-q2",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 2,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Pointers & Arrays",
        "question": "If 'p' is declared as integer pointer, then, an array 'a' can be pointed by the following assignment",
        "diagramSvg": null,
        "options": {
          "A": "p = &a[0]",
          "B": "p++",
          "C": "p == &a[0]",
          "D": "p == a[0]"
        },
        "answer": "A",
        "why": "`=` is the assignment operator (`==` is comparison), and `&a[0]` evaluates to the address of the first array element (`int *`)."
      },
      {
        "id": "dec2023-q3",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 3,
        "unit": 1,
        "co": 1,
        "bl": 2,
        "topic": "Self-Referential Structures",
        "question": "Which of the following is the correct declaration of self-referential structure?",
        "diagramSvg": null,
        "options": {
          "A": "struct node*{int data;node *link;}",
          "B": "struct node { int data; struct node *link; };",
          "C": "struct node{int data;node *link;}",
          "D": "struct node* { int data; struct node *link; }"
        },
        "answer": "B",
        "why": "In C, a self-referential struct must omit `*` on the tag definition and include the `struct` keyword on its member pointer (`struct node *link;`) plus trailing semicolon. (Note: the printed paper wraps tokens of option B across two stacked lines.)"
      },
      {
        "id": "dec2023-q4",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 4,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Arrays in C",
        "question": "How do you initialize an array in C?",
        "diagramSvg": null,
        "options": {
          "A": "int arr[3] = (1,2,3);",
          "B": "int arr(3) = {1,2,3};",
          "C": "int arr[3] = {1,2,3};",
          "D": "int arr(3) = (1,2,3);"
        },
        "answer": "C",
        "why": "C array dimensions use square brackets `[]` and initializer lists use curly braces `{1,2,3}`."
      },
      {
        "id": "dec2023-q5",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 5,
        "unit": 2,
        "co": 2,
        "bl": 2,
        "topic": "Dynamic Memory Allocation for Nodes",
        "question": "Which of the following c code is used to create a new node?",
        "diagramSvg": null,
        "options": {
          "A": "ptr=(NODE*)malloc(sizeof(NODE));",
          "B": "ptr=(NODE*)malloc(NODE);",
          "C": "ptr=(NODE*)malloc(sizeof(NODE*));",
          "D": "ptr=(NODE)malloc(sizeof(NODE));"
        },
        "answer": "A",
        "why": "`malloc` must receive `sizeof(NODE)` (size of the entire struct, not `sizeof(NODE*)`), and the returned pointer is cast to `NODE*`."
      },
      {
        "id": "dec2023-q6",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 6,
        "unit": 2,
        "co": 2,
        "bl": 1,
        "topic": "Doubly Linked List Applications",
        "question": "Which of the following is a practical example of a doubly linked list?",
        "diagramSvg": null,
        "options": {
          "A": "A browser cookie file",
          "B": "A quest in a game that lets users retry stages",
          "C": "A game in which the player runs forward",
          "D": "A first-in-first out scheduling system."
        },
        "answer": "B",
        "why": "Moving forward to the next stage and backward to retry previous stages directly models `next` and `prev` links of a doubly linked list."
      },
      {
        "id": "dec2023-q7",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 7,
        "unit": 2,
        "co": 2,
        "bl": 1,
        "topic": "Polynomial Manipulation",
        "question": "Polynomial addition can be implemented using which of the following data structures?",
        "diagramSvg": null,
        "options": {
          "A": "Linked List",
          "B": "Trees",
          "C": "Stacks",
          "D": "Priority Queue"
        },
        "answer": "A",
        "why": "Each non-zero term `(coeff, exp)` is stored as a node in a linked list, allowing sparse polynomials of arbitrary degree to be added in \\(O(m+n)\\)."
      },
      {
        "id": "dec2023-q8",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 8,
        "unit": 2,
        "co": 2,
        "bl": 1,
        "topic": "Circular Linked List Insertion",
        "question": "In a Circular linked list organization, insertion of a record involves the modification of ___________",
        "diagramSvg": null,
        "options": {
          "A": "No pointer",
          "B": "1 pointer",
          "C": "2 pointer",
          "D": "3 pointer"
        },
        "answer": "C",
        "why": "Inserting a node into a singly circular linked list modifies two `next` pointers: `newNode->next` and the preceding node's (or tail's) `next`."
      },
      {
        "id": "dec2023-q9",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 9,
        "unit": 3,
        "co": 3,
        "bl": 3,
        "topic": "Stack Operations Trace",
        "question": "The following sequence of operations is performed on stack: PUSH (30),PUSH (40),POP,PUSH (30),PUSH(40),POP,POP,POP,PUSH (40),POP. The sequence of the value popped out is:",
        "diagramSvg": null,
        "options": {
          "A": "40,30,40,30,40",
          "B": "30,40,40,30,40",
          "C": "40,40,30,40,30",
          "D": "40,40,30,30,40"
        },
        "answer": "D",
        "why": "Trace: push 30, push 40 -> pop **40** (stack `[30]`); push 30, push 40 -> pop **40**, pop **30**, pop **30** (stack `[]`); push 40 -> pop **40**."
      },
      {
        "id": "dec2023-q10",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 10,
        "unit": 3,
        "co": 3,
        "bl": 1,
        "topic": "Stack Operations",
        "question": "The ________ operation displays the topmost value but will not delete it from the stack",
        "diagramSvg": null,
        "options": {
          "A": "Peek",
          "B": "Push",
          "C": "Pop",
          "D": "Enqueue"
        },
        "answer": "A",
        "why": "`Peek` (or `Top`) inspects `stack[top]` without modifying `top`."
      },
      {
        "id": "dec2023-q11",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 11,
        "unit": 3,
        "co": 3,
        "bl": 2,
        "topic": "Circular Queue Indexing",
        "question": "A circular queue is implemented using an array of size 10. The array index starts with 0, front is 6, and rear is 9. The insertion of next element takes place at the array index.",
        "diagramSvg": null,
        "options": {
          "A": "0",
          "B": "7",
          "C": "9",
          "D": "10"
        },
        "answer": "A",
        "why": "By circular wrap-around, `nextRear = (rear + 1) % size = (9 + 1) % 10 = 0`."
      },
      {
        "id": "dec2023-q12",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 12,
        "unit": 3,
        "co": 3,
        "bl": 2,
        "topic": "Stack Applications",
        "question": "Which is the most appropriate data structure for reversing a word?",
        "diagramSvg": null,
        "options": {
          "A": "queue",
          "B": "stack",
          "C": "tree",
          "D": "graph"
        },
        "answer": "B",
        "why": "Pushing characters sequentially onto a stack and popping them outputs the word in reverse (LIFO) order."
      },
      {
        "id": "dec2023-q13",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 13,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "Binary Tree Traversals",
        "question": "In Binary tree traversing first visit the root node, then left sub tree and right sub tree is called _________",
        "diagramSvg": null,
        "options": {
          "A": "Inorder",
          "B": "Preorder",
          "C": "Postorder",
          "D": "Levelorder"
        },
        "answer": "B",
        "why": "`Root -> Left -> Right` is Preorder traversal."
      },
      {
        "id": "dec2023-q14",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 14,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "Quadratic Probing Formula",
        "question": "What is the formula used in quadratic probing?",
        "diagramSvg": null,
        "options": {
          "A": "Hash key = key mod table size",
          "B": "Hash key=(hash(x)+F(i)) mod table size",
          "C": "Hash key=(hash(x)+F(i^2)) mod table size",
          "D": "H(x) = x mod 17"
        },
        "answer": "C",
        "why": "Quadratic probing probes with a quadratic offset function \\(F(i) = i^2\\) modulo table size."
      },
      {
        "id": "dec2023-q15",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 15,
        "unit": 4,
        "co": 4,
        "bl": 2,
        "topic": "Binary Tree Traversals",
        "question": "Find the postorder traversal of the binary tree shown below",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 212\" width=\"310\" height=\"212\" role=\"img\" aria-label=\"dec23-q15 diagram\"><line x1=\"142.9\" y1=\"36.5\" x2=\"107.1\" y2=\"67.5\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"167.1\" y1=\"36.5\" x2=\"202.9\" y2=\"67.5\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"85.5\" y1=\"90.9\" x2=\"64.5\" y2=\"119.1\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"103.7\" y1=\"91.4\" x2=\"121.3\" y2=\"118.6\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"121.3\" y1=\"145.4\" x2=\"103.7\" y2=\"172.6\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"206.3\" y1=\"91.4\" x2=\"188.7\" y2=\"118.6\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"224.5\" y1=\"90.9\" x2=\"245.5\" y2=\"119.1\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"188.7\" y1=\"145.4\" x2=\"206.3\" y2=\"172.6\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"155\" cy=\"26\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"155\" y=\"26\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">P</text><circle cx=\"95\" cy=\"78\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"95\" y=\"78\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">Q</text><circle cx=\"215\" cy=\"78\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"215\" y=\"78\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">R</text><circle cx=\"55\" cy=\"132\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"55\" y=\"132\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">S</text><circle cx=\"130\" cy=\"132\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"130\" y=\"132\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">T</text><circle cx=\"180\" cy=\"132\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"180\" y=\"132\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">U</text><circle cx=\"255\" cy=\"132\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"255\" y=\"132\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">V</text><circle cx=\"95\" cy=\"186\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"95\" y=\"186\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">W</text><circle cx=\"215\" cy=\"186\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"215\" y=\"186\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">X</text></svg>",
        "options": {
          "A": "P Q R S T U V W X",
          "B": "W R S Q P V T U X",
          "C": "S W T Q X U V R P",
          "D": "S T W U X V Q R P"
        },
        "answer": "C",
        "why": "Postorder (Left-Right-Root): left subtree of `P` gives `S, W, T, Q`; right subtree of `P` gives `X, U, V, R`; then root `P` -> `S W T Q X U V R P`."
      },
      {
        "id": "dec2023-q16",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 16,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "AVL Tree Balance Factor",
        "question": "Select the correct definition for balancing factor of a tree",
        "diagramSvg": null,
        "options": {
          "A": "Difference between left subtree and right subtree",
          "B": "Difference between leaf node and non-leaf node",
          "C": "Difference between root and degree of a tree",
          "D": "Difference between height and depth of a tree"
        },
        "answer": "A",
        "why": "Balance factor of a node is defined as `height(left subtree) - height(right subtree)`."
      },
      {
        "id": "dec2023-q17",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 17,
        "unit": 5,
        "co": 5,
        "bl": 2,
        "topic": "Directed Graph Indegree & Outdegree",
        "question": "Select the indegree and outdegree of a node E for the given graph.",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 175\" width=\"300\" height=\"175\" role=\"img\" aria-label=\"dec23-q17 diagram\"><defs><marker id=\"arr-dec23-q17\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\"><path d=\"M 0 1.5 L 9 5 L 0 8.5 z\" fill=\"#94a3b8\"/></marker></defs><line x1=\"52.0\" y1=\"65.0\" x2=\"85.0\" y2=\"65.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-dec23-q17)\"/><line x1=\"120.0\" y1=\"57.1\" x2=\"157.3\" y2=\"37.3\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-dec23-q17)\"/><line x1=\"187.0\" y1=\"40.0\" x2=\"210.9\" y2=\"63.9\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-dec23-q17)\"/><line x1=\"211.9\" y1=\"88.9\" x2=\"175.4\" y2=\"119.2\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-dec23-q17)\"/><line x1=\"149.2\" y1=\"118.9\" x2=\"117.7\" y2=\"80.5\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-dec23-q17)\"/><line x1=\"233.9\" y1=\"92.5\" x2=\"251.5\" y2=\"121.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-dec23-q17)\"/><circle cx=\"35\" cy=\"65\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"35\" y=\"65\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><circle cx=\"105\" cy=\"65\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"105\" y=\"65\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><circle cx=\"175\" cy=\"28\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"175\" y=\"28\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><circle cx=\"160\" cy=\"132\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"160\" y=\"132\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><circle cx=\"225\" cy=\"78\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"225\" y=\"78\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><circle cx=\"262\" cy=\"138\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"262\" y=\"138\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
        "options": {
          "A": "Indegree 1 and Outdegree 1",
          "B": "Indegree 2 and Outdegree 2",
          "C": "Indegree: 0, Outdegree: 2",
          "D": "Indegree: 1, Outdegree: 3"
        },
        "answer": "D",
        "why": "Incoming arrow `C -> E` gives Indegree = 1; visible outgoing edges are `E -> D` and `E -> F` (outdegree 2, with a third outgoing edge from `E` to an erased node on the right in the original source diagram), making `(D) Indegree: 1, Outdegree: 3` the only matching option."
      },
      {
        "id": "dec2023-q18",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 18,
        "unit": 5,
        "co": 5,
        "bl": 2,
        "topic": "Graph Traversal (DFS)",
        "question": "A person wants to visit some places. He starts from a vertex and then wants to visit every vertex till it finishes from one vertex, backtracks, and then explores another vertex from the same vertex. What algorithm he should use?",
        "diagramSvg": null,
        "options": {
          "A": "Depth First Search",
          "B": "Breadth-First Search",
          "C": "Trim's algorithm",
          "D": "Kruskal's Algorithm"
        },
        "answer": "A",
        "why": "Exploring deeply down a path and backtracking when finished describes Depth First Search (DFS)."
      },
      {
        "id": "dec2023-q19",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 19,
        "unit": 5,
        "co": 5,
        "bl": 2,
        "topic": "Complete Graph Edges",
        "question": "Identify the number of edges that a completed graph with 'n' vertices have?",
        "diagramSvg": null,
        "options": {
          "A": "(n*(n-1))/2",
          "B": "(n*(n+1))/2",
          "C": "n",
          "D": "2n"
        },
        "answer": "A",
        "why": "Each pair of distinct vertices has an edge in \\(K_n\\): \\(\\binom{n}{2} = \\frac{n(n-1)}{2}\\)."
      },
      {
        "id": "dec2023-q20",
        "paperId": "dec2023",
        "paperLabel": "December 2023",
        "qNum": 20,
        "unit": 5,
        "co": 5,
        "bl": 2,
        "topic": "Topological Sorting",
        "question": "A man wants to go different places in the world. He has listed them down all. But there are some places where he wants to visit before some other places. What application of graph can he use to determine that?",
        "diagramSvg": null,
        "options": {
          "A": "Depth First Search",
          "B": "Breadth First Search",
          "C": "Topological Sorting",
          "D": "Dijkstra's Shortest path algorithm"
        },
        "answer": "C",
        "why": "Ordering tasks/places while respecting directed dependency prerequisites (`u` before `v`) is solved by Topological Sorting on a DAG."
      }
    ],
    "partB": [
      {
        "id": "dec2023-q21",
        "qNum": "21",
        "orGroup": "Any 4 of 6 (Q21-Q26)",
        "choiceLabel": "",
        "marks": 10,
        "unit": 1,
        "topic": "Asymptotic Tight Bound & Proof",
        "question": "a) Find the tight bound of running time of a cubic function. f(n) = 2n^3+3n+6; g(n) = n^3\nb) Prove that 10n^3 + 20n ≠ O(n^2 ).",
        "diagramSvg": null,
        "outline": [
          "(a) For all \\(n \\ge 1\\): \\(2n^3 \\le 2n^3 + 3n + 6 \\le 2n^3 + 3n^3 + 6n^3 = 11n^3\\).",
          "Choosing constants \\(c_1 = 2\\), \\(c_2 = 11\\), \\(n_0 = 1\\) gives \\(c_1 g(n) \\le f(n) \\le c_2 g(n)\\), proving \\(f(n) = \\Theta(n^3)\\).",
          "(b) Proof by contradiction: assume \\(10n^3 + 20n \\le c \\cdot n^2\\) for some constants \\(c > 0\\) and all \\(n \\ge n_0\\).",
          "Dividing by \\(n^2\\) yields \\(10n + 20/n \\le c\\), which fails for every \\(n > \\max(n_0, c/10)\\). Contradiction, hence \\(10n^3 + 20n \\neq O(n^2)\\)."
        ],
        "isNumerical": true
      },
      {
        "id": "dec2023-q22",
        "qNum": "22",
        "orGroup": "Any 4 of 6 (Q21-Q26)",
        "choiceLabel": "",
        "marks": 10,
        "unit": 2,
        "topic": "Linked List Application (Goods Train)",
        "question": "Consider a goods train, which initially has an engine as a header. Later compartments are linked with engines one by one in series. The compartments can be attached or detached with the engine or in between. Implement a data structure for the following operations in the goods train\n1. Attaching a compartment with the engine\n2. Detaching a compartment from the engine",
        "diagramSvg": null,
        "outline": [
          "Model the train using a Singly (or Doubly) Linked List with `head` pointing to the engine header node (`struct Coach { int id; struct Coach *next; };`).",
          "Operation 1 (Attach at engine / after header): create `newNode`, set `newNode->next = engine->next`, `engine->next = newNode` (plus general `insertAfter(pos)` for between compartments).",
          "Operation 2 (Detach from engine): check `engine->next == NULL`; else save `temp = engine->next`, set `engine->next = temp->next`, `free(temp)` (plus general `deleteAt(pos)`).",
          "Include box-and-pointer diagrams before/after attach and detach and state \\(O(1)\\) complexity at engine vs \\(O(n)\\) in middle."
        ],
        "isNumerical": false
      },
      {
        "id": "dec2023-q23",
        "qNum": "23",
        "orGroup": "Any 4 of 6 (Q21-Q26)",
        "choiceLabel": "",
        "marks": 10,
        "unit": 3,
        "topic": "Infix to Postfix Conversion",
        "question": "Sunil wants to rearrange his expression. He is familiar with the expression in which operator comes between variables. He wants to process the variables first then the operators. Help him to convert the expression given as follows: A+(B*C-(D/E^F)*G)*H.",
        "diagramSvg": null,
        "outline": [
          "Explain why Postfix (Reverse Polish Notation) places operands before operators and removes parentheses.",
          "Stack trace on `A+(B*C-(D/E^F)*G)*H` (precedence `^` > `*`,`/` > `+`,`-`):",
          "Sub-parts: `D/E^F` -> `DEF^/`; `B*C - (DEF^/)*G` -> `BC*DEF^/G*-`; multiply by `H` -> `BC*DEF^/G*-H*`; add `A`.",
          "Final Postfix Expression: `ABC*DEF^/G*-H*+` (verify with full symbol-stack-output table)."
        ],
        "isNumerical": true
      },
      {
        "id": "dec2023-q24",
        "qNum": "24",
        "orGroup": "Any 4 of 6 (Q21-Q26)",
        "choiceLabel": "",
        "marks": 10,
        "unit": 4,
        "topic": "BST Construction & Insertion",
        "question": "Construct a binary search tree for the given data 45,39,56,12,34,78,32,10,89,54,67,81. After constructing the tree, insert the elements 93 and 16 in the tree with proper pseudocode.",
        "diagramSvg": null,
        "outline": [
          "Build BST step-by-step from root `45`: `39`(L of 45), `56`(R of 45), `12`(L of 39), `34`(R of 12), `78`(R of 56), `32`(L of 34), `10`(L of 12), `89`(R of 78), `54`(L of 56), `67`(L of 78), `81`(L of 89).",
          "Insert `93`: `45 -> 56 -> 78 -> 89 -> R: 93`. Insert `16`: `45 -> 39 -> 12 -> 34 -> 32 -> L: 16`.",
          "Provide recursive/iterative `insertBST(root, key)` pseudocode and check Inorder = `[10, 12, 16, 32, 34, 39, 45, 54, 56, 67, 78, 81, 89, 93]`."
        ],
        "isNumerical": true
      },
      {
        "id": "dec2023-q25",
        "qNum": "25",
        "orGroup": "Any 4 of 6 (Q21-Q26)",
        "choiceLabel": "",
        "marks": 10,
        "unit": 5,
        "topic": "Hashing with Division & Linear Probing",
        "question": "An IT company uses a 3-digit employee ID as a primary key. The employee ID of 10 employees are 100,201,303,405,602,600,702,801,927,829. Consider a hash table of size 10 and insert the employee ID's in the hash table using division method. Apply linear probing method when 2 ID's map to the same location.",
        "diagramSvg": null,
        "outline": [
          "Hash function: `h(k) = k mod 10` on size-10 table (`0..9`).",
          "Insert in order: `100->0`, `201->1`, `303->3`, `405->5`, `602->2`, `600->0(coll)->1(coll)->2(coll)->3(coll)->4`, `702->2->3->4->5->6`, `801->1->2->3->4->5->6->7`, `927->7->8`, `829->9`.",
          "Final Hash Table `[0..9]`: `[100, 201, 602, 303, 600, 405, 702, 801, 927, 829]`.",
          "Note load factor \\(\\alpha = 10/10 = 1.0\\) and discuss primary clustering observed around indices 0..7."
        ],
        "isNumerical": true
      },
      {
        "id": "dec2023-q26",
        "qNum": "26",
        "orGroup": "Any 4 of 6 (Q21-Q26)",
        "choiceLabel": "",
        "marks": 10,
        "unit": 5,
        "topic": "Dijkstra's Shortest Path (A to C)",
        "question": "Apply Dijkstra's algorithm to find the shortest path cost from node A to C.",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 180\" width=\"400\" height=\"180\" role=\"img\" aria-label=\"dec23-q26 diagram\"><line x1=\"50.8\" y1=\"83.4\" x2=\"124.2\" y2=\"43.6\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"73.5\" y=\"42.5\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"81.5\" y=\"51.5\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><line x1=\"50.9\" y1=\"100.5\" x2=\"124.1\" y2=\"139.5\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"73.5\" y=\"123.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"81.5\" y=\"132.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">8</text><line x1=\"140.0\" y1=\"53.0\" x2=\"140.0\" y2=\"130.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"118.0\" y=\"82.5\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"126.0\" y=\"91.5\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><line x1=\"158.0\" y1=\"35.0\" x2=\"237.0\" y2=\"35.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"189.5\" y=\"12.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"197.5\" y=\"21.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">6</text><line x1=\"152.8\" y1=\"135.4\" x2=\"242.2\" y2=\"47.6\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"199.5\" y=\"90.5\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"207.5\" y=\"99.5\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><line x1=\"158.0\" y1=\"148.0\" x2=\"237.0\" y2=\"148.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"189.5\" y=\"153.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"197.5\" y=\"162.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><line x1=\"255.0\" y1=\"53.0\" x2=\"255.0\" y2=\"130.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"261.0\" y=\"82.5\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"269.0\" y=\"91.5\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><line x1=\"270.9\" y1=\"43.5\" x2=\"346.1\" y2=\"83.5\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"306.5\" y=\"42.5\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"314.5\" y=\"51.5\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">9</text><line x1=\"270.9\" y1=\"139.7\" x2=\"346.1\" y2=\"100.3\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"306.5\" y=\"123.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"314.5\" y=\"132.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><circle cx=\"35\" cy=\"92\" r=\"18\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"35\" y=\"92\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><circle cx=\"140\" cy=\"35\" r=\"18\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"140\" y=\"35\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><circle cx=\"140\" cy=\"148\" r=\"18\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"140\" y=\"148\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><circle cx=\"255\" cy=\"35\" r=\"18\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"255\" y=\"35\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><circle cx=\"255\" cy=\"148\" r=\"18\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"255\" y=\"148\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><circle cx=\"362\" cy=\"92\" r=\"18\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"362\" y=\"92\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text></svg>",
        "outline": [
          "Initialize `dist = {A:0, B:inf, C:inf, D:inf, E:inf, F:inf}` on the undirected weighted graph.",
          "Pick `A(0)` -> `B=2`, `D=8`. Pick `B(2)` -> `D = min(8, 2+5)=7`, `E = 2+6 = 8`.",
          "Pick `D(7)` -> `F = 7+2 = 9`, `E = min(8, 7+3) = 8`. Pick `E(8)` -> `F = min(9, 8+1) = 9`, `C = 8+9 = 17`.",
          "Pick `F(9)` -> `C = min(17, 9+3) = 12`. Shortest path cost from `A` to `C` is **12** via `A -> B -> D -> F -> C` (2+5+2+3=12) or `A -> B -> E -> F -> C` (2+6+1+3=12)."
        ],
        "isNumerical": true
      }
    ],
    "partC": [
      {
        "id": "dec2023-q27",
        "qNum": "27",
        "orGroup": "27-28",
        "marks": 15,
        "unit": 2,
        "topic": "Contiguous Array Deletion & Insertion",
        "question": "Consider a data structure with the elements 22,32,44,51,65,71,80 which are stored in adjacent memory locations. The element 44 needs to be deleted first and after that you want to insert the data element 92 at the 4th position. Write the appropriate pseudo code to perform the aforementioned operations and provide a pictorial representation of it.",
        "diagramSvg": null,
        "outline": [
          "Identify structure: contiguous 1D Array `A = [22, 32, 44, 51, 65, 71, 80]` (`size = 7`, indices `0..6`).",
          "Step 1 (Delete `44` at index 2): shift elements at indices `3..6` one position left -> `A = [22, 32, 51, 65, 71, 80]`, `size = 6`.",
          "Step 2 (Insert `92` at 4th position = 0-based index `3`): shift elements at indices `5` down to `3` one position right, set `A[3] = 92` -> `A = [22, 32, 51, 92, 65, 71, 80]`, `size = 7`.",
          "Write complete pseudocode for `deleteElement(A, &size, key)` and `insertAtPos(A, &size, pos, val)` with array-box pictorial diagrams."
        ],
        "isNumerical": true
      },
      {
        "id": "dec2023-q28",
        "qNum": "28",
        "orGroup": "27-28",
        "marks": 15,
        "unit": 5,
        "topic": "Hashing & Collision Avoidance (Bookshelf)",
        "question": "Harish plans to have a small library at his home. He has lot of books and he wants to assign a unique number to each book. This unique number helps him in identifying the position of the books on the bookshelf. The size of the bookshelf is 10. Help him to place the books in the bookshelf without any collision. The entries are 69,08,39,48,15,77,19 and discuss the collision avoidance strategies.",
        "diagramSvg": null,
        "outline": [
          "Hash function for bookshelf size 10: `h(k) = k mod 10`. Raw slots: `69->9`, `08->8`, `39->9`, `48->8`, `15->5`, `77->7`, `19->9`.",
          "Linear Probing `(h(k)+i) mod 10`: `69@9`, `08@8`, `39@0`, `48@1`, `15@5`, `77@7`, `19@2` -> `[39, 48, 19, -, -, 15, -, 77, 08, 69]`.",
          "Quadratic Probing `(h(k)+i^2) mod 10`: `69@9`, `08@8`, `39@0`, `48` (`8+1=9 occ, 8+4=12->2`), `15@5`, `77@7`, `19` (`9+1=0 occ, 9+4=3`) -> `[39, -, 48, 19, -, 15, -, 77, 08, 69]`.",
          "Compare collision avoidance strategies: Separate Chaining (`9:[69->39->19]`, `8:[8->48]`, `5:[15]`, `7:[77]`) vs Open Addressing (Linear Probing primary clustering, Quadratic Probing secondary clustering, Double Hashing)."
        ],
        "isNumerical": true
      }
    ]
  },
  {
    "id": "may2024",
    "label": "May 2024",
    "code": "24MF3-21CSC201J",
    "sourceFile": "PYQ Master PDF.pdf (pp. 5-8)",
    "pattern": "20x1 + 5x8 (a OR b) + 1x15 (any 1 of 2) = 75 Marks",
    "mcqs": [
      {
        "id": "may2024-q1",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 1,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Asymptotic Analysis",
        "question": "Which of the following case does not exist in complexity theory?",
        "diagramSvg": null,
        "options": {
          "A": "Best case",
          "B": "Worst case",
          "C": "Average case",
          "D": "Base case"
        },
        "answer": "D",
        "why": "Algorithm complexity theory analyzes Best, Worst, and Average cases; 'Base case' is a termination condition in recursion/induction."
      },
      {
        "id": "may2024-q2",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 2,
        "unit": 1,
        "co": 1,
        "bl": 2,
        "topic": "Loop Iteration Count",
        "question": "How many times the following code prints the string \"hello\"\nfor (i = 1; i<=50; i++)\n    printf (\"hello\");",
        "diagramSvg": null,
        "options": {
          "A": "1",
          "B": "50",
          "C": "Zero",
          "D": "49"
        },
        "answer": "B",
        "why": "`i` runs from `1` through `50` inclusive (`1, 2, ..., 50`), executing `printf` exactly `50` times."
      },
      {
        "id": "may2024-q3",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 3,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Arrays",
        "question": "Elements in an array are accessed ____________.",
        "diagramSvg": null,
        "options": {
          "A": "Randomly",
          "B": "Sequentially",
          "C": "Exponentially",
          "D": "Logarithmically"
        },
        "answer": "A",
        "why": "Arrays support \\(O(1)\\) random (direct) access via index offset arithmetic."
      },
      {
        "id": "may2024-q4",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 4,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "C Loops",
        "question": "Which loop is guaranteed to execute at least one time",
        "diagramSvg": null,
        "options": {
          "A": "For",
          "B": "While",
          "C": "Do while",
          "D": "Both for and while"
        },
        "answer": "C",
        "why": "A `do ... while` loop is exit-controlled: its body runs once before the condition is evaluated."
      },
      {
        "id": "may2024-q5",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 5,
        "unit": 2,
        "co": 2,
        "bl": 1,
        "topic": "Linked List Benefits",
        "question": "Linked list data structure offers considerable saving in",
        "diagramSvg": null,
        "options": {
          "A": "Computational time",
          "B": "Space utilization",
          "C": "Space utilization and computational time",
          "D": "Speed utilization"
        },
        "answer": "C",
        "why": "Linked lists avoid fixed over-allocation of memory and eliminate element shifting on insert/delete, saving both space utilization and computational time."
      },
      {
        "id": "may2024-q6",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 6,
        "unit": 2,
        "co": 2,
        "bl": 1,
        "topic": "Doubly Linked List",
        "question": "Which of the following is false about a double linked list?",
        "diagramSvg": null,
        "options": {
          "A": "Navigate in both the directions",
          "B": "It requires more space than a singly linked list",
          "C": "The insertion and deletion of a node take a bit longer",
          "D": "Implementing a double LL is easier than SLL"
        },
        "answer": "D",
        "why": "Doubly linked lists require managing both `prev` and `next` pointers on every operation, which is harder than a singly linked list."
      },
      {
        "id": "may2024-q7",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 7,
        "unit": 2,
        "co": 2,
        "bl": 1,
        "topic": "Circular Linked List Applications",
        "question": "Which of the following application makes use of a circular linked list?",
        "diagramSvg": null,
        "options": {
          "A": "Undo operation in a text editor",
          "B": "Recursive function calls",
          "C": "Allocating CPU to resources",
          "D": "Implement hash tables"
        },
        "answer": "C",
        "why": "Round-robin CPU scheduling cycles continuously through processes/resources using a circular linked list."
      },
      {
        "id": "may2024-q8",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 8,
        "unit": 2,
        "co": 2,
        "bl": 2,
        "topic": "Linked List Insertion Code",
        "question": "What is the functionality of the below code:\npublic void function (Node node)\n{\n    if (size == 0)\n        head = node;\n    else\n    {\n        Node temp, cur;\n        for cur = head; (temp = cur.getNext() != null; cur = temp) cur.setNext(node);\n    }\n    size ++;\n}",
        "diagramSvg": null,
        "options": {
          "A": "Inserting a node at the beginning of the list",
          "B": "Deleting a node at the beginning of the list",
          "C": "Inserting a node at the end of the list",
          "D": "Deleting a node at the end of the list"
        },
        "answer": "C",
        "why": "Starting from `head`, `cur` walks to the tail node (where `cur.getNext() == null`) and attaches `cur.setNext(node)`, inserting `node` at the end of the list."
      },
      {
        "id": "may2024-q9",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 9,
        "unit": 3,
        "co": 3,
        "bl": 3,
        "topic": "Stack Empty Check",
        "question": "What does the following function check for?\n#define max 10\ntypedef struct stack\n{\n  int top;\n  int item [max];\n} stack;\nint function (stack *s)\n{\n  if (s->top == -1)\n    return 1;\n  else\n    return 0;\n}",
        "diagramSvg": null,
        "options": {
          "A": "Full stack",
          "B": "Invalid stack",
          "C": "Empty stack",
          "D": "Infinite stack"
        },
        "answer": "C",
        "why": "When an array-based stack is empty, `top` is initialized to `-1`, so `s->top == -1` returns `1` for an empty stack."
      },
      {
        "id": "may2024-q10",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 10,
        "unit": 3,
        "co": 3,
        "bl": 2,
        "topic": "Infix to Postfix Conversion",
        "question": "The postfix form of the expression (A + B) * (C * D - E) * F / G",
        "diagramSvg": null,
        "options": {
          "A": "AB + CD * E - FG / **",
          "B": "AB + CD * E - F ** G /",
          "C": "AB + CD * E - * F * G /",
          "D": "AB + CDE * - * F * G /"
        },
        "answer": "C",
        "why": "Step-by-step: `(A+B)` -> `AB+`, `(C*D-E)` -> `CD*E-`, multiply -> `AB+CD*E-*`, multiply `F` -> `AB+CD*E-*F*`, divide `G` -> `AB+CD*E-*F*G/`."
      },
      {
        "id": "may2024-q11",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 11,
        "unit": 3,
        "co": 3,
        "bl": 1,
        "topic": "Queue Definition",
        "question": "A linear list of elements in which deletion can be done from one end and insertion can take place only at the other end is known as",
        "diagramSvg": null,
        "options": {
          "A": "Queue",
          "B": "Stack",
          "C": "Tree",
          "D": "Linked list"
        },
        "answer": "A",
        "why": "Queue performs deletions (dequeue) at `front` and insertions (enqueue) at `rear`."
      },
      {
        "id": "may2024-q12",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 12,
        "unit": 3,
        "co": 3,
        "bl": 1,
        "topic": "Deque (Double-Ended Queue)",
        "question": "A data structure in which elements can be inserted or deleted at / from both ends but not in the middle is?",
        "diagramSvg": null,
        "options": {
          "A": "Queue",
          "B": "Circular queue",
          "C": "Dequeue",
          "D": "Priority queue"
        },
        "answer": "C",
        "why": "A Double-Ended Queue (Deque / Dequeue) permits insertion and deletion at both front and rear ends, not in the middle."
      },
      {
        "id": "may2024-q13",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 13,
        "unit": 4,
        "co": 4,
        "bl": 2,
        "topic": "Binary Tree Traversals",
        "question": "Find the pre-order traversal sequence.",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 340 210\" width=\"340\" height=\"210\" role=\"img\" aria-label=\"may24-q13 diagram\"><line x1=\"157.3\" y1=\"35.8\" x2=\"117.7\" y2=\"66.2\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"182.7\" y1=\"35.8\" x2=\"222.3\" y2=\"66.2\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"95.2\" y1=\"88.7\" x2=\"74.8\" y2=\"115.3\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"113.9\" y1=\"89.3\" x2=\"131.1\" y2=\"114.7\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"57.2\" y1=\"142.0\" x2=\"42.8\" y2=\"168.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"72.8\" y1=\"142.0\" x2=\"87.2\" y2=\"168.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"226.1\" y1=\"89.3\" x2=\"208.9\" y2=\"114.7\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"244.8\" y1=\"88.7\" x2=\"265.2\" y2=\"115.3\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"267.2\" y1=\"142.0\" x2=\"252.8\" y2=\"168.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"282.8\" y1=\"142.0\" x2=\"297.2\" y2=\"168.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"170\" cy=\"26\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"170\" y=\"26\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><circle cx=\"105\" cy=\"76\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"105\" y=\"76\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><circle cx=\"235\" cy=\"76\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"235\" y=\"76\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><circle cx=\"65\" cy=\"128\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"65\" y=\"128\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><circle cx=\"140\" cy=\"128\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"140\" y=\"128\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><circle cx=\"200\" cy=\"128\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"200\" y=\"128\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><circle cx=\"275\" cy=\"128\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"275\" y=\"128\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><circle cx=\"35\" cy=\"182\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"35\" y=\"182\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text><circle cx=\"95\" cy=\"182\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"95\" y=\"182\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">I</text><circle cx=\"245\" cy=\"182\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"245\" y=\"182\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">J</text><circle cx=\"305\" cy=\"182\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"305\" y=\"182\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">K</text></svg>",
        "options": {
          "A": "HIDEGFJKGCA",
          "B": "HDIBEAFCJGK",
          "C": "ABDHIECFGJK",
          "D": "ABCDEFGHIJK"
        },
        "answer": "C",
        "why": "Pre-order (Root-Left-Right) visits `A`, left subtree `B -> D -> H -> I -> E`, then right subtree `C -> F -> G -> J -> K` (`J` and `K` are faint children of `G`)."
      },
      {
        "id": "may2024-q14",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 14,
        "unit": 4,
        "co": 4,
        "bl": 2,
        "topic": "Direct Addressing",
        "question": "What is direct addressing?",
        "diagramSvg": null,
        "options": {
          "A": "Distinct array position for every possible key",
          "B": "Fewer array positions than keys",
          "C": "Fewer keys than array positions",
          "D": "Same array position for all keys"
        },
        "answer": "A",
        "why": "Direct addressing assigns one dedicated array index `T[k]` for every possible key `k`."
      },
      {
        "id": "may2024-q15",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 15,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "BST Postorder from Preorder",
        "question": "A binary search tree contains values 7, 8, 13, 26, 35, 40, 70, 75. Which one of the following is a valid post order sequence of the tree provided the pre-order sequence as 35, 13, 7, 8, 26, 70, 40 and 75?",
        "diagramSvg": null,
        "options": {
          "A": "7, 8, 26, 13, 75, 40, 70, 35",
          "B": "26, 13, 7, 8, 70, 75, 40, 35",
          "C": "7, 8, 13, 26, 35, 40, 70, 75",
          "D": "8, 7, 26, 13, 40, 75, 70, 35"
        },
        "answer": "D",
        "why": "Root is `35`; left subtree `< 35` has preorder `[13, 7, 8, 26]` (`7` has right child `8`, so postorder `8, 7, 26, 13`); right subtree `> 35` has `[70, 40, 75]` (`40, 75, 70`). Combined postorder: `8, 7, 26, 13, 40, 75, 70, 35`."
      },
      {
        "id": "may2024-q16",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 16,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "Hash Tables",
        "question": "What data organization method is used in hash tables?",
        "diagramSvg": null,
        "options": {
          "A": "Stack",
          "B": "Array",
          "C": "Linked list",
          "D": "Queue"
        },
        "answer": "B",
        "why": "Hash tables store buckets in an underlying array indexed by `h(key)`."
      },
      {
        "id": "may2024-q17",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 17,
        "unit": 5,
        "co": 5,
        "bl": 1,
        "topic": "Graph Adjacency Matrix",
        "question": "What would be the number of zero in the adjacency matrix of the given graph?",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 220 154\" width=\"220\" height=\"154\" role=\"img\" aria-label=\"may24-q17 diagram\"><line x1=\"55.0\" y1=\"49.0\" x2=\"55.0\" y2=\"105.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"72.0\" y1=\"122.0\" x2=\"148.0\" y2=\"122.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"165.0\" y1=\"49.0\" x2=\"165.0\" y2=\"105.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"55\" cy=\"32\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"55\" y=\"32\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><circle cx=\"165\" cy=\"32\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"165\" y=\"32\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><circle cx=\"55\" cy=\"122\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"55\" y=\"122\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><circle cx=\"165\" cy=\"122\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"165\" y=\"122\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">4</text></svg>",
        "options": {
          "A": "10",
          "B": "6",
          "C": "16",
          "D": "0"
        },
        "answer": "A",
        "why": "4 vertices (`16` matrix entries) and 3 undirected edges (`1-3`, `3-4`, `2-4` -> `6` ones), leaving `16 - 6 = 10` zeros."
      },
      {
        "id": "may2024-q18",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 18,
        "unit": 5,
        "co": 5,
        "bl": 1,
        "topic": "Topological Sorting",
        "question": "Which of the following is not a topological sorting of the given graph?",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 148\" width=\"300\" height=\"148\" role=\"img\" aria-label=\"may24-q18 diagram\"><defs><marker id=\"arr-may24-q18\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\"><path d=\"M 0 1.5 L 9 5 L 0 8.5 z\" fill=\"#94a3b8\"/></marker></defs><line x1=\"122.0\" y1=\"30.0\" x2=\"165.0\" y2=\"30.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may24-q18)\"/><line x1=\"196.6\" y1=\"42.4\" x2=\"248.3\" y2=\"97.4\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may24-q18)\"/><line x1=\"173.1\" y1=\"42.2\" x2=\"119.0\" y2=\"97.7\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may24-q18)\"/><line x1=\"245.0\" y1=\"112.0\" x2=\"205.0\" y2=\"112.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may24-q18)\"/><line x1=\"90.9\" y1=\"102.4\" x2=\"52.5\" y2=\"76.3\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may24-q18)\"/><circle cx=\"105\" cy=\"30\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"105\" y=\"30\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><circle cx=\"185\" cy=\"30\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"185\" y=\"30\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><circle cx=\"36\" cy=\"65\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"36\" y=\"65\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><circle cx=\"105\" cy=\"112\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"105\" y=\"112\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><circle cx=\"185\" cy=\"112\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"185\" y=\"112\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><circle cx=\"262\" cy=\"112\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"262\" y=\"112\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text></svg>",
        "options": {
          "A": "ABCDEF",
          "B": "ABFEDC",
          "C": "ABECFD",
          "D": "ABCDFE"
        },
        "answer": "B",
        "why": "`ABFEDC` places `F` before `E` (violating `E -> F`) AND `D` before `C` (violating `C -> D`). (Note: `D` in the paper also swaps `FE` after `D`, likely a typo for `ABCEDF`; `ABFEDC` clearly violates two directed edges.)"
      },
      {
        "id": "may2024-q19",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 19,
        "unit": 5,
        "co": 5,
        "bl": 1,
        "topic": "MST Applications (TSP)",
        "question": "The travelling salesman problem can be solved using.",
        "diagramSvg": null,
        "options": {
          "A": "Spanning tree",
          "B": "A minimum spanning tree",
          "C": "Bellman-Ford algorithm",
          "D": "DFS traversal"
        },
        "answer": "B",
        "why": "A minimum spanning tree yields the classic lower bound and 2-approximation heuristic for metric TSP."
      },
      {
        "id": "may2024-q20",
        "paperId": "may2024",
        "paperLabel": "May 2024",
        "qNum": 20,
        "unit": 5,
        "co": 5,
        "bl": 1,
        "topic": "Kruskal's MST Cost",
        "question": "Consider the graph\nWhat is the total cost of minimum spanning tree using Kruskals algorithm?",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 330 165\" width=\"330\" height=\"165\" role=\"img\" aria-label=\"may24-q20 diagram\"><line x1=\"49.3\" y1=\"74.7\" x2=\"100.7\" y2=\"41.3\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"59.0\" y=\"39.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"67.0\" y=\"48.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><line x1=\"49.4\" y1=\"93.0\" x2=\"100.6\" y2=\"125.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"59.0\" y=\"112.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"67.0\" y=\"121.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">6</text><line x1=\"132.0\" y1=\"32.0\" x2=\"198.0\" y2=\"32.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"157.0\" y=\"9.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"165.0\" y=\"18.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">7</text><line x1=\"126.9\" y1=\"44.1\" x2=\"203.1\" y2=\"121.9\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"163.0\" y=\"66.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"171.0\" y=\"75.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">4</text><line x1=\"132.0\" y1=\"134.0\" x2=\"198.0\" y2=\"134.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"157.0\" y=\"139.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"165.0\" y=\"148.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><line x1=\"215.0\" y1=\"49.0\" x2=\"215.0\" y2=\"117.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"221.0\" y=\"74.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"229.0\" y=\"83.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">4</text><line x1=\"229.1\" y1=\"41.5\" x2=\"277.9\" y2=\"74.5\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"253.5\" y=\"39.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"261.5\" y=\"48.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">7</text><line x1=\"229.3\" y1=\"124.7\" x2=\"277.7\" y2=\"93.3\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"250.5\" y=\"112.0\" width=\"22\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"261.5\" y=\"121.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">10</text><circle cx=\"35\" cy=\"84\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"35\" y=\"84\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">a</text><circle cx=\"115\" cy=\"32\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"115\" y=\"32\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">c</text><circle cx=\"115\" cy=\"134\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"115\" y=\"134\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">b</text><circle cx=\"215\" cy=\"32\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"215\" y=\"32\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">d</text><circle cx=\"215\" cy=\"134\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"215\" y=\"134\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">f</text><circle cx=\"292\" cy=\"84\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"292\" y=\"84\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">e</text></svg>",
        "options": {
          "A": "24",
          "B": "23",
          "C": "15",
          "D": "19"
        },
        "answer": "D",
        "why": "Kruskal selects edges `(a,c)=2`, `(b,f)=2`, `(c,f)=4`, `(d,f)=4`, `(d,e)=7` (5 edges for 6 vertices) -> total MST cost = `2 + 2 + 4 + 4 + 7 = 19`."
      }
    ],
    "partB": [
      {
        "id": "may2024-q21a",
        "qNum": "21a",
        "orGroup": "21",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 1,
        "topic": "Dynamic Arrays",
        "question": "How arrays can be created dynamically? Prove how it improves the performance of a program.",
        "diagramSvg": null,
        "outline": [
          "Create dynamic 1D/2D arrays on the heap using `malloc(n * sizeof(int))`, `calloc(n, sizeof(int))`, and resize using `realloc(ptr, new_size)` + `free(ptr)`.",
          "Show C code for dynamic 1D array creation and `int **arr` 2D array allocation.",
          "Memory & performance argument: static fixed arrays waste memory when oversized or fail when undersized; dynamic arrays allocate exact size \\(n\\) at runtime, prevent stack overflow on large buffers, and avoid global memory bloat.",
          "Note cache-friendly contiguous layout keeps \\(O(1)\\) indexing."
        ],
        "isNumerical": false
      },
      {
        "id": "may2024-q21b",
        "qNum": "21b",
        "orGroup": "21",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 1,
        "topic": "Structures with Pointers in C",
        "question": "Write a 'C' program to store students information using structures. How effectively improved using pointers?",
        "diagramSvg": null,
        "outline": [
          "Define `struct Student { int roll; char name[50]; float marks; };`.",
          "Write complete C program using `struct Student *ptr = (struct Student *)malloc(n * sizeof(struct Student));`, reading/printing via `ptr[i]` or `(ptr+i)->member`.",
          "Explain pointer improvements: passing `struct Student *` to functions avoids copying large struct values (\\(O(1)\\) pointer copy instead of copying all bytes), enables dynamic sizing via `malloc`/`realloc`, and supports linked structures."
        ],
        "isNumerical": false
      },
      {
        "id": "may2024-q22a",
        "qNum": "22a",
        "orGroup": "22",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 2,
        "topic": "Array Insertion with Minimum Shifts",
        "question": "Consider an array A[1:n]. Given a position, write an algorithm to insert an element in the array. If the position is empty, the element is inserted easily. If the position is already occupied the element should be inserted with the minimum number of shifts.",
        "diagramSvg": null,
        "outline": [
          "If `A[pos]` is empty, assign `A[pos] = val` directly in \\(O(1)\\).",
          "Otherwise scan left for closest free slot `L < pos` (`pos - L` shifts) and right for closest free slot `R > pos` (`R - pos` shifts).",
          "Choose the smaller shift count side (if any free slot exists) and shift elements in that direction only, then write `A[pos] = val`."
        ],
        "isNumerical": false
      },
      {
        "id": "may2024-q22b",
        "qNum": "22b",
        "orGroup": "22",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 2,
        "topic": "Applications of List & Polynomial Manipulation",
        "question": "Describe the following\n(i) Applications of list\n(ii) Polynomial manipulation",
        "diagramSvg": null,
        "outline": [
          "(i) Applications of List ADT / Linked Lists: dynamic memory allocation, polynomial arithmetic, sparse matrix compression, undo/redo & browser history (DLL), round-robin CPU scheduling (CLL), separate chaining in hash tables, stacks and queues.",
          "(ii) Polynomial representation: define node `struct Poly { int coeff, exp; struct Poly *next; };` ordered by descending exponent so zero-coefficient terms are omitted.",
          "(ii) Polynomial operations: write the 3-way merge loop (`p->exp > q->exp`, `p->exp < q->exp`, `p->exp == q->exp`) for \\(O(m+n)\\) polynomial addition/subtraction, and illustrate with a concrete example."
        ],
        "isNumerical": false
      },
      {
        "id": "may2024-q23a",
        "qNum": "23a",
        "orGroup": "23",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 3,
        "topic": "Postfix / Arithmetic Expression Evaluation",
        "question": "Develop and show the simulation using stack for evaluation of the following expression: 12 + 3 * 14 - (5 * 16) + 7.",
        "diagramSvg": null,
        "outline": [
          "Note: convert infix `12 + 3 * 14 - (5 * 16) + 7` to postfix `12 3 14 * + 5 16 * - 7 +` (or trace two-stack infix evaluation with operand & operator stacks).",
          "Postfix stack trace: push `12, 3, 14` -> `*` pops `3,14` pushes `42` -> `+` pops `12,42` pushes `54` -> push `5, 16` -> `*` pops `5,16` pushes `80` -> `-` pops `54,80` pushes `-26` -> push `7` -> `+` pops `-26,7` pushes **`-19`**.",
          "Final result: **`-19`** (verify directly: `12 + 42 - 80 + 7 = -19`)."
        ],
        "isNumerical": true
      },
      {
        "id": "may2024-q23b",
        "qNum": "23b",
        "orGroup": "23",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 3,
        "topic": "AVL Tree Construction",
        "question": "Illustrate the steps to insert the following elements step by step in sequence into an empty AVL tree 15, 18, 20, 21, 28, 23, 30, 26.",
        "diagramSvg": null,
        "outline": [
          "Insert `15, 18, 20`: `BF(15)=-2` -> RR (Left Rotation at `15`) -> root `18(15, 20)`.",
          "Insert `21, 28`: `BF(20)=-2` -> RR (Left Rotation at `20`) -> `18(15, 21(20, 28))`.",
          "Insert `23`: `BF(18)=-2` with right-subtree heavy to the left (`21 -> 28 -> 23`)? Check heights: `h(15)=1`, `h(21)=3`, `BF(18)=1-3=-2`, and `23 > 21` (`BF(21)=1-2=-1`) -> RR (Left Rotation at `18`) gives root `21(18(15,20), 28(23, -))`.",
          "Insert `30, 26`: `28` gets `30` (right), `23` gets `26` (right); all BFs remain in `{-1, 0, +1}`. Final Preorder: `21, 18, 15, 20, 28, 23, 26, 30`."
        ],
        "isNumerical": true
      },
      {
        "id": "may2024-q24a",
        "qNum": "24a",
        "orGroup": "24",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 4,
        "topic": "BST Traversals, Root Deletion & Insertion",
        "question": "Consider the binary search tree given below:\nShow the result of in-order, pre-order and post-order traversal. Show the deletion of the root node and insert 11, 22, 33, 44, 55, 66 and 77 in the tree.",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 340 250\" width=\"340\" height=\"250\" role=\"img\" aria-label=\"may24-q24a diagram\"><line x1=\"157.5\" y1=\"36.0\" x2=\"122.5\" y2=\"64.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"182.5\" y1=\"36.0\" x2=\"217.5\" y2=\"64.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"100.0\" y1=\"86.5\" x2=\"80.0\" y2=\"111.5\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"60.8\" y1=\"137.1\" x2=\"44.2\" y2=\"160.9\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"79.2\" y1=\"137.1\" x2=\"95.8\" y2=\"160.9\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"99.1\" y1=\"188.9\" x2=\"90.9\" y2=\"209.1\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"220.8\" y1=\"87.1\" x2=\"204.2\" y2=\"110.9\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"239.7\" y1=\"86.7\" x2=\"258.3\" y2=\"111.3\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"258.7\" y1=\"137.0\" x2=\"241.3\" y2=\"161.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"277.5\" y1=\"136.9\" x2=\"295.5\" y2=\"161.1\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"299.1\" y1=\"188.9\" x2=\"290.9\" y2=\"209.1\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"170\" cy=\"26\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"170\" y=\"26\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">45</text><circle cx=\"110\" cy=\"74\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"110\" y=\"74\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">39</text><circle cx=\"230\" cy=\"74\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"230\" y=\"74\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">56</text><circle cx=\"70\" cy=\"124\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"70\" y=\"124\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">12</text><circle cx=\"195\" cy=\"124\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"195\" y=\"124\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">54</text><circle cx=\"268\" cy=\"124\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"268\" y=\"124\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">78</text><circle cx=\"35\" cy=\"174\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"35\" y=\"174\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">10</text><circle cx=\"105\" cy=\"174\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"105\" y=\"174\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">34</text><circle cx=\"232\" cy=\"174\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"232\" y=\"174\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">67</text><circle cx=\"305\" cy=\"174\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"305\" y=\"174\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">89</text><circle cx=\"85\" cy=\"224\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"85\" y=\"224\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">32</text><circle cx=\"285\" cy=\"224\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"285\" y=\"224\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">81</text></svg>",
        "outline": [
          "In-order: `10, 12, 32, 34, 39, 45, 54, 56, 67, 78, 81, 89`.",
          "Pre-order: `45, 39, 12, 10, 34, 32, 56, 54, 78, 67, 89, 81`.",
          "Post-order: `10, 32, 34, 12, 39, 54, 67, 81, 89, 78, 56, 45`.",
          "Delete root `45` (using inorder successor `54`, or predecessor `39`): `54` becomes root (`56`'s left child becomes `NULL`); then insert `11`(R of 10), `22`(L of 32), `33`(R of 32), `44`(R of 39), `55`(L of 56), `66`(L of 67), `77`(R of 67)."
        ],
        "isNumerical": true
      },
      {
        "id": "may2024-q24b",
        "qNum": "24b",
        "orGroup": "24",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 4,
        "topic": "AVL Tree Rotations",
        "question": "Illustrate how different notations performed on a AVL tree with suitable example and routines.",
        "diagramSvg": null,
        "outline": [
          "Note: 'notations' refers to AVL tree **rotations** (LL, RR, LR, RL) used to rebalance `|BF| > 1`.",
          "Write routines `rightRotate(y)` and `leftRotate(x)` updating child pointers and node heights.",
          "Explain all 4 rotation cases (`LL`, `RR`, `LR = leftRotate(left)+rightRotate(root)`, `RL = rightRotate(right)+leftRotate(root)`) with clean diagrams and examples."
        ],
        "isNumerical": false
      },
      {
        "id": "may2024-q25a",
        "qNum": "25a",
        "orGroup": "25",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 5,
        "topic": "Dijkstra's Algorithm",
        "question": "Illustrate the algorithm to compute the shortest path using Dijkstra's algorithm. Validate the algorithm with suitable example.",
        "diagramSvg": null,
        "outline": [
          "State algorithm: initialize `dist[src]=0`, all others `inf`, `visited[] = false`; repeatedly pick unvisited vertex `u` with minimum `dist[u]`, mark visited, relax `dist[v] = min(dist[v], dist[u] + w(u,v))`.",
          "Write pseudocode and state non-negative edge weight requirement + \\(O(V^2)\\) / \\(O((V+E)\\log V)\\) complexity.",
          "Trace step-by-step on a 5-vertex weighted graph validating shortest distances and paths."
        ],
        "isNumerical": false
      },
      {
        "id": "may2024-q25b",
        "qNum": "25b",
        "orGroup": "25",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 5,
        "topic": "Kruskal's Algorithm Trace",
        "question": "Illustrate Kruskal's algorithm to find the minimum spanning tree of a graph. Trace the algorithm for the following graph.",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 155\" width=\"280\" height=\"155\" role=\"img\" aria-label=\"may24-q25b diagram\"><line x1=\"62.0\" y1=\"32.0\" x2=\"138.0\" y2=\"32.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"92.0\" y=\"9.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"100.0\" y=\"18.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">7</text><line x1=\"45.0\" y1=\"49.0\" x2=\"45.0\" y2=\"105.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"23.0\" y=\"68.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"31.0\" y=\"77.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><line x1=\"141.8\" y1=\"42.8\" x2=\"58.2\" y2=\"111.2\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"102.0\" y=\"74.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"110.0\" y=\"83.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><line x1=\"155.0\" y1=\"49.0\" x2=\"155.0\" y2=\"105.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"161.0\" y=\"68.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"169.0\" y=\"77.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><line x1=\"170.0\" y1=\"40.0\" x2=\"225.0\" y2=\"69.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"195.5\" y=\"33.5\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"203.5\" y=\"42.5\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><line x1=\"62.0\" y1=\"122.0\" x2=\"138.0\" y2=\"122.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"92.0\" y=\"127.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"100.0\" y=\"136.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><line x1=\"170.0\" y1=\"114.0\" x2=\"225.0\" y2=\"85.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"197.5\" y=\"102.5\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"205.5\" y=\"111.5\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><circle cx=\"45\" cy=\"32\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"45\" y=\"32\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><circle cx=\"155\" cy=\"32\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"155\" y=\"32\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><circle cx=\"45\" cy=\"122\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"45\" y=\"122\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><circle cx=\"155\" cy=\"122\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"155\" y=\"122\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">4</text><circle cx=\"240\" cy=\"77\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"240\" y=\"77\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text></svg>",
        "outline": [
          "Sort all 7 edges by weight: `(2,3)=1`, `(2,5)=1`, `(2,4)=2`, `(3,4)=3`, `(1,3)=5`, `(4,5)=5`, `(1,2)=7`.",
          "Pick `(2,3)` wt 1 (accept); `(2,5)` wt 1 (accept); `(2,4)` wt 2 (accept); `(3,4)` wt 3 (skip — forms cycle `2-3-4`); `(1,3)` wt 5 (accept).",
          "4 edges selected for 5 vertices -> stop. MST edges: `(2,3), (2,5), (2,4), (1,3)`, Total MST Weight = `1 + 1 + 2 + 5 = 9`."
        ],
        "isNumerical": true
      }
    ],
    "partC": [
      {
        "id": "may2024-q26",
        "qNum": "26",
        "orGroup": "26-27",
        "marks": 15,
        "unit": 4,
        "topic": "Hashing: Open Table, Linear & Quadratic Probing",
        "question": "Given input {4371, 1323, 6173, 4199, 4344, 9679, 1989} and a hash function h(x) = x mod10, show the resulting\n(i) Open hash table\n(ii) Closed hash table using linear probing\n(iii) Closed hash table using quadratic probing",
        "diagramSvg": null,
        "outline": [
          "Compute `x mod 10`: `4371->1`, `1323->3`, `6173->3`, `4199->9`, `4344->4`, `9679->9`, `1989->9`.",
          "(i) Open Hash Table (Separate Chaining): `1:[4371]`, `3:[1323->6173]`, `4:[4344]`, `9:[4199->9679->1989]`; others empty.",
          "(ii) Closed Hash Table with Linear Probing: `4371@1`, `1323@3`, `6173@4`, `4199@9`, `4344@5` (`4,5`), `9679@0` (`9->0`), `1989@2` (`9->0->1->2`) -> `[9679, 4371, 1989, 1323, 6173, 4344, -, -, -, 4199]`.",
          "(iii) Closed Hash Table with Quadratic Probing (`(h(x)+i^2) mod 10`): `4371@1`, `1323@3`, `6173@4` (`3+1`), `4199@9`, `4344@5` (`4+1`), `9679@0` (`9+1`), `1989@8` (`9+0=9 occ, 9+1=0 occ, 9+4=3 occ, 9+9=18->8`) -> `[9679, 4371, -, 1323, 6173, 4344, -, -, 1989, 4199]`."
        ],
        "isNumerical": true
      },
      {
        "id": "may2024-q27",
        "qNum": "27",
        "orGroup": "26-27",
        "marks": 15,
        "unit": 5,
        "topic": "Dijkstra's Shortest Path",
        "question": "Apply an appropriate algorithm to find the shortest path from 'A' to every other node of A. For the given graph",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 260 220\" width=\"260\" height=\"220\" role=\"img\" aria-label=\"may24-q27 diagram\"><defs><marker id=\"arr-may24-q27\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\"><path d=\"M 0 1.5 L 9 5 L 0 8.5 z\" fill=\"#94a3b8\"/></marker></defs><line x1=\"135.5\" y1=\"40.7\" x2=\"71.9\" y2=\"87.5\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may24-q27)\"/><rect x=\"84.5\" y=\"48.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"92.5\" y=\"57.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">?</text><line x1=\"73.0\" y1=\"100.0\" x2=\"179.0\" y2=\"100.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may24-q27)\"/><rect x=\"119.5\" y=\"77.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"127.5\" y=\"86.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><line x1=\"70.5\" y1=\"109.1\" x2=\"181.9\" y2=\"174.4\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may24-q27)\"/><rect x=\"123.5\" y=\"123.5\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"131.5\" y=\"132.5\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><line x1=\"55.0\" y1=\"118.0\" x2=\"55.0\" y2=\"164.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may24-q27)\"/><rect x=\"31.0\" y=\"133.5\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"39.0\" y=\"142.5\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">6</text><line x1=\"200.0\" y1=\"118.0\" x2=\"200.0\" y2=\"164.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may24-q27)\"/><rect x=\"208.0\" y=\"133.5\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"216.0\" y=\"142.5\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">7</text><line x1=\"73.0\" y1=\"185.0\" x2=\"179.0\" y2=\"185.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-may24-q27)\"/><rect x=\"119.5\" y=\"191.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"127.5\" y=\"200.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">6</text><circle cx=\"150\" cy=\"30\" r=\"18\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"150\" y=\"30\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><circle cx=\"55\" cy=\"100\" r=\"18\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"55\" y=\"100\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><circle cx=\"200\" cy=\"100\" r=\"18\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"200\" y=\"100\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><circle cx=\"55\" cy=\"185\" r=\"18\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"55\" y=\"185\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><circle cx=\"200\" cy=\"185\" r=\"18\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"200\" y=\"185\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text></svg>",
        "outline": [
          "Notice: in the scanned paper, edge `A -> B` has a faded/missing weight label (same diagram template as May 2023 Q27 where `A-B = 3` and `D->E = 1`, whereas here `D->E = 7`); denote `w(A,B) = w_AB` (and also show values if `w_AB = 3`).",
          "Dijkstra from `A`: `dist[A] = 0`, `dist[B] = w_AB`.",
          "From `B`: `dist[D] = w_AB + 1`, `dist[E] = w_AB + 5`, `dist[C] = w_AB + 6`.",
          "From `D`: `D->E` gives `(w_AB + 1) + 7 = w_AB + 8 > w_AB + 5` (no improvement); `C->E` gives `w_AB + 12` (no improvement).",
          "Final distances (with `w_AB = 3` as reference): `A=0`, `B=3`, `D=4`, `E=8`, `C=9`."
        ],
        "isNumerical": true
      }
    ]
  },
  {
    "id": "jul2024",
    "label": "July 2024",
    "code": "08JA3-21CSC201J",
    "sourceFile": "PYQ Master PDF.pdf (pp. 9-12)",
    "pattern": "20x1 + 5x8 (a OR b) + 1x15 (any 1 of 2) = 75 Marks",
    "mcqs": [
      {
        "id": "jul2024-q1",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 1,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Arrays",
        "question": "Elements in an array are accessed",
        "diagramSvg": null,
        "options": {
          "A": "Randomly",
          "B": "Sequentially",
          "C": "Exponentially",
          "D": "Logarithmically"
        },
        "answer": "A",
        "why": "Array elements occupy contiguous memory and support \\(O(1)\\) random (direct) access by index."
      },
      {
        "id": "jul2024-q2",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 2,
        "unit": 1,
        "co": 1,
        "bl": 2,
        "topic": "Structures with Pointers",
        "question": "What will be the output of the following 'c' code?\nstruct student\n{\n    char *c;\n};\nvoid main ( )\n{\n    struct student *s;\n    s->c = \"hello\";\n    printf (\"%.s\", s->c);\n}",
        "diagramSvg": null,
        "options": {
          "A": "hello",
          "B": "Segmentation fault",
          "C": "Run time error",
          "D": "Nothing"
        },
        "answer": "B",
        "why": "`s` is an uninitialized structure pointer (`malloc` was never called). Dereferencing `s->c` triggers a segmentation fault."
      },
      {
        "id": "jul2024-q3",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 3,
        "unit": 1,
        "co": 1,
        "bl": 2,
        "topic": "C Control Statements",
        "question": "The continue statement cannot be used with",
        "diagramSvg": null,
        "options": {
          "A": "for",
          "B": "while",
          "C": "do while",
          "D": "switch"
        },
        "answer": "D",
        "why": "In C, `continue` skips to the next iteration of an enclosing loop (`for`, `while`, `do while`), so it cannot be used directly for a `switch` statement."
      },
      {
        "id": "jul2024-q4",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 4,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Arrays Definition",
        "question": "Which of these best describes an array?",
        "diagramSvg": null,
        "options": {
          "A": "A data structure that shows a hierarchical behaviour",
          "B": "Container of objects of similar types",
          "C": "Arrays are immutable once initialized",
          "D": "Array is not a data structure"
        },
        "answer": "B",
        "why": "An array is a fixed-size, contiguous container holding elements of the same (similar) data type."
      },
      {
        "id": "jul2024-q5",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 5,
        "unit": 1,
        "co": 1,
        "bl": 2,
        "topic": "Linear Data Structures",
        "question": "Which of the following is an example of linear DS?",
        "diagramSvg": null,
        "options": {
          "A": "Tree",
          "B": "Linked list",
          "C": "Queue",
          "D": "Linked list and queue"
        },
        "answer": "D",
        "why": "Both Linked List and Queue organize items sequentially as linear data structures (whereas Tree is non-linear)."
      },
      {
        "id": "jul2024-q6",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 6,
        "unit": 2,
        "co": 2,
        "bl": 1,
        "topic": "Linked List Node Structure",
        "question": "In linked list implementation a node carries information regarding.",
        "diagramSvg": null,
        "options": {
          "A": "Data",
          "B": "Link",
          "C": "Data and link",
          "D": "Node"
        },
        "answer": "C",
        "why": "Every node in a linked list stores the data value (`Data`) and pointer/reference to the next (and/or previous) node (`Link`)."
      },
      {
        "id": "jul2024-q7",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 7,
        "unit": 2,
        "co": 2,
        "bl": 1,
        "topic": "Circular Linked List",
        "question": "Which of the following is false about a circular linked list?",
        "diagramSvg": null,
        "options": {
          "A": "Every node has a successor",
          "B": "Time complexity of inserting a new node at the head of the list is O(1)",
          "C": "Time complexity for deleting the last node is O(n)",
          "D": "We can traverse the whole circular linked list starting from any point"
        },
        "answer": "B",
        "why": "In a head-only circular singly linked list, inserting at the head takes \\(O(n)\\) because the tail node must be found to update `tail->next` to the new head."
      },
      {
        "id": "jul2024-q8",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 8,
        "unit": 2,
        "co": 2,
        "bl": 1,
        "topic": "Circular Linked List Applications",
        "question": "Which of the following application makes use of a circular linked list?",
        "diagramSvg": null,
        "options": {
          "A": "Undo operation in a text editor",
          "B": "Recursive function calls",
          "C": "Allocating CPU to resources",
          "D": "Implement hash tables"
        },
        "answer": "C",
        "why": "Round-robin CPU resource allocation cycles repeatedly over active tasks using a circular linked list."
      },
      {
        "id": "jul2024-q9",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 9,
        "unit": 3,
        "co": 3,
        "bl": 1,
        "topic": "Stack Applications",
        "question": "The data structure required to check whether an expression contains balanced parenthesis is?",
        "diagramSvg": null,
        "options": {
          "A": "Stack",
          "B": "Queue",
          "C": "Array",
          "D": "Tree"
        },
        "answer": "A",
        "why": "Matching nested parentheses requires LIFO ordering, which is implemented with a stack."
      },
      {
        "id": "jul2024-q10",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 10,
        "unit": 3,
        "co": 3,
        "bl": 1,
        "topic": "Infix to Prefix Conversion",
        "question": "The prefix form of A - B / (C * D ^ E) is?",
        "diagramSvg": null,
        "options": {
          "A": "-/*^ACBDE",
          "B": "-ABCD * ^DE",
          "C": "-A / B * C ^ DE",
          "D": "-A / BC * ^DE"
        },
        "answer": "C",
        "why": "`D ^ E` -> `^DE`, `C * (^DE)` -> `*C^DE`, `B / (*C^DE)` -> `/B*C^DE`, `A - (/B*C^DE)` -> `-A / B * C ^ DE`."
      },
      {
        "id": "jul2024-q11",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 11,
        "unit": 3,
        "co": 3,
        "bl": 1,
        "topic": "Queue Fundamentals",
        "question": "A queue follows",
        "diagramSvg": null,
        "options": {
          "A": "FIFO (First In First Out) principle",
          "B": "LIFO (Last In Last Out) principle",
          "C": "Ordered array",
          "D": "Linear tree"
        },
        "answer": "A",
        "why": "A queue strictly follows First-In First-Out (FIFO) ordering."
      },
      {
        "id": "jul2024-q12",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 12,
        "unit": 3,
        "co": 3,
        "bl": 2,
        "topic": "Normal Queue Full Condition",
        "question": "A normal queue, if implemented using an array of size max_size, gets full when?",
        "diagramSvg": null,
        "options": {
          "A": "Rear = max_size - 1",
          "B": "Front = (rear - 1) mod max_size",
          "C": "Front = rear + 1",
          "D": "Rear = front"
        },
        "answer": "A",
        "why": "In a 0-based linear array queue of capacity `max_size`, the final valid slot is `max_size - 1`."
      },
      {
        "id": "jul2024-q13",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 13,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "Complete Binary Tree",
        "question": "What is complete binary tree?",
        "diagramSvg": null,
        "options": {
          "A": "Each node has exactly zero or two children",
          "B": "Binary tree, which is completely filled with possible exception of the bottom level which is filled from right to left",
          "C": "A binary tree, which is completely filled with the possible exception of the bottom level, which is filled from left to right",
          "D": "A tree in which all nodes have degree Z"
        },
        "answer": "C",
        "why": "A complete binary tree has all levels completely filled except possibly the last level, which must be filled contiguously from left to right."
      },
      {
        "id": "jul2024-q14",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 14,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "Binary Search Tree Property",
        "question": "In a ________, the value of the left node must be smaller than the parent node and value of the right node must be greater then the parent node.",
        "diagramSvg": null,
        "options": {
          "A": "Full binary tree",
          "B": "Complete binary tree",
          "C": "Binary search tree",
          "D": "Balanced binary tree"
        },
        "answer": "C",
        "why": "Left < Parent < Right is the defining ordering invariant of a Binary Search Tree (BST)."
      },
      {
        "id": "jul2024-q15",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 15,
        "unit": 4,
        "co": 4,
        "bl": 2,
        "topic": "Binary Tree Traversals",
        "question": "Find the post order traversal of the binary tree shown below?",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 310 212\" width=\"310\" height=\"212\" role=\"img\" aria-label=\"jul24-q15 diagram\"><line x1=\"142.9\" y1=\"36.5\" x2=\"107.1\" y2=\"67.5\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"167.1\" y1=\"36.5\" x2=\"202.9\" y2=\"67.5\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"85.5\" y1=\"90.9\" x2=\"64.5\" y2=\"119.1\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"103.7\" y1=\"91.4\" x2=\"121.3\" y2=\"118.6\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"121.3\" y1=\"145.4\" x2=\"103.7\" y2=\"172.6\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"206.3\" y1=\"91.4\" x2=\"188.7\" y2=\"118.6\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"224.5\" y1=\"90.9\" x2=\"245.5\" y2=\"119.1\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"188.7\" y1=\"145.4\" x2=\"206.3\" y2=\"172.6\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"155\" cy=\"26\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"155\" y=\"26\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">P</text><circle cx=\"95\" cy=\"78\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"95\" y=\"78\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">Q</text><circle cx=\"215\" cy=\"78\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"215\" y=\"78\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">R</text><circle cx=\"55\" cy=\"132\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"55\" y=\"132\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">S</text><circle cx=\"130\" cy=\"132\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"130\" y=\"132\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">T</text><circle cx=\"180\" cy=\"132\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"180\" y=\"132\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">U</text><circle cx=\"255\" cy=\"132\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"255\" y=\"132\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">V</text><circle cx=\"95\" cy=\"186\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"95\" y=\"186\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">W</text><circle cx=\"215\" cy=\"186\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"215\" y=\"186\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">X</text></svg>",
        "options": {
          "A": "PQRSTUVWVX",
          "B": "WRSQPVTUX",
          "C": "SWTQXUVRP",
          "D": "STWUXVQRP"
        },
        "answer": "C",
        "why": "Postorder (Left-Right-Root): left subtree gives `S W T Q`, right subtree gives `X U V R`, followed by root `P` -> `SWTQXUVRP`."
      },
      {
        "id": "jul2024-q16",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 16,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "Hash Functions",
        "question": "What is a hash function?",
        "diagramSvg": null,
        "options": {
          "A": "A function has allocated memory to keys",
          "B": "A function that computes the location of the key in the array",
          "C": "A function that creates an array",
          "D": "A function that computes the location of the values in the array"
        },
        "answer": "B",
        "why": "A hash function maps a key to an array slot index (`h(key)`) in the hash table."
      },
      {
        "id": "jul2024-q17",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 17,
        "unit": 5,
        "co": 5,
        "bl": 2,
        "topic": "Adjacency Matrix Degrees",
        "question": "For the adjacency matrix of a directed graph, the row sum is the ______ degree and the column sum is the ______ degree.",
        "diagramSvg": null,
        "options": {
          "A": "In, out",
          "B": "Out, in",
          "C": "In, total",
          "D": "Total, out"
        },
        "answer": "B",
        "why": "With `A[i][j] = 1` representing edge `i -> j`, row `i` counts edges leaving `i` (Out-degree) and column `j` counts edges entering `j` (In-degree)."
      },
      {
        "id": "jul2024-q18",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 18,
        "unit": 5,
        "co": 5,
        "bl": 2,
        "topic": "Graph Traversal (BFS)",
        "question": "What sequence would the BFS traversal of the given graph yield?",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 290 155\" width=\"290\" height=\"155\" role=\"img\" aria-label=\"jul24-q18 diagram\"><defs><marker id=\"arr-jul24-q18\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\"><path d=\"M 0 1.5 L 9 5 L 0 8.5 z\" fill=\"#94a3b8\"/></marker></defs><line x1=\"18.0\" y1=\"58.0\" x2=\"55.0\" y2=\"58.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q18)\"/><line x1=\"91.0\" y1=\"52.3\" x2=\"141.1\" y2=\"34.7\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q18)\"/><line x1=\"177.0\" y1=\"28.0\" x2=\"225.0\" y2=\"28.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q18)\"/><line x1=\"91.0\" y1=\"63.7\" x2=\"141.1\" y2=\"81.3\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q18)\"/><line x1=\"177.0\" y1=\"88.0\" x2=\"225.0\" y2=\"88.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q18)\"/><line x1=\"173.0\" y1=\"98.9\" x2=\"199.7\" y2=\"121.2\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q18)\"/><circle cx=\"75\" cy=\"58\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"75\" y=\"58\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><circle cx=\"160\" cy=\"28\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"160\" y=\"28\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><circle cx=\"245\" cy=\"28\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"245\" y=\"28\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><circle cx=\"160\" cy=\"88\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"160\" y=\"88\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><circle cx=\"245\" cy=\"88\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"245\" y=\"88\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><circle cx=\"215\" cy=\"134\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"215\" y=\"134\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
        "options": {
          "A": "AFDBCE",
          "B": "CABAFED",
          "C": "ABDCEF",
          "D": "EFDCBA"
        },
        "answer": "C",
        "why": "Starting at `A`: enqueue `B, D` -> visit `A`; pop `B` enqueue `C` -> visit `B`; pop `D` enqueue `E, F` -> visit `D`; pop `C, E, F` -> `ABDCEF`."
      },
      {
        "id": "jul2024-q19",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 19,
        "unit": 5,
        "co": 5,
        "bl": 1,
        "topic": "Kruskal's MST Edges",
        "question": "Consider the graph below, which of the following are the edges in the MST of the given graph?",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 230 180\" width=\"230\" height=\"180\" role=\"img\" aria-label=\"jul24-q19 diagram\"><line x1=\"45.0\" y1=\"49.0\" x2=\"45.0\" y2=\"133.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"23.0\" y=\"82.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"31.0\" y=\"91.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">9</text><line x1=\"58.3\" y1=\"42.6\" x2=\"101.7\" y2=\"77.4\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"64.0\" y=\"61.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"72.0\" y=\"70.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">6</text><line x1=\"162.6\" y1=\"43.6\" x2=\"127.4\" y2=\"76.4\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"124.0\" y=\"41.0\" width=\"22\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"135.0\" y=\"50.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">26</text><line x1=\"57.7\" y1=\"138.7\" x2=\"102.3\" y2=\"99.3\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"80.0\" y=\"118.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"88.0\" y=\"127.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">4</text><line x1=\"127.7\" y1=\"99.3\" x2=\"172.3\" y2=\"138.7\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"129.0\" y=\"122.0\" width=\"22\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"140.0\" y=\"131.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">20</text><circle cx=\"45\" cy=\"32\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"45\" y=\"32\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">a</text><circle cx=\"175\" cy=\"32\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"175\" y=\"32\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">b</text><circle cx=\"115\" cy=\"88\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"115\" y=\"88\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">d</text><circle cx=\"45\" cy=\"150\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"45\" y=\"150\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">c</text><circle cx=\"185\" cy=\"150\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"185\" y=\"150\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">e</text></svg>",
        "options": {
          "A": "(a-c) (c-d) (d-b) (d-b)",
          "B": "(c-a) (a-d) (d-b) (d-e)",
          "C": "(a-d) (d-c) (d-b) (d-e)",
          "D": "(c-a) (a-d) (d-c) (d-b) (d-e)"
        },
        "answer": "C",
        "why": "Sorting the 5 edge weights: `(c-d)=4`, `(a-d)=6`, `(a-c)=9` (creates cycle `a-c-d`, skip), `(d-e)=20`, `(d-b)=26`. Thus the 4 MST edges (total cost 56) are `(a-d) (d-c) (d-b) (d-e)`."
      },
      {
        "id": "jul2024-q20",
        "paperId": "jul2024",
        "paperLabel": "July 2024",
        "qNum": 20,
        "unit": 5,
        "co": 5,
        "bl": 1,
        "topic": "MST vs Shortest Path Algorithms",
        "question": "Which of the following is not the algorithm to find the minimum spanning tree of the given graph?",
        "diagramSvg": null,
        "options": {
          "A": "Boruvkn's algorithm",
          "B": "Prims algorithm",
          "C": "Kruskal's algorithm",
          "D": "Bellman-Ford algorithm"
        },
        "answer": "D",
        "why": "Boruvka's (printed 'Boruvkn's'), Prim's, and Kruskal's find Minimum Spanning Trees; Bellman-Ford computes single-source shortest paths."
      }
    ],
    "partB": [
      {
        "id": "jul2024-q21a",
        "qNum": "21a",
        "orGroup": "21",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 1,
        "topic": "Array Insertion with Minimum Shifts",
        "question": "Consider an array A[1:n]. Given a position, write an algorithm to insert an element in the array. If the position is empty, the element is inserted easily. If the position is already occupied, the element should be inserted with the minimum number of shifts.",
        "diagramSvg": null,
        "outline": [
          "Validate `1 <= pos <= n`. If `A[pos]` is empty, assign `A[pos] = val` in \\(O(1)\\).",
          "If occupied, find nearest empty index `L < pos` (`pos - L` left shifts) and nearest empty index `R > pos` (`R - pos` right shifts).",
          "Shift elements toward whichever side requires fewer moves (`min(pos - L, R - pos)`), then insert `A[pos] = val`."
        ],
        "isNumerical": false
      },
      {
        "id": "jul2024-q21b",
        "qNum": "21b",
        "orGroup": "21",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 1,
        "topic": "Structures & Pointers (Employee Info)",
        "question": "Write a 'C' program to store information of employees using user defined structures and pointers.",
        "diagramSvg": null,
        "outline": [
          "Define `struct Employee { int id; char name[50]; char dept[30]; float salary; };`.",
          "Allocate `struct Employee *emp = (struct Employee *)malloc(n * sizeof(struct Employee));`.",
          "Read and display records using pointer notation `(emp + i)->id`, `(emp + i)->name`, etc., and free memory at end."
        ],
        "isNumerical": false
      },
      {
        "id": "jul2024-q22a",
        "qNum": "22a",
        "orGroup": "22",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 2,
        "topic": "Polynomial Addition using Linked List",
        "question": "Write an algorithm to demonstrate a polynomial using a linked list for addition of two polynomials.",
        "diagramSvg": null,
        "outline": [
          "Define node `struct Poly { int coeff, exp; struct Poly *next; };`.",
          "Traverse `p = poly1`, `q = poly2`: insert higher-exponent term if `p->exp != q->exp`; sum coefficients if equal (`p->coeff + q->coeff`) and insert if non-zero; advance pointer(s).",
          "Append remaining terms from whichever list is non-NULL; trace example `(5x^2 + 4x + 2) + (5x + 5) = 5x^2 + 9x + 7`."
        ],
        "isNumerical": false
      },
      {
        "id": "jul2024-q22b",
        "qNum": "22b",
        "orGroup": "22",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 2,
        "topic": "Doubly Linked List Deletion",
        "question": "How an element can be deleted from a doubly linked list? Explain with suitable routine and diagram.",
        "diagramSvg": null,
        "outline": [
          "Cover all 3 cases: (1) delete first node (`head = head->next; if(head) head->prev = NULL;`); (2) delete last node (`temp->prev->next = NULL;`); (3) delete middle node (`temp->prev->next = temp->next; temp->next->prev = temp->prev;`).",
          "Write C/pseudocode routine `deleteNode(&head, key)` freeing `temp` safely.",
          "Draw pointer-relinking diagrams for each deletion case."
        ],
        "isNumerical": false
      },
      {
        "id": "jul2024-q23a",
        "qNum": "23a",
        "orGroup": "23",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 3,
        "topic": "Infix to Postfix Conversion",
        "question": "Write an algorithm to convert an infix expression to a postfix expression. Trace the algorithm to convert the infix expression (a + b) * c / d + e / f to a postfix expression.",
        "diagramSvg": null,
        "outline": [
          "Write stack-based infix-to-postfix algorithm with precedence (`^` > `*`,`/` > `+`,`-`) and parentheses rules.",
          "Trace `(a + b) * c / d + e / f`: `(a+b)` -> `ab+`; `* c` -> `ab+c*`; `/ d` pops `*` and pushes `/` -> `ab+c*d/`; `+` pops `/` and pushes `+`; `e / f` -> `ef/`; end pops `+`.",
          "Final Postfix Expression: `ab+c*d/ef/+`."
        ],
        "isNumerical": true
      },
      {
        "id": "jul2024-q23b",
        "qNum": "23b",
        "orGroup": "23",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 3,
        "topic": "Linked Stack (Push & Pop)",
        "question": "Give algorithm for PUSH and POP operations on stack using a linked list with suitable pictorial representations.",
        "diagramSvg": null,
        "outline": [
          "Define `struct Node { int data; struct Node *next; };` with pointer `top = NULL`.",
          "`push(val)`: create node, `newNode->next = top`, `top = newNode` (\\(O(1)\\)).",
          "`pop()`: if `top == NULL` Underflow; else `temp = top`, `top = top->next`, `free(temp)` (\\(O(1)\\)).",
          "Illustrate with pictorial stack node diagrams."
        ],
        "isNumerical": false
      },
      {
        "id": "jul2024-q24a",
        "qNum": "24a",
        "orGroup": "24",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 4,
        "topic": "AVL Tree Rotations",
        "question": "Illustrate how different rotations performed on a AVL tree with suitable example and routines.",
        "diagramSvg": null,
        "outline": [
          "Define balance factor `BF = height(left) - height(right)` needing `BF in {-1, 0, +1}`.",
          "Write `rightRotate(y)` and `leftRotate(x)` routines with height updates.",
          "Show LL, RR, LR, and RL imbalance cases with step-by-step diagrams and examples."
        ],
        "isNumerical": false
      },
      {
        "id": "jul2024-q24b",
        "qNum": "24b",
        "orGroup": "24",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 4,
        "topic": "B+ Tree Construction (Order 5)",
        "question": "Create a B+ tree of order-5 for the following data arriving in sequence.\n90, 27, 7, 9, 18, 21, 3, 4, 16, 11, 21, 72",
        "diagramSvg": null,
        "outline": [
          "Order \\(m = 5\\): max \\(4\\) keys per node, min \\(2\\) keys per non-root leaf. Split on 5th key by promoting middle key to parent while retaining it in right leaf.",
          "Insert `90, 27, 7, 9` -> `[7, 9, 27, 90]`; insert `18` -> split promoting `18` -> root `[18]`, leaves `[7, 9]` & `[18, 27, 90]`.",
          "Insert `21, 3, 4, 16` -> `[3, 4, 7, 9, 16]` splits promoting `7` -> root `[7, 18]`, leaves `[3, 4]`, `[7, 9, 16]`, `[18, 21, 27, 90]`.",
          "Insert `11`, `21` (if duplicate stored in leaf: `[18, 21, 21, 27, 90]` splits promoting `21` -> root `[7, 18, 21]`, leaves `[3, 4]`, `[7, 9, 11, 16]`, `[18, 21]`, `[21, 27, 72, 90]`; if duplicate ignored: `72` triggers split promoting `27` -> root `[7, 18, 27]`)."
        ],
        "isNumerical": true
      },
      {
        "id": "jul2024-q25a",
        "qNum": "25a",
        "orGroup": "25",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 5,
        "topic": "Depth-First Search (DFS)",
        "question": "How DFS be performed on an undirected graph. Illustrate with an example.",
        "diagramSvg": null,
        "outline": [
          "Explain DFS strategy: start at `v`, mark `visited[v] = true`, recursively (or via explicit stack) visit every unvisited adjacent vertex `u` before backtracking.",
          "Write DFS algorithm (`O(V + E)` using adjacency list) and explain handling disconnected components.",
          "Trace DFS step-by-step on a 5-vertex undirected graph showing stack states and final traversal order."
        ],
        "isNumerical": false
      },
      {
        "id": "jul2024-q25b",
        "qNum": "25b",
        "orGroup": "25",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 5,
        "topic": "Topological Sorting on DAG",
        "question": "Consider the given directed acyclic graph D. Sort the nodes D by applying topological sort on 'D'.",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 155\" width=\"380\" height=\"155\" role=\"img\" aria-label=\"jul24-q25b diagram\"><defs><marker id=\"arr-jul24-q25b\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\"><path d=\"M 0 1.5 L 9 5 L 0 8.5 z\" fill=\"#94a3b8\"/></marker></defs><line x1=\"52.0\" y1=\"65.0\" x2=\"110.0\" y2=\"65.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q25b)\"/><line x1=\"144.9\" y1=\"56.7\" x2=\"182.5\" y2=\"35.7\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q25b)\"/><line x1=\"211.4\" y1=\"38.7\" x2=\"221.6\" y2=\"50.1\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q25b)\"/><line x1=\"147.0\" y1=\"65.0\" x2=\"215.0\" y2=\"65.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q25b)\"/><line x1=\"144.7\" y1=\"73.5\" x2=\"217.7\" y2=\"116.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q25b)\"/><line x1=\"52.0\" y1=\"126.0\" x2=\"215.0\" y2=\"126.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q25b)\"/><line x1=\"235.0\" y1=\"109.0\" x2=\"235.0\" y2=\"85.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q25b)\"/><line x1=\"252.0\" y1=\"65.0\" x2=\"315.0\" y2=\"65.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q25b)\"/><circle cx=\"35\" cy=\"65\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"35\" y=\"65\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><circle cx=\"130\" cy=\"65\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"130\" y=\"65\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><circle cx=\"200\" cy=\"26\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"200\" y=\"26\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><circle cx=\"235\" cy=\"65\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"235\" y=\"65\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><circle cx=\"335\" cy=\"65\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"335\" y=\"65\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><circle cx=\"35\" cy=\"126\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"35\" y=\"126\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><circle cx=\"235\" cy=\"126\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"235\" y=\"126\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text></svg>",
        "outline": [
          "Compute initial in-degrees of all 7 nodes in graph D: `in(A)=0`, `in(G)=0`, `in(B)=1` (`A->B`), `in(C)=1` (`B->C`), `in(D)=2` (`B->D, G->D`), `in(E)=3` (`B->E, C->E, D->E`), `in(F)=1` (`E->F`).",
          "Apply Kahn's algorithm (enqueue 0-indegree `A, G`): pop `A` -> `B` becomes 0; pop `G`; pop `B` -> `C, D` become 0; pop `C`; pop `D` -> `E` becomes 0; pop `E` -> `F` becomes 0; pop `F`.",
          "Valid Topological Order: `A, G, B, C, D, E, F` (or `A, B, C, G, D, E, F` depending on queue tie-breaking)."
        ],
        "isNumerical": true
      }
    ],
    "partC": [
      {
        "id": "jul2024-q26",
        "qNum": "26",
        "orGroup": "26-27",
        "marks": 15,
        "unit": 5,
        "topic": "Dijkstra's Shortest Path",
        "question": "Using Dijkstra's algorithm find the shortest path from the source node A.",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 340 185\" width=\"340\" height=\"185\" role=\"img\" aria-label=\"jul24-q26 diagram\"><defs><marker id=\"arr-jul24-q26\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\"><path d=\"M 0 1.5 L 9 5 L 0 8.5 z\" fill=\"#94a3b8\"/></marker></defs><line x1=\"52.7\" y1=\"83.4\" x2=\"122.8\" y2=\"42.1\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q26)\"/><rect x=\"73.0\" y=\"43.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"81.0\" y=\"52.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><line x1=\"55.0\" y1=\"92.0\" x2=\"145.0\" y2=\"92.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q26)\"/><rect x=\"93.5\" y=\"96.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"101.5\" y=\"105.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">4</text><line x1=\"52.7\" y1=\"100.6\" x2=\"122.8\" y2=\"141.9\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q26)\"/><rect x=\"73.0\" y=\"125.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"81.0\" y=\"134.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><line x1=\"156.9\" y1=\"34.2\" x2=\"272.2\" y2=\"49.4\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q26)\"/><rect x=\"212.0\" y=\"21.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"220.0\" y=\"30.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><line x1=\"146.5\" y1=\"47.7\" x2=\"157.3\" y2=\"73.5\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q26)\"/><rect x=\"157.5\" y=\"49.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"165.5\" y=\"58.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><line x1=\"181.2\" y1=\"86.9\" x2=\"272.9\" y2=\"58.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q26)\"/><rect x=\"216.5\" y=\"53.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"224.5\" y=\"62.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><line x1=\"158.5\" y1=\"107.7\" x2=\"147.7\" y2=\"133.5\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q26)\"/><rect x=\"156.5\" y=\"115.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"164.5\" y=\"124.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">6</text><line x1=\"292.0\" y1=\"69.0\" x2=\"292.0\" y2=\"132.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q26)\"/><rect x=\"298.0\" y=\"93.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"306.0\" y=\"102.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><line x1=\"276.6\" y1=\"144.7\" x2=\"183.1\" y2=\"100.5\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q26)\"/><rect x=\"228.5\" y=\"103.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"236.5\" y=\"112.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><line x1=\"157.0\" y1=\"152.0\" x2=\"272.0\" y2=\"152.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q26)\"/><rect x=\"208.0\" y=\"157.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"216.0\" y=\"166.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><circle cx=\"38\" cy=\"92\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"38\" y=\"92\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><circle cx=\"140\" cy=\"32\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"140\" y=\"32\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><circle cx=\"165\" cy=\"92\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"165\" y=\"92\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text><circle cx=\"140\" cy=\"152\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"140\" y=\"152\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><circle cx=\"292\" cy=\"52\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"292\" y=\"52\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><circle cx=\"292\" cy=\"152\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"292\" y=\"152\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text></svg>",
        "outline": [
          "Directed edges from graph: `A->B(2), A->H(4), A->E(5), B->C(5), B->H(2), H->C(2), H->E(6), C->D(2), D->H(1), E->D(3)`.",
          "Initialize `dist = {A:0, B:inf, C:inf, D:inf, E:inf, H:inf}`. Pick `A(0)` -> `B=2, H=4, E=5`.",
          "Pick `B(2)` -> `C=2+5=7`, `H=min(4, 2+2)=4`. Pick `H(4)` -> `C=min(7, 4+2)=6`, `E=min(5, 4+6)=5`.",
          "Pick `E(5)` -> `D=5+3=8`. Pick `C(6)` -> `D=min(8, 6+2)=8`. Pick `D(8)` -> `H: 8+1=9 > 4`.",
          "Final shortest distances from `A`: `A=0`, `B=2 (A->B)`, `H=4 (A->H or A->B->H)`, `E=5 (A->E)`, `C=6 (A->H->C or A->B->H->C)`, `D=8 (A->E->D or A->H->C->D)`."
        ],
        "isNumerical": true
      },
      {
        "id": "jul2024-q27",
        "qNum": "27",
        "orGroup": "26-27",
        "marks": 15,
        "unit": 5,
        "topic": "Rehashing & BFS/DFS Traversal",
        "question": "i. When do you perform rehashing? Illustrate with example. (8 Marks)\nii. From the given in what order the vertices visited using DFS and BFS starting from vertex A? Explain with algorithm. (7 Marks)",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 130\" width=\"300\" height=\"130\" role=\"img\" aria-label=\"jul24-q27 diagram\"><defs><marker id=\"arr-jul24-q27\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\"><path d=\"M 0 1.5 L 9 5 L 0 8.5 z\" fill=\"#94a3b8\"/></marker></defs><line x1=\"48.5\" y1=\"67.4\" x2=\"94.0\" y2=\"38.2\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q27)\"/><line x1=\"50.3\" y1=\"71.4\" x2=\"176.8\" y2=\"33.5\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q27)\"/><line x1=\"50.9\" y1=\"78.0\" x2=\"176.1\" y2=\"93.6\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q27)\"/><line x1=\"126.0\" y1=\"28.0\" x2=\"176.0\" y2=\"28.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q27)\"/><line x1=\"209.5\" y1=\"89.2\" x2=\"250.8\" y2=\"70.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q27)\"/><line x1=\"253.5\" y1=\"55.2\" x2=\"212.2\" y2=\"36.0\" stroke=\"#94a3b8\" stroke-width=\"2\" marker-end=\"url(#arr-jul24-q27)\"/><circle cx=\"35\" cy=\"76\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"35\" y=\"76\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><circle cx=\"110\" cy=\"28\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"110\" y=\"28\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><circle cx=\"195\" cy=\"28\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"195\" y=\"28\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><circle cx=\"195\" cy=\"96\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"195\" y=\"96\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><circle cx=\"268\" cy=\"62\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"268\" y=\"62\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text></svg>",
        "outline": [
          "(i) Rehashing triggers when load factor \\(\\lambda = n/m\\) exceeds threshold (e.g., `> 0.7` in open addressing or `> 1` in chaining, or insertion fails due to full table/probes). Allocate new table of size `nextPrime(2*m)`, recompute `h_new(k) = k mod newSize`, and re-insert all existing keys (illustrate resizing size-5 table `[13, 15, 6, 24]` to size-11).",
          "(ii) Directed edges: `A->B`, `A->D`, `A->E`, `B->D`, `E->C`, `C->D`.",
          "BFS from `A` (alphabetical neighbor order): queue `[B, D, E]` -> visit `A, B, D, E`; from `E` enqueue `C` -> visit `C`. Order: `A, B, D, E, C`.",
          "DFS from `A` (alphabetical neighbor order): `A -> B -> D` (backtrack) -> `E -> C` (`D` already visited). Order: `A, B, D, E, C`."
        ],
        "isNumerical": true
      }
    ]
  },
  {
    "id": "nov2024",
    "label": "November 2024",
    "code": "27NF321CSC201J",
    "sourceFile": "PYQ Nov 2024.pdf",
    "pattern": "20x1 + 5x8 (a OR b) + 1x15 (any 1 of 2) = 75 Marks",
    "mcqs": [
      {
        "id": "nov2024-q1",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 1,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Abstract Data Types",
        "question": "________ are the set of definitions that allow us to use the functions while hiding the implementation",
        "diagramSvg": null,
        "options": {
          "A": "Abstract Data Types",
          "B": "Algorithms",
          "C": "Referential Structures",
          "D": "Datatypes"
        },
        "answer": "A",
        "why": "An Abstract Data Type (ADT) specifies the mathematical model and operations (interface) independently of its internal implementation."
      },
      {
        "id": "nov2024-q2",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 2,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Pointers & sizeof",
        "question": "What is the output if it is executed on a 32 bit processor?\nvoid main()\n{\n    int *p;\n    p = (int *)malloc(20);\n    printf(\"%d\", sizeof(p));\n}",
        "diagramSvg": null,
        "options": {
          "A": "2",
          "B": "4",
          "C": "8",
          "D": "Compiler dependent"
        },
        "answer": "B",
        "why": "`sizeof(p)` returns the size of the pointer variable itself (not the 20-byte heap block), which is 4 bytes on a 32-bit architecture."
      },
      {
        "id": "nov2024-q3",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 3,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Dynamic Memory Allocation",
        "question": "Which of the following functions allocates multiple blocks of memory, each block of the same size?",
        "diagramSvg": null,
        "options": {
          "A": "malloc()",
          "B": "realloc()",
          "C": "calloc()",
          "D": "free()"
        },
        "answer": "C",
        "why": "`calloc(n, size)` allocates `n` contiguous blocks each of `size` bytes and zero-initializes them."
      },
      {
        "id": "nov2024-q4",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 4,
        "unit": 1,
        "co": 1,
        "bl": 1,
        "topic": "Asymptotic Analysis",
        "question": "We can certainly deduce the ________ scenario of an algorithm from its asymptotic analysis.",
        "diagramSvg": null,
        "options": {
          "A": "Best case",
          "B": "Best, worst and average cases",
          "C": "Worst case",
          "D": "Average case"
        },
        "answer": "B",
        "why": "Asymptotic analysis provides tools (\\(\\Omega, O, \\Theta\\)) to analyze best, worst, and average-case behavior."
      },
      {
        "id": "nov2024-q5",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 5,
        "unit": 2,
        "co": 2,
        "bl": 1,
        "topic": "Dynamic Node Allocation",
        "question": "Identify the correct option for creating a node in linked list at first time",
        "diagramSvg": null,
        "options": {
          "A": "ptr = (struct node) malloc (sizeof(struct node *));",
          "B": "ptr = (struct node *)calloc(sizeof(struct node *));",
          "C": "ptr = (struct node *)malloc(sizeof(struct node ));",
          "D": "ptr = (struct node *) calloc (size(struct node ));"
        },
        "answer": "C",
        "why": "`malloc(sizeof(struct node))` allocates bytes for the whole struct node and `(struct node *)` casts the returned `void*` properly (`calloc` requires 2 arguments, and `size` is invalid)."
      },
      {
        "id": "nov2024-q6",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 6,
        "unit": 2,
        "co": 2,
        "bl": 1,
        "topic": "Sparse Matrix Definition",
        "question": "The matrix contains m rows and n columns. The matrix is called Sparse Matrix if ___________",
        "diagramSvg": null,
        "options": {
          "A": "Total number of Zero elements > (m*n)/2",
          "B": "Total number of Zero elements = m + n",
          "C": "Total number of Zero elements = m/n",
          "D": "Total number of Zero elements = m-n"
        },
        "answer": "A",
        "why": "A matrix is sparse when the majority of its entries are zero, i.e., zero elements exceed \\((m \\times n)/2\\)."
      },
      {
        "id": "nov2024-q7",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 7,
        "unit": 2,
        "co": 2,
        "bl": 2,
        "topic": "Linked List End Insertion",
        "question": "Find out the correct option when adding a new node into the end of list",
        "diagramSvg": null,
        "options": {
          "A": "Head is made to point to the new node, New node points to the previously first element",
          "B": "Last node now points to the new node, New node points to NULL",
          "C": "Previous node now points to the new node, New node points to the next node",
          "D": "Last node now points to the new node, New node points to the previously first element"
        },
        "answer": "B",
        "why": "At the end of a singly linked list, the current last node's `next` is updated to the new node, and the new node's `next` becomes `NULL`."
      },
      {
        "id": "nov2024-q8",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 8,
        "unit": 2,
        "co": 2,
        "bl": 1,
        "topic": "Doubly Linked List Applications",
        "question": "Which of the following is a practical example of a doubly linked list",
        "diagramSvg": null,
        "options": {
          "A": "A browser cookie file",
          "B": "A quest in a game that lets users retry stages",
          "C": "A game in which the player runs forward",
          "D": "A first-in-first out scheduling system"
        },
        "answer": "B",
        "why": "Being able to advance forward and step back to retry earlier stages matches two-way `next`/`prev` traversal in a doubly linked list."
      },
      {
        "id": "nov2024-q9",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 9,
        "unit": 3,
        "co": 3,
        "bl": 1,
        "topic": "Stack Applications",
        "question": "A stack data structure cannot be used for",
        "diagramSvg": null,
        "options": {
          "A": "Implementation of Recursive Function",
          "B": "Allocation Resources and Scheduling",
          "C": "Reversing string",
          "D": "Evaluation of string in postfix form"
        },
        "answer": "B",
        "why": "Resource allocation and scheduling rely on Queues / Priority Queues (FIFO or priority order), not LIFO stacks."
      },
      {
        "id": "nov2024-q10",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 10,
        "unit": 3,
        "co": 3,
        "bl": 3,
        "topic": "Stack & Queue Trace",
        "question": "The five following names Allen, Brindha, Chitra, Divya and Elon are pushed in a stack, one after another starting from Allen. The stack is popped four times and each name is inserted in a Queue. Then two names are deleted from the Queue and pushed back on the stack. Now one name is popped from stack. The popped name is _______________.",
        "diagramSvg": null,
        "options": {
          "A": "Allen",
          "B": "Brindha",
          "C": "Chitra",
          "D": "Divya"
        },
        "answer": "D",
        "why": "Push A, B, C, D, E -> pop 4 into Queue (`Elon, Divya, Chitra, Brindha`, stack has `[Allen]`). Dequeue 2 (`Elon`, then `Divya`) and push onto stack -> `[Allen, Elon, Divya]`. Final pop returns `Divya`."
      },
      {
        "id": "nov2024-q11",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 11,
        "unit": 3,
        "co": 3,
        "bl": 1,
        "topic": "Queue FIFO Trace",
        "question": "If the elements \"A\", \"B\", \"C\" and \"D\" are placed in a queue and are deleted one at a time, in what order will they be removed?",
        "diagramSvg": null,
        "options": {
          "A": "ABCD",
          "B": "DCBA",
          "C": "DCAB",
          "D": "ABDC"
        },
        "answer": "A",
        "why": "A queue follows FIFO order, so elements exit in the exact order they entered: `ABCD`."
      },
      {
        "id": "nov2024-q12",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 12,
        "unit": 3,
        "co": 3,
        "bl": 1,
        "topic": "Infix to Postfix Conversion",
        "question": "Identify the Postfix form of following expression. D + (E * F^G)",
        "diagramSvg": null,
        "options": {
          "A": "DFG^E * +",
          "B": "DEFG^* +",
          "C": "GFED^ *+",
          "D": "GF^E* D+"
        },
        "answer": "B",
        "why": "`F^G` -> `FG^`, `E * FG^` -> `EFG^*`, and `D + EFG^*` -> `DEFG^*+`."
      },
      {
        "id": "nov2024-q13",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 13,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "Binary Tree Inorder Traversal",
        "question": "Which one is the correct In-order traversal for the given tree",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 250 165\" width=\"250\" height=\"165\" role=\"img\" aria-label=\"nov24-q13 diagram\"><line x1=\"113.2\" y1=\"38.3\" x2=\"86.8\" y2=\"65.7\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"136.8\" y1=\"38.3\" x2=\"163.2\" y2=\"65.7\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"66.0\" y1=\"92.4\" x2=\"49.0\" y2=\"119.6\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"84.0\" y1=\"92.4\" x2=\"101.0\" y2=\"119.6\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"184.0\" y1=\"92.4\" x2=\"201.0\" y2=\"119.6\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"125\" cy=\"26\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"125\" y=\"26\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><circle cx=\"75\" cy=\"78\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"75\" y=\"78\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><circle cx=\"175\" cy=\"78\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"175\" y=\"78\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><circle cx=\"40\" cy=\"134\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"40\" y=\"134\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">4</text><circle cx=\"110\" cy=\"134\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"110\" y=\"134\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><circle cx=\"210\" cy=\"134\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"210\" y=\"134\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">6</text></svg>",
        "options": {
          "A": "1->2->3->4->5->6",
          "B": "4->2->5->1->3->6",
          "C": "4->5->2->6->3->1",
          "D": "4->2->5->3->6->1"
        },
        "answer": "B",
        "why": "Inorder (`Left - Root - Right`): left subtree of `1` gives `4 -> 2 -> 5`, root `1`, right subtree (`3` has right child `6`) gives `3 -> 6` -> `4->2->5->1->3->6`."
      },
      {
        "id": "nov2024-q14",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 14,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "B-Tree Maximum Keys",
        "question": "A B-tree of order 4 and of height 3 will have a maximum of ______ keys.",
        "diagramSvg": null,
        "options": {
          "A": "255",
          "B": "63",
          "C": "127",
          "D": "188"
        },
        "answer": "A",
        "why": "Using standard edge-height convention (root at height 0, `h+1 = 4` levels), max keys in a B-tree of order \\(m=4\\) and height \\(h=3\\) is \\(m^{h+1} - 1 = 4^4 - 1 = 255\\)."
      },
      {
        "id": "nov2024-q15",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 15,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "Hash Table Definition",
        "question": "What is a hash table?",
        "diagramSvg": null,
        "options": {
          "A": "A structure that maps values to keys",
          "B": "A structure used for storage",
          "C": "A structure that maps keys to values",
          "D": "A structure used to implement stack and queue"
        },
        "answer": "C",
        "why": "A hash table is an associative structure (dictionary) that maps keys to values using a hash function."
      },
      {
        "id": "nov2024-q16",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 16,
        "unit": 4,
        "co": 4,
        "bl": 1,
        "topic": "Hash Collision",
        "question": "If several elements are competing for the same bucket in the hash table, what is it called?",
        "diagramSvg": null,
        "options": {
          "A": "Diffusion",
          "B": "Replication",
          "C": "Collision",
          "D": "Duplication"
        },
        "answer": "C",
        "why": "When two or more distinct keys hash to the same bucket index, the event is called a collision."
      },
      {
        "id": "nov2024-q17",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 17,
        "unit": 5,
        "co": 5,
        "bl": 1,
        "topic": "Undirected Graph Handshaking Lemma",
        "question": "Which of the following statements is/are TRUE for an undirected graph?\nP: The number of odd-degree vertices is even\nQ: Sum of degrees of all vertices is even",
        "diagramSvg": null,
        "options": {
          "A": "P Only",
          "B": "Q only",
          "C": "Both P and Q",
          "D": "Neither P nor Q"
        },
        "answer": "C",
        "why": "By the Handshaking Lemma, \\(\\sum \\deg(v) = 2|E|\\) (always even, so Q is true), which forces the count of odd-degree vertices to be even (so P is also true)."
      },
      {
        "id": "nov2024-q18",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 18,
        "unit": 5,
        "co": 5,
        "bl": 1,
        "topic": "BFS Shortest Path Property",
        "question": "Consider an undirected unweighted graph G. Let a breadth-first traversal of G be done starting from a node r. Let d(r, u) and d(r, v) be the lengths of the shortest paths from r to u and v respectively, in G. If u is visited before v during the breadth-first traversal, which of the following statements is correct?",
        "diagramSvg": null,
        "options": {
          "A": "d(r, u) < d(r, v)",
          "B": "d(r, u) > d(r, v)",
          "C": "d(r, u) <= d(r, v)",
          "D": "d(r, u) =d(r, v)"
        },
        "answer": "C",
        "why": "BFS visits vertices in non-decreasing level order of shortest-path distance from `r`; if `u` is visited before `v`, `u` is either at a closer or equal level: \\(d(r, u) \\le d(r, v)\\)."
      },
      {
        "id": "nov2024-q19",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 19,
        "unit": 5,
        "co": 5,
        "bl": 1,
        "topic": "Open Addressing Efficiency",
        "question": "The efficiency of open addressing techniques",
        "diagramSvg": null,
        "options": {
          "A": "Depends on the size of the table and number of elements in the table",
          "B": "Depends on the size of the table",
          "C": "Depends on total number of elements in the table",
          "D": "Depends on the hashing technique"
        },
        "answer": "A",
        "why": "Open addressing probe length depends directly on the load factor \\(\\alpha = n / m\\), which is determined by both the number of elements \\(n\\) and the table size \\(m\\)."
      },
      {
        "id": "nov2024-q20",
        "paperId": "nov2024",
        "paperLabel": "November 2024",
        "qNum": 20,
        "unit": 5,
        "co": 5,
        "bl": 1,
        "topic": "Minimum Spanning Tree Algorithms",
        "question": "Which of the following algorithms is commonly used to find a minimum spanning tree in a connected undirected graph?",
        "diagramSvg": null,
        "options": {
          "A": "Dijkstra's algorithm",
          "B": "Kruskal's algorithm",
          "C": "Bellman-Ford algorithm",
          "D": "Floyal-Warshall algorithm"
        },
        "answer": "B",
        "why": "Kruskal's algorithm finds an MST; Dijkstra, Bellman-Ford, and Floyd-Warshall solve shortest-path problems."
      }
    ],
    "partB": [
      {
        "id": "nov2024-q21a",
        "qNum": "21a",
        "orGroup": "21",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 1,
        "topic": "Tabular Complexity Analysis",
        "question": "Calculate the time complexity for the following code using Tabular method. Specify the asymptotic time complexity (worst case) for the given algorithm.\nvoid calculate (int arr[], int n)\n{\nint sum = 0;\nfor (int i = 0; i < n; i++)\n{\nfor (int j = i; j < n; j++)\n{\nfor (int k = 0; k < 10; k++)\n{ sum += arr[j];\n} } } printf(\"%d\\n\", sum); }",
        "diagramSvg": null,
        "outline": [
          "Build step-count table (statement, cost, frequency): `int sum=0` -> 1; outer `i` loop runs `n+1` checks (`n` bodies); middle `j` runs `i..n-1` totaling `n(n+1)/2` body iterations (`n(n+1)/2 + n` checks); inner `k` loop runs constant `10` times per `(i,j)` pair (`10 * n(n+1)/2`).",
          "Total frequency sum: `T(n) = 1 + (n+1) + (n(n+1)/2 + n) + 10*(n(n+1)/2) + 1` -> `5.5 n^2 + 7.5 n + 3` (or `c_1 n^2 + c_2 n + c_3`).",
          "Because the innermost `k` loop has a fixed constant upper bound `10` (independent of `n`), worst-case asymptotic time complexity is \\(O(n^2)\\) / \\(\\Theta(n^2)\\)."
        ],
        "isNumerical": true
      },
      {
        "id": "nov2024-q21b",
        "qNum": "21b",
        "orGroup": "21",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 1,
        "topic": "Self-Referential Structures",
        "question": "Discuss the concept of self-referential structures in the C programming language. How are they typically used in the implementation of dynamic data structures like linked lists? Illustrate with an example, including code snippets, to demonstrate how a self-referential structure can be used to implement a basic linked list.",
        "diagramSvg": null,
        "outline": [
          "Define self-referential structure: a `struct` containing a pointer member pointing to another `struct` of the exact same type (`struct Node { int data; struct Node *next; };`).",
          "Explain why a value field of the same struct is illegal (infinite size), whereas a pointer has fixed size (4/8 bytes) and links heap-allocated nodes at runtime.",
          "Provide C code creating 3 nodes dynamically with `malloc`, linking `n1->next = n2; n2->next = n3; n3->next = NULL;`, and traversing with `while(temp != NULL)`."
        ],
        "isNumerical": false
      },
      {
        "id": "nov2024-q22a",
        "qNum": "22a",
        "orGroup": "22",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 2,
        "topic": "2D Array Max Row Sum & Limitations",
        "question": "Write an algorithm that takes in a two-dimensional array and find the maximum of all the row sums. A row sum is simply the sum of each number on that row? What are the limitations of array data structure",
        "diagramSvg": null,
        "outline": [
          "Algorithm `maxRowSum(A, r, c)`: initialize `maxSum = -infinity` (or sum of row 0); for each row `i = 0..r-1`: reset `rowSum = 0`, loop `j = 0..c-1` computing `rowSum += A[i][j]`, update `if (rowSum > maxSum) maxSum = rowSum`; return `maxSum`.",
          "Complexity & dry run: trace on a sample \\(3 \\times 3\\) matrix; time complexity is \\(O(r \\cdot c)\\) and auxiliary space is \\(O(1)\\).",
          "Limitations of arrays: fixed static size at declaration (memory wastage or overflow), contiguous memory allocation requirement, costly \\(O(n)\\) insertion/deletion due to element shifting, and homogeneous elements only."
        ],
        "isNumerical": false
      },
      {
        "id": "nov2024-q22b",
        "qNum": "22b",
        "orGroup": "22",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 2,
        "topic": "Linked List Application (Goods Train)",
        "question": "Consider a goods train, which initially has an engine as a header. Later compartments are linked with engines one by one in series. The compartments can be attached and detached with an engine or in between the compartments. Implement a data structure for the following operations in the goods train 1. Attaching a compartment in between the compartments 2. Detaching a compartment in between the compartments.",
        "diagramSvg": null,
        "outline": [
          "Model train as a Linked List headed by `engine` (`struct Coach { int id; struct Coach *next; };`).",
          "Operation 1 (Attach in between after target compartment `pos`/`key`): locate `curr` at insertion point, set `newCoach->next = curr->next; curr->next = newCoach;` (\\(O(n)\\) search + \\(O(1)\\) link).",
          "Operation 2 (Detach in between): locate predecessor `prev` of target compartment `temp = prev->next`, set `prev->next = temp->next; free(temp);`.",
          "Include pictorial node-link diagrams for both operations."
        ],
        "isNumerical": false
      },
      {
        "id": "nov2024-q23a",
        "qNum": "23a",
        "orGroup": "23",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 3,
        "topic": "Infix to Postfix & Evaluation",
        "question": "Write the pseudocode to convert the expression given below into its corresponding postfix expression and then evaluate it.\n10 + ((7 - 5) + 10)/2",
        "diagramSvg": null,
        "outline": [
          "Write stack-based Infix-to-Postfix and Postfix-Evaluation pseudocode.",
          "Convert `10 + ((7 - 5) + 10) / 2` to postfix: `(7 - 5)` -> `7 5 -`; `+ 10` -> `7 5 - 10 +`; `/ 2` -> `7 5 - 10 + 2 /`; `10 + ...` -> `10 7 5 - 10 + 2 / +`.",
          "Evaluate postfix with stack: push `10, 7, 5` -> `-` gives `2` -> push `10` -> `+` gives `12` -> push `2` -> `/` gives `6` -> `+` pops `10, 6` -> **`16`**."
        ],
        "isNumerical": true
      },
      {
        "id": "nov2024-q23b",
        "qNum": "23b",
        "orGroup": "23",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 3,
        "topic": "Linked Queue (Enqueue & Dequeue)",
        "question": "Write the pseudocode to insert an element in the linked queue and delete an element from the linked queue with an example.",
        "diagramSvg": null,
        "outline": [
          "Define `struct Node { int data; struct Node *next; };` with `front = NULL, rear = NULL`.",
          "`enqueue(x)`: allocate `newNode(x)` with `next = NULL`; if `rear == NULL` set `front = rear = newNode`; else `rear->next = newNode; rear = newNode;` (\\(O(1)\\)).",
          "`dequeue()`: if `front == NULL` Underflow; else `temp = front; front = front->next; if (front == NULL) rear = NULL; free(temp);` (\\(O(1)\\)).",
          "Trace `enqueue(10), enqueue(20), enqueue(30), dequeue()` with pointer diagram."
        ],
        "isNumerical": false
      },
      {
        "id": "nov2024-q24a",
        "qNum": "24a",
        "orGroup": "24",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 4,
        "topic": "BST Construction & Deletions",
        "question": "Mythili wants to constructs a tree for the given data 15, 10, 8, 12, 28, 20, 47, 37, 64 and 2 in such a way that the value of the nodes in right sub tree should be greater than the left sub tree. Then she felt that the leaves in the constructed tree will not be in same order, so she decided to remove the data 8, 28 and 64. Construct the tree as per Mythili's wish.",
        "diagramSvg": null,
        "outline": [
          "Property describes a Binary Search Tree (`left < root < right`). Insert `15, 10, 8, 12, 28, 20, 47, 37, 64, 2`: root `15`; left `10 -> (8 -> L:2, 12)`; right `28 -> (20, 47 -> (37, 64))`.",
          "Delete `8` (1 child `2`): `10->left` becomes `2`.",
          "Delete `28` (2 children `20` and `47`): replace with inorder successor `37` (`47->left` becomes `NULL`).",
          "Delete `64` (leaf): `47->right` becomes `NULL`. Final tree: `15` with L:`10(2, 12)` and R:`37(20, 47)` (all leaves `2, 12, 20, 47` at level 2!)."
        ],
        "isNumerical": true
      },
      {
        "id": "nov2024-q24b",
        "qNum": "24b",
        "orGroup": "24",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 4,
        "topic": "Minimum Spanning Tree (Kruskal/Prim)",
        "question": "Construct the minimum spanning tree using suitable algorithm and justify its efficiency",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 175\" width=\"400\" height=\"175\" role=\"img\" aria-label=\"nov24-q24b diagram\"><line x1=\"46.7\" y1=\"76.3\" x2=\"92.3\" y2=\"41.7\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"53.5\" y=\"40.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"61.5\" y=\"49.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><line x1=\"46.6\" y1=\"95.9\" x2=\"92.4\" y2=\"132.1\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"53.5\" y=\"117.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"61.5\" y=\"126.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">6</text><line x1=\"105.0\" y1=\"48.0\" x2=\"105.0\" y2=\"126.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"110.0\" y=\"78.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"118.0\" y=\"87.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">6</text><line x1=\"121.0\" y1=\"32.0\" x2=\"184.0\" y2=\"32.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"144.5\" y=\"9.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"152.5\" y=\"18.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><line x1=\"119.9\" y1=\"136.1\" x2=\"230.1\" y2=\"91.9\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"159.0\" y=\"97.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"167.0\" y=\"106.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><line x1=\"121.0\" y1=\"142.0\" x2=\"184.0\" y2=\"142.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"144.5\" y=\"147.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"152.5\" y=\"156.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">7</text><line x1=\"210.2\" y1=\"44.3\" x2=\"234.8\" y2=\"73.7\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"204.5\" y=\"58.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"212.5\" y=\"67.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><line x1=\"216.0\" y1=\"32.0\" x2=\"284.0\" y2=\"32.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"239.0\" y=\"9.0\" width=\"22\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"250.0\" y=\"18.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">10</text><line x1=\"216.0\" y1=\"142.0\" x2=\"284.0\" y2=\"142.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"239.0\" y=\"147.0\" width=\"22\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"250.0\" y=\"156.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">12</text><line x1=\"256.2\" y1=\"97.4\" x2=\"288.8\" y2=\"130.6\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"254.5\" y=\"113.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"262.5\" y=\"122.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">8</text><line x1=\"300.0\" y1=\"48.0\" x2=\"300.0\" y2=\"126.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"279.0\" y=\"78.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"287.0\" y=\"87.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">7</text><line x1=\"312.4\" y1=\"42.1\" x2=\"353.6\" y2=\"75.9\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"333.0\" y=\"40.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"341.0\" y=\"49.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><line x1=\"312.2\" y1=\"131.6\" x2=\"353.8\" y2=\"96.4\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"333.0\" y=\"117.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"341.0\" y=\"126.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">8</text><circle cx=\"34\" cy=\"86\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"34\" y=\"86\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">b</text><circle cx=\"105\" cy=\"32\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"105\" y=\"32\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">a</text><circle cx=\"105\" cy=\"142\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"105\" y=\"142\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">c</text><circle cx=\"200\" cy=\"32\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"200\" y=\"32\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">d</text><circle cx=\"200\" cy=\"142\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"200\" y=\"142\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">e</text><circle cx=\"245\" cy=\"86\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"245\" y=\"86\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">f</text><circle cx=\"300\" cy=\"32\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"300\" y=\"32\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">g</text><circle cx=\"300\" cy=\"142\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"300\" y=\"142\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">h</text><circle cx=\"366\" cy=\"86\" r=\"16\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"366\" y=\"86\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">i</text></svg>",
        "outline": [
          "9 vertices (`a..i`), 13 edges. Apply Kruskal's (or Prim's) algorithm sorting edges: `(a,b)=1`, `(d,f)=2`, `(c,f)=3`, `(g,i)=3`, `(a,d)=5`, `(a,c)=6` (skip), `(b,c)=6` (skip), `(c,e)=7`, `(g,h)=7`, `(f,h)=8`, `(h,i)=8` (skip), `(d,g)=10` (skip), `(e,h)=12` (skip).",
          "Selected 8 MST edges: `(a,b)=1`, `(d,f)=2`, `(c,f)=3`, `(g,i)=3`, `(a,d)=5`, `(c,e)=7`, `(g,h)=7`, `(f,h)=8` -> Total MST Cost = **36**.",
          "Justify efficiency: Kruskal's runs in \\(O(E \\log E)\\) using Union-Find with path compression, optimal on sparse graphs."
        ],
        "isNumerical": true
      },
      {
        "id": "nov2024-q25a",
        "qNum": "25a",
        "orGroup": "25",
        "choiceLabel": "a",
        "marks": 8,
        "unit": 5,
        "topic": "Spanning Trees Enumeration & MST",
        "question": "Draw the possible spanning trees for the given Graph G. Identify the minimum spanning tree among the spanning trees drawn. Write the pseudocode for generating spanning trees.",
        "diagramSvg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 150\" width=\"280\" height=\"150\" role=\"img\" aria-label=\"nov24-q25a diagram\"><line x1=\"51.3\" y1=\"68.5\" x2=\"114.7\" y2=\"37.5\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"67.0\" y=\"34.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"75.0\" y=\"43.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><line x1=\"51.3\" y1=\"83.5\" x2=\"114.7\" y2=\"114.5\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"67.0\" y=\"102.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"75.0\" y=\"111.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><line x1=\"130.0\" y1=\"47.0\" x2=\"130.0\" y2=\"105.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"136.0\" y=\"67.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"144.0\" y=\"76.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">4</text><line x1=\"147.0\" y1=\"30.0\" x2=\"223.0\" y2=\"30.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"177.0\" y=\"7.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"185.0\" y=\"16.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><line x1=\"147.0\" y1=\"122.0\" x2=\"223.0\" y2=\"122.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"177.0\" y=\"127.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"185.0\" y=\"136.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">6</text><line x1=\"240.0\" y1=\"47.0\" x2=\"240.0\" y2=\"105.0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"246.0\" y=\"67.0\" width=\"16\" height=\"18\" rx=\"4\" fill=\"#0f172a\" stroke=\"#475569\" stroke-width=\"1\"/><text x=\"254.0\" y=\"76.0\" fill=\"#e2e8f0\" font-size=\"11.5\" font-weight=\"600\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><circle cx=\"36\" cy=\"76\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"36\" y=\"76\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">1</text><circle cx=\"130\" cy=\"30\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"130\" y=\"30\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">2</text><circle cx=\"130\" cy=\"122\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"130\" y=\"122\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">3</text><circle cx=\"240\" cy=\"30\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"240\" y=\"30\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">5</text><circle cx=\"240\" cy=\"122\" r=\"17\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"240\" y=\"122\" fill=\"#e2e8f0\" font-size=\"13\" font-weight=\"700\" font-family=\"system-ui, sans-serif\" text-anchor=\"middle\" dominant-baseline=\"central\">4</text></svg>",
        "outline": [
          "Graph has 5 vertices (`1..5`) and 6 edges (`1-2(5), 1-3(2), 2-3(4), 2-5(1), 3-4(6), 4-5(3)`), forming two fused cycles (`1-2-3` and `2-3-4-5`) sharing edge `2-3`.",
          "By removing edges from cycles without disconnecting: total spanning trees = `3*4 - 1 = 11` spanning trees (each has \\(V - 1 = 4\\) edges): enumerate trees cleanly by omitting 2 edges (`(1-2, 3-4)` gives MST, etc.; only pair `{1-2, 1-3}`, `{2-5, 4-5}`, or `{1-3, 2-3, ...}` disconnecting a vertex/cut is invalid).",
          "Minimum Spanning Tree omits heaviest edges `(3-4)=6` and `(1-2)=5`: edges `(2-5)=1`, `(1-3)=2`, `(4-5)=3`, `(2-3)=4`, Total Weight = **10**.",
          "Provide DFS/BFS or Kruskal pseudocode for generating a spanning tree."
        ],
        "isNumerical": true
      },
      {
        "id": "nov2024-q25b",
        "qNum": "25b",
        "orGroup": "25",
        "choiceLabel": "b",
        "marks": 8,
        "unit": 5,
        "topic": "Hashing & Collision Avoidance Comparison",
        "question": "Harish plans to have a small library at his home. He has lot of books and he wants to assign a unique number to each book. This unique number helps him in identifying the position of the books on the bookshelf. The size of the bookshelf is 10. Help him in place the books in the bookshelf without any collision. The entries are 69, 08, 39, 48, 15, 77, 19. Compare the state of the structure by using two collision avoidance strategies.",
        "diagramSvg": null,
        "outline": [
          "Hash function `h(k) = k mod 10`: `69->9`, `08->8`, `39->9`, `48->8`, `15->5`, `77->7`, `19->9`.",
          "Strategy 1 (Linear Probing): `[39, 48, 19, -, -, 15, -, 77, 08, 69]` (clusters contiguous slots `7,8,9,0,1,2`).",
          "Strategy 2 (Quadratic Probing): `[39, -, 48, 19, -, 15, -, 77, 08, 69]` (spreads out primary cluster) OR Separate Chaining (`9:[69->39->19]`, `8:[08->48]`, `5:[15]`, `7:[77]`).",
          "Compare table state, probe counts, primary clustering, and memory overhead."
        ],
        "isNumerical": true
      }
    ],
    "partC": [
      {
        "id": "nov2024-q26",
        "qNum": "26",
        "orGroup": "26-27",
        "marks": 15,
        "unit": 2,
        "topic": "Deque / Doubly Linked List ADT (Ticket System)",
        "question": "A company approaches you to develop a customer support ticket system, they might add new tickets and remove tickets, from anywhere. Suggest a suitable abstarct data type. Implement using appropriate structure and provide pseudocode for\n1. Insert ticket at the end\n2. Remove ticket from the beginning\n3. Insert at the beginning\n4. Delete the last ticket\nJustify why you suggested the ADT.",
        "diagramSvg": null,
        "outline": [
          "Suggest **Deque (Double-Ended Queue) / Doubly Linked List** ADT (note: prompt says 'add/remove from anywhere' + the 4 end operations; Doubly Linked List implements Deque cleanly in \\(O(1)\\) at both ends AND supports middle insert/delete).",
          "Define `struct TicketNode { int ticketId; char issue[100]; struct TicketNode *prev, *next; };` maintaining `head` and `tail` pointers.",
          "Pseudocode for all 4 operations in \\(O(1)\\): (1) `insertEnd` updates `tail->next`; (2) `removeFront` advances `head`; (3) `insertFront` updates `head->prev`; (4) `deleteLast` retreats `tail = tail->prev` (each handling empty / single-node edge cases).",
          "Justification: \\(O(1)\\) insertion & deletion at both front and rear without array shifting or fixed capacity limits."
        ],
        "isNumerical": false
      },
      {
        "id": "nov2024-q27",
        "qNum": "27",
        "orGroup": "26-27",
        "marks": 15,
        "unit": 4,
        "topic": "BST vs AVL Tree Construction",
        "question": "Construct two trees for the elements 11, 22, 33, 44, 55, 66, 77, 88\nProperty 1: Left subtree should have elements smaller than the element at parent and elements of right subtree should be greater than that of the parent.\nPeroperty 2: Difference in the height of the left subtree and right subtree should not greater than 1.\nFirst tree should satisfy property1 and the second tree should satisfy both the properties.",
        "diagramSvg": null,
        "outline": [
          "Tree 1 (Property 1 only -> Binary Search Tree): inserting sorted sequence `11, 22, 33, 44, 55, 66, 77, 88` produces a **right-skewed BST** of height 7 (`11 -> 22 -> 33 -> 44 -> 55 -> 66 -> 77 -> 88`), giving \\(O(n)\\) search.",
          "Tree 2 (Property 1 + Property 2 -> AVL Tree): trace step-by-step insertions with RR (Left) rotations at `11` (on 33), `33` (on 55), `22` (on 66), and `55` (on 77).",
          "Final balanced AVL Tree: root `44`, left subtree `22(11, 33)`, right subtree `66(55, 77(-, 88))` — height `3`, all balance factors in `{-1, 0, +1}` (Preorder: `44, 22, 11, 33, 66, 55, 77, 88`).",
          "Compare heights (7 vs 3) and search time (\\(O(n)\\) vs \\(O(\\log n)\\))."
        ],
        "isNumerical": true
      }
    ]
  }
];
