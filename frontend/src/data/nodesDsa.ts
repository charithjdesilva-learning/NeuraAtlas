import { KnowledgeEdge, KnowledgeNode } from '../types/knowledge';

/**
 * ATLAS 7: DATA STRUCTURES & ALGORITHMS (DSA)
 * Complete bottom-up foundation from Big-O & RAM memory layout to Sorting,
 * Balanced Trees, Heaps, Tries, Graph Traversal, Dijkstra/A*, Dynamic Programming,
 * and Greedy/Union-Find — plus verified bridges into AI, GPU Silicon, NLP & XR!
 */
export const DSA_NODES: KnowledgeNode[] = [
  {
    id: 'dsa-big-o-complexity',
    label: 'Big-O & Asymptotic Complexity',
    shortLabel: 'Big-O Complexity',
    category: 'field',
    domains: ['dsa', 'foundations'],
    atlases: ['dsa-core'],
    isDsaStarter: true,
    year: 1965,
    tagline: 'How runtime and memory scale as input size n grows from 10 to 1,000,000,000.',
    puzzleTier: 0,
    prerequisites: [],
    beginnerSummary:
      'Two programs can solve the exact same problem, yet one finishes in 1 millisecond while the other takes 100 years on a million users. Big-O notation measures how fast operations grow as input size n increases—ignoring hardware quirks so you can immediately compare O(1) instant lookup, O(log n) halving, O(n) linear scan, O(n log n) smart sorting, and O(n²) pairwise explosion.',
    analogy:
      'Looking up a word in an alphabetical dictionary by opening to the middle each time takes ~20 flips even for 1,000,000 words — O(log n). Checking every page from page 1 takes up to 1,000,000 flips — O(n).',
    whyItExists:
      'Faster CPUs cannot rescue a bad algorithm: doubling hardware speed barely dents O(2ⁿ) or O(n²) blowups, while switching to an O(n log n) or O(log n) algorithm wins by 100,000×.',
    realWorldExample:
      'Why Standard Transformer Self-Attention hits an O(N²) context wall on long books—and why FlashAttention, Hash Tables, and B-Trees are engineered around Big-O and cache-friendly scaling.',
    technicalSummary:
      'Asymptotic upper bound f(n) = O(g(n)) iff ∃ c > 0, n₀ such that 0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀. Complemented by Θ(g(n)) tight bounds, Ω(g(n)) lower bounds, amortized analysis (e.g., dynamic array doubling), and space complexity.',
    technical: {
      formula: 'O(1) < O(\\log n) < O(n) < O(n \\log n) < O(n^2) < O(2^n)',
      formulaCaption: 'Fundamental hierarchy of asymptotic time complexity classes',
      complexity: 'Master Theorem: T(n) = aT(n/b) + f(n)',
      pseudocode: `// O(1): direct index access -> arr[i]
// O(log n): halve problem every step -> binarySearch(arr, target)
// O(n): single linear pass -> for x in arr: sum += x
// O(n^2): nested pair comparison -> for i: for j: compare(i, j)`,
      keyProperties: [
        'Drops constant factors and lower-order terms (3n² + 50n + 9 = O(n²))',
        'Separates algorithmic scalability from CPU clock speed',
        'Amortized analysis explains why occasional O(n) resizes still average O(1)',
      ],
      limitations: [
        'Hides constant factors & CPU cache locality that matter strongly for small n',
        'Worst-case Big-O can be pessimistic compared to randomized expected time (e.g., Quicksort)',
      ],
    },
    history: [
      { year: 1894, title: 'Bachmann & Landau O-Notation', detail: 'Introduced asymptotic notation in number theory.' },
      { year: 1965, title: 'Hartmanis & Stearns', detail: 'Founded formal computational time complexity classes.' },
      { year: 1976, title: 'Donald Knuth Standardizes Big-O, Ω, Θ', detail: 'Cemented precise complexity language in Computer Science.' },
    ],
    quiz: {
      prompt: 'An input grows 1,000× larger (from n = 1,000 to n = 1,000,000). Roughly how much slower does an O(n²) algorithm become?',
      options: [
        '1,000× slower',
        '1,000,000× slower (one million times!)',
        '10× slower',
        'It stays constant time O(1)',
      ],
      correctIndex: 1,
      explanation: 'In O(n²), multiplying n by 1,000 multiplies work by 1,000² = 1,000,000×!',
    },
    learningObjectives: [
      'Rank the 6 core Big-O growth curves intuitively',
      'Distinguish time complexity, space complexity, and amortized cost',
    ],
    references: [
      { label: 'CLRS — Introduction to Algorithms (MIT Press)', url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/' },
    ],
  },

  {
    id: 'dsa-arrays-linked-lists',
    label: 'Arrays, RAM Layout & Linked Lists',
    shortLabel: 'Arrays & Lists',
    category: 'concept',
    domains: ['dsa', 'foundations'],
    atlases: ['dsa-core'],
    isDsaStarter: true,
    year: 1955,
    tagline: 'Contiguous cache-friendly memory blocks vs. pointer-chained nodes.',
    puzzleTier: 0,
    prerequisites: ['dsa-big-o-complexity'],
    beginnerSummary:
      'Every data structure ultimately lives inside flat RAM addresses. An Array packs items side-by-side in one contiguous shelf so jumping to element #5,000 is instant O(1) math (base + 5000×size) and CPUs prefetch neighbors into ultra-fast L1 cache. A Linked List scatters items anywhere in memory connected by "next" pointers—making middle insertions O(1) once positioned, at the cost of O(n) traversal and cache misses.',
    analogy:
      'An Array is a row of numbered theater seats—you walk straight to Seat 42 instantly. A Linked List is a scavenger hunt where each clue tells you where to find the next person.',
    whyItExists:
      'Choosing contiguous arrays vs. dynamic pointer structures defines memory speed across operating systems, databases, game engines, and GPU tensor buffers.',
    realWorldExample:
      'PyTorch/NumPy Tensors and GPU VRAM matrices are strictly contiguous N-dimensional arrays so SIMD & CUDA threads stream entire cache lines without pointer-chasing.',
    technicalSummary:
      'Static/Dynamic Arrays (std::vector, ArrayList) offer O(1) random access and amortized O(1) append via 2× geometric growth, with O(n) mid-array shifts. Singly/Doubly Linked Lists offer O(1) splice/unlink with known node pointer (powering LRU caches with Hash Maps), but O(n) lookup and pointer overhead.',
    technical: {
      formula: '\\text{addr}(A[i]) = \\text{base} + i \\cdot \\text{sizeof}(T)',
      formulaCaption: 'O(1) direct random-access address arithmetic in a contiguous array',
      complexity: 'Array access O(1), insert mid O(n) · List splice O(1), access O(n)',
      pseudocode: `// Dynamic Array append (Amortized O(1)):
if len == capacity:
    allocate newBuf[capacity * 2]
    copy old elements -> newBuf
buf[len++] = value`,
      keyProperties: [
        'Contiguous arrays dominate real CPU/GPU performance via spatial cache locality',
        'Geometric 2× resizing keeps total copy work ≤ 2n → O(1) amortized push',
        'Doubly linked lists + Hash Map = classic O(1) LRU Cache',
      ],
      limitations: [
        'Array middle insertion/deletion shifts O(n) elements',
        'Linked lists suffer severe CPU cache misses and extra pointer memory per node',
      ],
    },
    history: [
      { year: 1955, title: 'IPL Linked Lists (Newell, Shaw & Simon)', detail: 'Invented linked lists at RAND for early AI symbolic processing.' },
      { year: 1970, title: 'CPU Cache Hierarchies', detail: 'Made contiguous array locality dramatically faster than pointer chasing.' },
    ],
    quiz: {
      prompt: 'Why do arrays often iterate 5×–20× faster than linked lists in modern CPUs even though both are O(n)?',
      options: [
        'Linked lists cannot store integers',
        'Contiguous array elements load together into CPU L1/L2 cache lines (spatial locality)',
        'Arrays skip half the elements during loops',
        'Linked lists run in O(n²) to iterate',
      ],
      correctIndex: 1,
      explanation: 'Contiguous memory lets the CPU prefetcher load entire 64-byte cache lines at once, avoiding slow RAM stalls on scattered pointers.',
    },
    learningObjectives: [
      'Contrast O(1) array indexing and cache locality against O(1) linked-list splicing',
      'Explain why dynamic array doubling achieves amortized O(1) append',
    ],
  },

  {
    id: 'dsa-stacks-queues',
    label: 'Stacks, Queues & Monotonic Deques',
    shortLabel: 'Stacks & Queues',
    category: 'concept',
    domains: ['dsa'],
    atlases: ['dsa-core'],
    isDsaStarter: true,
    year: 1957,
    tagline: 'Ordered discipline: Last-In First-Out (LIFO) vs. First-In First-Out (FIFO).',
    puzzleTier: 1,
    prerequisites: ['dsa-arrays-linked-lists'],
    beginnerSummary:
      'Sometimes restricting HOW you add and remove data makes software cleaner and blazingly fast. A Stack (LIFO—like a stack of dinner plates) pushes and pops from the top in O(1): it powers your browser Back button, Undo/Redo, recursion call stacks, and Depth-First Search (DFS). A Queue (FIFO—like a coffee-shop line) serves items in arrival order in O(1): it powers OS task schedulers, network buffers, and Breadth-First Search (BFS).',
    analogy:
      'Stack = spring-loaded tray stack (last tray placed on top is first taken). Queue = ticket line at a cinema (first person in line gets served first).',
    whyItExists:
      'Constraining access to the ends guarantees O(1) push/pop while naturally modeling nested recursion (Stack) and fair level-by-level exploration (Queue).',
    realWorldExample:
      'Every function call in C/Python/JavaScript pushes a stack frame onto the CPU call stack; sliding-window max problems use Monotonic Deques to drop O(n·k) down to O(n)!',
    technicalSummary:
      'Stacks support push/pop/peek in O(1) via dynamic array or linked list. Queues use circular ring buffers or linked head/tail pointers for O(1) enqueue/dequeue. Monotonic stacks/deques maintain sorted invariants to solve Next Greater Element and Sliding Window Maximum in linear O(n) time.',
    technical: {
      formula: '\\text{Push, Pop, Enqueue, Dequeue} = O(1)',
      formulaCaption: 'Constant-time endpoint operations with circular buffers or linked lists',
      complexity: 'Time: O(1) per operation · Space: O(n)',
      pseudocode: `// Monotonic Stack — Next Greater Element in O(n):
for i, val in enumerate(nums):
    while stack and nums[stack[-1]] < val:
        ans[stack.pop()] = val
    stack.append(i)`,
      keyProperties: [
        'Stacks turn recursion into explicit iterative loops (and power DFS)',
        'Queues guarantee shortest hop-count order in unweighted BFS',
        'Each element enters and leaves a Monotonic Stack at most once → O(n) total',
      ],
      limitations: [
        'No O(1) random lookup by value or arbitrary middle removal',
      ],
    },
    history: [
      { year: 1957, title: 'Bauer & Samelson Stack', detail: 'Patented the LIFO stack for arithmetic expression evaluation.' },
    ],
    quiz: {
      prompt: 'Swapping a Queue for a Stack inside graph traversal transforms which algorithm into which?',
      options: [
        'Quicksort into Merge Sort',
        'Breadth-First Search (BFS) into Depth-First Search (DFS)',
        'Binary Search into Hashing',
        'Dijkstra into Dynamic Programming',
      ],
      correctIndex: 1,
      explanation: 'FIFO Queue explores wave-by-wave (BFS); LIFO Stack dives straight down one branch before backtracking (DFS)!',
    },
  },

  {
    id: 'dsa-hash-tables',
    label: 'Hash Tables & Hashing',
    shortLabel: 'Hash Tables',
    category: 'concept',
    domains: ['dsa'],
    atlases: ['dsa-core'],
    isDsaStarter: true,
    year: 1953,
    tagline: 'Instant O(1) average key-value lookup via deterministic hash functions.',
    puzzleTier: 1,
    prerequisites: ['dsa-arrays-linked-lists'],
    beginnerSummary:
      'Imagine finding anyone’s phone number among 10 million contacts in ONE single step without searching! A Hash Table runs a fast math formula—a Hash Function—on a key (like "transformer") to compute an exact array bucket index. When two different keys land on the same bucket (a collision), the table resolves it cleanly via Separate Chaining (a mini-list in that bucket) or Open Addressing (probing the next free slot).',
    analogy:
      'Instead of flipping through a 10,000-page locker ledger, a magic stamp reads your name and instantly prints "Locker #418" — walk straight there in O(1)!',
    whyItExists:
      'Turns slow O(n) nested search loops into blazing O(1) lookups—powering Python dicts, JS Maps, database hash joins, caches, and search-engine inverted indexes.',
    realWorldExample:
      'Every BM25 keyword search index, LLM tokenizer lookup table, Redis cache, and Git object store (SHA hash → blob) relies on hashing.',
    technicalSummary:
      'Maps keys from universe U into m buckets via h(k) mod m. Keeping load factor α = n/m ≤ 0.75 via dynamic rehashing ensures O(1) expected insert/lookup/delete. Collision schemes include separate chaining, linear/quadratic probing, Robin Hood hashing, and SwissTable SIMD probing.',
    technical: {
      formula: '\\text{bucket} = h(k) \\bmod m, \\quad \\alpha = \\frac{n}{m} \\le 0.75 \\implies O(1)\\text{ expected}',
      formulaCaption: 'Hash bucket mapping and load-factor condition for O(1) expected time',
      complexity: 'Expected: O(1) lookup/insert/delete · Worst-case (all collide): O(n)',
      pseudocode: `// Classic Two-Sum in O(n) instead of O(n^2) using a Hash Map:
seen = {}
for i, x in enumerate(nums):
    if (target - x) in seen:
        return [seen[target - x], i]
    seen[x] = i`,
      keyProperties: [
        'O(1) expected insert, delete, and membership testing',
        'Rehashing to 2m buckets when load factor α exceeds ~0.75 keeps collisions tiny',
        'Randomized hash seeds (SipHash) block adversarial hash-flooding attacks',
      ],
      limitations: [
        'Does NOT maintain sorted key order (use a Balanced BST / B-Tree for range queries)',
        'Worst-case O(n) if a poor hash function piles keys into one bucket',
      ],
    },
    history: [
      { year: 1953, title: 'Hans Peter Luhn (IBM)', detail: 'First documented hash table with chaining in an internal IBM memo.' },
      { year: 1954, title: 'Gene Amdahl Open Addressing', detail: 'Pioneered linear probing for IBM 701 assembly.' },
    ],
    quiz: {
      prompt: 'When should you choose a Balanced BST (or B-Tree) OVER a Hash Table?',
      options: [
        'When you only need exact-key lookup by ID',
        'When you need sorted order, min/max, or range queries like "all prices between $10 and $50"',
        'When keys are strings',
        'Hash Tables are always strictly better for every task',
      ],
      correctIndex: 1,
      explanation: 'Hash Tables scramble key order for O(1) exact lookup; Balanced Trees keep keys sorted so range scans and predecessor/successor queries run cleanly in O(log n + k).',
    },
  },

  {
    id: 'dsa-binary-search-divide',
    label: 'Binary Search & Divide-and-Conquer',
    shortLabel: 'Binary Search',
    category: 'algorithm',
    domains: ['dsa'],
    atlases: ['dsa-core'],
    isDsaStarter: true,
    year: 1946,
    tagline: 'Eliminate half the universe every single step — 1 billion items in just 30 checks.',
    puzzleTier: 1,
    prerequisites: ['dsa-big-o-complexity', 'dsa-arrays-linked-lists'],
    beginnerSummary:
      'Whenever data is sorted—or whenever an answer satisfies a monotonic "false, false, false, TRUE, true, true" boundary—you never need to scan every element! Binary Search inspects the exact midpoint: too small? Throw away the entire left half. Too big? Throw away the entire right half. Halving 1,000,000,000 items takes at most 30 steps (log₂ 10⁹ ≈ 30)!',
    analogy:
      'Guessing a secret number between 1 and 1,000: ask "Is it > 500?" Every single yes/no answer cuts the remaining possibilities clean in half — guaranteed win in ≤ 10 guesses.',
    whyItExists:
      'Divide-and-Conquer is one of the most powerful problem-solving paradigms in CS: break a huge problem into smaller independent halves, solve recursively, and combine—yielding O(log n) search, O(n log n) sorting, and O(n log n) FFT!',
    realWorldExample:
      'Git bisect finds the exact bug-introducing commit across 10,000 commits in just 14 tests; database index lookups and "binary search on the answer" optimization problems use it everywhere.',
    technicalSummary:
      'Binary search maintains loop invariant lo ≤ target ≤ hi and computes mid = lo + ⌊(hi − lo)/2⌋ (preventing integer overflow) in O(log n) time and O(1) space. Generalizes to continuous bisection and Divide-and-Conquer recurrences T(n) = aT(n/b) + f(n).',
    technical: {
      formula: 'T(n) = T(n/2) + O(1) \\implies T(n) = O(\\log_2 n)',
      formulaCaption: 'Halving the search space each iteration yields logarithmic time',
      complexity: 'Time: O(log n) · Space: O(1) iterative',
      pseudocode: `lo, hi = 0, len(arr) - 1
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if arr[mid] == target: return mid
    elif arr[mid] < target: lo = mid + 1
    else: hi = mid - 1
return -1`,
      keyProperties: [
        'Works on any monotonic predicate f(x) ∈ {False*, True*}, not just arrays!',
        'mid = lo + (hi - lo) // 2 avoids 32-bit signed integer overflow',
        'Same divide-and-conquer insight powers Merge Sort, Quicksort, and Cooley–Tukey FFT',
      ],
      limitations: [
        'Requires sorted input or a monotonic decision boundary',
        'Off-by-one boundary bugs require crisp loop invariants',
      ],
    },
    history: [
      { year: 1946, title: 'John Mauchly Lecture', detail: 'First published description of Binary Search at the Moore School.' },
      { year: 1962, title: 'First Fully Bug-Free Implementation', detail: 'Took 16 years after publication for the first bug-free general-length version!' },
    ],
    quiz: {
      prompt: 'At most how many comparisons does Binary Search need to search a sorted array of 1,024 elements?',
      options: ['512 comparisons', '10–11 comparisons (log₂ 1024 = 10)', '100 comparisons', '1,024 comparisons'],
      correctIndex: 1,
      explanation: '2¹⁰ = 1,024, so halving the search interval takes at most 10–11 checks!',
    },
  },

  {
    id: 'dsa-sorting-algorithms',
    label: 'Sorting: Merge Sort, Quicksort & Timsort',
    shortLabel: 'Sorting (Merge / Quick)',
    category: 'algorithm',
    domains: ['dsa'],
    atlases: ['dsa-core'],
    isDsaStarter: true,
    year: 1945,
    tagline: 'Organizing chaos in O(n log n) — with live step-by-step algorithm race lab!',
    puzzleTier: 2,
    prerequisites: ['dsa-binary-search-divide'],
    interactiveLab: 'dsa-sorting-lab',
    beginnerSummary:
      'Simple sorts like Bubble or Insertion Sort compare neighbors repeatedly—taking O(n²) steps (1 trillion ops for 1 million items!). Merge Sort splits the array in half recursively and zips sorted halves together in guaranteed O(n log n). Quicksort picks a pivot and partitions smaller items left and larger items right in-place with blazing cache speed. Python and Java use Timsort—a clever hybrid combining Merge Sort and Insertion Sort for real-world data!',
    analogy:
      'Merge Sort: deal a shuffled deck to two friends to sort separately, then smoothly zip their two sorted stacks together. Quicksort: toss all cards lower than 7 into the left pile and higher than 7 into the right pile, then repeat on each pile.',
    whyItExists:
      'Sorting unlocks O(log n) binary search, deduplication, database merge joins, greedy scheduling, and Kruskal’s MST—and information theory proves Ω(n log n) is the mathematical speed limit for comparison sorting!',
    realWorldExample:
      'Every SQL ORDER BY, Python list.sort() (Timsort), C++ std::sort (Introsort), and GPU Radix Sort inside 3D Gaussian Splatting relies on optimal sorting.',
    technicalSummary:
      'Comparison sorting has a decision-tree lower bound of log₂(n!) = Ω(n log n). Merge Sort guarantees O(n log n) worst-case and stability using O(n) extra space. Randomized Quicksort achieves O(n log n) expected time in-place with superior cache locality. Non-comparison sorts (Counting/Radix Sort) reach O(n·k) for bounded integer keys.',
    technical: {
      formula: '\\log_2(n!) = \\Theta(n \\log n) \\quad \\text{(Comparison Sort Lower Bound)}',
      formulaCaption: 'Any comparison-based sort requires Ω(n log n) comparisons in the worst case',
      complexity: 'Merge/Timsort: O(n log n) worst · Quicksort: O(n log n) avg · Radix: O(d·n)',
      pseudocode: `// Merge Sort — Guaranteed O(n log n), Stable:
def mergeSort(arr):
    if len(arr) <= 1: return arr
    mid = len(arr) // 2
    L, R = mergeSort(arr[:mid]), mergeSort(arr[mid:])
    return mergeSorted(L, R)`,
      keyProperties: [
        'Merge Sort & Timsort are stable (preserve equal-key order) and O(n log n) worst-case',
        'Quicksort / Introsort runs in-place with tiny constant factors and L1 cache warmth',
        'Radix Sort breaks O(n log n) on integers/floats by bucketing digits/bits directly',
      ],
      limitations: [
        'Naive Quicksort with bad pivots degrades to O(n²) (fixed by random pivot or Introsort fallback)',
        'Standard Merge Sort allocates O(n) auxiliary memory',
      ],
    },
    history: [
      { year: 1945, title: 'John von Neumann Invents Merge Sort', detail: 'Written for the EDVAC computer — one of the very first algorithms ever coded.' },
      { year: 1960, title: 'Tony Hoare Invents Quicksort', detail: 'Created in-place divide-and-conquer partitioning for machine translation.' },
      { year: 2002, title: 'Tim Peters Designs Timsort', detail: 'Exploits existing sorted runs in real-world data; adopted by Python & Java.' },
    ],
    quiz: {
      prompt: 'Why is O(n log n) the fastest possible worst-case guarantee for ANY general comparison-based sort?',
      options: [
        'Because computers only have 2 CPU cores',
        'Distinguishing all n! permutations requires a binary decision tree of height at least log₂(n!) = Ω(n log n)',
        'Because arrays cannot be split more than twice',
        'Actually Bubble Sort is O(n) in the worst case',
      ],
      correctIndex: 1,
      explanation: 'Each comparison yields at most 1 bit of information, and identifying the exact sorted order among n! permutations takes at least log₂(n!) ≈ n log₂ n bits.',
    },
  },

  {
    id: 'dsa-trees-bst-heaps',
    label: 'Trees, Balanced BSTs, B-Trees & Heaps',
    shortLabel: 'Trees, B-Trees & Heaps',
    category: 'concept',
    domains: ['dsa'],
    atlases: ['dsa-core'],
    isDsaStarter: true,
    year: 1962,
    tagline: 'Hierarchical logarithmic engines: sorted trees, database B+ Trees, and O(log n) priority heaps.',
    puzzleTier: 2,
    prerequisites: ['dsa-binary-search-divide', 'dsa-stacks-queues'],
    beginnerSummary:
      'A Tree arranges data into branching parent–child hierarchies. A Binary Search Tree (BST) keeps smaller items left and larger items right—and self-balancing trees (AVL, Red-Black) gently rotate branches so the tree never tilts into a slow stick, guaranteeing O(log n) search, insert, and sorted range scans! Databases widen each node into hundreds of keys (B+ Trees) to slash disk reads, while a Binary Heap floats the highest-priority item to the root in O(1) peek / O(log n) pop.',
    analogy:
      'A Balanced BST is a tidy tournament bracket where every question skips half the remaining contestants; a Min-Heap is an ER triage board where the single most urgent patient is ALWAYS pinned at the very top.',
    whyItExists:
      'Combines dynamic insertion/deletion with O(log n) sorted queries (BST/B-Tree) or instant minimum/maximum extraction (Heap)—the backbone of databases, filesystems, schedulers, and Dijkstra’s algorithm.',
    realWorldExample:
      'PostgreSQL, MySQL, and SQLite store indexes in B+ Trees; Linux’s CPU scheduler uses a Red-Black Tree; Decision Trees, Random Forests, and 3D VR BVH ray tracers all branch via trees.',
    technicalSummary:
      'Self-balancing BSTs (AVL, Red-Black) maintain height h = O(log n) via O(1) tree rotations. B/B+ Trees maximize branching factor B to match disk/SSD pages (height ≤ 4 for billions of rows). Binary Heaps pack a complete binary tree into a flat array (children at 2i+1, 2i+2) supporting O(n) heapify and O(log n) push/pop.',
    technical: {
      formula: 'h \\le 2 \\log_2(n + 1) \\quad \\text{(Red-Black)} \\qquad \\text{parent}(i) = \\lfloor (i-1)/2 \\rfloor \\text{ (Heap)}',
      formulaCaption: 'Logarithmic tree height guarantee and zero-pointer array heap indexing',
      complexity: 'Balanced BST: O(log n) search/insert/delete · Heap: O(1) peek, O(log n) push/pop',
      pseudocode: `// Min-Heap Sift-Up in a flat array (O(log n)):
idx = len(heap) - 1
while idx > 0 and heap[(idx - 1) // 2] > heap[idx]:
    swap(heap[idx], heap[(idx - 1) // 2])
    idx = (idx - 1) // 2`,
      keyProperties: [
        'In-order DFS of a BST yields elements in perfectly sorted order',
        'B+ Trees keep leaves linked for lightning-fast SQL range scans',
        'Binary Heaps need zero pointer allocations—stored cleanly inside a contiguous array!',
      ],
      limitations: [
        'Unbalanced BSTs degrade to O(n) on already-sorted insertions',
        'Heaps only expose the top min/max in O(1), not arbitrary searches',
      ],
    },
    history: [
      { year: 1962, title: 'AVL Tree (Adelson-Velsky & Landis)', detail: 'First self-balancing binary search tree using height rotations.' },
      { year: 1964, title: 'J. W. J. Williams Invents Binary Heap', detail: 'Created Heapsort and array-backed priority queues.' },
      { year: 1970, title: 'Bayer & McCreight B-Tree', detail: 'Revolutionized disk-backed database indexing.' },
    ],
    quiz: {
      prompt: 'Which data structure lets you continuously stream 10 million numbers and always pop the current smallest number in O(log n)?',
      options: ['Unsorted Array', 'Stack', 'Min-Heap (Priority Queue)', 'Hash Table'],
      correctIndex: 2,
      explanation: 'A Min-Heap keeps the minimum right at index 0 (O(1) peek) and restores the heap property in O(log n) on every push or pop!',
    },
  },

  {
    id: 'dsa-tries-strings',
    label: 'Tries, Prefix Trees & String Matching',
    shortLabel: 'Tries & Strings',
    category: 'concept',
    domains: ['dsa', 'nlp'],
    atlases: ['dsa-core'],
    isDsaStarter: true,
    year: 1959,
    tagline: 'Character-by-character prefix trees powering autocomplete, IP routing, and AI tokenizers.',
    puzzleTier: 2,
    prerequisites: ['dsa-trees-bst-heaps', 'dsa-hash-tables'],
    beginnerSummary:
      'When you type "trans" into a search bar, how does it instantly suggest "transformer", "translate", and "transit" out of millions of words? A Trie (Prefix Tree) shares common starting letters along the exact same branch! Walking 5 steps t→r→a→n→s lands directly on every word starting with "trans" in O(L) time (where L is word length)—completely independent of whether the dictionary has 1,000 or 10,000,000 words!',
    analogy:
      'A Trie is a family tree of spelling: every word starting with "neu" shares the exact same n→e→u hallway before branching into "ral", "ron", and "tral".',
    whyItExists:
      'Hash Tables cannot answer prefix queries ("find all words starting with pre-"). Tries answer prefix lookups, longest-prefix matches, and spellchecking in time proportional only to query length L.',
    realWorldExample:
      'Search autocomplete, internet router IP longest-prefix lookup (Radix Tries), and LLM BPE/WordPiece subword tokenizers all use Tries; KMP & Rabin-Karp scan giant text files in linear O(n + m) time.',
    technicalSummary:
      'A Trie stores strings over alphabet Σ with O(L) insert/search/prefix queries. Compressed Radix Trees (Patricia Tries) merge single-child chains to save memory. KMP (Knuth–Morris–Pratt) precomputes a failure prefix table for guaranteed O(n + m) substring matching without backtracking.',
    technical: {
      formula: '\\text{Trie Lookup}(w) = O(|w|) \\quad \\text{(independent of dictionary size } N\\text{!)}',
      formulaCaption: 'Prefix lookup depends only on query length |w|, not total stored words N',
      complexity: 'Trie: O(L) time · KMP String Match: O(n + m) worst-case',
      pseudocode: `node = root
for ch in prefix:
    if ch not in node.children: return []
    node = node.children[ch]
return collectWords(node)  # all autocomplete matches!`,
      keyProperties: [
        'O(L) prefix search independent of total dictionary size N',
        'No hash collisions and naturally yields lexicographically sorted completions',
        'Radix / Compressed Tries slash pointer memory for sparse keys',
      ],
      limitations: [
        'Uncompressed tries can use significant RAM for wide Unicode alphabets',
      ],
    },
    history: [
      { year: 1959, title: 'René de la Briandais & Edward Fredkin', detail: 'Coined "Trie" from reTRIEval for rapid prefix lookup.' },
      { year: 1977, title: 'Knuth–Morris–Pratt (KMP)', detail: 'Achieved guaranteed linear O(n+m) substring search.' },
    ],
    quiz: {
      prompt: 'If a Trie holds 5,000,000 English and technical terms, how many steps does it take to check whether the 6-letter prefix "neural" exists?',
      options: ['5,000,000 steps', '6 steps (one per character!)', '2,500,000 steps', '6² = 36 steps'],
      correctIndex: 1,
      explanation: 'A Trie follows exactly one edge per character (n→e→u→r→a→l), taking O(L) = 6 steps regardless of total dictionary size!',
    },
  },

  {
    id: 'dsa-graphs-bfs-dfs',
    label: 'Graphs, BFS, DFS & Topological Sort',
    shortLabel: 'Graphs · BFS / DFS',
    category: 'algorithm',
    domains: ['dsa', 'foundations'],
    atlases: ['dsa-core'],
    isDsaStarter: true,
    year: 1959,
    tagline: 'Modeling connected worlds: wave-front BFS, deep DFS, cycle detection, and DAG ordering.',
    puzzleTier: 3,
    prerequisites: ['dsa-stacks-queues', 'dsa-trees-bst-heaps'],
    beginnerSummary:
      'Whenever things connect in arbitrary webs—roads, social networks, software dependencies, neural-network layers, or NeuraAtlas itself!—you have a Graph of vertices V and edges E. Breadth-First Search (BFS, using a Queue) ripples outward ring-by-ring to guarantee the fewest-hop shortest path. Depth-First Search (DFS, using a Stack/recursion) probes deep to detect cycles, find connected islands, and compute Topological Sort (which task must finish before the next!).',
    analogy:
      'BFS is dropping a pebble in a pond—ripples reach every lily pad at distance 1, then distance 2, then 3. DFS is exploring a maze by following one corridor to the dead end before backtracking.',
    whyItExists:
      'Almost every complex real-world system is a Graph! Linear O(V + E) traversal unlocks dependency builds, garbage collection, social degrees-of-separation, and neural backpropagation.',
    realWorldExample:
      'PyTorch & TensorFlow execute neural networks as Directed Acyclic Graphs (DAGs)—and Backpropagation literally runs reverse Topological Sort over the computation graph!',
    technicalSummary:
      'Represented as Adjacency Lists O(V + E) for sparse graphs or Adjacency Matrix O(V²) for dense graphs. Both BFS and DFS visit every vertex and edge once in O(V + E). Kahn’s algorithm or DFS post-order reversal yields a valid Topological Ordering of any DAG (and detects cycles otherwise).',
    technical: {
      formula: 'T_{\\text{BFS}} = T_{\\text{DFS}} = T_{\\text{TopoSort}} = O(|V| + |E|)',
      formulaCaption: 'Linear-time graph traversal proportional to vertices plus edges',
      complexity: 'Time: O(V + E) · Space: O(V) visited set & queue/stack',
      pseudocode: `// BFS Shortest Unweighted Path in O(V + E):
queue = deque([(start, 0)]); visited = {start}
while queue:
    u, dist = queue.popleft()
    if u == goal: return dist
    for v in adj[u]:
        if v not in visited:
            visited.add(v); queue.append((v, dist + 1))`,
      keyProperties: [
        'BFS guarantees shortest path in unweighted graphs',
        'DFS + 3-color marking detects cycles in directed graphs in O(V + E)',
        'Topological Sort orders DAG prerequisites (used right inside NeuraAtlas Guided Focus!)',
      ],
      limitations: [
        'BFS ignores edge weights (use Dijkstra/A* when roads have different lengths or traffic!)',
      ],
    },
    history: [
      { year: 1736, title: 'Leonhard Euler — Bridges of Königsberg', detail: 'Founded Graph Theory by abstracting bridges into vertices and edges.' },
      { year: 1959, title: 'Edward Moore Maze BFS', detail: 'Published Breadth-First Search for shortest paths in unweighted mazes.' },
    ],
    quiz: {
      prompt: 'How does PyTorch know the exact order to compute gradients during Backpropagation through a complex neural network?',
      options: [
        'Randomly picking layers',
        'Reverse Topological Sort of the Directed Acyclic Computation Graph (DAG)',
        'Sorting weights alphabetically',
        'Running Bubble Sort on neurons',
      ],
      correctIndex: 1,
      explanation: 'A neural network forward pass is a DAG; reversing its Topological Order guarantees every downstream gradient is ready before computing a node’s local derivative!',
    },
  },

  {
    id: 'dsa-shortest-paths-astar',
    label: 'Dijkstra, Bellman-Ford & A* Pathfinding',
    shortLabel: 'Dijkstra & A*',
    category: 'algorithm',
    domains: ['dsa', 'xr-spatial'],
    atlases: ['dsa-core'],
    isDsaStarter: true,
    year: 1959,
    tagline: 'Finding the fastest weighted route across maps, networks, games, and 3D robots.',
    puzzleTier: 3,
    prerequisites: ['dsa-graphs-bfs-dfs', 'dsa-trees-bst-heaps'],
    beginnerSummary:
      'In the real world, roads have different travel times! Edsger Dijkstra’s legendary algorithm uses a Min-Heap Priority Queue to always expand the closest unvisited intersection next, relaxing neighbor distances whenever a shortcut is found—guaranteeing the optimal route whenever edge weights are non-negative. A* Search supercharges Dijkstra by adding a compass heuristic h(n) (straight-line distance to the goal), steering straight toward the destination while staying 100% optimal!',
    analogy:
      'Dijkstra expands evenly in all directions like floodwater finding the lowest valley; A* aims a flashlight toward the destination so it skips searching roads heading the wrong way.',
    whyItExists:
      'Powers GPS navigation (Google Maps), internet packet routing (OSPF), video-game NPCs, and autonomous robot/AR navigation through 3D SLAM maps.',
    realWorldExample:
      'Every turn-by-turn GPS route and game character dodging obstacles uses A* / Contraction Hierarchies; Bellman-Ford handles negative weights & detects arbitrage cycles in finance.',
    technicalSummary:
      'Dijkstra with binary heap runs in O((V + E) log V) for w(u,v) ≥ 0. Bellman-Ford relaxes all edges V−1 times in O(V·E), supporting negative weights and negative-cycle detection. A* prioritizes f(n) = g(n) + h(n); if heuristic h(n) is admissible (never overestimates true remaining cost), A* is guaranteed optimal.',
    technical: {
      formula: 'f(n) = g(n) + h(n), \\quad 0 \\le h(n) \\le h^*(n) \\implies \\text{A* Optimal}',
      formulaCaption: 'A* priority score combining path cost g(n) and admissible heuristic h(n)',
      complexity: 'Dijkstra: O((V + E) log V) · Bellman-Ford: O(V·E)',
      pseudocode: `// Dijkstra / A* Priority Queue Loop:
pq = [(0, start)]; dist = {start: 0}
while pq:
    _, u = heappop(pq)
    if u == goal: break
    for v, w in adj[u]:
        if dist[u] + w < dist.get(v, INF):
            dist[v] = dist[u] + w
            heappush(pq, (dist[v] + heuristic(v, goal), v))`,
      keyProperties: [
        'Binary Min-Heap turns Dijkstra from O(V²) into O((V + E) log V)',
        'Setting h(n) = 0 reduces A* cleanly back to pure Dijkstra',
        'Admissible heuristics (like Euclidean/Manhattan distance) preserve exact optimality',
      ],
      limitations: [
        'Dijkstra breaks on negative edge weights (use Bellman-Ford instead)',
        'A* memory grows if heuristic is weak in huge open 3D state spaces',
      ],
    },
    history: [
      { year: 1958, title: 'Bellman & Ford', detail: 'Published shortest paths supporting negative edge weights.' },
      { year: 1959, title: 'Edsger Dijkstra (20 Minutes at a Cafe)', detail: 'Designed the classic shortest-path algorithm without pen and paper!' },
      { year: 1968, title: 'Hart, Nilsson & Raphael — A* for Shakey the Robot', detail: 'Added heuristic guidance for Stanford’s pioneering autonomous robot.' },
    ],
    quiz: {
      prompt: 'What condition must A*’s heuristic h(n) satisfy to guarantee finding the true shortest path?',
      options: [
        'It must always overestimate the remaining distance',
        'It must be admissible — never overestimate the true remaining cost to the goal',
        'It must be a random number',
        'It only works if all edge weights equal 1',
      ],
      correctIndex: 1,
      explanation: 'An admissible heuristic (like straight-line distance) never exaggerates remaining cost, so A* never prematurely skips the true shortest route!',
    },
  },

  {
    id: 'dsa-dynamic-programming',
    label: 'Dynamic Programming & Memoization',
    shortLabel: 'Dynamic Programming',
    category: 'algorithm',
    domains: ['dsa', 'reinforcement-learning'],
    atlases: ['dsa-core'],
    isDsaStarter: true,
    year: 1957,
    tagline: 'Remember the past to crush exponential O(2ⁿ) explosions down to polynomial speed.',
    puzzleTier: 3,
    prerequisites: ['dsa-big-o-complexity', 'dsa-graphs-bfs-dfs'],
    beginnerSummary:
      'Naive recursion often recalculates the exact same tiny subproblem millions of times—turning a 1-millisecond problem into an O(2ⁿ) freeze! Dynamic Programming (DP) applies one golden rule: if a problem has Optimal Substructure (big answer built from smaller optimal answers) and Overlapping Subproblems (same subproblems repeat), solve each subproblem ONCE and remember it in a Memoization cache (top-down) or a Tabulation grid (bottom-up)!',
    analogy:
      'If someone asks "What is 1+1+1+1+1?" you count 5. If they immediately add "+1", you don’t recount from scratch—you remember 5 and instantly answer 6!',
    whyItExists:
      'Converts impossible exponential optimization problems into fast polynomial solutions—powering DNA alignment, spellcheck Edit Distance, shortest paths, Reinforcement Learning Bellman equations, and speech/NLP Viterbi decoding!',
    realWorldExample:
      'Git diff (Longest Common Subsequence), autocorrect (Levenshtein Edit Distance), Whisper/HMM Viterbi decoding, and Q-Learning’s Bellman optimality equation are ALL Dynamic Programming!',
    technicalSummary:
      'Defines a minimal state space S, recurrence transition dp[s] = opt(dp[s′] + cost), and base cases—effectively computing shortest/longest paths on an implicit state DAG in O(|S| · transitions) time. Rolling arrays often compress 2D O(n·m) space to O(min(n, m)).',
    technical: {
      formula: 'V^*(s) = \\max_a \\left[ R(s,a) + \\gamma \\sum_{s\'} P(s\'|s,a) V^*(s\') \\right]',
      formulaCaption: 'Bellman’s Principle of Optimality — bridging Dynamic Programming & Reinforcement Learning',
      complexity: 'Drops exponential O(2ⁿ) → polynomial O(n), O(n²), or O(n·W)',
      pseudocode: `// 0/1 Knapsack Bottom-Up DP (O(n * W) time, O(W) space):
dp = [0] * (W + 1)
for weight, value in items:
    for cap in range(W, weight - 1, -1):
        dp[cap] = max(dp[cap], dp[cap - weight] + value)`,
      keyProperties: [
        'Requires two properties: Optimal Substructure + Overlapping Subproblems',
        'Top-down Memoization = recursion + Hash Map/array cache',
        'Bottom-up Tabulation eliminates recursion stack overhead and enables space compression',
      ],
      limitations: [
        'Curse of Dimensionality: huge multi-dimensional state spaces explode memory (which is why Deep RL approximates V(s) with neural nets!)',
      ],
    },
    history: [
      { year: 1957, title: 'Richard Bellman Coins "Dynamic Programming"', detail: 'Published Bellman’s Principle of Optimality at RAND Corporation.' },
      { year: 1967, title: 'Andrew Viterbi Decoding', detail: 'Applied DP to find optimal hidden state sequences in comms & speech.' },
    ],
    quiz: {
      prompt: 'Which two properties signal that a problem can be accelerated dramatically by Dynamic Programming?',
      options: [
        'Random inputs and unsorted keys',
        'Optimal Substructure and Overlapping Subproblems',
        'Negative edge weights and prime numbers',
        'Contiguous RAM and GPU Tensor Cores',
      ],
      correctIndex: 1,
      explanation: 'When smaller optimal solutions combine into larger ones AND the same subproblems recur repeatedly, caching/tabulating them eliminates exponential rework!',
    },
  },

  {
    id: 'dsa-greedy-union-find',
    label: 'Greedy Algorithms, Union-Find (DSU) & MST',
    shortLabel: 'Greedy & Union-Find',
    category: 'algorithm',
    domains: ['dsa'],
    atlases: ['dsa-core'],
    isDsaStarter: true,
    year: 1956,
    tagline: 'Provably optimal local choices, Huffman compression, and near-O(1) Disjoint Sets.',
    puzzleTier: 4,
    prerequisites: ['dsa-sorting-algorithms', 'dsa-graphs-bfs-dfs'],
    beginnerSummary:
      'Sometimes you don’t even need a full Dynamic Programming table—making the smartest local choice at every step (Greedy) produces the globally optimal answer! Huffman Coding compresses files by giving frequent letters the shortest bit codes. Kruskal’s algorithm builds the cheapest fiber-optic network connecting every city (Minimum Spanning Tree) by sorting cables cheapest-first and using Union-Find (Disjoint Set Union) to check in practically O(1) whether two cities are already connected!',
    analogy:
      'Union-Find is like merging friend groups at a party: each group picks one captain, and Path Compression makes everyone point straight to the captain so checking "are Alice and Bob in the same group?" is instant!',
    whyItExists:
      'When the Greedy Choice Property holds, Greedy algorithms are simpler, faster, and lower-memory than DP—and Union-Find tracks dynamic network connectivity across millions of merges in near-constant time.',
    realWorldExample:
      'ZIP/PNG/JPEG compression (Huffman trees), fiber/power-grid design (Kruskal/Prim MST), image connected-component labeling, and network percolation simulations.',
    technicalSummary:
      'Greedy optimality is proven via exchange arguments or matroid structure (e.g., Activity Selection, Huffman Coding, Kruskal/Prim MST). Disjoint Set Union (DSU) combining Union by Rank/Size + Path Compression runs m operations in O(m · α(n)), where inverse Ackermann α(n) ≤ 4 for every practical input in the universe.',
    technical: {
      formula: 'T_{\\text{DSU}}(m, n) = O(m \\cdot \\alpha(n)), \\quad \\alpha(10^{80}) \\le 4',
      formulaCaption: 'Tarjan’s inverse-Ackermann bound — practically O(1) per Union/Find',
      complexity: 'Kruskal MST: O(E log E) · Union-Find: O(α(n)) amortized',
      pseudocode: `def find(x):
    if parent[x] != x:
        parent[x] = find(parent[x])  # Path compression!
    return parent[x]

def union(a, b):
    ra, rb = find(a), find(b)
    if ra != rb: parent[ra] = rb`,
      keyProperties: [
        'Path Compression + Union by Rank makes DSU effectively O(1) per operation',
        'Kruskal’s MST pairs Sorting + Union-Find to skip cycles cleanly',
        'Must PROVE greedy optimality—greedy fails on general 0/1 Knapsack or arbitrary coin sets!',
      ],
      limitations: [
        'Greedy traps: locally optimal moves can miss the global optimum (where DP is required)',
      ],
    },
    history: [
      { year: 1952, title: 'David Huffman Optimal Prefix Codes', detail: 'Invented greedy Huffman compression as a student term paper at MIT.' },
      { year: 1956, title: 'Joseph Kruskal MST', detail: 'Published the greedy edge-sorting Minimum Spanning Tree algorithm.' },
      { year: 1975, title: 'Robert Tarjan Proves O(α(n))', detail: 'Proved the extraordinary inverse-Ackermann bound for Union-Find.' },
    ],
    quiz: {
      prompt: 'Why does Kruskal’s Minimum Spanning Tree algorithm pair sorted edges with Union-Find (DSU)?',
      options: [
        'To reverse the sorted array',
        'To test in practically O(1) time whether adding the next cheapest edge would form a redundant cycle',
        'To compute a Fourier Transform',
        'To compress strings into prefixes',
      ],
      correctIndex: 1,
      explanation: 'If find(u) == find(v), u and v are already connected so the edge would create a cycle—skip it! Otherwise union(u, v) and add the edge to the MST.',
    },
  },

  /* ==================== VERIFIED DSA LANDMARK PAPERS ==================== */
  {
    id: 'paper-dijkstra-1959',
    label: 'Dijkstra (1959): Two Problems in Connexion with Graphs',
    shortLabel: 'Dijkstra Paper (1959)',
    category: 'paper',
    domains: ['dsa'],
    atlases: ['dsa-core'],
    year: 1959,
    tagline: 'A 3-page masterpiece introducing both shortest paths and Prim-style spanning trees.',
    puzzleTier: 3,
    prerequisites: ['dsa-shortest-paths-astar'],
    beginnerSummary:
      'One of the most cited 3-page papers in all of computer science: Edsger Dijkstra laid out his clean greedy relaxation procedure for finding the shortest weighted path between two cities—plus the minimum spanning tree of a graph—to demonstrate the new ARMAC computer in Amsterdam.',
    analogy: 'Three pages of crystal-clear logic that still navigate billions of smartphones every day.',
    whyItExists: 'Established the foundational optimal shortest-path algorithm for non-negative weighted graphs.',
    realWorldExample: 'GPS routing, OSPF internet backbone routing, and robotics path planning.',
    technicalSummary: 'Introduced greedy frontier distance labeling on weighted graphs, later accelerated to O((V+E) log V) with binary heaps and O(E + V log V) with Fibonacci heaps.',
    paperDetails: {
      authors: ['Edsger W. Dijkstra'],
      year: 1959,
      venue: 'Numerische Mathematik 1, 269–271',
      doi: '10.1007/BF01386390',
      url: 'https://doi.org/10.1007/BF01386390',
      citationsEstimate: '48,000+',
      abstract: 'Solves two fundamental graph problems: constructing the tree of minimum total length between n nodes, and finding the path of minimum total length between two given nodes.',
      keyContribution: 'Introduced Dijkstra’s greedy shortest-path relaxation algorithm for non-negative weighted graphs.',
    },
    history: [{ year: 1959, title: 'Published in Numerische Mathematik', detail: 'Only 3 pages long, yet foundational to modern CS.' }],
  },

  {
    id: 'paper-quicksort-1961',
    label: 'Hoare (1961): Algorithm 64 — Quicksort',
    shortLabel: 'Hoare Quicksort (1961)',
    category: 'paper',
    domains: ['dsa'],
    atlases: ['dsa-core'],
    year: 1961,
    tagline: 'Tony Hoare’s iconic in-place divide-and-conquer partition sorting algorithm.',
    puzzleTier: 2,
    prerequisites: ['dsa-sorting-algorithms'],
    beginnerSummary:
      'While working on Russian-to-English machine translation in Moscow, 26-year-old Tony Hoare needed to sort dictionary words fast on limited RAM. He invented Quicksort—partitioning around a pivot in-place—producing one of the fastest sorting algorithms ever discovered.',
    analogy: 'Divide the room by height around one volunteer, then let each side sort itself simultaneously.',
    whyItExists: 'Demonstrated that divide-and-conquer partitioning can achieve O(n log n) expected sorting with O(log n) stack space and unmatched cache speed.',
    realWorldExample: 'Core partition engine inside C++ std::sort (Introsort), qsort, and Quickselect (O(n) median finding!).',
    technicalSummary: 'Published in Communications of the ACM (1961) and The Computer Journal (1962), establishing in-place two-pointer partitioning and randomized expected-time analysis.',
    paperDetails: {
      authors: ['C. A. R. Hoare'],
      year: 1961,
      venue: 'Communications of the ACM, Vol. 4, No. 7',
      doi: '10.1145/366622.366644',
      url: 'https://doi.org/10.1145/366622.366644',
      citationsEstimate: '12,000+',
      abstract: 'Presents an in-place recursive partition-exchange sorting method requiring minimal auxiliary storage.',
      keyContribution: 'Invented Quicksort and Quickselect, transforming practical sorting and randomized algorithm analysis.',
    },
    history: [{ year: 1961, title: 'Published in CACM', detail: 'Became the benchmark sorting algorithm for six decades.' }],
  },

  {
    id: 'paper-astar-1968',
    label: 'Hart, Nilsson & Raphael (1968): A* Heuristic Search',
    shortLabel: 'A* Search Paper (1968)',
    category: 'paper',
    domains: ['dsa', 'foundations'],
    atlases: ['dsa-core'],
    year: 1968,
    tagline: 'Combining Dijkstra’s rigor with AI heuristics to guide Shakey the Robot.',
    puzzleTier: 3,
    prerequisites: ['dsa-shortest-paths-astar'],
    beginnerSummary:
      'Built at SRI for Shakey—the world’s first mobile intelligent robot—this landmark paper proved mathematically that adding an admissible goal-distance heuristic h(n) to Dijkstra’s g(n) finds the exact shortest path while exploring dramatically fewer dead ends.',
    analogy: 'Merging a mathematician’s exact odometer with a scout’s compass.',
    whyItExists: 'United classical Graph Theory with Artificial Intelligence heuristic search.',
    realWorldExample: 'Pathfinding in AAA video games, autonomous warehouse robots, and route planners.',
    technicalSummary: 'Proved A* admissibility, optimality, and optimal efficiency among equally informed heuristic graph search algorithms.',
    paperDetails: {
      authors: ['Peter E. Hart', 'Nils J. Nilsson', 'Bertram Raphael'],
      year: 1968,
      venue: 'IEEE Transactions on Systems Science and Cybernetics',
      doi: '10.1109/TSSC.1968.300136',
      url: 'https://doi.org/10.1109/TSSC.1968.300136',
      citationsEstimate: '17,000+',
      abstract: 'Describes how heuristic information from the problem domain can be incorporated into a formal mathematical theory of graph searching.',
      keyContribution: 'Formulated A* (f = g + h) and proved admissibility guarantees optimal shortest paths.',
    },
    history: [{ year: 1968, title: 'Published in IEEE TSSC', detail: 'Created the enduring bridge between DSA graph search and AI planning.' }],
  },
];

export const DSA_EDGES: KnowledgeEdge[] = [
  /* ==================== INTERNAL DSA PROGRESSION EDGES ==================== */
  {
    id: 'e-dsa-arr-bigo',
    source: 'dsa-arrays-linked-lists',
    target: 'dsa-big-o-complexity',
    type: 'USES',
    status: 'verified',
    explanation: 'Big-O complexity formalizes the exact trade-off between Array O(1) indexing and Linked List O(1) splicing.',
    evidence: [
      {
        id: 'ev-dsa-1',
        title: 'CLRS — Introduction to Algorithms (Ch. 3 & 10)',
        sourceType: 'textbook',
        year: 2022,
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        excerpt: 'Asymptotic notation characterizes elementary data structure access and update costs.',
      },
    ],
  },
  {
    id: 'e-dsa-sq-arr',
    source: 'dsa-stacks-queues',
    target: 'dsa-arrays-linked-lists',
    type: 'BUILT_ON',
    status: 'verified',
    explanation: 'Stacks and Queues are implemented directly atop dynamic contiguous arrays (ring buffers) or linked lists.',
    evidence: [
      {
        id: 'ev-dsa-2',
        title: 'CLRS — Elementary Data Structures (Ch. 10)',
        sourceType: 'textbook',
        year: 2022,
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        excerpt: 'Stacks and queues impose LIFO and FIFO discipline over array or linked-list storage.',
      },
    ],
  },
  {
    id: 'e-dsa-hash-arr',
    source: 'dsa-hash-tables',
    target: 'dsa-arrays-linked-lists',
    type: 'BUILT_ON',
    status: 'verified',
    explanation: 'Hash Tables leverage O(1) direct array indexing via h(k) mod m, often chaining collisions with linked lists.',
    evidence: [
      {
        id: 'ev-dsa-3',
        title: 'CLRS — Hash Tables (Ch. 11)',
        sourceType: 'textbook',
        year: 2022,
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        excerpt: 'Hash tables generalize direct-address array tables to handle massive key universes in O(1) expected time.',
      },
    ],
  },
  {
    id: 'e-dsa-bs-arr',
    source: 'dsa-binary-search-divide',
    target: 'dsa-arrays-linked-lists',
    type: 'USES',
    status: 'verified',
    explanation: 'Binary Search relies on O(1) random midpoint access inside sorted contiguous arrays.',
    evidence: [
      {
        id: 'ev-dsa-4',
        title: 'Knuth — TAOCP Vol. 3: Sorting and Searching',
        sourceType: 'textbook',
        year: 1998,
        url: 'https://www-cs-faculty.stanford.edu/~knuth/taocp.html',
        excerpt: 'Binary search requires constant-time midpoint indexing to achieve O(log n) lookup.',
      },
    ],
  },
  {
    id: 'e-dsa-sort-bs',
    source: 'dsa-sorting-algorithms',
    target: 'dsa-binary-search-divide',
    type: 'BUILT_ON',
    status: 'verified',
    explanation: 'Merge Sort and Quicksort apply the exact Divide-and-Conquer splitting principle to sort in O(n log n).',
    evidence: [
      {
        id: 'ev-dsa-5',
        title: 'Hoare (1961) — Quicksort',
        sourceType: 'paper',
        year: 1961,
        identifier: 'DOI:10.1145/366622.366644',
        url: 'https://doi.org/10.1145/366622.366644',
        excerpt: 'Recursive partitioning divides sorting into independent subproblems yielding O(n log n) expected performance.',
      },
    ],
  },
  {
    id: 'e-dsa-quicksort-paper',
    source: 'dsa-sorting-algorithms',
    target: 'paper-quicksort-1961',
    type: 'INTRODUCED_BY',
    status: 'verified',
    explanation: 'Tony Hoare formally published Quicksort in Communications of the ACM (1961).',
    evidence: [
      {
        id: 'ev-dsa-6',
        title: 'Algorithm 64: Quicksort (Hoare, 1961)',
        sourceType: 'paper',
        year: 1961,
        identifier: 'DOI:10.1145/366622.366644',
        url: 'https://doi.org/10.1145/366622.366644',
        excerpt: 'Original CACM publication of in-place partition sorting.',
      },
    ],
  },
  {
    id: 'e-dsa-trees-bs',
    source: 'dsa-trees-bst-heaps',
    target: 'dsa-binary-search-divide',
    type: 'BUILT_ON',
    status: 'verified',
    explanation: 'Balanced Binary Search Trees embed Binary Search directly into a dynamic branching pointer structure.',
    evidence: [
      {
        id: 'ev-dsa-7',
        title: 'CLRS — Red-Black Trees & B-Trees (Ch. 13 & 18)',
        sourceType: 'textbook',
        year: 2022,
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        excerpt: 'Balanced trees preserve logarithmic binary search while supporting dynamic O(log n) updates.',
      },
    ],
  },
  {
    id: 'e-dsa-tries-trees',
    source: 'dsa-tries-strings',
    target: 'dsa-trees-bst-heaps',
    type: 'IS_A',
    status: 'verified',
    explanation: 'A Trie is a specialized multi-way prefix tree where each edge represents a character or byte.',
    evidence: [
      {
        id: 'ev-dsa-8',
        title: 'Fredkin (1960) — Trie Memory',
        sourceType: 'paper',
        year: 1960,
        identifier: 'DOI:10.1145/367390.367400',
        url: 'https://doi.org/10.1145/367390.367400',
        excerpt: 'Introduced tree-structured digital retrieval indexing keys character by character.',
      },
    ],
  },
  {
    id: 'e-dsa-graphs-sq',
    source: 'dsa-graphs-bfs-dfs',
    target: 'dsa-stacks-queues',
    type: 'USES',
    status: 'verified',
    explanation: 'BFS uses a FIFO Queue to expand shortest hop layers, while DFS uses a LIFO Stack/recursion to probe deep.',
    evidence: [
      {
        id: 'ev-dsa-9',
        title: 'CLRS — Elementary Graph Algorithms (Ch. 20)',
        sourceType: 'textbook',
        year: 2022,
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        excerpt: 'Replacing the BFS queue with a LIFO stack yields depth-first exploration.',
      },
    ],
  },
  {
    id: 'e-dsa-dijkstra-graphs',
    source: 'dsa-shortest-paths-astar',
    target: 'dsa-graphs-bfs-dfs',
    type: 'IMPROVES',
    status: 'verified',
    explanation: 'Dijkstra and A* extend unweighted BFS to weighted graphs by replacing the FIFO queue with a Min-Heap.',
    evidence: [
      {
        id: 'ev-dsa-10',
        title: 'Dijkstra (1959) — Numerische Mathematik',
        sourceType: 'paper',
        year: 1959,
        identifier: 'DOI:10.1007/BF01386390',
        url: 'https://doi.org/10.1007/BF01386390',
        excerpt: 'Generalizes shortest-path graph exploration to non-negative weighted edges.',
      },
    ],
  },
  {
    id: 'e-dsa-dijkstra-heaps',
    source: 'dsa-shortest-paths-astar',
    target: 'dsa-trees-bst-heaps',
    type: 'USES',
    status: 'verified',
    explanation: 'Dijkstra and A* extract the minimum-distance frontier vertex in O(log V) using a Binary Min-Heap.',
    evidence: [
      {
        id: 'ev-dsa-11',
        title: 'CLRS — Single-Source Shortest Paths (Ch. 22)',
        sourceType: 'textbook',
        year: 2022,
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        excerpt: 'Min-priority heaps accelerate Dijkstra’s algorithm to O((V + E) log V) on sparse graphs.',
      },
    ],
  },
  {
    id: 'e-dsa-dijkstra-paper',
    source: 'dsa-shortest-paths-astar',
    target: 'paper-dijkstra-1959',
    type: 'INTRODUCED_BY',
    status: 'verified',
    explanation: 'Edsger Dijkstra introduced his classic shortest-path algorithm in 1959.',
    evidence: [
      {
        id: 'ev-dsa-12',
        title: 'A Note on Two Problems in Connexion with Graphs (1959)',
        sourceType: 'paper',
        year: 1959,
        identifier: 'DOI:10.1007/BF01386390',
        url: 'https://doi.org/10.1007/BF01386390',
        excerpt: 'Original 3-page proof of Dijkstra’s shortest-path algorithm.',
      },
    ],
  },
  {
    id: 'e-dsa-astar-paper',
    source: 'dsa-shortest-paths-astar',
    target: 'paper-astar-1968',
    type: 'INTRODUCED_BY',
    status: 'verified',
    explanation: 'Hart, Nilsson & Raphael introduced A* heuristic search (f = g + h) in 1968.',
    evidence: [
      {
        id: 'ev-dsa-13',
        title: 'A Formal Basis for the Heuristic Determination of Minimum Cost Paths (1968)',
        sourceType: 'paper',
        year: 1968,
        identifier: 'DOI:10.1109/TSSC.1968.300136',
        url: 'https://doi.org/10.1109/TSSC.1968.300136',
        excerpt: 'Proved A* finds optimal paths whenever heuristic h(n) is admissible.',
      },
    ],
  },
  {
    id: 'e-dsa-dp-graphs',
    source: 'dsa-dynamic-programming',
    target: 'dsa-graphs-bfs-dfs',
    type: 'BUILT_ON',
    status: 'verified',
    explanation: 'Every Dynamic Programming tabulation is mathematically equivalent to solving shortest/longest paths in Topological Order on a state DAG!',
    evidence: [
      {
        id: 'ev-dsa-14',
        title: 'CLRS — Dynamic Programming (Ch. 14)',
        sourceType: 'textbook',
        year: 2022,
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        excerpt: 'Subproblem graphs of DP algorithms are Directed Acyclic Graphs solved in reverse topological order.',
      },
    ],
  },
  {
    id: 'e-dsa-greedy-sort',
    source: 'dsa-greedy-union-find',
    target: 'dsa-sorting-algorithms',
    type: 'USES',
    status: 'verified',
    explanation: 'Greedy algorithms like Kruskal’s MST and Interval Scheduling sort candidates first in O(n log n) before scanning greedily.',
    evidence: [
      {
        id: 'ev-dsa-15',
        title: 'Kruskal (1956) — Shortest Spanning Subtree',
        sourceType: 'paper',
        year: 1956,
        identifier: 'DOI:10.1090/S0002-9939-1956-0078686-7',
        url: 'https://doi.org/10.1090/S0002-9939-1956-0078686-7',
        excerpt: 'Sorting edges by increasing weight and uniting acyclic components yields the exact MST.',
      },
    ],
  },
  {
    id: 'e-dsa-greedy-dp',
    source: 'dsa-greedy-union-find',
    target: 'dsa-dynamic-programming',
    type: 'COMPARED_WITH',
    status: 'verified',
    explanation: 'Greedy makes one irreversible optimal local choice per step; Dynamic Programming evaluates all overlapping choices when greedy fails.',
    evidence: [
      {
        id: 'ev-dsa-16',
        title: 'CLRS — Greedy Algorithms vs. Dynamic Programming (Ch. 15)',
        sourceType: 'textbook',
        year: 2022,
        url: 'https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/',
        excerpt: 'Fractional knapsack yields to a greedy ratio sort, whereas 0/1 knapsack requires DP.',
      },
    ],
  },

  /* ==================== VERIFIED CROSS-ATLAS BRIDGES (DSA -> ALL OTHER WORLDS!) ==================== */
  {
    id: 'e-bridge-dsa-dag-backprop',
    source: 'backpropagation',
    target: 'dsa-graphs-bfs-dfs',
    type: 'USES',
    status: 'verified',
    explanation: 'Neural network Autograd executes Backpropagation by running reverse Topological Sort over a Directed Acyclic Computation Graph (DAG).',
    evidence: [
      {
        id: 'ev-dsa-b1',
        title: 'Automatic Differentiation in ML (Baydin et al., JMLR 2018)',
        sourceType: 'paper',
        year: 2018,
        identifier: 'arXiv:1502.05767',
        url: 'https://arxiv.org/abs/1502.05767',
        excerpt: 'Reverse-mode AD traverses the forward computation DAG in reverse topological order.',
      },
    ],
  },
  {
    id: 'e-bridge-dsa-arr-gpu',
    source: 'gpu-memory-hierarchy',
    target: 'dsa-arrays-linked-lists',
    type: 'BUILT_ON',
    status: 'verified',
    explanation: 'Contiguous Array memory layout is the exact reason GPU coalesced HBM reads & dense tensors run 50× faster than pointer-chasing linked lists.',
    evidence: [
      {
        id: 'ev-dsa-b2',
        title: 'NVIDIA CUDA C++ Best Practices — Coalesced Memory Access',
        sourceType: 'textbook',
        year: 2024,
        url: 'https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/',
        excerpt: 'Adjacent GPU threads accessing contiguous array addresses coalesce into minimal memory transactions.',
      },
    ],
  },
  {
    id: 'e-bridge-dsa-trees-dt',
    source: 'decision-trees-rf',
    target: 'dsa-trees-bst-heaps',
    type: 'BUILT_ON',
    status: 'verified',
    explanation: 'Decision Trees and Random Forests adapt binary tree splitting from exact keys to learned feature thresholds.',
    evidence: [
      {
        id: 'ev-dsa-b3',
        title: 'Breiman (2001) — Random Forests',
        sourceType: 'paper',
        year: 2001,
        identifier: 'DOI:10.1023/A:1010933404324',
        url: 'https://doi.org/10.1023/A:1010933404324',
        excerpt: 'Ensembles of hierarchical decision trees route samples from root to leaf in O(depth).',
      },
    ],
  },
  {
    id: 'e-bridge-dsa-hash-bm25',
    source: 'nlp-tfidf-bow',
    target: 'dsa-hash-tables',
    type: 'USES',
    status: 'verified',
    explanation: 'Search engines and Hybrid RAG use Hash-backed Inverted Indexes to look up every document containing a query term in O(1).',
    evidence: [
      {
        id: 'ev-dsa-b4',
        title: 'Manning, Raghavan & Schütze — Intro to Information Retrieval',
        sourceType: 'textbook',
        year: 2008,
        url: 'https://nlp.stanford.edu/IR-book/',
        excerpt: 'Inverted index dictionaries rely on hash tables or B-trees for millisecond posting-list lookup.',
      },
    ],
  },
  {
    id: 'e-bridge-dsa-trie-tok',
    source: 'tokenization',
    target: 'dsa-tries-strings',
    type: 'USES',
    status: 'verified',
    explanation: 'Subword tokenizers (BPE / WordPiece / SentencePiece) use Prefix Tries for fast longest-match token encoding.',
    evidence: [
      {
        id: 'ev-dsa-b5',
        title: 'Kudo & Richardson (2018) — SentencePiece',
        sourceType: 'paper',
        year: 2018,
        identifier: 'arXiv:1808.06226',
        url: 'https://arxiv.org/abs/1808.06226',
        excerpt: 'Double-array prefix tries accelerate subword vocabulary matching to linear time.',
      },
    ],
  },
  {
    id: 'e-bridge-dsa-dp-rl',
    source: 'q-learning-dqn',
    target: 'dsa-dynamic-programming',
    type: 'BUILT_ON',
    status: 'verified',
    explanation: 'Q-Learning and Value Iteration directly generalize Richard Bellman’s Dynamic Programming optimality equation to unknown environments.',
    evidence: [
      {
        id: 'ev-dsa-b6',
        title: 'Sutton & Barto — Reinforcement Learning (Ch. 4: Dynamic Programming)',
        sourceType: 'textbook',
        year: 2018,
        url: 'http://incompleteideas.net/book/the-book-2nd.html',
        excerpt: 'Reinforcement learning methods approximate Bellman’s dynamic programming equations via sampled experience.',
      },
    ],
  },
  {
    id: 'e-bridge-dsa-astar-slam',
    source: 'xr-visual-slam',
    target: 'dsa-shortest-paths-astar',
    type: 'USES',
    status: 'verified',
    explanation: '3D Spatial Computing and robotics run A* / Dijkstra over SLAM occupancy graphs to plan collision-free AR paths and navigation.',
    evidence: [
      {
        id: 'ev-dsa-b7',
        title: 'LaValle — Planning Algorithms',
        sourceType: 'textbook',
        year: 2006,
        url: 'https://lavalle.pl/planning/',
        excerpt: 'Discrete graph search (Dijkstra & A*) anchors spatial path planning on mapped 3D environments.',
      },
    ],
  },
];
