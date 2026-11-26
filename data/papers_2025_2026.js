window.DSA_PAPERS_PART2 = [
  {
    id: "jun2025",
    label: "June 2025",
    code: "03JF3-21CSC201J",
    sourceFile: "PYQ Jun 2025.pdf",
    pattern: "20x1 + 5x8 (a OR b) + 1x15 (any 1 of 2) = 75 Marks",
    mcqs: [
      {
        id: "jun2025-q1",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 1,
        unit: 1,
        co: 1,
        bl: 1,
        topic: "Structures with Pointers",
        question: "How do you access a member of a structure using a pointer in C?",
        diagramSvg: null,
        options: {
          A: "ptr.member",
          B: "ptr->member",
          C: "*ptr.member",
          D: "ptr&.member"
        },
        answer: "B",
        why: "The arrow operator `ptr->member` dereferences a structure pointer and accesses its member (equivalent to `(*ptr).member`). `*ptr.member` fails because `.` has higher precedence than `*`."
      },
      {
        id: "jun2025-q2",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 2,
        unit: 1,
        co: 1,
        bl: 2,
        topic: "Pointers in C",
        question: "What is the output of the following code?\nint x = 10;\nint *p = &x;\nprintf(\"%d\", *p);",
        diagramSvg: null,
        options: {
          A: "Address of x",
          B: "10",
          C: "Garbage value",
          D: "Compilation error"
        },
        answer: "B",
        why: "`p` stores `&x`, and the dereference operator `*p` fetches the value stored at that address, which is `10`."
      },
      {
        id: "jun2025-q3",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 3,
        unit: 1,
        co: 1,
        bl: 2,
        topic: "Arrays / Matrix Properties",
        question: "Which of the following statements about matrix multiplication is true?",
        diagramSvg: null,
        options: {
          A: "Matrix multiplication is commutative",
          B: "Matrix multiplication is associative",
          C: "Matrix multiplication is distributive over addition",
          D: "Both b and c"
        },
        answer: "D",
        why: "Matrix multiplication is associative \\((AB)C = A(BC)\\) and distributive over addition \\(A(B+C) = AB + AC\\), whereas in general \\(AB \\neq BA\\) (not commutative)."
      },
      {
        id: "jun2025-q4",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 4,
        unit: 1,
        co: 2,
        bl: 1,
        topic: "Time & Space Complexity",
        question: "What is the best time complexity of a linear search?",
        diagramSvg: null,
        options: {
          A: "\\(O(1)\\)",
          B: "\\(O(n)\\)",
          C: "\\(O(\\log n)\\)",
          D: "\\(O(n^2)\\)"
        },
        answer: "A",
        why: "In the best case, the target element is at the very first index (`index 0`), requiring only 1 comparison: \\(O(1)\\)."
      },
      {
        id: "jun2025-q5",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 5,
        unit: 2,
        co: 2,
        bl: 3,
        topic: "Singly Linked List",
        question: "In a singly linked list, how is an element inserted at the beginning of the list?",
        diagramSvg: null,
        options: {
          A: "By creating a new node and updating the head pointer",
          B: "By shifting all elements one position to the right",
          C: "By swapping the first two nodes",
          D: "By appending the element at the end"
        },
        answer: "A",
        why: "Allocate a `newNode`, set `newNode->next = head`, and update `head = newNode` in \\(O(1)\\) time without shifting any elements."
      },
      {
        id: "jun2025-q6",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 6,
        unit: 2,
        co: 3,
        bl: 2,
        topic: "Array Implementation of List ADT",
        question: "What is the disadvantage of inserting an element at the beginning in an array-based implementation of List ADT?",
        diagramSvg: null,
        options: {
          A: "Requires extra space",
          B: "Takes constant time",
          C: "Requires shifting all elements",
          D: "Cannot be done"
        },
        answer: "C",
        why: "Inserting at index 0 in a contiguous array requires shifting all \\(n\\) existing elements one position to the right, taking \\(O(n)\\) time."
      },
      {
        id: "jun2025-q7",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 7,
        unit: 2,
        co: 2,
        bl: 2,
        topic: "Circular Linked List",
        question: "How is the end of the list detected in a circular singly linked list?",
        diagramSvg: null,
        options: {
          A: "When the next pointer is NULL",
          B: "When the next pointer points to the head",
          C: "When the previous pointer is NULL",
          D: "When the previous pointer points to the tail"
        },
        answer: "B",
        why: "In a circular singly linked list there is no `NULL` link at the tail; the last node's `next` pointer loops back to `head`."
      },
      {
        id: "jun2025-q8",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 8,
        unit: 2,
        co: 3,
        bl: 3,
        topic: "Josephus Problem",
        question: "In the Josephus problem, how is the next person to be eliminated chosen in a circular linked list?",
        diagramSvg: null,
        options: {
          A: "Randomly",
          B: "By a fixed number of steps",
          C: "By a linear search",
          D: "By sorting the list"
        },
        answer: "B",
        why: "Starting from the current node, traversal advances by a fixed count of \\(k-1\\) steps (eliminating every \\(k\\)-th person) around the circular list."
      },
      {
        id: "jun2025-q9",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 9,
        unit: 3,
        co: 2,
        bl: 1,
        topic: "Stack Operations",
        question: "What is the time complexity of the push operation in a stack implemented using an array?",
        diagramSvg: null,
        options: {
          A: "\\(O(1)\\)",
          B: "\\(O(n)\\)",
          C: "\\(O(\\log n)\\)",
          D: "\\(O(n \\log n)\\)"
        },
        answer: "A",
        why: "Push increments `top` and writes `stack[++top] = val` directly by index, taking constant \\(O(1)\\) time."
      },
      {
        id: "jun2025-q10",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 10,
        unit: 3,
        co: 2,
        bl: 3,
        topic: "Infix to Postfix Conversion",
        question: "What is the postfix expression for the infix expression `(A + B) * (C + D)`?",
        diagramSvg: null,
        options: {
          A: "AB + CD + *",
          B: "AB + C + D *",
          C: "AB + CD * +",
          D: "ABCD + * +"
        },
        answer: "A",
        why: "`(A + B)` converts to `AB+`, `(C + D)` converts to `CD+`, and applying `*` yields `AB + CD + *`."
      },
      {
        id: "jun2025-q11",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 11,
        unit: 3,
        co: 2,
        bl: 3,
        topic: "Tower of Hanoi",
        question: "How many moves are required to solve the Tower of Hanoi problem with 4 disks?",
        diagramSvg: null,
        options: {
          A: "16",
          B: "15",
          C: "14",
          D: "24"
        },
        answer: "B",
        why: "Tower of Hanoi with \\(n\\) disks requires \\(2^n - 1\\) moves. For \\(n = 4\\): \\(2^4 - 1 = 16 - 1 = 15\\)."
      },
      {
        id: "jun2025-q12",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 12,
        unit: 3,
        co: 3,
        bl: 2,
        topic: "Circular Queue",
        question: "In a circular queue implemented using an array, how do you check if the queue is full?",
        diagramSvg: null,
        options: {
          A: "front == rear",
          B: "(rear + 1) % size == front",
          C: "front == size",
          D: "rear == size"
        },
        answer: "B",
        why: "In a circular array queue (leaving one sentinel slot), the queue is full when the next position after `rear` wraps to `front`: `(rear + 1) % size == front`."
      },
      {
        id: "jun2025-q13",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 13,
        unit: 4,
        co: 4,
        bl: 1,
        topic: "Binary Tree Properties",
        question: "In a binary tree, the maximum number of nodes at level L is:",
        diagramSvg: null,
        options: {
          A: "\\(2^L\\)",
          B: "\\(2^{(L-1)}\\)",
          C: "\\(2^{(L+1)}\\)",
          D: "\\(L^2\\)"
        },
        answer: "A",
        why: "With root at level 0 (standard MCQ convention: level 0 has 1, level 1 has 2, level 2 has 4), level \\(L\\) has at most \\(2^L\\) nodes. (Note: if root is indexed as level 1, the formula is \\(2^{L-1}\\).)"
      },
      {
        id: "jun2025-q14",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 14,
        unit: 4,
        co: 4,
        bl: 1,
        topic: "Binary Tree Definitions",
        question: "A complete binary tree is defined as:",
        diagramSvg: null,
        options: {
          A: "A binary tree in which all levels are completely filled.",
          B: "A binary tree in which all levels except possibly the last are completely filled.",
          C: "A binary tree with nodes having at most two children.",
          D: "A binary tree in which each node has exactly two children."
        },
        answer: "B",
        why: "Option B defines a complete binary tree (all levels filled except possibly the last, filled left to right). Option A is a perfect binary tree; C is any binary tree; D describes internal nodes of a strict/full binary tree."
      },
      {
        id: "jun2025-q15",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 15,
        unit: 4,
        co: 4,
        bl: 3,
        topic: "AVL Tree Rotations",
        question: "In an AVL tree, which rotation is applied when the tree becomes left-heavy due to the insertion of a new node in the left subtree of the left child?",
        diagramSvg: null,
        options: {
          A: "Right rotation",
          B: "Left rotation",
          C: "Left-right rotation",
          D: "Right-left rotation"
        },
        answer: "A",
        why: "Insertion in the left subtree of the left child creates an LL imbalance (balance factor +2 at grandparent, +1 at left child), resolved by a single Right rotation."
      },
      {
        id: "jun2025-q16",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 16,
        unit: 4,
        co: 4,
        bl: 2,
        topic: "Red-Black Tree",
        question: "What is the maximum height of a Red-Black tree with n nodes?",
        diagramSvg: null,
        options: {
          A: "\\(2*\\log(n+1)\\)",
          B: "\\(2*\\log(n)\\)",
          C: "\\(\\log(n+1)\\)",
          D: "\\(\\log(n)\\)"
        },
        answer: "A",
        why: "By the Red-Black tree black-height theorem, a Red-Black tree with \\(n\\) internal nodes has height at most \\(2\\log_2(n+1)\\)."
      },
      {
        id: "jun2025-q17",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 17,
        unit: 4,
        co: 5,
        bl: 2,
        topic: "Hashing & Collision Handling",
        question: "Quadratic probing is primarily used to:",
        diagramSvg: null,
        options: {
          A: "Avoid clustering.",
          B: "Handle large datasets.",
          C: "It is only applicable to undirected graphs.",
          D: "All edges must point in the same direction."
        },
        answer: "A",
        why: "Quadratic probing uses \\((h(k) + i^2) \\bmod m\\) to eliminate primary clustering caused by linear probing. (Note: printed CO=5 on paper; Hashing belongs to Unit 4 in syllabus.)"
      },
      {
        id: "jun2025-q18",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 18,
        unit: 5,
        co: 5,
        bl: 2,
        topic: "Topological Sorting",
        question: "In a topological sorting of a graph, which of the following is true?",
        diagramSvg: null,
        options: {
          A: "The graph must be cyclic.",
          B: "It is possible to have multiple valid orderings.",
          C: "It is only applicable to undirected graphs.",
          D: "All edges must point in the same direction."
        },
        answer: "B",
        why: "Topological sort applies only to Directed Acyclic Graphs (DAGs), and whenever multiple vertices have in-degree 0 simultaneously, multiple valid topological orders exist."
      },
      {
        id: "jun2025-q19",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 19,
        unit: 5,
        co: 5,
        bl: 1,
        topic: "Kruskal's Algorithm (MST)",
        question: "Which of the following data structures is commonly used to implement Kruskal's algorithm?",
        diagramSvg: null,
        options: {
          A: "Stack",
          B: "Queue",
          C: "Disjoint Set (Union-Find)",
          D: "Priority Queue"
        },
        answer: "C",
        why: "Kruskal's algorithm uses Disjoint Set (Union-Find with path compression/union by rank) to detect whether adding the next smallest edge creates a cycle in near \\(O(1)\\) amortized time."
      },
      {
        id: "jun2025-q20",
        paperId: "jun2025",
        paperLabel: "June 2025",
        qNum: 20,
        unit: 5,
        co: 5,
        bl: 1,
        topic: "Dijkstra's Algorithm",
        question: "In Dijkstra's algorithm, which data structure is commonly used to select the next vertex with the minimum distance?",
        diagramSvg: null,
        options: {
          A: "Stack",
          B: "Queue",
          C: "Priority Queue (Min-Heap)",
          D: "Hash Table"
        },
        answer: "C",
        why: "A Priority Queue (Min-Heap) extracts the unvisited vertex with minimum tentative distance in \\(O(\\log V)\\) time."
      }
    ],
    partB: [
      {
        id: "jun2025-q21a",
        qNum: "21a",
        orGroup: "21",
        choiceLabel: "a",
        marks: 8,
        unit: 1,
        topic: "Structures vs Primitive Types",
        question: "Define and explain the differences between primitive data types and structures in programming. Provide an example in C demonstrating the declaration and usage of both.",
        diagramSvg: null,
        outline: [
          "Define primitive types (int, float, char, double: single atomic value, fixed language-defined size) vs C struct (heterogeneous user-defined composite grouping multiple named members).",
          "Comparison table: homogeneity, memory allocation (contiguous single scalar vs member-sum + padding), access (direct variable vs dot `.` / arrow `->`), operations (built-in arithmetic vs member-wise).",
          "C example declaring primitives (`int id = 101; float gpa = 9.1f;`) and `struct Student { int id; char name[30]; float gpa; };`, initialization, `.` access, and `printf` output."
        ],
        isNumerical: false
      },
      {
        id: "jun2025-q21b",
        qNum: "21b",
        orGroup: "21",
        choiceLabel: "b",
        marks: 8,
        unit: 1,
        topic: "Dynamic Memory Allocation & 2D Matrix",
        question: "Discuss dynamic memory allocation in C and illustrate how to dynamically allocate memory for a 2D matrix. Also, provide a simple example of matrix multiplication.",
        diagramSvg: null,
        outline: [
          "Explain heap allocation functions from `<stdlib.h>`: `malloc(bytes)`, `calloc(n, size)`, `realloc(ptr, newSize)`, `free(ptr)`.",
          "2D matrix allocation via pointer-to-pointer: `int **A = malloc(r * sizeof(int*));` then loop `A[i] = malloc(c * sizeof(int));`.",
          "Matrix multiplication loop (`C[i][j] = 0; for(k=0;k<c1;k++) C[i][j] += A[i][k] * B[k][j];`) with a small 2x2 numeric trace and `free()` cleanup."
        ],
        isNumerical: false
      },
      {
        id: "jun2025-q22a",
        qNum: "22a",
        orGroup: "22",
        choiceLabel: "a",
        marks: 8,
        unit: 2,
        topic: "SLL vs DLL vs CLL Comparison",
        question: "Define and differentiate between Singly Linked List, Doubly Linked List, and Circular Linked List. Provide a scenario where each type is preferred.",
        diagramSvg: null,
        outline: [
          "Draw node diagrams: SLL `[data|next]->NULL`, DLL `NULL<-[prev|data|next]->NULL`, CLL `[data|next]->head`.",
          "Compare pointer overhead (1 vs 2 vs 1), traversal direction (forward vs bidirectional vs cyclic), deletion with only node pointer, and end condition.",
          "Preferred scenarios: SLL for memory-constrained stacks/queues; DLL for browser back/forward or music playlist; CLL for round-robin CPU scheduling / Josephus problem."
        ],
        isNumerical: false
      },
      {
        id: "jun2025-q22b",
        qNum: "22b",
        orGroup: "22",
        choiceLabel: "b",
        marks: 8,
        unit: 2,
        topic: "Josephus Problem (CLL)",
        question: "Explain the Josephus Problem. Describe how a Circular Linked List can be used to solve this problem. Write the algorithm for the same.",
        diagramSvg: null,
        outline: [
          "Problem statement: \\(n\\) people stand in a circle; starting at person 1, every \\(k\\)-th person is eliminated until one survivor remains.",
          "Model circle as a Circular Singly Linked List (`last->next = head`).",
          "Algorithm: set `curr = head, prev = last`; while `curr->next != curr`, advance `k-1` steps (`prev = curr; curr = curr->next;`), unlink `prev->next = curr->next; free(curr); curr = prev->next;` and return `curr->data`."
        ],
        isNumerical: false
      },
      {
        id: "jun2025-q23a",
        qNum: "23a",
        orGroup: "23",
        choiceLabel: "a",
        marks: 8,
        unit: 3,
        topic: "Priority Queue (Linked List)",
        question: "Describe the priority queue and its implementation using a linked list. How does it differ from a normal queue?",
        diagramSvg: null,
        outline: [
          "Define Priority Queue: each element has an associated priority; highest-priority item is dequeued first (FIFO only on ties).",
          "Sorted Linked List implementation: `struct Node { int data, priority; struct Node *next; };` — `enqueue` inserts in priority order \\(O(n)\\), `dequeue` removes head in \\(O(1)\\).",
          "Comparison table vs normal FIFO queue (ordering rule, dequeue order, insertion/deletion complexities, applications like OS scheduling & Dijkstra)."
        ],
        isNumerical: false
      },
      {
        id: "jun2025-q23b",
        qNum: "23b",
        orGroup: "23",
        choiceLabel: "b",
        marks: 8,
        unit: 3,
        topic: "Circular Queue vs Linear Queue",
        question: "What is a circular queue? How is it different from a linear queue? Illustrate with an example.",
        diagramSvg: null,
        outline: [
          "Define Circular Queue: array queue where `rear` wraps back to index 0 using modulo `(rear + 1) % MAX`.",
          "Contrast with Linear Queue: linear queue suffers false overflow when `rear == MAX - 1` despite empty slots at front after dequeues; circular queue reuses freed slots.",
          "Step-by-step trace on size-4 array (`enq 10,20,30,40 -> deq 10,20 -> enq 50` wraps `rear` to 0) showing `front` and `rear`."
        ],
        isNumerical: false
      },
      {
        id: "jun2025-q24a",
        qNum: "24a",
        orGroup: "24",
        choiceLabel: "a",
        marks: 8,
        unit: 4,
        topic: "Binary Tree Memory Representation",
        question: "Describe the different ways to represent a binary tree in memory. Compare the advantages and disadvantages of using a linked representation versus an array representation.",
        diagramSvg: null,
        outline: [
          "Array representation (1-based: root at 1, left `2i`, right `2i+1`, parent `floor(i/2)`; or 0-based `2i+1`, `2i+2`).",
          "Linked representation: `struct Node { int data; struct Node *left, *right; };`.",
          "Compare memory waste on skewed trees (\\(O(2^h)\\) array waste vs \\(O(n)\\) nodes + 2 pointers), cache locality/random parent access vs dynamic insertion/deletion."
        ],
        isNumerical: false
      },
      {
        id: "jun2025-q24b",
        qNum: "24b",
        orGroup: "24",
        choiceLabel: "b",
        marks: 8,
        unit: 4,
        topic: "Red-Black Tree Properties",
        question: "Explain the properties of a Red-Black Tree. How do these properties ensure that the tree remains balanced? Illustrate with an example.",
        diagramSvg: null,
        outline: [
          "List the 5 RB-Tree invariants: (1) Red or Black node, (2) Root is Black, (3) All NULL leaves are Black, (4) No two consecutive Red nodes, (5) Equal black-height on every root-to-leaf path.",
          "Proof sketch of balance: longest path (alternating R-B) is at most \\(2\\times\\) shortest path (all B), bounding height \\(h \\le 2\\log_2(n+1)\\).",
          "Insertion example (`10, 20, 30` with recoloring/left rotation) showing how red-red violation is fixed."
        ],
        isNumerical: false
      },
      {
        id: "jun2025-q25a",
        qNum: "25a",
        orGroup: "25",
        choiceLabel: "a",
        marks: 8,
        unit: 5,
        topic: "BFS and DFS Comparison",
        question: "Describe Depth-First Search (DFS) and Breadth-First Search (BFS) graph traversal techniques. Compare their applications.",
        diagramSvg: null,
        outline: [
          "Explain BFS (level-order via Queue, `visited[]`) and DFS (backtracking via Stack/recursion, `visited[]`), both \\(O(V+E)\\) for adjacency list.",
          "Trace both on a small 5-vertex sample graph.",
          "Compare applications: BFS for unweighted shortest path, web crawlers, bipartite check; DFS for topological sort, cycle detection, connected/strongly connected components, maze solving."
        ],
        isNumerical: false
      },
      {
        id: "jun2025-q25b",
        qNum: "25b",
        orGroup: "25",
        choiceLabel: "b",
        marks: 8,
        unit: 5,
        topic: "Topological Sorting of DAG",
        question: "Explain the process of topological sorting of a Directed Acyclic Graph (DAG). What are its applications?",
        diagramSvg: null,
        outline: [
          "Define Topological Sort: linear ordering of vertices in a DAG such that for every directed edge \\(u \\to v\\), \\(u\\) appears before \\(v\\).",
          "Kahn's Algorithm steps: compute in-degrees -> enqueue all 0-indegree nodes -> pop `u`, append to result, decrement neighbor in-degrees, push new 0s (or DFS reverse post-order).",
          "Illustrate on a 5-node prerequisite DAG; list applications (course prerequisites, build systems/Makefile, task scheduling, deadlock/cycle detection)."
        ],
        isNumerical: false
      }
    ],
    partC: [
      {
        id: "jun2025-q26",
        qNum: "26",
        orGroup: "26-27",
        marks: 15,
        unit: 1,
        topic: "Asymptotic Notations (Big-O, Omega, Theta)",
        question: "Discuss the importance of mathematical notations in analyzing algorithms. Explain asymptotic notations Big O, Omega, and Theta with examples, and describe how they are used to express the efficiency of algorithms.",
        diagramSvg: null,
        outline: [
          "Motivation: hardware-, compiler-, and language-independent growth-rate analysis as input size \\(n \\to \\infty\\).",
          "Big-O \\(O(g(n))\\): upper bound \\(f(n) \\le c\\cdot g(n)\\ \\forall n \\ge n_0\\) with graph & example (`3n + 5 = O(n)`).",
          "Omega \\(\\Omega(g(n))\\): lower bound \\(f(n) \\ge c\\cdot g(n)\\ \\forall n \\ge n_0\\) with graph & example (`n^2 + 2n = \\Omega(n^2)`).",
          "Theta \\(\\Theta(g(n))\\): tight bound \\(c_1 g(n) \\le f(n) \\le c_2 g(n)\\) with graph & example (`5n + 3 = \\Theta(n)`).",
          "Best/Average/Worst case mapping + standard complexity hierarchy \\(O(1) < O(\\log n) < O(n) < O(n\\log n) < O(n^2) < O(2^n)\\)."
        ],
        isNumerical: false
      },
      {
        id: "jun2025-q27",
        qNum: "27",
        orGroup: "26-27",
        marks: 15,
        unit: 4,
        topic: "Open Addressing in Hashing",
        question: "Explain the concept of open addressing in hashing. Discuss the various probing techniques used in open addressing, including linear probing, quadratic probing, and double hashing. Evaluate their performance in terms of clustering and efficiency.",
        diagramSvg: null,
        outline: [
          "Open addressing stores all keys inside the hash table array itself (load factor \\(\\alpha = n/m \\le 1\\)), probing probe sequence \\(h(k, i)\\) for \\(i=0,1,\\dots,m-1\\).",
          "Linear Probing: \\((h(k)+i)\\bmod m\\) — simple & cache-friendly, suffers severe primary clustering.",
          "Quadratic Probing: \\((h(k)+c_1 i + c_2 i^2)\\bmod m\\) — avoids primary clustering, suffers secondary clustering and may fail to probe all slots if table size is non-prime or \\(\\alpha > 0.5\\).",
          "Double Hashing: \\((h_1(k) + i \\cdot h_2(k))\\bmod m\\) with \\(h_2(k) \\neq 0\\) coprime to \\(m\\) — eliminates primary and secondary clustering; step-by-step worked numerical example + expected probe comparison table (Note: printed CO=5 on paper)."
        ],
        isNumerical: false
      }
    ]
  },
  {
    id: "jul2025a",
    label: "July 2025 (26JA3)",
    code: "26JA3-21CSC201J",
    sourceFile: "PYQ Master PDF.pdf (pp. 17-18)",
    pattern: "20x1 + 5x8 (a OR b) + 1x15 (any 1 of 2) = 75 Marks",
    mcqs: [
      {
        id: "jul2025a-q1",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 1,
        unit: 1,
        co: 1,
        bl: 1,
        topic: "Arrays & Memory Access",
        question: "Elements in an array are accessed",
        diagramSvg: null,
        options: {
          A: "Randomly",
          B: "Sequentially",
          C: "Exponentially",
          D: "Logarithmically"
        },
        answer: "A",
        why: "Arrays store elements in contiguous memory, enabling \\(O(1)\\) direct/random access via `base + index * sizeof(type)`."
      },
      {
        id: "jul2025a-q2",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 2,
        unit: 1,
        co: 1,
        bl: 2,
        topic: "Structures with Pointers",
        question: "What will be the output of the following 'c' code?\nstruct student {\n  char *c;\n};\nvoid main() {\n  struct student *s;\n  s->c = \"hello\";\n  printf(\"%s\", s->c);\n}",
        diagramSvg: null,
        options: {
          A: "hello",
          B: "Segmentation fault",
          C: "Run time error",
          D: "Nothing"
        },
        answer: "B",
        why: "Pointer `s` is declared without allocating memory (`malloc`) or pointing to a `struct student` object. Dereferencing an uninitialized pointer (`s->c = ...`) triggers a Segmentation fault."
      },
      {
        id: "jul2025a-q3",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 3,
        unit: 4,
        co: 5,
        bl: 5,
        topic: "Hashing (Chaining)",
        question: "Consider a hash table with 98 slots. The has function is h(k) = k mod 9. The collisions are resolved by chaining. The following 9 keys are inserted in the order: 5, 28, 19, 15, 20, 33, 12, 17, 10. The maximum, minimum and average chain lengths in the hash table, respectively are",
        diagramSvg: null,
        options: {
          A: "3, 0 and 1",
          B: "3, 3 and 3",
          C: "4, 0 and 1",
          D: "3, 0 and 2"
        },
        answer: "A",
        why: "Exam typo: '98 slots' is a misprint of '9 slots' (`h(k) = k mod 9`, classic GATE CS 2014 Q). Mod-9 buckets: 0:[], 1:[28,19,10] (len 3), 2:[20] (1), 3:[12] (1), 4:[], 5:[5] (1), 6:[15,33] (2), 7:[], 8:[17] (1). Max = 3, Min = 0, Avg = 9/9 = 1. (Printed CO=5 on paper; Hashing is Unit 4 in syllabus.)"
      },
      {
        id: "jul2025a-q4",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 4,
        unit: 3,
        co: 3,
        bl: 3,
        topic: "Priority Queue (Max-Heap)",
        question: "A priority queue is implements as a Max-Heap. Initially, it has 5 elements. The level-order traversal of the heap is: 10, 8, 5, 3, 2. Two new elements 1 and 7 are inserted into the heap in that order. The level-order traversal of the heap after the insertion of the element is",
        diagramSvg: null,
        options: {
          A: "10, 8, 7, 3, 2, 1, 5",
          B: "10, 8, 7, 2, 3, 1, 5",
          C: "10, 8, 7, 1, 2, 3, 5",
          D: "10, 8, 7, 5, 3, 2, 1"
        },
        answer: "A",
        why: "Start: `[10, 8, 5, 3, 2]`. Insert `1` at index 5 (parent `5` > `1`, no swap) -> `[10, 8, 5, 3, 2, 1]`. Insert `7` at index 6 (parent at index 2 is `5` < `7`, swap -> parent `10` > `7`, stop) -> `[10, 8, 7, 3, 2, 1, 5]`."
      },
      {
        id: "jul2025a-q5",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 5,
        unit: 1,
        co: 1,
        bl: 2,
        topic: "Classification of Data Structures",
        question: "Which of the following is an example of linear DS?",
        diagramSvg: null,
        options: {
          A: "Tree",
          B: "Linked list",
          C: "Queue",
          D: "Linked list and queue"
        },
        answer: "D",
        why: "Both Linked List and Queue arrange elements sequentially in a linear order (unlike Tree, which is hierarchical/non-linear)."
      },
      {
        id: "jul2025a-q6",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 6,
        unit: 5,
        co: 5,
        bl: 3,
        topic: "DFS Complexity",
        question: "Let G be a graph with 'n' vertices and 'm' edges. What is the tightest upper bound on the running time on Depth First Search of G? Assume that the graph is represented using adjacency matrix.",
        diagramSvg: null,
        options: {
          A: "\\(O(n)\\)",
          B: "\\(O(n+m)\\)",
          C: "\\(O(n^2)\\)",
          D: "\\(O(mn)\\)"
        },
        answer: "C",
        why: "With an \\(n \\times n\\) adjacency matrix, scanning all entries in a vertex's row to find neighbors takes \\(O(n)\\) per vertex, giving \\(O(n^2)\\) overall regardless of \\(m\\)."
      },
      {
        id: "jul2025a-q7",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 7,
        unit: 2,
        co: 2,
        bl: 1,
        topic: "Circular Linked List",
        question: "Which of the following is false about a circular linked list?",
        diagramSvg: null,
        options: {
          A: "Every node has a successor",
          B: "Time complexity of inserting a new node at the head of the list is O(1)",
          C: "Time complexity for deleting the last node is O(n)",
          D: "We can traverse the whole circular linked list starting from any point"
        },
        answer: "B",
        why: "In a standard singly circular linked list with only a `head` pointer, inserting at the head requires traversing to find the tail to update `tail->next = newHead`, taking \\(O(n)\\) time (unless a `tail` pointer is maintained)."
      },
      {
        id: "jul2025a-q8",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 8,
        unit: 3,
        co: 3,
        bl: 3,
        topic: "Postfix Evaluation",
        question: "The following postfix expression with single digit operands is evaluated using a stack:\n8 2 3 ^ / 2 3 * + 5 1 * -\nNote that ^ is the exponentiation operator. The top two elements of the stack after the * is evaluated are",
        diagramSvg: null,
        options: {
          A: "6, 1",
          B: "5, 7",
          C: "3, 2",
          D: "1, 5"
        },
        answer: "A",
        why: "Standard GATE CS 2007 question (exam omitted the word 'first' before `*`): `8,2,3 ^` -> `8,8 /` -> `[1]`; push `2,3` -> `[1,2,3]`; after first `*`: `[1, 6]` so top two are `6, 1` (Option A). (Note: after the second `*` at `5 1 *`, stack is `[7, 5]` -> `5, 7`.)"
      },
      {
        id: "jul2025a-q9",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 9,
        unit: 4,
        co: 4,
        bl: 2,
        topic: "AVL Tree Height",
        question: "What is the maximum height of any AVL-tree with 7 nodes? Assume that the height of a tree with a single node is 0.",
        diagramSvg: null,
        options: {
          A: "2",
          B: "3",
          C: "4",
          D: "5"
        },
        answer: "B",
        why: "Minimum nodes for AVL height \\(h\\) (single node = 0): \\(N(0)=1\\), \\(N(1)=2\\), \\(N(2)=4\\), \\(N(3)=N(2)+N(1)+1=7\\). Thus 7 nodes can reach max height 3."
      },
      {
        id: "jul2025a-q10",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 10,
        unit: 3,
        co: 3,
        bl: 1,
        topic: "Sorting Complexity (In-Place Swaps)",
        question: "Which one of the following in place sorting algorithms needs the minimum number of swaps?",
        diagramSvg: null,
        options: {
          A: "Quick sort",
          B: "Insertion sort",
          C: "Selection sort",
          D: "Heap sort"
        },
        answer: "C",
        why: "Selection sort performs at most \\(n - 1\\) swaps (one swap per pass), which is asymptotically minimum among comparison-based in-place sorting algorithms. (Extra-syllabus sorting question printed under CO3.)"
      },
      {
        id: "jul2025a-q11",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 11,
        unit: 3,
        co: 3,
        bl: 1,
        topic: "Queue Basics",
        question: "A queue follows",
        diagramSvg: null,
        options: {
          A: "FIFO (First In First Out) principle",
          B: "LIFO (Last In Last Out) principle",
          C: "Ordered array",
          D: "Linear tree"
        },
        answer: "A",
        why: "A queue inserts at `rear` and deletes from `front`, following First-In First-Out (FIFO)."
      },
      {
        id: "jul2025a-q12",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 12,
        unit: 3,
        co: 3,
        bl: 1,
        topic: "Balancing Symbols (Stack)",
        question: "The best data structure to check whether an arithmetic expression has balanced parentheses is",
        diagramSvg: null,
        options: {
          A: "Queue",
          B: "Stack",
          C: "Linked list",
          D: "Tree"
        },
        answer: "B",
        why: "Opening brackets are pushed on a Stack and matched in reverse (LIFO) order against closing brackets."
      },
      {
        id: "jul2025a-q13",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 13,
        unit: 4,
        co: 4,
        bl: 1,
        topic: "Binary Tree Definitions",
        question: "What is complete binary tree?",
        diagramSvg: null,
        options: {
          A: "Each node has exactly zero or two children",
          B: "Binary tree, which is completely filled with possible exception of the bottom level which is filled from right to left",
          C: "A binary tree, which is completely filled with the possible exception of the bottom level, which is filled from left to right",
          D: "A tree in which all nodes have degree Z"
        },
        answer: "C",
        why: "A complete binary tree has all levels completely filled except possibly the last, which is filled from left to right."
      },
      {
        id: "jul2025a-q14",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 14,
        unit: 4,
        co: 4,
        bl: 1,
        topic: "Binary Tree Traversals",
        question: "Level order traversal of a rooted tree can be done by starting from the root and performing?",
        diagramSvg: null,
        options: {
          A: "Pre order traversal",
          B: "In order traversal",
          C: "Depth first search",
          D: "Breadth first search"
        },
        answer: "D",
        why: "Level-order traversal visits nodes level by level using a Queue, which is Breadth-First Search (BFS) from the root."
      },
      {
        id: "jul2025a-q15",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 15,
        unit: 4,
        co: 4,
        bl: 2,
        topic: "Binary Tree Traversals",
        question: "Find the post order traversal of the binary tree shown below?",
        diagramSvg: "<svg viewBox=\"0 0 240 210\" class=\"pyq-svg\" role=\"img\" aria-label=\"Binary tree P root with Q,R children\"><line x1=\"110\" y1=\"24\" x2=\"65\" y2=\"68\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"110\" y1=\"24\" x2=\"155\" y2=\"68\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"65\" y1=\"68\" x2=\"35\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"65\" y1=\"68\" x2=\"95\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"155\" y1=\"68\" x2=\"135\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"155\" y1=\"68\" x2=\"190\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"95\" y1=\"118\" x2=\"75\" y2=\"174\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"135\" y1=\"118\" x2=\"165\" y2=\"174\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><circle cx=\"110\" cy=\"24\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"110\" y=\"29\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">P</text><circle cx=\"65\" cy=\"68\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"65\" y=\"73\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">Q</text><circle cx=\"155\" cy=\"68\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"155\" y=\"73\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">R</text><circle cx=\"35\" cy=\"118\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"35\" y=\"123\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">S</text><circle cx=\"95\" cy=\"118\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"95\" y=\"123\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">T</text><circle cx=\"135\" cy=\"118\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"135\" y=\"123\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">U</text><circle cx=\"190\" cy=\"118\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"190\" y=\"123\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">V</text><circle cx=\"75\" cy=\"174\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"75\" y=\"179\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">W</text><circle cx=\"165\" cy=\"174\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"165\" y=\"179\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">X</text></svg>",
        options: {
          A: "PQRSTUVWX",
          B: "WRSQPVTUX",
          C: "SWTQXUVRP",
          D: "STWUXVQRP"
        },
        answer: "C",
        why: "Postorder (Left-Right-Root): left subtree of Q -> `S`; right subtree of Q (`T` with left child `W`) -> `WT`, so Q subtree = `SWTQ`. Right subtree of R: `U` has right child `X` -> `XU`, then `V`, then `R` = `XUVR`. Root `P` last -> `SWTQXUVRP`."
      },
      {
        id: "jul2025a-q16",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 16,
        unit: 4,
        co: 4,
        bl: 1,
        topic: "Hash Functions",
        question: "What is a hash function?",
        diagramSvg: null,
        options: {
          A: "A function has allocated memory to keys",
          B: "A function that computes the location of the key in the array",
          C: "A function that creates an array",
          D: "A function that computes the location of the values in the array"
        },
        answer: "B",
        why: "A hash function maps a search key to a slot/bucket index (location of the key) inside the hash table array."
      },
      {
        id: "jul2025a-q17",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 17,
        unit: 5,
        co: 5,
        bl: 2,
        topic: "Graph Representation (Adjacency Matrix)",
        question: "For the adjacency matrix of a directed graph, the row sum is the _________ degree and the column sum is the _________ degree.",
        diagramSvg: null,
        options: {
          A: "In, out",
          B: "Out, in",
          C: "In, total",
          D: "Total, out"
        },
        answer: "B",
        why: "With entry `A[u][v] = 1` for directed edge `u -> v`, summing row `u` counts outgoing edges (out-degree) and summing column `v` counts incoming edges (in-degree)."
      },
      {
        id: "jul2025a-q18",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 18,
        unit: 3,
        co: 5,
        bl: 1,
        topic: "Overflow Condition",
        question: "When new data are to be inserted into a data structure, but there is not available space, this situation is usually called",
        diagramSvg: null,
        options: {
          A: "Underflow",
          B: "Overflow",
          C: "Saturated",
          D: "Houseful"
        },
        answer: "B",
        why: "Attempting insertion into a full fixed-capacity data structure (such as a stack, queue, or hash table) is called Overflow (underflow is deleting from an empty structure). (Printed CO=5 on paper.)"
      },
      {
        id: "jul2025a-q19",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 19,
        unit: 5,
        co: 5,
        bl: 3,
        topic: "BFS Shortest Path",
        question: "In an unweighted, undirected connected graph, the shortest path from a node S to every other node is computed most efficiently, in term of time complexity by",
        diagramSvg: null,
        options: {
          A: "Dijkstra's algorithm starting from S",
          B: "Warshall's algorithm",
          C: "Performing a DFS starting from S",
          D: "Performing a BFS starting from S"
        },
        answer: "D",
        why: "In an unweighted graph, BFS explores vertices in increasing order of edge distance in \\(O(V+E)\\) time, faster than Dijkstra \\(O((V+E)\\log V)\\). DFS does not guarantee shortest paths."
      },
      {
        id: "jul2025a-q20",
        paperId: "jul2025a",
        paperLabel: "July 2025 (26JA3)",
        qNum: 20,
        unit: 1,
        co: 5,
        bl: 2,
        topic: "Sorting Complexity",
        question: "Which of the following sorting algorithm has the lowest worst-case complexity?",
        diagramSvg: null,
        options: {
          A: "Merge sort",
          B: "Quick sort",
          C: "Bubble sort",
          D: "Selection sort"
        },
        answer: "A",
        why: "Merge sort guarantees \\(O(n \\log n)\\) in the worst case, whereas Quick sort, Bubble sort, and Selection sort are \\(O(n^2)\\) in the worst case. (Extra-syllabus sorting MCQ printed under CO5.)"
      }
    ],
    partB: [
      {
        id: "jul2025a-q21a",
        qNum: "21a",
        orGroup: "21",
        choiceLabel: "a",
        marks: 8,
        unit: 1,
        topic: "Dynamic Memory Allocation (Arrays)",
        question: "How arrays can be created dynamically? Prove how it improves the performance of a program.",
        diagramSvg: null,
        outline: [
          "Explain runtime array creation using `malloc`, `calloc`, and `realloc` (1D `int *a = calloc(n, sizeof(int));` and 2D pointer array), plus `free(a)`.",
          "Show memory performance gain: static `int a[1000]` wastes space when `n=20` and fails when `n=2000`; DMA allocates exact size `n` at runtime and resizes via `realloc`.",
          "Include complete C snippet reading `n`, allocating, processing, resizing, and freeing."
        ],
        isNumerical: false
      },
      {
        id: "jul2025a-q21b",
        qNum: "21b",
        orGroup: "21",
        choiceLabel: "b",
        marks: 8,
        unit: 1,
        topic: "Structures with Pointers",
        question: "Write a 'C' program to store students information using structures. How effectively improved using pointers?",
        diagramSvg: null,
        outline: [
          "Define `struct Student { int roll; char name[40]; float marks; };` and write a C program using `struct Student *ptr = malloc(n * sizeof(struct Student));`.",
          "Explain pointer advantages: pass `struct Student *s` to functions in \\(O(1)\\) (avoids copying the entire struct on the stack), allows in-place modification, and supports dynamic array sizing & self-referential linking."
        ],
        isNumerical: false
      },
      {
        id: "jul2025a-q22a",
        qNum: "22a",
        orGroup: "22",
        choiceLabel: "a",
        marks: 8,
        unit: 2,
        topic: "Polynomial Addition (Linked List)",
        question: "Write an algorithm to demonstrate a polynomial using a linked list for addition of two polynomials.",
        diagramSvg: null,
        outline: [
          "Node structure: `struct Poly { int coeff, exp; struct Poly *next; };` ordered by descending exponent.",
          "Two-pointer merge algorithm (`p1`, `p2`): if `p1->exp > p2->exp` copy `p1`; if `p1->exp < p2->exp` copy `p2`; if equal add coefficients (insert if non-zero) and advance both; append remaining terms.",
          "Quick example trace adding e.g. \\(5x^2+4x+2\\) and \\(3x^2+2x+1\\) -> \\(8x^2+6x+3\\)."
        ],
        isNumerical: false
      },
      {
        id: "jul2025a-q22b",
        qNum: "22b",
        orGroup: "22",
        choiceLabel: "b",
        marks: 8,
        unit: 2,
        topic: "Doubly Linked List Deletion",
        question: "How an element can be deleted from a doubly linked list? Explain with suitable routine and diagram.",
        diagramSvg: null,
        outline: [
          "Draw before/after DLL diagram showing `prev` and `next` pointer relinking around target node `temp`.",
          "Handle 3 cases: (1) deleting head (`head = head->next; if(head) head->prev = NULL;`), (2) deleting middle (`temp->prev->next = temp->next; temp->next->prev = temp->prev;`), (3) deleting tail (`temp->prev->next = NULL;`), then `free(temp)`.",
          "Write complete C `deleteNode` / `deleteByKey` routine."
        ],
        isNumerical: false
      },
      {
        id: "jul2025a-q23a",
        qNum: "23a",
        orGroup: "23",
        choiceLabel: "a",
        marks: 8,
        unit: 3,
        topic: "Infix to Postfix & Stack Evaluation",
        question: "Develop and show the simulation using stack for evaluation of the following expression: 12 + 3 * 14 - (5 * 16) + 7.",
        diagramSvg: null,
        outline: [
          "Step 1 — Convert infix `12 + 3 * 14 - (5 * 16) + 7` to postfix using operator stack: `12 3 14 * + 5 16 * - 7 +`.",
          "Step 2 — Postfix evaluation stack trace: push `12`, `3`, `14` -> `*` pops `3,14` pushes `42` -> `+` pushes `54` -> push `5, 16` -> `*` pushes `80` -> `-` gives `54 - 80 = -26` -> push `7` -> `+` gives `-26 + 7 = -19`.",
          "Final answer = `-19` (verified: `12 + 42 - 80 + 7 = -19`)."
        ],
        isNumerical: true
      },
      {
        id: "jul2025a-q23b",
        qNum: "23b",
        orGroup: "23",
        choiceLabel: "b",
        marks: 8,
        unit: 3,
        topic: "Stack Implementation (Linked List)",
        question: "Give algorithm for PUSH and POP operations on stack using a linked list with suitable pictorial representations.",
        diagramSvg: null,
        outline: [
          "Draw stack linked list diagram with `top` pointing to head node.",
          "PUSH(x): allocate `newNode`, check heap overflow (`NULL`), set `newNode->data = x; newNode->next = top; top = newNode;` — \\(O(1)\\).",
          "POP(): check underflow (`top == NULL`), save `temp = top`, read `val = top->data`, `top = top->next; free(temp);` — \\(O(1)\\)."
        ],
        isNumerical: false
      },
      {
        id: "jul2025a-q24a",
        qNum: "24a",
        orGroup: "24",
        choiceLabel: "a",
        marks: 8,
        unit: 4,
        topic: "AVL Tree Construction & Rotations",
        question: "Construct the AVL tree for the given data: 22, 25, 31, 10, 5, 15, 29, 19, 16, 11, 3, 4, 8",
        diagramSvg: null,
        outline: [
          "Insert `22, 25, 31` -> RR imbalance at 22 -> Left rotate at 22 (`25(22, 31)`).",
          "Insert `10, 5` -> LL imbalance at 22 -> Right rotate at 22. Insert `15` -> LR at 25 -> Left rotate(10), Right rotate(25) -> root `22`.",
          "Insert `29` -> RL at 25. Insert `19` (balanced). Insert `16` -> RL at 15. Insert `11` -> RL at 10. Insert `3` -> LL at 22 -> Right rotate(22) -> root becomes `15`.",
          "Insert `4` -> LR at 5; insert `8` -> LR at 10. Final AVL tree: root `15`, Preorder `[15, 5, 4, 3, 10, 8, 11, 22, 16, 19, 29, 25, 31]`, Inorder `[3, 4, 5, 8, 10, 11, 15, 16, 19, 22, 25, 29, 31]`."
        ],
        isNumerical: true
      },
      {
        id: "jul2025a-q24b",
        qNum: "24b",
        orGroup: "24",
        choiceLabel: "b",
        marks: 8,
        unit: 4,
        topic: "Binary Search Tree Construction",
        question: "Construct the binary search tree for the following data: 50, 30, 10, 90, 100, 40, 60, 20, 110, 5",
        diagramSvg: null,
        outline: [
          "Insert `50` as root; place smaller values left and larger values right step-by-step.",
          "`30` left of 50; `10` left of 30; `90` right of 50; `100` right of 90; `40` right of 30; `60` left of 90; `20` right of 10; `110` right of 100; `5` left of 10.",
          "Verify Inorder traversal is sorted `[5, 10, 20, 30, 40, 50, 60, 90, 100, 110]` and Preorder `[50, 30, 10, 5, 20, 40, 90, 60, 100, 110]`."
        ],
        isNumerical: true
      },
      {
        id: "jul2025a-q25a",
        qNum: "25a",
        orGroup: "25",
        choiceLabel: "a",
        marks: 8,
        unit: 5,
        topic: "DFS Graph Traversal",
        question: "How DFS be performed on an undirected graph. Illustrate with an example.",
        diagramSvg: null,
        outline: [
          "Explain DFS algorithm using explicit Stack (or recursion) + `visited[]` array: visit start node, mark visited, recurse/push unvisited adjacent vertices, backtrack when stuck.",
          "Draw a 5- or 6-vertex undirected graph with an adjacency list/matrix and trace stack states step-by-step.",
          "State complexity: \\(O(V+E)\\) (adjacency list) or \\(O(V^2)\\) (adjacency matrix)."
        ],
        isNumerical: false
      },
      {
        id: "jul2025a-q25b",
        qNum: "25b",
        orGroup: "25",
        choiceLabel: "b",
        marks: 8,
        unit: 5,
        topic: "Topological Sorting (DAG)",
        question: "Consider the given directed acyclic graph D. Sort the nodes D by applying topological sort on 'D'.",
        diagramSvg: "<svg viewBox=\"0 0 320 155\" class=\"pyq-svg\" role=\"img\" aria-label=\"DAG D with vertices A through G\"><defs><marker id=\"arr-jul25a-25b\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#94a3b8\"/></marker></defs><line x1=\"46\" y1=\"55\" x2=\"100\" y2=\"55\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25a-25b)\"/><line x1=\"46\" y1=\"125\" x2=\"198\" y2=\"114\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25a-25b)\"/><line x1=\"129\" y1=\"46\" x2=\"182\" y2=\"24\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25a-25b)\"/><line x1=\"132\" y1=\"55\" x2=\"196\" y2=\"55\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25a-25b)\"/><line x1=\"129\" y1=\"64\" x2=\"199\" y2=\"102\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25a-25b)\"/><line x1=\"203\" y1=\"28\" x2=\"210\" y2=\"40\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25a-25b)\"/><line x1=\"214\" y1=\"96\" x2=\"214\" y2=\"72\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25a-25b)\"/><line x1=\"230\" y1=\"55\" x2=\"276\" y2=\"55\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25a-25b)\"/><circle cx=\"30\" cy=\"55\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"30\" y=\"60\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">A</text><circle cx=\"30\" cy=\"125\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"30\" y=\"130\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">G</text><circle cx=\"116\" cy=\"55\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"116\" y=\"60\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">B</text><circle cx=\"196\" cy=\"18\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"196\" y=\"23\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">C</text><circle cx=\"214\" cy=\"55\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"214\" y=\"60\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">E</text><circle cx=\"214\" cy=\"112\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"214\" y=\"117\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">D</text><circle cx=\"292\" cy=\"55\" r=\"15\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"292\" y=\"60\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">F</text></svg>",
        outline: [
          "Edges: `A->B`, `G->D`, `B->C`, `B->D`, `B->E`, `C->E`, `D->E`, `E->F`.",
          "Initial in-degrees: `A:0, G:0, B:1, C:1, D:2, E:3, F:1`.",
          "Kahn's queue trace: pop `A` (B becomes 0) -> pop `G` -> pop `B` (C becomes 0, D becomes 0, E becomes 2) -> pop `C` (E becomes 1) -> pop `D` (E becomes 0) -> pop `E` (F becomes 0) -> pop `F`.",
          "Valid topological orders include `A, G, B, C, D, E, F` (or `G, A, B, C, D, E, F` / `A, B, C, G, D, E, F`)."
        ],
        isNumerical: true
      }
    ],
    partC: [
      {
        id: "jul2025a-q26",
        qNum: "26",
        orGroup: "26-27",
        marks: 15,
        unit: 4,
        topic: "Data Structure Comparison (BST vs Array/Heap)",
        question: "The keys 2, 4, 13, 5, 26, 7, 19, 21, 9 are to be sorted. Use any two data structure to store these keys, Discuss the advantages and disadvantages of each of the proposed structure.",
        diagramSvg: null,
        outline: [
          "Proposed Structure 1 — Binary Search Tree (BST): insert `[2, 4, 13, 5, 26, 7, 19, 21, 9]` and run Inorder traversal -> sorted output `[2, 4, 5, 7, 9, 13, 19, 21, 26]`.",
          "Proposed Structure 2 — Min-Heap / Array (or Linked List): build min-heap and repeatedly extract-min (Heapsort), OR store in contiguous array + sort.",
          "Draw both structures for the given 9 keys, trace sorted extraction, and compare Time/Space complexity, memory overhead (pointers vs contiguous), dynamic insert/delete cost, and worst-case skew in BST (Printed CO=5 on paper)."
        ],
        isNumerical: true
      },
      {
        id: "jul2025a-q27",
        qNum: "27",
        orGroup: "26-27",
        marks: 15,
        unit: 5,
        topic: "Dijkstra's Shortest Path Algorithm",
        question: "Apply an appropriate algorithm to find the shortest path from 'A' to every other node of A. For the given graph.",
        diagramSvg: "<svg viewBox=\"0 0 260 220\" class=\"pyq-svg\" role=\"img\" aria-label=\"Weighted graph A B C D E for Dijkstra\"><defs><marker id=\"arr-jul25a-27\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#94a3b8\"/></marker></defs><line x1=\"116\" y1=\"42\" x2=\"66\" y2=\"90\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"74\" y1=\"102\" x2=\"174\" y2=\"102\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25a-27)\"/><line x1=\"56\" y1=\"119\" x2=\"56\" y2=\"169\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"73\" y1=\"111\" x2=\"175\" y2=\"176\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25a-27)\"/><line x1=\"192\" y1=\"119\" x2=\"192\" y2=\"167\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25a-27)\"/><line x1=\"74\" y1=\"186\" x2=\"174\" y2=\"186\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25a-27)\"/><text x=\"78\" y=\"58\" fill=\"currentColor\" font-size=\"13\" font-weight=\"600\">3</text><text x=\"122\" y=\"94\" fill=\"currentColor\" font-size=\"13\" font-weight=\"600\">1</text><text x=\"40\" y=\"148\" fill=\"currentColor\" font-size=\"13\" font-weight=\"600\">6</text><text x=\"125\" y=\"138\" fill=\"currentColor\" font-size=\"13\" font-weight=\"600\">5</text><text x=\"204\" y=\"148\" fill=\"currentColor\" font-size=\"13\" font-weight=\"600\">1</text><text x=\"122\" y=\"205\" fill=\"currentColor\" font-size=\"13\" font-weight=\"600\">6</text><circle cx=\"128\" cy=\"30\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"128\" y=\"35\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">A</text><circle cx=\"56\" cy=\"102\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"56\" y=\"107\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">B</text><circle cx=\"192\" cy=\"102\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"192\" y=\"107\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">D</text><circle cx=\"56\" cy=\"186\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"56\" y=\"191\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">C</text><circle cx=\"192\" cy=\"186\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"192\" y=\"191\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">E</text></svg>",
        outline: [
          "Algorithm: Dijkstra's Single-Source Shortest Path (all edge weights are positive). Note: edges `A-B (3)` and `B-C (6)` have no arrowheads printed (undirected), while `B->D (1)`, `B->E (5)`, `D->E (1)`, `C->E (6)` are directed.",
          "Init: `dist = {A:0, B:∞, C:∞, D:∞, E:∞}`. Pick `A (0)` -> relax `B=3`.",
          "Pick `B (3)` -> relax `D = 3+1 = 4`, `E = 3+5 = 8`, `C = 3+6 = 9`.",
          "Pick `D (4)` -> relax `E = min(8, 4+1) = 5` (via `A->B->D->E`).",
          "Pick `E (5)`, then `C (9)` -> Final shortest distances from A: `A:0, B:3 (A->B), D:4 (A->B->D), E:5 (A->B->D->E), C:9 (A->B->C)`. (Printed CO=2 by typo on paper; topic is Unit 5 Dijkstra.)"
        ],
        isNumerical: true
      }
    ]
  },
  {
    id: "jul2025b",
    label: "July 2025 (18JA3)",
    code: "18JA3-21CSC201J",
    sourceFile: "PYQ Master PDF.pdf (pp. 19-22)",
    pattern: "20x1 + 5x8 (a OR b) + 1x15 (any 1 of 2) = 75 Marks",
    mcqs: [
      {
        id: "jul2025b-q1",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 1,
        unit: 1,
        co: 1,
        bl: 1,
        topic: "Pointers in C",
        question: "Which of the following is not a type of pointer in C?",
        diagramSvg: null,
        options: {
          A: "NULL pointer",
          B: "Void pointer",
          C: "Generic pointer",
          D: "String pointer"
        },
        answer: "D",
        why: "C supports NULL pointers, void/generic pointers (`void *`), wild pointers, dangling pointers, etc.; 'String pointer' is not a built-in pointer category (strings use `char *`)."
      },
      {
        id: "jul2025b-q2",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 2,
        unit: 1,
        co: 1,
        bl: 1,
        topic: "Self-Referential Structures",
        question: "Which of the following is a self-referential structure?",
        diagramSvg: null,
        options: {
          A: "struct node { int data; struct node* next; }",
          B: "struct node { int data; }",
          C: "struct node { int data; char next; }",
          D: "struct node { int data; double next; }"
        },
        answer: "A",
        why: "A self-referential structure contains at least one pointer member pointing to a structure of the exact same type (`struct node* next`)."
      },
      {
        id: "jul2025b-q3",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 3,
        unit: 1,
        co: 1,
        bl: 2,
        topic: "Dynamic Memory Allocation",
        question: "Examine the correct way of dynamically allocating memory for an integer array of size 10 in C?",
        diagramSvg: null,
        options: {
          A: "int *arr = (int*) malloc(10)",
          B: "int *arr = (int*) malloc(10 * sizeof(int))",
          C: "int *arr = (int*) malloc(sizeof(int))",
          D: "int *arr = (int*) malloc(10 * sizeof(char))"
        },
        answer: "B",
        why: "`malloc` expects byte count, so allocating 10 integers requires `10 * sizeof(int)` bytes."
      },
      {
        id: "jul2025b-q4",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 4,
        unit: 1,
        co: 1,
        bl: 1,
        topic: "Time & Space Complexity",
        question: "Which of the following describes the time complexity O(n)?",
        diagramSvg: null,
        options: {
          A: "Constant time",
          B: "Logarithmic time",
          C: "Linear time",
          D: "Quadratic time"
        },
        answer: "C",
        why: "\\(O(n)\\) denotes linear time growth directly proportional to input size \\(n\\)."
      },
      {
        id: "jul2025b-q5",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 5,
        unit: 2,
        co: 2,
        bl: 1,
        topic: "Array Implementation of List ADT",
        question: "When implementing a list ADT using an array, what is the primary drawback when inserting an element at the beginning of the list?",
        diagramSvg: null,
        options: {
          A: "Requires shifting all elements to the right",
          B: "Requires extra space for the new element",
          C: "Cannot insert at the beginning",
          D: "Elements are not contiguous in memory"
        },
        answer: "A",
        why: "Inserting at index 0 requires shifting all existing elements one slot right, costing \\(O(n)\\) time."
      },
      {
        id: "jul2025b-q6",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 6,
        unit: 2,
        co: 2,
        bl: 2,
        topic: "Sparse Matrix / Sparse Array",
        question: "Suppose the contents of an array A is {1, null, null, null, null, 10}; What would be the size of the structure to store the elements using normal array and sparse array?",
        diagramSvg: null,
        options: {
          A: "6 and 6",
          B: "6 and 2",
          C: "2 and 6",
          D: "2 and 2"
        },
        answer: "B",
        why: "The normal array stores all 6 entries (including 4 nulls), while the sparse representation stores only the 2 non-null entries (`1` and `10`)."
      },
      {
        id: "jul2025b-q7",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 7,
        unit: 2,
        co: 2,
        bl: 2,
        topic: "Josephus Problem",
        question: "In Josephus problem, when 7 people stand in the circle waiting to be executed and every 3rd person is eliminated in each round. Identify which of the following is the correct Elimination Sequence?",
        diagramSvg: null,
        options: {
          A: "3, 6, 2, 7, 5, 1",
          B: "3, 2, 7, 6, 5, 1",
          C: "3, 5, 2, 7, 6, 1",
          D: "3, 6, 1, 7, 5, 2"
        },
        answer: "A",
        why: "Circle `[1,2,3,4,5,6,7]`, step 3: eliminate `3` -> `[1,2,4,5,6,7]` -> `6` -> `[1,2,4,5,7]` -> `2` -> `[1,4,5,7]` -> `7` -> `[1,4,5]` -> `5` -> `[1,4]` -> `1` (survivor = `4`). Sequence: `3, 6, 2, 7, 5, 1`."
      },
      {
        id: "jul2025b-q8",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 8,
        unit: 2,
        co: 2,
        bl: 2,
        topic: "Cursor-Based Linked List",
        question: "How does the cursor-based list differ from the standard array implementation in terms of memory management?",
        diagramSvg: null,
        options: {
          A: "Cursor-based lists are dynamically allocated",
          B: "Cursor-based lists use a fixed-size array to manage elements and their \"pointers\"",
          C: "Cursor-based lists do not manage memory",
          D: "Cursor-based lists use pointers like linked lists"
        },
        answer: "B",
        why: "A cursor-based list simulates linked list nodes inside a fixed-size array (`CURSOR_SPACE`) using integer array indices as `next` cursors and a freelist instead of memory pointers."
      },
      {
        id: "jul2025b-q9",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 9,
        unit: 3,
        co: 3,
        bl: 2,
        topic: "Stack Operations",
        question: "What is the result of the given operation Top (Push (S, X))?",
        diagramSvg: null,
        options: {
          A: "X",
          B: "Null",
          C: "S",
          D: "-1"
        },
        answer: "A",
        why: "By the Stack ADT axiom, pushing `X` onto stack `S` makes `X` the newest top element, so `Top(Push(S, X)) = X`."
      },
      {
        id: "jul2025b-q10",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 10,
        unit: 3,
        co: 3,
        bl: 2,
        topic: "Infix to Postfix Conversion",
        question: "The postfix form of the expression (A+ B)*(C*D- E)*F / G is",
        diagramSvg: null,
        options: {
          A: "AB+ CD*E - FG /**",
          B: "AB + CD* E - F **G /",
          C: "AB + CD* E - *F *G /",
          D: "AB + CDE * - * F *G /"
        },
        answer: "C",
        why: "`(A+B) -> AB+`; `(C*D-E) -> CD*E-`; multiply `AB+ CD*E- *`; multiply `F` -> `* F`; divide `G` -> `*G /`, giving `AB + CD* E - *F *G /`."
      },
      {
        id: "jul2025b-q11",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 11,
        unit: 3,
        co: 3,
        bl: 2,
        topic: "Queue Applications",
        question: "Queues serve major role in",
        diagramSvg: null,
        options: {
          A: "Simulation of recursion",
          B: "Simulation of arbitrary linked list",
          C: "Simulation of limited resource allocation",
          D: "Simulation of heap sort"
        },
        answer: "C",
        why: "Queues simulate waiting lines and limited shared resource allocation (CPU scheduling, printer spools, network buffers); recursion uses a Stack."
      },
      {
        id: "jul2025b-q12",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 12,
        unit: 3,
        co: 3,
        bl: 2,
        topic: "Circular Queue",
        question: "The Circular Queue will be full only when",
        diagramSvg: null,
        options: {
          A: "Front max-1 and Rear max-1",
          B: "Front=0 and Rear=Max-1",
          C: "Front=Max-1 and Rear=0",
          D: "Front=0 and Rear=0"
        },
        answer: "B",
        why: "Full condition `(rear + 1) % Max == front` holds when `Front = 0` and `Rear = Max - 1` (or whenever `front == rear + 1`)."
      },
      {
        id: "jul2025b-q13",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 13,
        unit: 4,
        co: 4,
        bl: 2,
        topic: "Binary Tree Properties",
        question: "Given a full binary tree with n leaves, the total number of nodes in the tree is",
        diagramSvg: null,
        options: {
          A: "\\(n\\)",
          B: "\\(2n - 1\\)",
          C: "\\(2n\\)",
          D: "\\(2n + 1\\)"
        },
        answer: "B",
        why: "In a full (strict) binary tree where every internal node has 2 children, \\(n\\) leaves imply \\(n - 1\\) internal nodes, so total nodes = \\(n + (n - 1) = 2n - 1\\)."
      },
      {
        id: "jul2025b-q14",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 14,
        unit: 4,
        co: 4,
        bl: 1,
        topic: "AVL Tree Rotations",
        question: "When do you need to perform a rotation in an AVL tree to maintain balance?",
        diagramSvg: null,
        options: {
          A: "After every insertion or deletion",
          B: "Only after insertion",
          C: "Only after deletion",
          D: "Only when the tree becomes unbalanced after a insertion or deletion"
        },
        answer: "D",
        why: "Rotations are performed only when an insertion or deletion causes some ancestor's balance factor \\(|h_L - h_R|\\) to become \\(> 1\\)."
      },
      {
        id: "jul2025b-q15",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 15,
        unit: 4,
        co: 4,
        bl: 1,
        topic: "Hash Functions",
        question: "Which of the following is not a common hash function?",
        diagramSvg: null,
        options: {
          A: "Division method",
          B: "Multiplication method",
          C: "Folding method",
          D: "Expansion method"
        },
        answer: "D",
        why: "Standard hash functions include Division (`k mod m`), Multiplication, Mid-square, and Folding. 'Expansion method' is not a standard hash function."
      },
      {
        id: "jul2025b-q16",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 16,
        unit: 4,
        co: 4,
        bl: 1,
        topic: "Hashing (Chaining)",
        question: "What is the main drawback of using chaining for collision resolution?",
        diagramSvg: null,
        options: {
          A: "It requires more memory",
          B: "It is difficult to implement",
          C: "It can lead to unbalanced chains and increased search time",
          D: "It requires constant rehashing"
        },
        answer: "C",
        why: "With a poor hash function or high load, keys cluster into long unbalanced chains, degrading search time toward \\(O(n)\\) (plus extra pointer space)."
      },
      {
        id: "jul2025b-q17",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 17,
        unit: 5,
        co: 5,
        bl: 2,
        topic: "DFS Graph Traversal",
        question: "The data structure commonly used to perform Depth-First Search (DFS) in a graph is",
        diagramSvg: null,
        options: {
          A: "Queue",
          B: "Stack",
          C: "Heap",
          D: "Priority Queue"
        },
        answer: "B",
        why: "DFS uses a Stack (either explicitly or via the recursion call stack) to explore deeply before backtracking."
      },
      {
        id: "jul2025b-q18",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 18,
        unit: 5,
        co: 5,
        bl: 1,
        topic: "Graph Properties",
        question: "Which of the following is a type of graph that has no cycles?",
        diagramSvg: null,
        options: {
          A: "Complete graph",
          B: "Directed graph",
          C: "Tree",
          D: "Weighted graph"
        },
        answer: "C",
        why: "A Tree is a connected acyclic graph (contains no cycles)."
      },
      {
        id: "jul2025b-q19",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 19,
        unit: 5,
        co: 5,
        bl: 2,
        topic: "Topological Sorting",
        question: "Topological sorting for Directed Acyclic Graph, order the vertices in _________ order",
        diagramSvg: null,
        options: {
          A: "Ascending",
          B: "Descending",
          C: "Linear",
          D: "Non Linear"
        },
        answer: "C",
        why: "Topological sort produces a linear ordering of vertices respecting all directed edge dependencies."
      },
      {
        id: "jul2025b-q20",
        paperId: "jul2025b",
        paperLabel: "July 2025 (18JA3)",
        qNum: 20,
        unit: 5,
        co: 5,
        bl: 1,
        topic: "Prim's Algorithm (MST)",
        question: "Which of the following is false about Prim's algorithm?",
        diagramSvg: null,
        options: {
          A: "It is a greedy algorithm",
          B: "It constructs MST by selecting edges in increasing order of their weights",
          C: "It never accepts cycles in the MST",
          D: "It can be implemented using the Fibonacci heap"
        },
        answer: "B",
        why: "Globally selecting edges in increasing weight order is Kruskal's algorithm. Prim's algorithm grows a tree from a start vertex by picking the cheapest edge crossing the visited/unvisited cut."
      }
    ],
    partB: [
      {
        id: "jul2025b-q21a",
        qNum: "21a",
        orGroup: "21",
        choiceLabel: "a",
        marks: 8,
        unit: 1,
        topic: "Passing Structures to Functions",
        question: "Explain passing structures to a function with suitable examples for the following, i) Passing individual members. ii) Passing entire structure.",
        diagramSvg: null,
        outline: [
          "(i) Passing individual members: `display(s.id, s.marks);` — passes member copies by value (or `&s.marks` by reference).",
          "(ii) Passing entire structure: by value `void printStu(struct Student s)` (copies whole struct) vs by pointer `void printStu(struct Student *s)` (O(1) reference, allows modification via `->`).",
          "Include complete working C example for both cases."
        ],
        isNumerical: false
      },
      {
        id: "jul2025b-q21b",
        qNum: "21b",
        orGroup: "21",
        choiceLabel: "b",
        marks: 8,
        unit: 1,
        topic: "Asymptotic Notations",
        question: "Illustrate briefly on Big oh Notation, Omega Notation and Theta Notations. Depict the same graphically and explain.",
        diagramSvg: null,
        outline: [
          "Big-O \\(O(g(n))\\): upper bound \\(0 \\le f(n) \\le c\\cdot g(n)\\ \\forall n \\ge n_0\\) + curve sketch.",
          "Omega \\(\\Omega(g(n))\\): lower bound \\(0 \\le c\\cdot g(n) \\le f(n)\\ \\forall n \\ge n_0\\) + curve sketch.",
          "Theta \\(\\Theta(g(n))\\): tight bound \\(c_1 g(n) \\le f(n) \\le c_2 g(n)\\ \\forall n \\ge n_0\\) + curve sketch and brief example for each."
        ],
        isNumerical: false
      },
      {
        id: "jul2025b-q22a",
        qNum: "22a",
        orGroup: "22",
        choiceLabel: "a",
        marks: 8,
        unit: 2,
        topic: "Singly Linked List Operations",
        question: "Illustrate an algorithm by assuming your own data to i) Count the number of nodes in a given singly linked list. ii) Searching the element from singly linked list.",
        diagramSvg: null,
        outline: [
          "Assume sample SLL `10 -> 20 -> 30 -> 40 -> NULL`.",
          "(i) Count algorithm: `count = 0; temp = head; while (temp != NULL) { count++; temp = temp->next; }` -> returns `4` in \\(O(n)\\).",
          "(ii) Search algorithm: traverse with `pos = 1`, compare `temp->data == key`; trace searching `30` (found at pos 3) and `99` (not found)."
        ],
        isNumerical: false
      },
      {
        id: "jul2025b-q22b",
        qNum: "22b",
        orGroup: "22",
        choiceLabel: "b",
        marks: 8,
        unit: 2,
        topic: "Polynomial Addition (Linked List)",
        question: "Recommend an algorithm to add two polynomials represented by linked representation. Apply the function for the following input. A = 3x^2 + 2x + 1, B = 8x^2 + 3x + 10",
        diagramSvg: null,
        outline: [
          "Node `[coeff | exp | next]`: `A: (3,2)->(2,1)->(1,0)`, `B: (8,2)->(3,1)->(10,0)`.",
          "Merge algorithm comparing exponents: `expA == expB` -> add coeffs; `expA > expB` -> copy A term; `expA < expB` -> copy B term.",
          "Trace step-by-step: \\((3+8)x^2 + (2+3)x + (1+10) = 11x^2 + 5x + 11\\)."
        ],
        isNumerical: true
      },
      {
        id: "jul2025b-q23a",
        qNum: "23a",
        orGroup: "23",
        choiceLabel: "a",
        marks: 8,
        unit: 3,
        topic: "Infix to Postfix & Evaluation",
        question: "Show the procedure to convert the infix expression to postfix expression and steps involved in evaluating the postfix expression. Convert the expression (A + B / C * (D + E) - F) to postfix form",
        diagramSvg: null,
        outline: [
          "State Infix->Postfix operator stack rules (precedence `^ > */ > +-`, associativity, parentheses) and Postfix evaluation rules (push operands, pop 2 on operator).",
          "Stack trace for `(A + B / C * (D + E) - F)`: `B C /` -> `D E +` -> `*` -> `+` -> `F -`.",
          "Final postfix form: `A B C / D E + * + F -`."
        ],
        isNumerical: true
      },
      {
        id: "jul2025b-q23b",
        qNum: "23b",
        orGroup: "23",
        choiceLabel: "b",
        marks: 8,
        unit: 3,
        topic: "Deque Operations",
        question: "Illustrate the Dequeue and its types? Write the algorithm for the Insertion operation at front end and Deletion operation at rear end in a Dequeue.",
        diagramSvg: null,
        outline: [
          "Define Double-Ended Queue (Deque) and its 2 types: Input-Restricted Deque (insert at rear only, delete both ends) and Output-Restricted Deque (insert both ends, delete at front only).",
          "Insert at Front (circular array size N): check full `(front == 0 && rear == N-1) || (front == rear+1)`; if empty `front = rear = 0`, else if `front == 0` set `front = N-1`, else `front--`; `dq[front] = item`.",
          "Delete at Rear: check empty `front == -1`; if `front == rear` set `front = rear = -1`, else if `rear == 0` set `rear = N-1`, else `rear--`."
        ],
        isNumerical: false
      },
      {
        id: "jul2025b-q24a",
        qNum: "24a",
        orGroup: "24",
        choiceLabel: "a",
        marks: 8,
        unit: 4,
        topic: "AVL Tree Construction & Rotations",
        question: "What are AVL trees? Illustrate the different rotations which takes place while inserting the following elements into an empty AVL tree 63, 9, 19, 27, 18, 108, 99, 81.",
        diagramSvg: null,
        outline: [
          "Define AVL tree (height-balanced BST with `BF = hL - hR` in `{-1, 0, +1}`) and list LL, RR, LR, RL rotations.",
          "Insert `63, 9, 19` -> LR imbalance at 63 (`BF=+2` at 63, `-1` at 9) -> Left rotate(9), Right rotate(63) -> `19(9, 63)`.",
          "Insert `27, 18, 108, 99`: balanced. Wait — check 99: `63` gets `108` right, `99` left of `108` (`BF=-1` at 63? `27` is left of `63`, so `63` is balanced!).",
          "Insert `81` -> `81` goes left of `99` -> LL imbalance at `108` (`BF=+2` at 108) -> Right rotate(108) -> `99(81, 108)`. Final Preorder `[19, 9, 18, 63, 27, 99, 81, 108]`, Inorder `[9, 18, 19, 27, 63, 81, 99, 108]`."
        ],
        isNumerical: true
      },
      {
        id: "jul2025b-q24b",
        qNum: "24b",
        orGroup: "24",
        choiceLabel: "b",
        marks: 8,
        unit: 4,
        topic: "Hashing (Linear & Quadratic Probing)",
        question: "Given input {4371 1323, 6173, 4199,4344,9679,1989} and a hash function h(x) =x mod10. Prepare the following (i) Open addressing hash table using linear probing. (ii) Open addressing hah table using quadratic probing",
        diagramSvg: null,
        outline: [
          "Initial hashes mod 10: `4371->1`, `1323->3`, `6173->3`, `4199->9`, `4344->4`, `9679->9`, `1989->9`.",
          "(i) Linear probing `(h+i)%10`: `4371@1`, `1323@3`, `6173@4`, `4199@9`, `4344@5` (4 taken), `9679@0` (9 taken), `1989@2` (9,0,1 taken). Final `[9679, 4371, 1989, 1323, 6173, 4344, -, -, -, 4199]`.",
          "(ii) Quadratic probing `(h+i^2)%10`: `4371@1`, `1323@3`, `6173@4` (3+1), `4199@9`, `4344@5` (4+1), `9679@0` (9+1=10->0), `1989` tries `9, 0, 3, 8` -> lands at `8`! Final `[9679, 4371, -, 1323, 6173, 4344, -, -, 1989, 4199]`."
        ],
        isNumerical: true
      },
      {
        id: "jul2025b-q25a",
        qNum: "25a",
        orGroup: "25",
        choiceLabel: "a",
        marks: 8,
        unit: 5,
        topic: "BFS and DFS Trace",
        question: "Given a graph (G), In what order are the vertices visited using BFS and DFS starting from vertex 0? Illustrate with required steps.",
        diagramSvg: "<svg viewBox=\"0 0 260 225\" class=\"pyq-svg\" role=\"img\" aria-label=\"Directed 3x3 grid graph vertices 0 to 8\"><defs><marker id=\"arr-jul25b-25a\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#94a3b8\"/></marker></defs><line x1=\"62\" y1=\"36\" x2=\"112\" y2=\"36\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-25a)\"/><line x1=\"45\" y1=\"53\" x2=\"45\" y2=\"93\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-25a)\"/><line x1=\"59\" y1=\"46\" x2=\"116\" y2=\"97\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-25a)\"/><line x1=\"147\" y1=\"36\" x2=\"197\" y2=\"36\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-25a)\"/><line x1=\"130\" y1=\"53\" x2=\"130\" y2=\"93\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-25a)\"/><line x1=\"215\" y1=\"53\" x2=\"215\" y2=\"93\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-25a)\"/><line x1=\"62\" y1=\"110\" x2=\"112\" y2=\"110\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-25a)\"/><line x1=\"45\" y1=\"127\" x2=\"45\" y2=\"167\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-25a)\"/><line x1=\"147\" y1=\"110\" x2=\"197\" y2=\"110\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-25a)\"/><line x1=\"130\" y1=\"127\" x2=\"130\" y2=\"167\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-25a)\"/><line x1=\"58\" y1=\"173\" x2=\"117\" y2=\"122\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-25a)\"/><line x1=\"62\" y1=\"185\" x2=\"112\" y2=\"185\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-25a)\"/><line x1=\"143\" y1=\"174\" x2=\"202\" y2=\"122\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-25a)\"/><line x1=\"147\" y1=\"185\" x2=\"197\" y2=\"185\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-25a)\"/><circle cx=\"45\" cy=\"36\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"45\" y=\"41\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">0</text><circle cx=\"130\" cy=\"36\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"130\" y=\"41\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">1</text><circle cx=\"215\" cy=\"36\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"215\" y=\"41\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">2</text><circle cx=\"45\" cy=\"110\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"45\" y=\"115\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">3</text><circle cx=\"130\" cy=\"110\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"130\" y=\"115\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">4</text><circle cx=\"215\" cy=\"110\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"215\" y=\"115\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">5</text><circle cx=\"45\" cy=\"185\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"45\" y=\"190\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">6</text><circle cx=\"130\" cy=\"185\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"130\" y=\"190\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">7</text><circle cx=\"215\" cy=\"185\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"215\" y=\"190\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">8</text></svg>",
        outline: [
          "Directed adjacency list (ascending order): `0:[1,3,4], 1:[2,4], 2:[5], 3:[4,6], 4:[5,7], 5:[], 6:[4,7], 7:[5,8], 8:[]`.",
          "BFS from `0` using Queue: enqueue `0` -> visit `0`, push `1,3,4` -> visit `1`, push `2` -> visit `3`, push `6` -> visit `4`, push `5,7` -> visit `2,6,5,7` (`7` pushes `8`) -> visit `8`. Order: `0, 1, 3, 4, 2, 6, 5, 7, 8`.",
          "DFS from `0` (ascending neighbor order): `0 -> 1 -> 2 -> 5` (backtrack) `-> 4 -> 7 -> 8` (backtrack) `-> 3 -> 6`. Order: `0, 1, 2, 5, 4, 7, 8, 3, 6`."
        ],
        isNumerical: true
      },
      {
        id: "jul2025b-q25b",
        qNum: "25b",
        orGroup: "25",
        choiceLabel: "b",
        marks: 8,
        unit: 5,
        topic: "Prim's Algorithm (MST)",
        question: "Illustrate Prim's algorithm to find the minimum spanning tree of the given graph.",
        diagramSvg: "<svg viewBox=\"0 0 280 185\" class=\"pyq-svg\" role=\"img\" aria-label=\"Undirected weighted graph vertices 1 to 5\"><line x1=\"62\" y1=\"36\" x2=\"142\" y2=\"36\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"46\" y1=\"52\" x2=\"46\" y2=\"130\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"59\" y1=\"135\" x2=\"145\" y2=\"48\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"158\" y1=\"52\" x2=\"158\" y2=\"130\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"170\" y1=\"48\" x2=\"234\" y2=\"134\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"62\" y1=\"146\" x2=\"142\" y2=\"146\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"174\" y1=\"146\" x2=\"228\" y2=\"146\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"102\" y=\"25\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\" font-weight=\"600\">7</text><text x=\"30\" y=\"96\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\" font-weight=\"600\">5</text><text x=\"96\" y=\"84\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\" font-weight=\"600\">1</text><text x=\"170\" y=\"95\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\" font-weight=\"600\">6</text><text x=\"214\" y=\"82\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\" font-weight=\"600\">1</text><text x=\"102\" y=\"168\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\" font-weight=\"600\">3</text><text x=\"201\" y=\"168\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"13\" font-weight=\"600\">5</text><circle cx=\"46\" cy=\"36\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"46\" y=\"41\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">1</text><circle cx=\"158\" cy=\"36\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"158\" y=\"41\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">2</text><circle cx=\"46\" cy=\"146\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"46\" y=\"151\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">3</text><circle cx=\"158\" cy=\"146\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"158\" y=\"151\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">4</text><circle cx=\"244\" cy=\"146\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"244\" y=\"151\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">5</text></svg>",
        outline: [
          "Start at vertex `1`: available edges `(1,3):5`, `(1,2):7` -> pick `(1,3)` weight `5`. Visited `{1,3}`.",
          "From `{1,3}`: min cut edge is `(3,2)` weight `1` -> Visited `{1,2,3}`.",
          "From `{1,2,3}`: min cut edge is `(2,5)` weight `1` -> Visited `{1,2,3,5}`.",
          "From `{1,2,3,5}`: min cut edge is `(3,4)` weight `3` -> Visited `{1,2,3,4,5}`.",
          "Selected MST edges: `(1,3)=5, (3,2)=1, (2,5)=1, (3,4)=3`. Total MST cost = `5 + 1 + 1 + 3 = 10`."
        ],
        isNumerical: true
      }
    ],
    partC: [
      {
        id: "jul2025b-q26",
        qNum: "26",
        orGroup: "26-27",
        marks: 15,
        unit: 3,
        topic: "Circular Queue Trace + Binary Tree Traversals",
        question: "(i) A circular queue of size 5, has 3 elements 10, 20 and 40 with the index of Front=2 and Rear=4. 1. Insert 50 and 60. 2. Insert 30. 3. Delete two elements 4. Insert 70, 80 & 90. Assess the sequence of steps with necessary diagrams and the location of Front & Rear. (8 Marks)\n(ii) Apply the traversal algorithms and list the order in which the nodes would be traversed. List scenarios suitable for each type of traversal. (7 Marks)",
        diagramSvg: "<svg viewBox=\"0 0 280 225\" class=\"pyq-svg\" role=\"img\" aria-label=\"Binary tree A with 11 nodes A through K\"><line x1=\"125\" y1=\"24\" x2=\"82\" y2=\"64\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"125\" y1=\"24\" x2=\"168\" y2=\"64\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"82\" y1=\"64\" x2=\"42\" y2=\"112\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"82\" y1=\"64\" x2=\"110\" y2=\"112\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"168\" y1=\"64\" x2=\"156\" y2=\"112\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"168\" y1=\"64\" x2=\"212\" y2=\"112\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"110\" y1=\"112\" x2=\"76\" y2=\"168\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"110\" y1=\"112\" x2=\"130\" y2=\"168\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"212\" y1=\"112\" x2=\"192\" y2=\"168\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"212\" y1=\"112\" x2=\"244\" y2=\"168\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><circle cx=\"125\" cy=\"24\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"125\" y=\"29\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">A</text><circle cx=\"82\" cy=\"64\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"82\" y=\"69\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">B</text><circle cx=\"168\" cy=\"64\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"168\" y=\"69\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">C</text><circle cx=\"42\" cy=\"112\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"42\" y=\"117\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">D</text><circle cx=\"110\" cy=\"112\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"110\" y=\"117\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">E</text><circle cx=\"156\" cy=\"112\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"156\" y=\"117\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">F</text><circle cx=\"212\" cy=\"112\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"212\" y=\"117\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">G</text><circle cx=\"76\" cy=\"168\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"76\" y=\"173\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">H</text><circle cx=\"130\" cy=\"168\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"130\" y=\"173\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">I</text><circle cx=\"192\" cy=\"168\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"192\" y=\"173\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">J</text><circle cx=\"244\" cy=\"168\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"244\" y=\"173\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">K</text></svg>",
        outline: [
          "Part (i) Circular Queue (0-indexed, Size=5, initial `[_, _, 10, 20, 40]`, Front=2, Rear=4):",
          "1. Insert 50, 60 -> `Rear=(4+1)%5=0` (`50`), `Rear=(0+1)%5=1` (`60`). Array `[50,60,10,20,40]`, Front=2, Rear=1 (Full).",
          "2. Insert 30 -> Overflow (`(Rear+1)%5 == Front`), 30 rejected.",
          "3. Delete two -> delete `10` (`Front=3`), delete `20` (`Front=4`). Array `[50,60,_,_,40]`, Front=4, Rear=1.",
          "4. Insert 70, 80, 90 -> insert `70` (`Rear=2`), insert `80` (`Rear=3`, full!), `90` overflows! Final `[50, 60, 70, 80, 40]`, Front=4, Rear=3.",
          "Part (ii) Binary Tree Traversals (Unit 4, 7m): Preorder `A B D E H I C F G J K`; Inorder `D B H E I A F C J G K`; Postorder `D H I E B F J K G C A`; Level-order `A B C D E F G H I J K` + scenarios (Preorder: tree copy/prefix; Inorder: sorted BST; Postorder: deletion/postfix; Level-order: BFS)."
        ],
        isNumerical: true
      },
      {
        id: "jul2025b-q27",
        qNum: "27",
        orGroup: "26-27",
        marks: 15,
        unit: 4,
        topic: "B-Tree Order 5 + Directed MST",
        question: "(i) Depict the construction of B Tree whose order is 5 to insert the following keys 1, 12, 8, 2, 25, 5, 14, 28, 17, 7, 52, 16, 48, 68, 3, 26, 29, 53, 55, 45. Enumerate the rules for deletion and delete the key 8 followed by 55. ( 8 Marks)\n(ii) Consider the Given Graph, find Minimum Spanning Tree by considering the node 1 as the root of the tree. (7 Marks)",
        diagramSvg: "<svg viewBox=\"0 0 320 185\" class=\"pyq-svg\" role=\"img\" aria-label=\"Directed weighted graph vertices 1 to 6\"><defs><marker id=\"arr-jul25b-27ii\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0,1 L9,5 L0,9 z\" fill=\"#94a3b8\"/></marker></defs><line x1=\"55\" y1=\"82\" x2=\"97\" y2=\"53\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-27ii)\"/><line x1=\"55\" y1=\"104\" x2=\"97\" y2=\"134\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-27ii)\"/><line x1=\"112\" y1=\"60\" x2=\"112\" y2=\"126\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-27ii)\"/><line x1=\"128\" y1=\"43\" x2=\"196\" y2=\"43\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-27ii)\"/><line x1=\"128\" y1=\"144\" x2=\"196\" y2=\"144\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-27ii)\"/><line x1=\"213\" y1=\"127\" x2=\"213\" y2=\"60\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-27ii)\"/><line x1=\"226\" y1=\"54\" x2=\"268\" y2=\"84\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-27ii)\"/><line x1=\"226\" y1=\"134\" x2=\"268\" y2=\"104\" stroke=\"#94a3b8\" stroke-width=\"1.8\" marker-end=\"url(#arr-jul25b-27ii)\"/><text x=\"68\" y=\"60\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">4</text><text x=\"68\" y=\"135\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">2</text><text x=\"120\" y=\"96\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">5</text><text x=\"162\" y=\"33\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">10</text><text x=\"162\" y=\"163\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">3</text><text x=\"223\" y=\"96\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">2</text><text x=\"254\" y=\"62\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">5</text><text x=\"254\" y=\"135\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">11</text><circle cx=\"42\" cy=\"93\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"42\" y=\"98\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">1</text><circle cx=\"112\" cy=\"43\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"112\" y=\"48\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">2</text><circle cx=\"112\" cy=\"144\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"112\" y=\"149\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">3</text><circle cx=\"213\" cy=\"43\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"213\" y=\"48\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">4</text><circle cx=\"213\" cy=\"144\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"213\" y=\"149\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">5</text><circle cx=\"282\" cy=\"93\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"282\" y=\"98\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">6</text></svg>",
        outline: [
          "Part (i) B-Tree of order 5 (max 4 keys, min 2 keys non-root): after inserting all 20 keys -> Root `[17]`, Level 1 `[3, 8]` and `[28, 48]`, Leaves `[1, 2]`, `[5, 7]`, `[12, 14, 16]` | `[25, 26]`, `[29, 45]`, `[52, 53, 55, 68]`.",
          "Deletion of `8` (internal node `[3, 8]`): replace `8` with inorder successor `12` -> `[3, 12]` and leaf becomes `[14, 16]` (2 keys, valid without underflow).",
          "Deletion of `55` (leaf `[52, 53, 55, 68]`): directly delete `55` -> `[52, 53, 68]` (3 keys, valid).",
          "Part (ii) Directed MST (arborescence / Prim from root 1, Unit 5, 7m): select `1->3 (2)`, `3->5 (3)`, `5->4 (2)`, `1->2 (4)`, `4->6 (5)`. Total MST weight = `2 + 3 + 2 + 4 + 5 = 16`."
        ],
        isNumerical: true
      }
    ]
  },
  {
    id: "nov2025",
    label: "November 2025",
    code: "26NA3-21CSC201J",
    sourceFile: "PYQ Nov 2025.pdf",
    pattern: "20x1 + 5x8 (a OR b) + 1x15 (any 1 of 2) = 75 Marks",
    mcqs: [
      {
        id: "nov2025-q1",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 1,
        unit: 1,
        co: 1,
        bl: 1,
        topic: "Classification of Data Structures",
        question: "Which of the following data structures is a non-linear data structure?",
        diagramSvg: null,
        options: {
          A: "Linked List",
          B: "Graphs",
          C: "Arrays",
          D: "Stack"
        },
        answer: "B",
        why: "Graphs (and Trees) are non-linear data structures allowing hierarchical or arbitrary many-to-many connections, unlike Arrays, Linked Lists, and Stacks."
      },
      {
        id: "nov2025-q2",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 2,
        unit: 1,
        co: 1,
        bl: 2,
        topic: "Pointers in C",
        question: "The operator used to get value at address stored in a pointer variable is",
        diagramSvg: null,
        options: {
          A: "*",
          B: "&",
          C: "&&",
          D: "||"
        },
        answer: "A",
        why: "`*` is the indirection/dereference operator (returns value at the pointer's address); `&` is the address-of operator."
      },
      {
        id: "nov2025-q3",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 3,
        unit: 1,
        co: 1,
        bl: 1,
        topic: "Dynamic Memory Allocation",
        question: "Which header file should be included to use functions like malloc() and calloc()?",
        diagramSvg: null,
        options: {
          A: "stdio.h",
          B: "stdlib.h",
          C: "string.h",
          D: "sys.h"
        },
        answer: "B",
        why: "`malloc()`, `calloc()`, `realloc()`, and `free()` are declared in `<stdlib.h>`."
      },
      {
        id: "nov2025-q4",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 4,
        unit: 1,
        co: 1,
        bl: 2,
        topic: "Pointers in C",
        question: "What is the result of the expression ptr++ in C, where ptr is a pointer?",
        diagramSvg: null,
        options: {
          A: "Increase the value of ptr by 1",
          B: "Move the ptr to next memory location",
          C: "It is not a valid pointer arithmetic",
          D: "Is equivalent to (*ptr)++"
        },
        answer: "B",
        why: "Pointer increment `ptr++` advances the pointer by `sizeof(*ptr)` bytes to point to the next element/memory location of that type."
      },
      {
        id: "nov2025-q5",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 5,
        unit: 2,
        co: 2,
        bl: 1,
        topic: "Linked List Advantages",
        question: "Linked list data structure offers considerable saving in _________",
        diagramSvg: null,
        options: {
          A: "Computational Time",
          B: "Space Utilization",
          C: "Space Utilization and Computational Time",
          D: "Speed Utilization"
        },
        answer: "C",
        why: "Standard ExamVeda/IndiaBIX key marks C (saves space via dynamic node allocation without static pre-allocation waste, and saves time on known-position insert/delete without shifting); note some quizzes key B (Space Utilization) because search is still O(n)."
      },
      {
        id: "nov2025-q6",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 6,
        unit: 2,
        co: 2,
        bl: 2,
        topic: "Singly Linked List",
        question: "What is the optimal time complexity to count the number of nodes in a linked list?",
        diagramSvg: null,
        options: {
          A: "\\(O(1)\\)",
          B: "\\(O(n)\\)",
          C: "\\(O(\\log n)\\)",
          D: "\\(O(n^2)\\)"
        },
        answer: "B",
        why: "Without an external cached size field, counting requires traversing from `head` to `NULL`, visiting all \\(n\\) nodes in \\(O(n)\\) time."
      },
      {
        id: "nov2025-q7",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 7,
        unit: 2,
        co: 2,
        bl: 1,
        topic: "Circular Linked List",
        question: "Which type of linked list stores the address of the head node in the next pointer of the last node?",
        diagramSvg: null,
        options: {
          A: "Singly linked list",
          B: "Doubly linked list",
          C: "Hashed list",
          D: "Circular linked list"
        },
        answer: "D",
        why: "In a Circular linked list, the last node's `next` pointer stores `head` instead of `NULL`."
      },
      {
        id: "nov2025-q8",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 8,
        unit: 2,
        co: 2,
        bl: 2,
        topic: "Doubly Linked List",
        question: "Which of the following operations is performed more efficiently by doubly linked list than by linear linked list?",
        diagramSvg: null,
        options: {
          A: "Deleting a node whose location is given",
          B: "Searching an unsorted list for a given item",
          C: "Sorting of the list",
          D: "Traversing the list to process each node"
        },
        answer: "A",
        why: "Given only a pointer to a node, a Doubly Linked List deletes it in \\(O(1)\\) via `node->prev`, whereas a singly linked list must traverse from `head` in \\(O(n)\\) to find the predecessor."
      },
      {
        id: "nov2025-q9",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 9,
        unit: 3,
        co: 3,
        bl: 2,
        topic: "Stack Operations",
        question: "What happens when a pop operation is performed on an empty stack?",
        diagramSvg: null,
        options: {
          A: "Compilation error",
          B: "Stack underflow",
          C: "Runtime error",
          D: "Stack overflow"
        },
        answer: "B",
        why: "Attempting to remove an element from an empty stack (`top == -1` or `top == NULL`) is called Stack Underflow."
      },
      {
        id: "nov2025-q10",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 10,
        unit: 3,
        co: 3,
        bl: 2,
        topic: "Infix to Prefix Conversion",
        question: "The prefix form of A-B/ (C * D ^ E) is?",
        diagramSvg: null,
        options: {
          A: "-/*^ACBDE",
          B: "-ABCD*^DE",
          C: "-A/B*C^DE",
          D: "-A/BC*^DE"
        },
        answer: "C",
        why: "`D^E -> ^DE`; `C * ^DE -> *C^DE`; `B / *C^DE -> /B*C^DE`; `A - /B*C^DE -> -A/B*C^DE`."
      },
      {
        id: "nov2025-q11",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 11,
        unit: 3,
        co: 3,
        bl: 1,
        topic: "Recursion & Stack",
        question: "Which data structure is used for implementing recursion?",
        diagramSvg: null,
        options: {
          A: "Queue",
          B: "Stack",
          C: "Array",
          D: "List"
        },
        answer: "B",
        why: "Function call frames (local variables and return addresses) are pushed and popped on the call Stack in LIFO order."
      },
      {
        id: "nov2025-q12",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 12,
        unit: 3,
        co: 3,
        bl: 1,
        topic: "Queue (Linked List)",
        question: "In a linked list implementation of a queue, front and rear pointers are tracked. Which of these pointers will change during an insertion into the EMPTY queue?",
        diagramSvg: null,
        options: {
          A: "Only front pointer",
          B: "Only rear pointer",
          C: "Both front and rear pointer",
          D: "No pointer will be changed"
        },
        answer: "C",
        why: "When inserting the very first node into an empty queue (`front == NULL && rear == NULL`), both `front` and `rear` must be initialized to point to the new node."
      },
      {
        id: "nov2025-q13",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 13,
        unit: 4,
        co: 4,
        bl: 1,
        topic: "Binary Tree Properties",
        question: "The number of edges from the root node to the deepest leaf is called _________ of the tree.",
        diagramSvg: null,
        options: {
          A: "Height",
          B: "Depth",
          C: "Length",
          D: "Width"
        },
        answer: "A",
        why: "The height of a tree is the length (number of edges) on the longest path from the root node down to the deepest leaf."
      },
      {
        id: "nov2025-q14",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 14,
        unit: 4,
        co: 4,
        bl: 1,
        topic: "Binary Search Tree",
        question: "Which of the following is false about a binary search tree?",
        diagramSvg: null,
        options: {
          A: "The left child is always lesser than its parent",
          B: "The right child is always greater than its parent",
          C: "The left and right sub-trees should also be BST trees",
          D: "In order sequence gives decreasing order of elements"
        },
        answer: "D",
        why: "An Inorder traversal (Left-Root-Right) of a BST always visits keys in increasing (ascending) sorted order, not decreasing order."
      },
      {
        id: "nov2025-q15",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 15,
        unit: 4,
        co: 4,
        bl: 2,
        topic: "AVL Tree Height",
        question: "The maximum possible height of an AVL Tree with 7 nodes is",
        diagramSvg: null,
        options: {
          A: "3",
          B: "4",
          C: "5",
          D: "6"
        },
        answer: "A",
        why: "Using standard edge-count height (single node height = 0): \\(N(0)=1, N(1)=2, N(2)=4, N(3)=7\\), so max height with 7 nodes is `3`. (Note: under 1-based node-count height it would be 4.)"
      },
      {
        id: "nov2025-q16",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 16,
        unit: 4,
        co: 4,
        bl: 2,
        topic: "Hashing & Collision Handling",
        question: "If several elements compete for the same bucket in a hash table, what is this situation called?",
        diagramSvg: null,
        options: {
          A: "Diffusion",
          B: "Collision",
          C: "Rehashing",
          D: "Overflow"
        },
        answer: "B",
        why: "When two or more distinct keys hash to the exact same bucket/slot index, it is called a Collision."
      },
      {
        id: "nov2025-q17",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 17,
        unit: 5,
        co: 5,
        bl: 2,
        topic: "Kruskal's Algorithm (MST)",
        question: "In Kruskal's algorithm, which edge will be selected first?",
        diagramSvg: "<svg viewBox=\"0 0 260 215\" class=\"pyq-svg\" role=\"img\" aria-label=\"Weighted graph D E B F G for Kruskal\"><line x1=\"72\" y1=\"30\" x2=\"168\" y2=\"38\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"72\" y1=\"30\" x2=\"38\" y2=\"124\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"72\" y1=\"30\" x2=\"104\" y2=\"184\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"72\" y1=\"30\" x2=\"192\" y2=\"134\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"168\" y1=\"38\" x2=\"38\" y2=\"124\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"168\" y1=\"38\" x2=\"104\" y2=\"184\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"168\" y1=\"38\" x2=\"192\" y2=\"134\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"38\" y1=\"124\" x2=\"192\" y2=\"134\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"38\" y1=\"124\" x2=\"104\" y2=\"184\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"104\" y1=\"184\" x2=\"192\" y2=\"134\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"122\" y=\"22\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">9</text><text x=\"36\" y=\"75\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">16</text><text x=\"96\" y=\"76\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">3</text><text x=\"142\" y=\"84\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">8</text><text x=\"190\" y=\"86\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">7</text><text x=\"86\" y=\"106\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">9</text><text x=\"142\" y=\"114\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">4</text><text x=\"114\" y=\"144\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">13</text><text x=\"58\" y=\"166\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">6</text><text x=\"162\" y=\"174\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">20</text><circle cx=\"72\" cy=\"30\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"72\" y=\"35\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">D</text><circle cx=\"168\" cy=\"38\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"168\" y=\"43\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">E</text><circle cx=\"38\" cy=\"124\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"38\" y=\"129\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">B</text><circle cx=\"192\" cy=\"134\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"192\" y=\"139\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">F</text><circle cx=\"104\" cy=\"184\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"104\" y=\"189\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">G</text></svg>",
        options: {
          A: "GF",
          B: "DE",
          C: "BE",
          D: "BG"
        },
        answer: "C",
        why: "Kruskal's algorithm picks the globally minimum-weight edge first: `BE` has weight `3` (smaller than `EG=4, BG=6, EF=7, DF=8, DE=9, DG=9, BF=13, DB=16, GF=20`)."
      },
      {
        id: "nov2025-q18",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 18,
        unit: 5,
        co: 5,
        bl: 1,
        topic: "MST Applications (TSP)",
        question: "The traveling salesman problem can be solved using _________",
        diagramSvg: null,
        options: {
          A: "A spanning tree",
          B: "A minimum spanning tree",
          C: "Bellman - Ford algorithm",
          D: "DFS traversal"
        },
        answer: "B",
        why: "Standard Sanfoundry/MCQ answer is 'A minimum spanning tree' (used in the classic 2-approximation & lower-bound heuristic for metric TSP; Bellman-Ford is single-source shortest path, not Held-Karp)."
      },
      {
        id: "nov2025-q19",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 19,
        unit: 5,
        co: 5,
        bl: 2,
        topic: "Topological Sorting",
        question: "For a given graph, which of the following vertex will be selected intially for topological sorting",
        diagramSvg: null,
        options: {
          A: "Vertex with 'o' indegree",
          B: "Vertex with 'o' outdegree",
          C: "Vertex with 'i' indegree",
          D: "Vertex with 'i' outdegree"
        },
        answer: "A",
        why: "Kahn's topological sort initially selects a vertex with `0` in-degree (no prerequisites; paper printed `'o'` for `0` and `'i'` for `1`)."
      },
      {
        id: "nov2025-q20",
        paperId: "nov2025",
        paperLabel: "November 2025",
        qNum: 20,
        unit: 5,
        co: 5,
        bl: 1,
        topic: "Dijkstra's Algorithm",
        question: "Dijkstra's Algorithm is used to solve _________ problems.",
        diagramSvg: null,
        options: {
          A: "Single source shortest path",
          B: "All pair shortest path",
          C: "Sorting",
          D: "Network flow"
        },
        answer: "A",
        why: "Dijkstra's algorithm finds the shortest path from a single source vertex to all other vertices in a non-negative weighted graph."
      }
    ],
    partB: [
      {
        id: "nov2025-q21a",
        qNum: "21a",
        orGroup: "21",
        choiceLabel: "a",
        marks: 8,
        unit: 1,
        topic: "Asymptotic Notations",
        question: "How mathematical notations are used to measure the complexity of an algorithm? Explain different notations.",
        diagramSvg: null,
        outline: [
          "Explain why asymptotic notations express input-size growth independent of hardware/compiler.",
          "Define and draw graphs for Big-O (upper/worst bound), Omega \\(\\Omega\\) (lower/best bound), and Theta \\(\\Theta\\) (tight bound) with formal inequality \\(c\\cdot g(n)\\) and example.",
          "Mention Little-o / Little-omega briefly and list common complexity classes."
        ],
        isNumerical: false
      },
      {
        id: "nov2025-q21b",
        qNum: "21b",
        orGroup: "21",
        choiceLabel: "b",
        marks: 8,
        unit: 1,
        topic: "Dynamic Memory Allocation & 2D Matrix",
        question: "What is dynamic memory allocation? Expplain how dynamic memory allocation is applied for input matrices while performing matrix multiplication.",
        diagramSvg: null,
        outline: [
          "Define DMA (`malloc`, `calloc`, `realloc`, `free` from `<stdlib.h>`) allocating heap memory at runtime.",
          "Allocate 3 matrices `A[r1][c1]`, `B[r2][c2]`, `C[r1][c2]` using `int **M = malloc(r * sizeof(int*));` + row loop.",
          "Check `c1 == r2`, run triple loop for `C[i][j]`, display result, and `free()` each row then pointer array."
        ],
        isNumerical: false
      },
      {
        id: "nov2025-q22a",
        qNum: "22a",
        orGroup: "22",
        choiceLabel: "a",
        marks: 8,
        unit: 2,
        topic: "Singly Linked List Insertion",
        question: "What are the advantages of using a linked list over an array? Illustrate the structure of a singly linked list. Design a pseudocode for inserting a node at the first position of a singly linked list.",
        diagramSvg: null,
        outline: [
          "Advantages over arrays: dynamic runtime sizing, no wasted contiguous capacity, \\(O(1)\\) insertion/deletion without shifting elements.",
          "Draw SLL node diagram (`struct Node { int data; struct Node *next; };`) and `head` pointer.",
          "Pseudocode `insertAtBeginning(head, val)`: create `newNode`, set `newNode.data = val; newNode.next = head; head = newNode;` (works for empty list too)."
        ],
        isNumerical: false
      },
      {
        id: "nov2025-q22b",
        qNum: "22b",
        orGroup: "22",
        choiceLabel: "b",
        marks: 8,
        unit: 2,
        topic: "Doubly Linked List Deletion",
        question: "Illustrate with suitable diagrams, the deletion of an element at the given position in a doubly linked list and write the pseudocode for the same.",
        diagramSvg: null,
        outline: [
          "Draw DLL node `prev | data | next` and before/after pointer reconnection at position `pos`.",
          "Pseudocode `deleteAtPos(head, pos)`: guard empty/invalid `pos < 1`; if `pos == 1`, `temp = head; head = head.next; if(head) head.prev = NULL; free(temp)`; otherwise traverse `pos-1` steps to `temp`, check NULL, update `temp.prev.next = temp.next`, if `temp.next != NULL` set `temp.next.prev = temp.prev`, `free(temp)`."
        ],
        isNumerical: false
      },
      {
        id: "nov2025-q23a",
        qNum: "23a",
        orGroup: "23",
        choiceLabel: "a",
        marks: 8,
        unit: 3,
        topic: "Queue Operations",
        question: "Discuss in detail how insertion and deletion operations are carried out in the queue data structure with its pseudocode.",
        diagramSvg: null,
        outline: [
          "Define FIFO Queue with `front` and `rear` pointers (array `MAX` or linked list).",
          "ENQUEUE(val): check overflow (`rear == MAX - 1`), if `front == -1` set `front = 0`, increment `rear++`, `queue[rear] = val`.",
          "DEQUEUE(): check underflow (`front == -1 || front > rear`), read `val = queue[front]`, if `front == rear` reset `front = rear = -1` else `front++`."
        ],
        isNumerical: false
      },
      {
        id: "nov2025-q23b",
        qNum: "23b",
        orGroup: "23",
        choiceLabel: "b",
        marks: 8,
        unit: 3,
        topic: "Infix to Postfix Conversion",
        question: "Write an algorithm to convert the infix expression to a postfix expression, Trace the output for the expression A + B * C - ( D * E ) +F.",
        diagramSvg: null,
        outline: [
          "Give Infix->Postfix stack algorithm (`^` > `*/` > `+-`, parentheses handling).",
          "Tabular trace (`Symbol | Stack | Postfix`) for `A + B * C - ( D * E ) + F`.",
          "Key steps: `B*C` pops before `-`, `(D*E)` produces `DE*`, `-` pops before `+F`. Final postfix: `A B C * + D E * - F +`."
        ],
        isNumerical: true
      },
      {
        id: "nov2025-q24a",
        qNum: "24a",
        orGroup: "24",
        choiceLabel: "a",
        marks: 8,
        unit: 4,
        topic: "Hashing (Linear Probing)",
        question: "Explain linear probing technique for handling collisions and employ the same for creating the hash table for the keys, 13, 1, 6, 11 and 10. Use N as 5. Discuss the complexity of storing and retrieving data in a hash table.",
        diagramSvg: null,
        outline: [
          "Linear probing formula: `h(k, i) = ((k mod 5) + i) mod 5` for `i = 0..4`.",
          "Trace (`N = 5`): `13 % 5 = 3 -> [3]=13`; `1 % 5 = 1 -> [1]=1`; `6 % 5 = 1` (collision -> `2`) -> `[2]=6`; `11 % 5 = 1` (1,2,3 occupied -> `4`) -> `[4]=11`; `10 % 5 = 0 -> [0]=10`.",
          "Final table `[0..4]`: `[10, 1, 6, 13, 11]`. Complexity: Average \\(O(1)\\) for low load factor \\(\\alpha\\), Worst-case \\(O(n)\\) when full/clustered."
        ],
        isNumerical: true
      },
      {
        id: "nov2025-q24b",
        qNum: "24b",
        orGroup: "24",
        choiceLabel: "b",
        marks: 8,
        unit: 4,
        topic: "B-Tree Construction",
        question: "Construct a 3-way B-Tree by inserting the following data elements, 7, 8, 9, 10, 11, 16, 21, and 18.",
        diagramSvg: null,
        outline: [
          "Order 3 (3-way) B-Tree: max 2 keys per node, split on 3rd key pushing middle key up.",
          "Insert `7, 8` -> `[7, 8]`; insert `9` -> overflow `[7,8,9]` splits to root `[8]` with leaves `[7]`, `[9]`.",
          "Insert `10` -> `[9,10]`; insert `11` -> `[9,10,11]` splits pushing `10` up -> root `[8, 10]`, leaves `[7]`, `[9]`, `[11]`.",
          "Insert `16` -> `[11,16]`; insert `21` -> `[11,16,21]` splits pushing `16` up -> parent `[8,10,16]` overflows, splits around `10`! Insert `18` into `[21]`. Final tree: Root `[10]`, L1 `[8]` & `[16]`, Leaves `[7]`, `[9]` | `[11]`, `[18, 21]`."
        ],
        isNumerical: true
      },
      {
        id: "nov2025-q25a",
        qNum: "25a",
        orGroup: "25",
        choiceLabel: "a",
        marks: 8,
        unit: 5,
        topic: "Graph Representation (Adjacency Matrix)",
        question: "(i) Define Graph and name the different ways of representing a graph?\n(ii) What will be the adjacency matrix for the below directed weighted graph?",
        diagramSvg: "<svg viewBox=\"0 0 300 185\" class=\"pyq-svg\" role=\"img\" aria-label=\"Weighted graph vertices A through F\"><line x1=\"36\" y1=\"92\" x2=\"98\" y2=\"34\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"36\" y1=\"92\" x2=\"98\" y2=\"150\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"98\" y1=\"34\" x2=\"98\" y2=\"150\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"98\" y1=\"34\" x2=\"168\" y2=\"34\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"98\" y1=\"34\" x2=\"168\" y2=\"150\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"98\" y1=\"150\" x2=\"168\" y2=\"150\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"168\" y1=\"34\" x2=\"168\" y2=\"150\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"168\" y1=\"34\" x2=\"234\" y2=\"92\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"168\" y1=\"150\" x2=\"234\" y2=\"92\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"58\" y=\"56\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">4</text><text x=\"58\" y=\"135\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">5</text><text x=\"80\" y=\"96\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">11</text><text x=\"133\" y=\"23\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">9</text><text x=\"138\" y=\"94\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">7</text><text x=\"133\" y=\"169\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">3</text><text x=\"177\" y=\"96\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">13</text><text x=\"208\" y=\"56\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">2</text><text x=\"208\" y=\"135\" fill=\"currentColor\" font-size=\"12\" font-weight=\"600\">6</text><circle cx=\"36\" cy=\"92\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"36\" y=\"97\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">A</text><circle cx=\"98\" cy=\"34\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"98\" y=\"39\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">B</text><circle cx=\"98\" cy=\"150\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"98\" y=\"155\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">C</text><circle cx=\"168\" cy=\"34\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"168\" y=\"39\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">D</text><circle cx=\"168\" cy=\"150\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"168\" y=\"155\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">E</text><circle cx=\"234\" cy=\"92\" r=\"16\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"234\" y=\"97\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"600\">F</text></svg>",
        outline: [
          "(i) Graph \\(G=(V,E)\\); representations: Adjacency Matrix, Adjacency List, Incidence Matrix.",
          "(ii) Note: the printed figure omits arrowheads (undirected edges A-B:4, A-C:5, B-C:11, B-D:9, B-E:7, C-E:3, D-E:13, D-F:2, E-F:6).",
          "6x6 symmetric weight matrix (0 or ∞ for absent edges): A=[0,4,5,0,0,0], B=[4,0,11,9,7,0], C=[5,11,0,0,3,0], D=[0,9,0,0,13,2], E=[0,7,3,13,0,6], F=[0,0,0,2,6,0] (state assumption clearly if treating undirected due to missing arrows)."
        ],
        isNumerical: true
      },
      {
        id: "nov2025-q25b",
        qNum: "25b",
        orGroup: "25",
        choiceLabel: "b",
        marks: 8,
        unit: 5,
        topic: "BFS Graph Traversal (Queues)",
        question: "Illustrate how queues are employed for graph traversals.",
        diagramSvg: null,
        outline: [
          "Explain Breadth-First Search (BFS) using a FIFO Queue and `visited[]` array to explore vertices level by level.",
          "Algorithm: enqueue `start`, mark visited; while queue not empty, dequeue `u`, visit all unvisited neighbors `v` of `u`, mark visited and enqueue `v`.",
          "Draw a 5-vertex sample graph and show the queue state at each step plus \\(O(V+E)\\) complexity."
        ],
        isNumerical: false
      }
    ],
    partC: [
      {
        id: "nov2025-q26",
        qNum: "26",
        orGroup: "26-27",
        marks: 15,
        unit: 2,
        topic: "Polynomial Addition (Linked List)",
        question: "Describe how to define a Node to represent the terms of a polynomial with coefficient and exponent values.\ni. Write pseudocode to implement a function add_polynomials(polyA,polyB) that takes two linked lists, polyA and polyB, representing polynomials and returns a new linked list representing the result of adding the two polynomials.\nii. Outline how to handle cases where one polynomial has terms with exponents that are not present in the other polynomial.",
        diagramSvg: null,
        outline: [
          "Define `struct Node { int coeff; int exp; struct Node *next; };` with diagram showing e.g. `3x^2 + 5x + 6`.",
          "(i) Pseudocode `add_polynomials(polyA, polyB)`: maintain result head/tail; loop while both non-NULL comparing `polyA.exp` vs `polyB.exp` (sum coeffs on equal exp, copy larger exp term otherwise).",
          "(ii) Handling unmatched exponents: inside merge loop, copy term directly when exponents differ; after loop terminates, two trailing `while (polyA != NULL)` and `while (polyB != NULL)` loops append remaining terms verbatim.",
          "Add worked trace and \\(O(m+n)\\) time complexity."
        ],
        isNumerical: false
      },
      {
        id: "nov2025-q27",
        qNum: "27",
        orGroup: "26-27",
        marks: 15,
        unit: 5,
        topic: "Dijkstra's Shortest Path Algorithm",
        question: "Given a weighted graph and a source vertex in the graph, find the shortest paths from the source to all the other vertices in the given graph. Source: 0.",
        diagramSvg: "<svg viewBox=\"0 0 320 180\" class=\"pyq-svg\" role=\"img\" aria-label=\"9-vertex weighted graph vertices 0 to 8 for Dijkstra\"><line x1=\"32\" y1=\"90\" x2=\"82\" y2=\"40\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"32\" y1=\"90\" x2=\"82\" y2=\"140\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"82\" y1=\"40\" x2=\"150\" y2=\"40\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"82\" y1=\"40\" x2=\"82\" y2=\"140\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"150\" y1=\"40\" x2=\"218\" y2=\"40\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"150\" y1=\"40\" x2=\"150\" y2=\"90\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"150\" y1=\"40\" x2=\"218\" y2=\"140\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"218\" y1=\"40\" x2=\"282\" y2=\"90\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"218\" y1=\"40\" x2=\"218\" y2=\"140\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"282\" y1=\"90\" x2=\"218\" y2=\"140\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"150\" y1=\"140\" x2=\"218\" y2=\"140\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"150\" y1=\"90\" x2=\"150\" y2=\"140\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"82\" y1=\"140\" x2=\"150\" y2=\"140\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><line x1=\"82\" y1=\"140\" x2=\"150\" y2=\"90\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"48\" y=\"58\" fill=\"currentColor\" font-size=\"11\" font-weight=\"600\">4</text><text x=\"48\" y=\"128\" fill=\"currentColor\" font-size=\"11\" font-weight=\"600\">8</text><text x=\"116\" y=\"29\" fill=\"currentColor\" font-size=\"11\" font-weight=\"600\">8</text><text x=\"92\" y=\"94\" fill=\"currentColor\" font-size=\"11\" font-weight=\"600\">11</text><text x=\"184\" y=\"29\" fill=\"currentColor\" font-size=\"11\" font-weight=\"600\">7</text><text x=\"160\" y=\"68\" fill=\"currentColor\" font-size=\"11\" font-weight=\"600\">2</text><text x=\"192\" y=\"88\" fill=\"currentColor\" font-size=\"11\" font-weight=\"600\">4</text><text x=\"256\" y=\"58\" fill=\"currentColor\" font-size=\"11\" font-weight=\"600\">9</text><text x=\"230\" y=\"94\" fill=\"currentColor\" font-size=\"11\" font-weight=\"600\">14</text><text x=\"258\" y=\"128\" fill=\"currentColor\" font-size=\"11\" font-weight=\"600\">10</text><text x=\"184\" y=\"158\" fill=\"currentColor\" font-size=\"11\" font-weight=\"600\">2</text><text x=\"160\" y=\"120\" fill=\"currentColor\" font-size=\"11\" font-weight=\"600\">6</text><text x=\"116\" y=\"158\" fill=\"currentColor\" font-size=\"11\" font-weight=\"600\">1</text><text x=\"122\" y=\"114\" fill=\"currentColor\" font-size=\"11\" font-weight=\"600\">7</text><circle cx=\"32\" cy=\"90\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"32\" y=\"95\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"12\" font-weight=\"600\">0</text><circle cx=\"82\" cy=\"40\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"82\" y=\"45\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"12\" font-weight=\"600\">1</text><circle cx=\"150\" cy=\"40\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"150\" y=\"45\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"12\" font-weight=\"600\">2</text><circle cx=\"218\" cy=\"40\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"218\" y=\"45\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"12\" font-weight=\"600\">3</text><circle cx=\"282\" cy=\"90\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"282\" y=\"95\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"12\" font-weight=\"600\">4</text><circle cx=\"218\" cy=\"140\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"218\" y=\"145\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"12\" font-weight=\"600\">5</text><circle cx=\"150\" cy=\"140\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"150\" y=\"145\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"12\" font-weight=\"600\">6</text><circle cx=\"82\" cy=\"140\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"82\" y=\"145\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"12\" font-weight=\"600\">7</text><circle cx=\"150\" cy=\"90\" r=\"14\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><text x=\"150\" y=\"95\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"12\" font-weight=\"600\">8</text></svg>",
        outline: [
          "Build step-by-step Dijkstra distance table from Source `0` (`dist[0]=0`, others `∞`):",
          "Pick `0` -> `1:4, 7:8`. Pick `1 (4)` -> `2:12`. Pick `7 (8)` -> `6:9, 8:15`.",
          "Pick `6 (9)` -> `5:11, 8:15`. Pick `5 (11)` -> `2:12, 3:25, 4:21`. Pick `2 (12)` -> `3:19, 8:14`.",
          "Pick `8 (14)`, `3 (19)`, `4 (21)`. Final shortest distances from `0`: `0->0, 1->4, 2->12, 3->19, 4->21, 5->11, 6->9, 7->8, 8->14`."
        ],
        isNumerical: true
      }
    ]
  },
  {
    id: "jun2026",
    label: "June 2026",
    code: "01JF3-21CSC201J",
    sourceFile: "PYQ May 2026.pdf",
    pattern: "20x1 + 5x8 (a OR b) + 1x15 (any 1 of 2) = 75 Marks",
    mcqs: [
      {
        id: "jun2026-q1",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 1,
        unit: 1,
        co: 1,
        bl: 2,
        topic: "Self-Referential Structures",
        question: "Why must a self-referential structure in C use a pointer to its own type instead of embedding the structure directly?",
        diagramSvg: null,
        options: {
          A: "To reduce memory usage.",
          B: "To avoid infinite recursive expansion of the structure size.",
          C: "To allow multiple data types inside the same structure.",
          D: "To make structures compatible with arrays."
        },
        answer: "B",
        why: "Embedding a struct directly inside itself makes its `sizeof` infinite/incomplete at compile time; a pointer has fixed size regardless of the target struct."
      },
      {
        id: "jun2026-q2",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 2,
        unit: 1,
        co: 1,
        bl: 2,
        topic: "Asymptotic Notations",
        question: "If an algorithm's runtime is described as 7n log n + 3n + 20, which of the following complexity classifications is most precise?",
        diagramSvg: null,
        options: {
          A: "\\(O(n)\\)",
          B: "\\(O(n \\log n)\\) and \\(\\Theta(n \\log n)\\)",
          C: "\\(\\Theta(n)\\)",
          D: "\\(\\Omega(n^2)\\)"
        },
        answer: "B",
        why: "Dropping lower-order terms (`3n + 20`) and constant factor (`7`), the exact tight asymptotic bound is \\(\\Theta(n \\log n)\\) (and thus also \\(O(n \\log n)\\))."
      },
      {
        id: "jun2026-q3",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 3,
        unit: 1,
        co: 1,
        bl: 3,
        topic: "ADT / Data Structure Tradeoffs",
        question: "Suppose you are implementing a dictionary where search operations are very frequent and insertions are rare. Which of the following is the most efficient choice?",
        diagramSvg: null,
        options: {
          A: "Linked List - because it is memory efficient and insertion is easy.",
          B: "Hash Table - because it gives O(1) search in all cases.",
          C: "Balanced BST (e.g., AVL Tree) - because it guarantees O(log n) search in worst case.",
          D: "Sorted Array - because binary search allows O(log n) search and insertions are rare."
        },
        answer: "D",
        why: "With rare insertions and very frequent searches, a Sorted Array gives \\(O(\\log n)\\) binary search with zero pointer overhead and superior cache locality (note B falsely claims Hash Table is O(1) in ALL cases — worst case is O(n))."
      },
      {
        id: "jun2026-q4",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 4,
        unit: 1,
        co: 1,
        bl: 1,
        topic: "Dynamic Memory Allocation",
        question: "What is the return type of malloc() or calloc().",
        diagramSvg: null,
        options: {
          A: "void *",
          B: "Pointer of allocated memory type",
          C: "void **",
          D: "int *"
        },
        answer: "A",
        why: "`malloc()` and `calloc()` return a generic `void *` pointer (or `NULL` on failure), which can be assigned/cast to any pointer type."
      },
      {
        id: "jun2026-q5",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 5,
        unit: 2,
        co: 2,
        bl: 2,
        topic: "Singly Linked List",
        question: "What is the time complexity of a program to reverse a linked list?",
        diagramSvg: null,
        options: {
          A: "\\(O(n)\\)",
          B: "\\(O(1)\\)",
          C: "\\(O(n^2)\\)",
          D: "None of the above"
        },
        answer: "A",
        why: "Iterative reversal using three pointers (`prev`, `curr`, `next`) traverses each of the \\(n\\) nodes once in \\(O(n)\\) time and \\(O(1)\\) space."
      },
      {
        id: "jun2026-q6",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 6,
        unit: 2,
        co: 2,
        bl: 2,
        topic: "Circular Linked List",
        question: "In a singly circular linked list with only a head pointer, which operation is least efficient?",
        diagramSvg: null,
        options: {
          A: "Insertion at the beginning",
          B: "Insertion at the end",
          C: "Deletion at the beginning",
          D: "Traversal of the list"
        },
        answer: "B",
        why: "Note: actually A, B, C, and D are all \\(O(n)\\) with only a head pointer (A, B, C all must traverse to the last node to update `tail->next`, and D visits all nodes). Wait: if comparing within standard syllabus MCQs, 'Insertion at the end' (or deletion at end) requires finding the tail in \\(O(n)\\) while keeping `head` unchanged — wait: B is commonly keyed as least efficient (no tail pointer, must walk entire list to reach end)."
      },
      {
        id: "jun2026-q7",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 7,
        unit: 2,
        co: 2,
        bl: 2,
        topic: "Doubly Linked List",
        question: "In a doubly linked list the number of pointers affected for an insertion operation will be.",
        diagramSvg: null,
        options: {
          A: "4",
          B: "0",
          C: "1",
          D: "Depends on the nodes of doubly linked list"
        },
        answer: "A",
        why: "Inserting a new node between two existing nodes in a doubly linked list updates 4 pointers (`new->prev`, `new->next`, `prevNode->next`, `nextNode->prev`)."
      },
      {
        id: "jun2026-q8",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 8,
        unit: 2,
        co: 2,
        bl: 2,
        topic: "Sparse Matrix",
        question: "A sparse matrix is efficiently represented using a linked list instead of a 2D array because",
        diagramSvg: null,
        options: {
          A: "Linked list consumes less memory for all cases",
          B: "Only non-zero elements need to be stored",
          C: "Linked list allows random access in O(1) time",
          D: "Array representation supports easier traversal"
        },
        answer: "B",
        why: "Since most entries in a sparse matrix are zero, storing only non-zero `(row, col, val)` nodes avoids allocating huge blocks of zeros."
      },
      {
        id: "jun2026-q9",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 9,
        unit: 3,
        co: 3,
        bl: 3,
        topic: "Stack Applications",
        question: "Which of the following applications necessarily requires a stack for correct execution?",
        diagramSvg: null,
        options: {
          A: "CPU job scheduling",
          B: "Function call management with recursion",
          C: "Disk I/O buffer management",
          D: "Printer job scheduling"
        },
        answer: "B",
        why: "Nested/recursive function calls must return in strict LIFO order, requiring a call Stack; A, C, and D use Queues."
      },
      {
        id: "jun2026-q10",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 10,
        unit: 3,
        co: 3,
        bl: 2,
        topic: "Stack Implementation (Array)",
        question: "In an array implementation of a stack, which condition best identifies stack overflow?",
        diagramSvg: null,
        options: {
          A: "top == -1",
          B: "top == 0",
          C: "top == MAXSIZE - 1",
          D: "top == MAXSIZE"
        },
        answer: "C",
        why: "With 0-based indexing `0 .. MAXSIZE - 1`, the stack is completely full (overflow on next push) when `top == MAXSIZE - 1`."
      },
      {
        id: "jun2026-q11",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 11,
        unit: 3,
        co: 3,
        bl: 2,
        topic: "Stack Operations",
        question: "If the initial stack contains [1, 2, 3] (where 1 is at the bottom and 3 is at the top), how will the stack look like after the following sequence of operations? Push(4), Pop(), Push(5), Push(6)",
        diagramSvg: null,
        options: {
          A: "[1, 2, 3, 5, 6]",
          B: "[1, 2, 5, 6]",
          C: "[1, 3, 5, 6]",
          D: "[1, 2, 6]"
        },
        answer: "A",
        why: "`[1,2,3]` -> Push(4): `[1,2,3,4]` -> Pop(): `[1,2,3]` -> Push(5): `[1,2,3,5]` -> Push(6): `[1,2,3,5,6]`."
      },
      {
        id: "jun2026-q12",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 12,
        unit: 3,
        co: 3,
        bl: 2,
        topic: "Circular Queue",
        question: "Consider a circular queue of size 5. Initially, front = rear = -1. The following operations are performed: Enqueue(1), Enqueue(2), Enqueue(3), Dequeue(), Enqueue(4), Enqueue(5), Dequeue(), Enqueue(6). What is the front and rear index after these operations?",
        diagramSvg: null,
        options: {
          A: "Front = 2, Rear = 0",
          B: "Front = 1, Rear = 4",
          C: "Front = 0, Rear = 3",
          D: "Front = 2, Rear = 4"
        },
        answer: "A",
        why: "Enq 1,2,3 -> `F=0, R=2`; Deq -> `F=1, R=2`; Enq 4,5 -> `F=1, R=4`; Deq -> `F=2, R=4`; Enq 6 -> `R=(4+1)%5=0`. Final: `Front = 2, Rear = 0`."
      },
      {
        id: "jun2026-q13",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 13,
        unit: 4,
        co: 4,
        bl: 2,
        topic: "Binary Tree Properties",
        question: "What is the maximum number of nodes in a binary tree of height 5 (root at level 1)?",
        diagramSvg: null,
        options: {
          A: "31",
          B: "32",
          C: "63",
          D: "64"
        },
        answer: "A",
        why: "With root at level 1, height 5 has levels 1..5: \\(1 + 2 + 4 + 8 + 16 = 2^5 - 1 = 31\\) nodes."
      },
      {
        id: "jun2026-q14",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 14,
        unit: 4,
        co: 4,
        bl: 2,
        topic: "AVL Tree Rotations",
        question: "Which of the following sequences will require a double rotation to balance an AVL tree?",
        diagramSvg: null,
        options: {
          A: "Inserting 10, 20, 30 into an empty tree",
          B: "Inserting 30, 20, 10 into an empty tree",
          C: "Inserting 30, 10, 20 into an empty tree",
          D: "Inserting 10, 30, 20 into an empty tree"
        },
        answer: "C",
        why: "Both `30, 10, 20` (LR imbalance) and `10, 30, 20` (RL imbalance) require a double rotation! `10,20,30` is RR (single Left) and `30,20,10` is LL (single Right). Both C and D are valid; C (LR) appears first."
      },
      {
        id: "jun2026-q15",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 15,
        unit: 4,
        co: 4,
        bl: 2,
        topic: "Hashing (Linear Probing)",
        question: "Consider a hash table of size 7 with hash function h(k) = k mod 7. Using linear probing, insert keys {10, 20, 30, 17}. What will be the final table content?",
        diagramSvg: null,
        options: {
          A: "[10, 17, 30, 20, -, -, -]",
          B: "[10, 20, 30, 17, -, -, -]",
          C: "[10, 17, -, 30, 20, -, -]",
          D: "[10, -, 30, 17, 20, -, -]"
        },
        answer: "A",
        why: "IMPORTANT EXAM TYPO: Exact 0-indexed linear probing for `10%7=3`, `20%7=6`, `30%7=2`, `17%7=3->4` gives `[-, -, 30, 10, 17, -, 20]`. All 4 printed options on the June 2026 paper misplace `10` at index 0; `(A)` is the closest setter key grouping colliding `10, 17` and placing `30` at index 2."
      },
      {
        id: "jun2026-q16",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 16,
        unit: 4,
        co: 4,
        bl: 1,
        topic: "Tree Reconstruction & Traversals",
        question: "Given the inorder traversal D B E A F C and preorder traversal A B D E C F, what is the postorder traversal of the tree?",
        diagramSvg: null,
        options: {
          A: "D E B F C A",
          B: "D B E F C A",
          C: "E D B F C A",
          D: "D E B C F A"
        },
        answer: "A",
        why: "Root from Preorder = `A`. Inorder splits into left `DBE` and right `FC`. Left root = `B` (`D` left, `E` right -> post `DEB`). Right root = `C` (`F` left -> post `FC`). Full postorder: `D E B F C A`."
      },
      {
        id: "jun2026-q17",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 17,
        unit: 5,
        co: 5,
        bl: 3,
        topic: "BFS Applications",
        question: "In a social network graph, where each user is a vertex and each friendship is an edge, which traversal technique would be most suitable to find the shortest path of friendship connections between two people?",
        diagramSvg: null,
        options: {
          A: "DFS",
          B: "BFS",
          C: "Topological Sort",
          D: "Kruskal's Algorithm"
        },
        answer: "B",
        why: "Degrees of separation in an unweighted friendship graph equal shortest unweighted path length, solved directly by BFS."
      },
      {
        id: "jun2026-q18",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 18,
        unit: 5,
        co: 5,
        bl: 3,
        topic: "Dijkstra's Algorithm",
        question: "In Google Maps, the algorithm used to find the shortest driving route (without negative weights) between two cities is most likely.",
        diagramSvg: null,
        options: {
          A: "BFS",
          B: "Dijkstra's Algorithm",
          C: "Kruskal's Algorithm",
          D: "Topological Sort"
        },
        answer: "B",
        why: "Non-negative weighted road distances require Dijkstra's single-source shortest path algorithm."
      },
      {
        id: "jun2026-q19",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 19,
        unit: 5,
        co: 5,
        bl: 2,
        topic: "DFS Edge Classification",
        question: "During DFS of a directed graph, if an edge (u -> v) is encountered such that v is an ancestor of u, the edge is classified as.",
        diagramSvg: null,
        options: {
          A: "Tree edge",
          B: "Back edge",
          C: "Forward edge",
          D: "Cross edge"
        },
        answer: "B",
        why: "In DFS edge classification, an edge `(u -> v)` pointing from a vertex `u` to an ancestor `v` (currently active on recursion stack) is a Back edge, indicating a cycle."
      },
      {
        id: "jun2026-q20",
        paperId: "jun2026",
        paperLabel: "June 2026",
        qNum: 20,
        unit: 5,
        co: 5,
        bl: 3,
        topic: "Minimum Spanning Tree (Prim / Kruskal)",
        question: "A telecom company wants to lay minimum cost cables to connect multiple cities without cycles. Which algorithm is best suited?",
        diagramSvg: null,
        options: {
          A: "Dijkstra's Algorithm",
          B: "Prim's Algorithm",
          C: "Kruskal's Algorithm",
          D: "Floyd-Warshall Algorithm"
        },
        answer: "B",
        why: "Connecting all cities with minimum total cable cost without cycles is the Minimum Spanning Tree (MST) problem — both Prim's (B) and Kruskal's (C) solve MST (Prim's appears first; Dijkstra & Floyd-Warshall solve shortest paths)."
      }
    ],
    partB: [
      {
        id: "jun2026-q21a",
        qNum: "21a",
        orGroup: "21",
        choiceLabel: "a",
        marks: 8,
        unit: 1,
        topic: "Structures & Dynamic Memory Allocation",
        question: "Write C functions to implement the inventory management system based on the following specifications by using dynamic memory allocation to manage product records efficiently. Define a structure named Product with fields for product ID, name, quantity, and price.\ni. Add a new product to the inventory.\nii. Update the quantity of an existing product.\niii. Calculate and display the total value of the inventory (sum of quantity * price for each product).",
        diagramSvg: null,
        outline: [
          "Define `struct Product { int id; char name[50]; int quantity; float price; };`.",
          "(i) `addProduct(struct Product **arr, int *n, ...)`: grow array using `realloc(*arr, (*n + 1) * sizeof(struct Product))` and assign fields.",
          "(ii) `updateQty(struct Product *arr, int n, int id, int newQty)`: linear search `id` and update `arr[i].quantity`.",
          "(iii) `totalValue(struct Product *arr, int n)`: sum `arr[i].quantity * arr[i].price` and print total; include `free(*arr)`."
        ],
        isNumerical: false
      },
      {
        id: "jun2026-q21b",
        qNum: "21b",
        orGroup: "21",
        choiceLabel: "b",
        marks: 8,
        unit: 1,
        topic: "Time & Space Complexity",
        question: "Describe the concept of time and space complexity analysis. Analyze the time and space complexity of the given algorithm.\ni = 1;\nsum = 0;\nwhile (i <= n) {\nj = 1;\nwhile (j <= n) {\nsum = sum + i;\nj = j+1;\n}\ni = i + 1;\n}",
        diagramSvg: null,
        outline: [
          "Define Time Complexity (operations as function of \\(n\\)) and Space Complexity (auxiliary memory beyond input).",
          "Trace loops: outer `i` runs `1..n` (\\(n\\) times, check `n+1`); inner `j` runs `1..n` for every `i` -> body executes \\(n \\times n = n^2\\) times.",
          "Total step count \\(T(n) = c_1 n^2 + c_2 n + c_3\\) -> Time Complexity = \\(\\Theta(n^2)\\); only scalar variables `i, j, sum, n` used -> Auxiliary Space = \\(O(1)\\). (Note: paper printed HTML entity `&lt;=` for `<=`.)"
        ],
        isNumerical: true
      },
      {
        id: "jun2026-q22a",
        qNum: "22a",
        orGroup: "22",
        choiceLabel: "a",
        marks: 8,
        unit: 3,
        topic: "Tower of Hanoi (Stacks / Recursion)",
        question: "You are developing a robotic arm system designed to automate the movement of disks in a manufacturing setup where components need to be stacked and rearranged efficiently. The robotic arm mimics the Tower of Hanoi puzzle to rearrange various sized components (disks) on three designated pegs (stacks). The objective is to move the disks from one peg to another while following specific rules: only one disk can be moved at a time, a disk can only be placed on top of a larger disk, and no disk can be placed on a peg that is not its designated target",
        diagramSvg: null,
        outline: [
          "Recursive Tower of Hanoi algorithm `TOH(n, src, aux, dest)`: if `n == 1`, move top disk from `src` to `dest`; else `TOH(n-1, src, dest, aux)`, move disk `n` `src -> dest`, `TOH(n-1, aux, src, dest)`.",
          "Show 3-disk move sequence (\\(2^3 - 1 = 7\\) moves) using explicit 3 stack pegs (`A, B, C`) enforcing LIFO & size constraint.",
          "State recurrence \\(T(n) = 2T(n-1) + 1 = O(2^n)\\), total moves \\(2^n - 1\\). (Note: printed CO=2 on paper despite Tower of Hanoi being Unit 3.)"
        ],
        isNumerical: false
      },
      {
        id: "jun2026-q22b",
        qNum: "22b",
        orGroup: "22",
        choiceLabel: "b",
        marks: 8,
        unit: 2,
        topic: "Doubly Linked List",
        question: "A music player supports next, previous, and delete operations on a playlist.\ni. Implement a doubly linked list for songs (title, artist, duration).\nii. Write functions to move forward/backward in the playlist and delete a song by title.\niii. Explain why a doubly linked list is preferred over a singly linked list for bidirectional traversal.",
        diagramSvg: null,
        outline: [
          "(i) `struct Song { char title[50], artist[50]; int duration; struct Song *prev, *next; };`.",
          "(ii) `nextSong()` moves `curr = curr->next` (if non-NULL); `prevSong()` moves `curr = curr->prev`; `deleteByTitle(title)` locates node and relinks `prev->next` & `next->prev` handling head/tail/current.",
          "(iii) Preferred over SLL because moving to previous song or deleting current song takes \\(O(1)\\) via `prev` pointer instead of \\(O(n)\\) full traversal from head."
        ],
        isNumerical: false
      },
      {
        id: "jun2026-q23a",
        qNum: "23a",
        orGroup: "23",
        choiceLabel: "a",
        marks: 8,
        unit: 3,
        topic: "Balancing Symbols (Stack)",
        question: "A compiler checks if an arithmetic expression entered by a user has correctly balanced brackets. Expressions may include nested parentheses, braces, and brackets.\ni. Suggest a strategy to verify matching pairs of opening and closing symbols.\nii. Explain how your approach handles nested and interleaved symbols efficiently.\niii. Analyze the time and space complexity of your method.",
        diagramSvg: null,
        outline: [
          "(i) Use a character Stack: push every opening bracket `(`, `{`, `[`; on encountering `)`, `}`, `]`, return false if stack empty or `pop()` does not match the corresponding opener.",
          "(ii) Nested brackets (`{[()]}`) push and pop in reverse LIFO order; interleaved invalid sequences (`([)]`) immediately fail when `)` sees `[` on stack top. After scan, stack must be empty.",
          "(iii) Time Complexity \\(O(n)\\) (single pass over \\(n\\) chars), Space Complexity \\(O(n)\\) worst case."
        ],
        isNumerical: false
      },
      {
        id: "jun2026-q23b",
        qNum: "23b",
        orGroup: "23",
        choiceLabel: "b",
        marks: 8,
        unit: 2,
        topic: "Linked List vs Arrays (Dynamic Records)",
        question: "An organization maintains dynamic employee records with frequent insertions, deletions, and searches. Records must be searchable by ID.\ni. Design a structure to store records efficiently.\nii. Explain why this structure is preferred over arrays.",
        diagramSvg: null,
        outline: [
          "(i) Design self-referential Linked List (or BST ordered by `empId` for \\(O(\\log n)\\) search): `struct Employee { int id; char name[50]; float salary; struct Employee *next; };` with `insert`, `deleteById`, `searchById`.",
          "(ii) Compare against fixed arrays: dynamic growth without resizing/reallocating contiguous blocks, \\(O(1)\\) pointer relinking on insert/delete instead of \\(O(n)\\) element shifts, no memory wasted on unused slots. (Note: printed CO=3 on paper.)"
        ],
        isNumerical: false
      },
      {
        id: "jun2026-q24a",
        qNum: "24a",
        orGroup: "24",
        choiceLabel: "a",
        marks: 8,
        unit: 4,
        topic: "Tree Representation & Traversals",
        question: "Directories contain files and subdirectories. Operations include searching, adding, and deleting files.\ni. Propose a method to represent directories and subdirectories efficiently.\nii. Explain how to traverse all files in a directory tree.",
        diagramSvg: null,
        outline: [
          "(i) Represent directory hierarchy as a General/N-ary Tree using First-Child / Next-Sibling binary representation (or node with `name, isDir, childrenList`) so arbitrary numbers of files/subfolders add/delete via pointer relinking.",
          "(ii) Traverse all files via Preorder DFS (visit directory -> recursively visit subfolders/files — standard for `ls -R` / tree display), Postorder DFS (for deleting directories/computing folder sizes), or Level-order BFS."
        ],
        isNumerical: false
      },
      {
        id: "jun2026-q24b",
        qNum: "24b",
        orGroup: "24",
        choiceLabel: "b",
        marks: 8,
        unit: 4,
        topic: "AVL Tree Rotations",
        question: "A database index needs to stay balanced despite frequent inserts and deletes.\ni. Explain rotations to maintain balance.\nii. Illustrate with insertion of multiple keys causing imbalance.",
        diagramSvg: null,
        outline: [
          "(i) Explain AVL Balance Factor `BF = h(L) - h(R)` in `{-1, 0, +1}` and all 4 rotation cases: LL (Right rotate), RR (Left rotate), LR (Left-then-Right), RL (Right-then-Left).",
          "(ii) Trace inserting e.g. `10, 20, 30` (RR -> Left rotate at 10), then `25, 22` (LR/RL double rotation) with before/after tree diagrams and updated balance factors."
        ],
        isNumerical: false
      },
      {
        id: "jun2026-q25a",
        qNum: "25a",
        orGroup: "25",
        choiceLabel: "a",
        marks: 8,
        unit: 5,
        topic: "Minimum Spanning Tree (Prim / Kruskal)",
        question: "A city wants to connect all major junctions with the minimum total road length.\ni. Suggest a method to select roads efficiently.\nii. Explain how your approach ensures minimum total cost.\niii. Discuss complexity for large networks.",
        diagramSvg: null,
        outline: [
          "(i) Model junctions as vertices and road lengths as edge weights; apply Kruskal's (sort edges + Union-Find) or Prim's (Min-Heap growing tree) MST algorithm.",
          "(ii) Greedy Cut Property: at every step selecting the minimum-weight edge crossing a cut without forming a cycle guarantees globally optimal total weight with \\(V - 1\\) edges.",
          "(iii) Complexity: Kruskal \\(O(E \\log E)\\); Prim with binary heap \\(O((V+E)\\log V)\\) vs \\(O(V^2)\\) matrix — heap/Kruskal scales cleanly for sparse large road networks."
        ],
        isNumerical: false
      },
      {
        id: "jun2026-q25b",
        qNum: "25b",
        orGroup: "25",
        choiceLabel: "b",
        marks: 8,
        unit: 5,
        topic: "Dijkstra's Shortest Path Algorithm",
        question: "A delivery company wants to find the shortest path from a warehouse to multiple customers. Road distances vary.\ni. Propose a method to compute shortest routes efficiently.\nii. Illustrate with a small weighted graph example.\niii. Discuss how your method handles dynamic traffic or distance changes.",
        diagramSvg: null,
        outline: [
          "(i) Dijkstra's Single-Source Shortest Path algorithm with Min-Heap priority queue from the warehouse source node (non-negative weights).",
          "(ii) Draw a 4- or 5-node weighted road network and show the relaxation table step by step.",
          "(iii) Dynamic traffic/weight changes: standard Dijkstra is static and must re-run (or update affected nodes via dynamic/incremental Dijkstra or A* heuristic) if edge weights increase/decrease dynamically; note Bellman-Ford only if negative weights occur."
        ],
        isNumerical: false
      }
    ],
    partC: [
      {
        id: "jun2026-q26",
        qNum: "26",
        orGroup: "26-27",
        marks: 15,
        unit: 1,
        topic: "Self-Referential Structures + Complexity + Array Comparison",
        question: "A university manages thousands of student records with frequent insertions, deletions, and searches by ID and GPA. Memory efficiency and fast query performance are critical.\n(a) Design a dynamic structure using pointers and self-referential structures.\n(b) Implement insert, delete, and search operations.\n(c) Analyze time-space complexity using Big O, Omega, and Theta.\n(d) Compare with array-based implementation.",
        diagramSvg: null,
        outline: [
          "(a) Self-referential `struct Student { int id; char name[40]; float gpa; struct Student *next; };` (or BST node `left, right` keyed by ID for \\(O(\\log n)\\) query) allocated via `malloc`.",
          "(b) Write clean C functions for `insert`, `deleteById` (unlink + `free`), and `search` (by ID / GPA range).",
          "(c) Asymptotic analysis: Search best \\(\\Omega(1)\\), average/worst \\(O(n)\\) (or \\(\\Theta(\\log n)\\) balanced BST); Insert at head \\(\\Theta(1)\\); Space \\(\\Theta(n)\\).",
          "(d) Comparison table vs Array (contiguous O(1) index access & binary search on sorted ID vs \\(O(n)\\) shift on insert/delete and fixed/realloc sizing)."
        ],
        isNumerical: false
      },
      {
        id: "jun2026-q27",
        qNum: "27",
        orGroup: "26-27",
        marks: 15,
        unit: 5,
        topic: "Integrated Graphs (Dijkstra + MST) + Trees + Hashing",
        question: "A logistics company manages warehouses and deliveries. Goals, shortest delivery paths, minimum-cost connections, and fast inventory lookup. Suggest graph algorithms for shortest paths and minimum spanning trees. Propose tree structures for organizing warehouse data. Design hashing methods with collision resolution for inventory. Analyze efficiency and scalability.",
        diagramSvg: null,
        outline: [
          "1. Shortest Delivery Paths (Unit 5): Dijkstra's algorithm with Min-Heap \\(O((V+E)\\log V)\\) for single-source non-negative routes (BFS if unweighted).",
          "2. Minimum-Cost Warehouse Connections (Unit 5): Prim's \\(O((V+E)\\log V)\\) or Kruskal's \\(O(E\\log E)\\) MST to connect warehouses with \\(V-1\\) edges at lowest cost.",
          "3. Warehouse Data Trees (Unit 4): Balanced BST / AVL Tree \\(O(\\log n)\\) for in-memory sorted range queries; B-Tree / B+ Tree for disk-backed large-scale warehouse catalogs.",
          "4. Inventory Hashing (Unit 4): Hash table `h(sku) = sku mod m` (prime `m`) with Separate Chaining or Double Hashing + Dynamic Rehashing at load factor \\(\\alpha > 0.75\\) for \\(O(1)\\) average SKU lookup.",
          "5. Scalability table comparing time/space across all four components."
        ],
        isNumerical: false
      }
    ]
  }
];

window.DSA_IMPORTANT_TOPICS = {
  unit1: [
    { topic: "Structure declaration, initialisation and accessing with example", marks: "12m", veryImportant: false },
    { topic: "Structure declaration using pointers with example", marks: "8m", veryImportant: false },
    { topic: "Dynamic memory allocation (all three functions) with example", marks: "12m", veryImportant: false },
    { topic: "Self-referential structures with example", marks: "8m", veryImportant: false },
    { topic: "Classification of data Structures (Types and syntax)", marks: "8m", veryImportant: false },
    { topic: "Abstract Data Type", marks: "8m", veryImportant: false },
    { topic: "Time and space complexity", marks: "12m", veryImportant: true }
  ],
  unit2: [
    { topic: "Array implementation of list and their operations: Traversing, Insertion and Deletion (algorithm and syntax) (either of two operations - 8m, all operations - 12m)", marks: "8m / 12m", veryImportant: false },
    { topic: "Linked list's implementation and their operations: Insertion, Deletion and Search (Algorithm and syntax)", marks: "12m", veryImportant: false },
    { topic: "Double linked list and their operations (Insertion and Deletion)", marks: "8m", veryImportant: false },
    { topic: "Josephus Problem", marks: "8m", veryImportant: false },
    { topic: "Polynomial and Arithmetic operations on it, write algorithm and example program", marks: "12m", veryImportant: true },
    { topic: "Sparse Matrix", marks: "8m", veryImportant: false }
  ],
  unit3: [
    { topic: "Stack and its operations with example", marks: "8m", veryImportant: false },
    { topic: "Stack implementation using array with example", marks: "8m", veryImportant: false },
    { topic: "Stack implementation using linked list with example", marks: "8m", veryImportant: false },
    { topic: "Infix to postfix conversion", marks: "12m", veryImportant: true },
    { topic: "Postfix evaluation and balancing symbols", marks: "4m or 8m", veryImportant: false },
    { topic: "Recursion and its example", marks: "8m", veryImportant: false },
    { topic: "Tower of Hanoi", marks: "8m", veryImportant: true },
    { topic: "Queue implementation using linked list", marks: "8m", veryImportant: false },
    { topic: "Priority Queue with example", marks: "8m", veryImportant: false }
  ],
  unit4: [
    { topic: "Binary Tree traversal (three types, inorder, preorder and postorder)", marks: "12m", veryImportant: false },
    { topic: "Binary Search Trees and its operations", marks: "12m", veryImportant: false },
    { topic: "AVL tree", marks: "8m", veryImportant: false },
    { topic: "Hash functions", marks: "8m", veryImportant: false },
    { topic: "Collision Handling", marks: "8m", veryImportant: false }
  ],
  unit5: [
    { topic: "BFS", marks: "8m", veryImportant: false },
    { topic: "DFS", marks: "8m", veryImportant: false },
    { topic: "Prim's algorithm", marks: "8m", veryImportant: false },
    { topic: "Kruskal's algorithm", marks: "8m", veryImportant: false },
    { topic: "Dijkstra's algorithm (diagram, cost and steps)", marks: "12m", veryImportant: true }
  ]
};
