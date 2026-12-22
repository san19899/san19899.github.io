import{c as e}from"./stories-__qDcPo_.js";var t=e({id:`dsa`,path:`/dsa`,title:`DSA interview`,kicker:`Map 02`,lede:`Arrays through DP, plus tries, bits, greedy, and telemetry drills you can code on a board. Name the invariant before the code.`,groupOrder:[`Core`,`Linear`,`Hash`,`Search`,`Trees`,`Graphs`,`Dynamic`,`Choice`,`Talk`,`Telemetry drills`]},[{id:`dsa:root`,label:`DSA patterns`,group:`Core`,parent:null,tone:`dsa`,summary:`Interviews reuse a small set of shapes. Name the shape, state the invariant, then write the code.`,bullets:[`Lead with complexity, including expected versus worst case. Hash maps are not O(1) worst case.`,`Say the input constraints before you pick the algorithm. n of 20 and n of 10^5 are different problems.`,`A systems background helps if you talk overflow, allocation, and cache, not if you skip the invariant.`],probe:`How do you start a problem you have not seen?`,say:`I restate the input size and the output, name the pattern I suspect, and write the invariant I need to hold. Then I code.`,example:`int solve(const std::vector<int>& a) {
  const int n = (int)a.size(); // say n before the pattern
  // invariant goes on the line above the loop
  int acc = 0;
  for (int x : a) acc += x;
  return acc;
}`},{id:`dsa:linear`,label:`Arrays & strings`,group:`Linear`,parent:`dsa:root`,tone:`dsa`,summary:`Most screen rounds are a loop with the right invariant: two indices, a window, a prefix, or a scan over characters.`,bullets:[`Sorted data wants two pointers or binary search. Unsorted pair problems want a hash map.`,`Strings are arrays with a small alphabet. The trick is usually the window or the signature, not a fancy parser.`,`If the code is nested loops over the same array, ask whether one loop can die.`],probe:`When do you refuse the O(n^2) solution?`,say:`When n is around 10^5 or the interviewer already hinted at linear. I still mention the quadratic version if it is obviously correct.`,example:`for (int i = 0, j = n - 1; i < j;) {
  if (want_right(a[i], a[j])) ++i;
  else --j;
}`},{id:`dsa:two`,label:`Two pointers`,group:`Linear`,parent:`dsa:linear`,tone:`dsa`,priority:!0,level:`senior`,revise:`Two indices, one invariant. If you cannot say what is true between them, you are not ready to code.`,summary:`Two indices that only move inward, or a slow and a fast index. Each index moves at most n times.`,bullets:[`Opposite ends: sorted pair-sum, container with most water, palindrome checks.`,`Same direction: fast/slow for cycles, middle of a list, removing duplicates in place.`,`The invariant is the sentence. Example: everything left of i is the kept prefix.`,`If both ends move based on a validity condition over a range, you probably want a sliding window instead.`],probe:`Pair sum on an unsorted array?`,say:`Hash set, expected O(n), if I may use extra memory. Sort plus two pointers if I can spend n log n and don't need original indices.`,related:[`dsa:window`],example:`bool pair_sum(std::vector<int> a, int target) {
  std::sort(a.begin(), a.end());
  int i = 0, j = (int)a.size() - 1;
  while (i < j) {
    long s = (long)a[i] + a[j];
    if (s == target) return true;
    if (s < target) ++i;
    else --j;
  }
  return false;
}`},{id:`dsa:window`,label:`Sliding window`,group:`Linear`,parent:`dsa:linear`,tone:`dsa`,priority:!0,level:`senior`,revise:`The window is valid before you expand it. Shrink until it is, then record.`,summary:`A range [left, right). Advance right to grow. Advance left to restore the invariant. Each index moves at most n.`,bullets:[`Fixed window: sum or count of exactly k elements. Variable window: longest or shortest that stays valid.`,`The bug is shrinking too little or updating the answer before the window is valid.`,`Sliding-window maximum needs a monotonic deque. Say that if they ask for max in every window of size k.`,`Anagram search and 'smallest substring containing all characters' are the string versions.`],probe:`Longest substring without repeating characters. Complexity?`,say:`O(n) time with a map of last-seen indices. Left jumps forward, it does not scan from scratch each time.`,related:[`dsa:two`,`dsa:strings`,`dsa:mono`],example:`int longest_unique(std::string_view s) {
  int last[256];
  std::fill(std::begin(last), std::end(last), -1);
  int best = 0, left = 0;
  for (int r = 0; r < (int)s.size(); ++r) {
    unsigned char c = s[r];
    left = std::max(left, last[c] + 1);
    last[c] = r;
    best = std::max(best, r - left + 1);
  }
  return best;
}`},{id:`dsa:prefix`,label:`Prefix sums`,group:`Linear`,parent:`dsa:linear`,tone:`dsa`,summary:`pref[i] is the sum of everything before i. A range sum is a subtraction. Build once, answer many.`,bullets:[`Use a wider integer than the element type. The prefix is where int overflows in C++.`,`Range [l, r) is pref[r] - pref[l]. Off-by-one here is the whole bug.`,`A difference array is the inverse when you must add a value on many ranges and read the array once.`,`If the question is 'number of subarrays with sum k', the prefix needs a hash map, not another loop.`],probe:`Sum of every range in an immutable array, asked a million times.`,say:`Build the prefix in O(n), answer each query in O(1). I will not re-sum the range.`,related:[`dsa:prehash`,`dsa:intervals`,`dsa:segtree`],example:`// pref[i] = sum of a[0, i). range [l, r) is one subtraction.
long range_sum(const std::vector<long>& pref, int l, int r) {
  return pref[r] - pref[l];
}`},{id:`dsa:strings`,label:`Strings`,group:`Linear`,parent:`dsa:linear`,tone:`dsa`,summary:`Treat the string as an array. State the alphabet. The empty string and the single character are the tests you say out loud.`,bullets:[`Frequency signature of 26 letters beats sorting each window when you only care about anagrams.`,`Palindromes: expand around centers, O(n^2), unless they demand Manacher. Say which you are choosing.`,`KMP is the failure function. If you cannot derive it calmly, use a window or say you would look up the table. Do not fake it.`,`In real code the algorithm is rarely the bug. Canonicalization, encoding, and 'almost the same character' are.`],probe:`Find all anagrams of p in s.`,say:`Fixed window of p.length, a count signature, and a match counter so I do not rescan the alphabet every step. O(n).`,related:[`dsa:window`,`dsa:group`,`dsa:subseq`],example:`int anagram_diff(std::string_view s, std::string_view p) {
  int need[26]{};
  for (char c : p) ++need[c - 'a'];
  for (int i = 0; i < (int)p.size(); ++i) --need[s[i] - 'a'];
  int diff = 0;
  for (int n : need) diff += n != 0;
  return diff; // 0: the window is an anagram of p
}`},{id:`dsa:hash`,label:`Hash maps`,group:`Hash`,parent:`dsa:root`,tone:`dsa`,priority:!0,level:`senior`,revise:`A hash map is expected constant time until the key is hostile or the hash is degenerate.`,summary:`Trade memory for a second loop. The map stores the thing you would otherwise scan for.`,bullets:[`Expected O(1) per operation, worst case linear. Say 'expected' out loud.`,`Untrusted keys are a collision story. In product code that is a DoS, not a theoretical note.`,`Decide whether you store a bool, an index, or a count. The count version is the one people forget.`],probe:`Why not always hash?`,say:`Order, worst case, memory, and cache. A sort plus a scan is sometimes simpler and tighter.`,example:`bool seen_before(const std::vector<int>& a, int target) {
  std::unordered_map<int, int> seen; // expected O(1); worst case is a chain
  for (int i = 0; i < (int)a.size(); ++i) {
    if (seen.contains(target - a[i])) return true;
    seen[a[i]] = i; // after the lookup, so a value is not its own pair
  }
  return false;
}`},{id:`dsa:freq`,label:`Frequency maps`,group:`Hash`,parent:`dsa:hash`,tone:`dsa`,summary:`Count items, or remember the complement you still need. Two-sum is the template.`,bullets:[`Two-sum unsorted: for each x, look up target - x among the values already seen. One pass.`,`Insert after the lookup, or you will pair a value with itself.`,`If the problem asks for every pair or a count, store frequencies, not presence.`],probe:`Does two-sum need the original indices?`,say:`Then the map stores the index, and I cannot sort the array unless I carry indices along.`,example:`std::vector<int> two_sum(const std::vector<int>& a, int target) {
  std::unordered_map<int, int> idx;
  for (int i = 0; i < (int)a.size(); ++i) {
    auto it = idx.find(target - a[i]);
    if (it != idx.end()) return {it->second, i};
    idx[a[i]] = i;
  }
  return {};
}`},{id:`dsa:prehash`,label:`Prefix + hash`,group:`Hash`,parent:`dsa:hash`,tone:`dsa`,summary:`A prefix sum plus a map of how many times you have seen each prefix. This counts subarrays, it does not just find one.`,bullets:[`Subarray sum equals k: count prefixes where pref - k was seen. Seed the map with 0 seen once.`,`The seed is the bug. Forgetting it drops every subarray that starts at index 0.`,`Same shape for 'binary subarrays with sum' and 'continuous array' with a 0/1 rewrite.`],probe:`Why is it O(n) and not O(n^2)?`,say:`Each index does a constant amount of map work. I never rescan the left side.`,related:[`dsa:prefix`],example:`int subarrays_sum_k(const std::vector<int>& a, int k) {
  std::unordered_map<long, int> seen{{0, 1}}; // the empty prefix
  long pref = 0;
  int count = 0;
  for (int x : a) {
    pref += x;
    count += seen[pref - k];
    ++seen[pref];
  }
  return count;
}`},{id:`dsa:group`,label:`Grouping`,group:`Hash`,parent:`dsa:hash`,tone:`dsa`,summary:`Invent a key so that 'the same' lands in one bucket. Anagrams, isomorphic strings, and group-shifted strings are this.`,bullets:[`Anagram key: sorted word, or a 26-count if the alphabet is small and you care about the log factor.`,`Say what the key ignores (order) and what it keeps (multiset of characters).`,`If the key is expensive, compute it once. Don't sort the same word in a loop.`],probe:`Group anagrams. What is the complexity?`,say:`O(n * k log k) with sorted keys, or O(n * k) with count signatures, where k is the word length.`,related:[`dsa:strings`],example:`std::string anagram_key(std::string w) {
  std::sort(w.begin(), w.end());
  return w; // same multiset of characters, order thrown away
}`},{id:`dsa:search`,label:`Search & heaps`,group:`Search`,parent:`dsa:root`,tone:`dsa`,summary:`When the predicate is monotonic, binary search. When you need the current best k, a heap. Intervals start by sorting.`,bullets:[`Don't binary search a function you have not argued is monotonic.`,`A heap's cost is log n per push. k largest via a size-k heap is O(n log k), not linear.`,`Intervals: sort, then one linear pass. The sort is the algorithm.`],probe:`Top 10 in a stream of a million?`,say:`A min-heap of size 10. O(n log k) time and O(k) memory. I do not sort the stream.`,example:`std::priority_queue<int, std::vector<int>, std::greater<int>> low_k;
void push_k(int x, int k) {
  low_k.push(x);
  if ((int)low_k.size() > k) low_k.pop(); // min-heap keeps the k largest
}`},{id:`dsa:binsearch`,label:`Binary search`,group:`Search`,parent:`dsa:search`,tone:`dsa`,summary:`Cut a sorted range in half by a predicate that stays false, then stays true. The hard part is the boundary, not the idea.`,bullets:[`Mid is lo + (hi - lo) / 2. (lo + hi) / 2 overflows in languages where that addition can.`,`Pick one loop, lo < hi or lo <= hi, and write the invariant next to it. Don't mix styles mid-function.`,`lower_bound is 'first not less than'. Say that instead of re-deriving the off-by-one.`,`On a BST, search is the same predicate walking left or right. The array version is just the flat layout.`],probe:`Why did your binary search loop forever?`,say:`The range did not shrink. Usually hi = mid on a range where mid can equal hi, or integer division stuck the midpoint.`,related:[`dsa:bst`],example:`int lower_bound(const std::vector<int>& a, int x) {
  int lo = 0, hi = (int)a.size(); // [lo, hi)
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo; // first index with a[i] >= x
}`},{id:`dsa:binanswer`,label:`Search on the answer`,group:`Search`,parent:`dsa:search`,tone:`dsa`,summary:`The output is a number, and 'can I achieve X?' is easier than finding the best X. Binary search X.`,bullets:[`Classic shapes: min of the maximum, capacity to ship, koko eating bananas, split array largest sum.`,`Feasibility must be monotonic. If X works, every X' looser than X works.`,`Cost is O(log(range) * cost of the check). The check is usually a linear greedy scan.`],probe:`How do you know you are allowed to binary search it?`,say:`I show that the predicate flips once. If I cannot, I don't binary search. I look at DP or a heap.`,related:[`dsa:state`],example:`int min_feasible(int lo, int hi, auto&& ok) {
  // ok(x) is monotonic: false, then stays true
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (ok(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`},{id:`dsa:heaps`,label:`Heaps`,group:`Search`,parent:`dsa:search`,tone:`dsa`,summary:`A heap gives you the current extreme in log n. It is not sorted, and it is not a BST.`,bullets:[`Top-k and merge-k-sorted-lists are the two templates.`,`Running median: max-heap for the low half, min-heap for the high half, sizes differ by at most one.`,`Dijkstra uses a heap because the next closest node is a repeated minimum.`,`nth_element or a size-k heap both beat a full sort when you only need k.`],probe:`Median of a stream?`,say:`Two heaps. Each insert is O(log n). The median is a top of one heap, or the average of two tops.`,related:[`dsa:short`],example:`// running median: low is a max-heap, high is a min-heap
void add(std::priority_queue<int>& low,
         std::priority_queue<int, std::vector<int>, std::greater<int>>& high,
         int x) {
  if (low.empty() || x <= low.top()) low.push(x);
  else high.push(x);
  if (low.size() < high.size()) { low.push(high.top()); high.pop(); }
  if (low.size() > high.size() + 1) { high.push(low.top()); low.pop(); }
}`},{id:`dsa:intervals`,label:`Intervals`,group:`Search`,parent:`dsa:search`,tone:`dsa`,summary:`Sort by start. Merge if the next interval overlaps the open one. Meeting rooms is a sweep, not a double loop.`,bullets:[`Overlap test: next.start <= current.end, once you have defined whether ends are inclusive.`,`Meeting rooms: sort starts and ends, or sweep events. The room count is a counter, not a matrix.`,`Insert-interval is merge plus one extra interval. Same invariant.`],probe:`Minimum meeting rooms?`,say:`Sweep line. Sort start and end events, walk in time, increment on start, decrement on end, track the max.`,related:[`dsa:prefix`],example:`std::vector<std::pair<int, int>> merge(std::vector<std::pair<int, int>> a) {
  std::sort(a.begin(), a.end());
  std::vector<std::pair<int, int>> out;
  for (auto [s, e] : a) {
    if (out.empty() || s > out.back().second) out.push_back({s, e});
    else out.back().second = std::max(out.back().second, e);
  }
  return out;
}`},{id:`dsa:trees`,label:`Trees`,group:`Trees`,parent:`dsa:root`,tone:`dsa`,summary:`Recursion with a return value that means something. The bug is usually the null case or a lie about what the function returns.`,bullets:[`Name the return: height, bool 'found', the node, or a struct of both. Don't overload it silently.`,`A tree DFS is not a graph DFS until you have a parent or a visited set. Trees have no cross edges.`,`Balance is an extra constraint. Don't assume it unless the problem says BST and balanced, or gives you AVL/red-black.`],probe:`What do you return from a recursive tree function?`,say:`I write the sentence first. 'Returns the LCA in this subtree, or null if neither target is here.' Then the code is forced.`,example:`int height(Node* n) {
  if (!n) return 0;
  return 1 + std::max(height(n->left), height(n->right));
}`},{id:`dsa:trav`,label:`Traversals`,group:`Trees`,parent:`dsa:trees`,tone:`dsa`,summary:`Preorder, inorder, postorder, level order. Iterative versions use an explicit stack or queue so you can talk about space.`,bullets:[`Inorder of a BST is sorted. That is the property, not 'inorder is always sorted' on any tree.`,`Level order is BFS with a queue. Record the level size before you drain it.`,`Recursion depth is O(h) stack space. A skewed tree makes that O(n), and it can blow a real thread stack.`],probe:`Iterative inorder?`,say:`Walk left pushing nodes, then pop, visit, then step right. Same nodes as the recursive version.`,example:`void inorder(Node* n, std::vector<Node*>& st) {
  while (n || !st.empty()) {
    while (n) { st.push_back(n); n = n->left; }
    n = st.back(); st.pop_back();
    visit(n);
    n = n->right;
  }
}`},{id:`dsa:bst`,label:`BST invariants`,group:`Trees`,parent:`dsa:trees`,tone:`dsa`,summary:`Every node is greater than its left subtree and smaller than its right subtree. Checking only the parent is not enough.`,bullets:[`Validate with a range (low, high) passed down, not with a local parent comparison alone.`,`Successor is the minimum of the right subtree, or the first ancestor you are a left child of.`,`Delete has three cases: leaf, one child, two children. Two children becomes 'replace with successor, then delete successor'.`],probe:`Is a heap a BST?`,say:`No. A heap is only ordered along the parent link. Inorder of a heap is not sorted.`,related:[`dsa:binsearch`],example:`bool valid(Node* n, long lo, long hi) {
  if (!n) return true;
  if (n->val <= lo || n->val >= hi) return false;
  return valid(n->left, lo, n->val) && valid(n->right, n->val, hi);
}`},{id:`dsa:lca`,label:`LCA`,group:`Trees`,parent:`dsa:trees`,tone:`dsa`,summary:`The lowest common ancestor is the first node whose subtree contains both targets, on the path from the root.`,bullets:[`If a node is one of the targets, it can be the LCA. Don't skip that case.`,`One recursion: left result, right result. If both sides return non-null, this node is the LCA.`,`With parent pointers, walk one up to the root into a set, then walk the other until you hit the set. Or equalize depths first.`],probe:`What if one node is not in the tree?`,say:`The simple recursion lies. I either pre-check both exist, or return a richer result that says 'found count'.`,example:`Node* lca(Node* n, Node* p, Node* q) {
  if (!n || n == p || n == q) return n;
  Node* L = lca(n->left, p, q);
  Node* R = lca(n->right, p, q);
  if (L && R) return n;
  return L ? L : R;
}`},{id:`dsa:graphs`,label:`Graphs`,group:`Graphs`,parent:`dsa:root`,tone:`dsa`,summary:`Nodes, edges, and a visited set. Grids are graphs. The object namespace on Windows is a graph too, but here we mean the interview version.`,bullets:[`Directed versus undirected changes cycles, degrees, and whether union-find applies.`,`Weighted versus unweighted changes the shortest-path tool.`,`Mark visited when you enqueue, not when you dequeue, or you will explode the queue.`],probe:`How do you represent a graph?`,say:`Adjacency lists unless the graph is tiny and dense. A matrix is O(n^2) memory and usually the wrong default.`,example:`std::vector<std::vector<int>> g(n);
g[u].push_back(v);
if (!directed) g[v].push_back(u);`},{id:`dsa:bfs`,label:`BFS & DFS`,group:`Graphs`,parent:`dsa:graphs`,tone:`dsa`,priority:!0,level:`senior`,revise:`Unweighted distance is BFS. A queue, a visited set, and no Dijkstra.`,summary:`BFS is a queue and finds unweighted distance. DFS is a stack, often recursion, and is how you explore or detect cycles.`,bullets:[`0-1 BFS (deque) when edge weights are only 0 and 1. Don't reach for Dijkstra yet.`,`Directed cycle: three colors. Gray means 'on the current path'. A back edge to gray is a cycle.`,`Grid problems: decide 4 or 8 neighbors, check bounds, and treat the visited matrix as the visited set.`,`DFS recursion on a deep graph can overflow a thread. Mention the iterative version if n is large.`],probe:`Shortest path in an unweighted maze?`,say:`BFS. The first time I reach the target is the fewest edges. DFS does not give me that.`,related:[`dsa:topo`],example:`int shortest(const std::vector<std::vector<int>>& g, int src, int dst) {
  std::queue<int> q;
  std::vector<int> dist(g.size(), -1);
  q.push(src); dist[src] = 0; // mark on enqueue
  while (!q.empty()) {
    int u = q.front(); q.pop();
    if (u == dst) return dist[u];
    for (int v : g[u]) if (dist[v] < 0) {
      dist[v] = dist[u] + 1;
      q.push(v);
    }
  }
  return -1;
}`},{id:`dsa:topo`,label:`Topological sort`,group:`Graphs`,parent:`dsa:graphs`,tone:`dsa`,summary:`An order of a directed acyclic graph where every edge goes forward. Courses, build systems, and task graphs.`,bullets:[`Kahn: repeatedly take nodes with indegree 0. If you cannot emit all nodes, there is a cycle.`,`DFS version: postorder, then reverse. A back edge means it is not a DAG.`,`If many nodes have indegree 0, the order is not unique. Say so if the problem asks for any order.`],probe:`How do you detect that the schedule is impossible?`,say:`Kahn finishes with nodes left over, or the DFS coloring finds a back edge. Same fact, two implementations.`,related:[`dsa:bfs`],example:`std::vector<int> kahn(const std::vector<std::vector<int>>& g) {
  int n = (int)g.size();
  std::vector<int> indeg(n);
  for (int u = 0; u < n; ++u)
    for (int v : g[u]) ++indeg[v];
  std::queue<int> q;
  for (int i = 0; i < n; ++i) if (indeg[i] == 0) q.push(i);
  std::vector<int> order;
  while (!q.empty()) {
    int u = q.front(); q.pop();
    order.push_back(u);
    for (int v : g[u]) if (--indeg[v] == 0) q.push(v);
  }
  if ((int)order.size() != n) return {}; // cycle
  return order;
}`},{id:`dsa:uf`,label:`Union-find`,group:`Graphs`,parent:`dsa:graphs`,tone:`dsa`,summary:`Disjoint sets with a parent array. Union by rank and path compression make it effectively constant time.`,bullets:[`Use it for undirected connectivity, cycle detection in an undirected graph, and accounts-merge style problems.`,`It does not do directed cycles. That is coloring or Kahn.`,`Almost O(1) per op is the line. Don't say O(1) as if it were a hash map, and don't say O(log n) as if you skipped compression.`],probe:`Number of provinces, or redundant connection?`,say:`Union-find. The redundant edge is the one whose endpoints were already in the same set. Kruskal is this structure after you sort the edges.`,related:[`dsa:mst`],example:`struct UF {
  std::vector<int> p, r;
  explicit UF(int n) : p(n), r(n) { std::iota(p.begin(), p.end(), 0); }
  int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
  bool unite(int a, int b) {
    a = find(a); b = find(b);
    if (a == b) return false;
    if (r[a] < r[b]) std::swap(a, b);
    p[b] = a;
    if (r[a] == r[b]) ++r[a];
    return true;
  }
};`},{id:`dsa:short`,label:`Shortest paths`,group:`Graphs`,parent:`dsa:graphs`,tone:`dsa`,summary:`Pick the algorithm from the weights. Using the wrong one is a bigger miss than a messy implementation.`,bullets:[`Unweighted: BFS. Weights 0 or 1: deque. Non-negative weights: Dijkstra with a heap.`,`Negative edges: Dijkstra is wrong. Bellman-Ford, and it also detects a negative cycle reachable from the source.`,`All pairs is Floyd-Warshall, O(n^3), only when n is small. Say the constraint.`],probe:`Why is Dijkstra wrong with a negative edge?`,say:`It finalizes a node too early. A later negative edge can make a path cheaper, and Dijkstra will not revisit it.`,related:[`dsa:heaps`],example:`// Dijkstra. Do not use this if any edge weight is negative.
std::vector<long> dist(n, INF);
using Node = std::pair<long, int>;
std::priority_queue<Node, std::vector<Node>, std::greater<Node>> pq;
dist[src] = 0; pq.push({0, src});
while (!pq.empty()) {
  auto [d, u] = pq.top(); pq.pop();
  if (d != dist[u]) continue;
  for (auto [v, w] : g[u])
    if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); }
}`},{id:`dsa:dp`,label:`Dynamic programming`,group:`Dynamic`,parent:`dsa:root`,tone:`dsa`,priority:!0,level:`senior`,revise:`State, transition, order. If the state does not fit in one sentence, do not start the table.`,summary:`State plus transition plus order. If you cannot name the state in one sentence, you are not ready to code it.`,bullets:[`Top-down with memo is the same recurrence as the table. Pick the one you can write without index errors.`,`The table's dimensions are the state. Extra dimensions you don't vary are waste.`,`Say what a cell means before you fill it. 'dp[i] is the best answer using the first i items.'`],probe:`How do you know it is DP and not greedy?`,say:`Greedy fails when a locally best choice blocks a better global one. If I can show that, I stop being greedy.`,example:`// best subarray ending at i. State first, then the loop order.
std::vector<long> dp(n);
dp[0] = a[0];
for (int i = 1; i < n; ++i)
  dp[i] = std::max(a[i], dp[i - 1] + a[i]);`},{id:`dsa:state`,label:`Choosing state`,group:`Dynamic`,parent:`dsa:dp`,tone:`dsa`,summary:`The state is every argument that changes between calls and that you cannot recompute from the others.`,bullets:[`Include the index, the remaining capacity, and a flag like 'have I bought already'. Leave out the whole array.`,`If two parameters always move together, they are one parameter. Look for that before you add a dimension.`,`The transition must land on a smaller state, or on a state you have already computed. That is the order.`],probe:`Your memo key is the whole input. What happened?`,say:`I memoized the wrong thing. The key should be the decision point, not a copy of the world.`,related:[`dsa:binanswer`],example:`// key is the decision point, not a copy of the input
std::unordered_map<long, int> memo; // pack (index, remaining) if both are small
int go(int i, int left) {
  long key = (long)i << 32 | left;
  if (auto it = memo.find(key); it != memo.end()) return it->second;
  // transitions land on a smaller i or a smaller left
  return memo[key] = /* ... */;
}`},{id:`dsa:knap`,label:`Knapsack`,group:`Dynamic`,parent:`dsa:dp`,tone:`dsa`,summary:`0/1 knapsack: each item once. Unbounded: as many as you want. The loop direction is the difference.`,bullets:[`0/1: iterate capacity downward so you don't reuse the item in the same pass.`,`Unbounded: iterate capacity upward so the new value can build on itself.`,`Subset sum and partition are knapsack with value equal to weight, stored as a bool.`,`Space can drop to one array. Mention it after the two-array version is correct.`],probe:`Why does the 0/1 loop go backwards?`,say:`So dp[w - weight] still means 'without this item'. Forwards, it would already include it. Unbounded coin change is that forward loop.`,related:[`dsa:coin`],example:`int knap01(const std::vector<int>& w, const std::vector<int>& v, int cap) {
  std::vector<int> dp(cap + 1);
  for (int i = 0; i < (int)w.size(); ++i)
    for (int c = cap; c >= w[i]; --c) // downward: item used at most once
      dp[c] = std::max(dp[c], dp[c - w[i]] + v[i]);
  return dp[cap];
}`},{id:`dsa:subseq`,label:`Subsequences`,group:`Dynamic`,parent:`dsa:dp`,tone:`dsa`,summary:`LIS and LCS. A subsequence keeps order and drops elements. A substring does not drop in the middle.`,bullets:[`LCS is the 2D table: match, take the diagonal plus one; else the max of up and left.`,`LIS n^2 is 'best sequence ending at i'. The n log n version is patience sorting with a tails array.`,`Say which complexity you are offering. n log n is not required until the constraint or the interviewer asks.`],probe:`Longest increasing subsequence at n = 10^5?`,say:`The tails array plus binary search, O(n log n). The quadratic DP will not pass.`,related:[`dsa:strings`,`dsa:edit`],example:`int lis_nlogn(const std::vector<int>& a) {
  std::vector<int> tails;
  for (int x : a) {
    auto it = std::lower_bound(tails.begin(), tails.end(), x);
    if (it == tails.end()) tails.push_back(x);
    else *it = x;
  }
  return (int)tails.size();
}`},{id:`dsa:talk`,label:`How you talk`,group:`Talk`,parent:`dsa:root`,tone:`dsa`,summary:`The senior signal is the narration: pattern, invariant, complexity, then code. Silence while you name the invariant is fine.`,bullets:[`Ask about duplicates, overflow, stability, and whether the original order must survive.`,`Mention the brute force in one sentence so they know you can solve it, then improve it.`,`Trie, monotonic stack, list reversal, and the hand-rolled cache each have a card. Don't improvise them from memory in the last five minutes.`,`If you switch approach, say why the first one died. Don't quietly rewrite.`],probe:`You have gone quiet for a minute. What should you say?`,say:`I am deciding between a hash map and a sort. The constraint is 10^5, so I want expected linear, and I am checking whether I need indices.`,example:`// Say, in this order, before the first real line:
// 1. n and the output
// 2. the brute force, one sentence
// 3. the invariant
// 4. time and space, 'expected' if you hashed
// If you switch, say why the first idea died.`},{id:`dsa:mono`,label:`Monotonic stack / queue`,group:`Linear`,parent:`dsa:linear`,tone:`dsa`,priority:!0,level:`senior`,revise:`The structure stays sorted. You pop the side that can never be the answer again.`,summary:`A stack or deque of indices whose values are monotonic. The next greater element is a stack. The sliding-window maximum is a deque.`,what:`You keep candidates in the order you saw them, and you drop a candidate the moment a newer one makes it useless. For the next greater element, a value left of a larger value can never be the next greater of anyone still to come. For a window maximum, an index that has fallen out of the window is dead, and a smaller value to the left of a larger one is also dead.`,bullets:[`Store indices, not values, so you can test the window bound.`,`Stack: next greater or next smaller, daily temperatures, histogram rectangle.`,`Deque: front is the current answer, back is where you push. Both ends pop. That is the window maximum.`,`Each index is pushed once and popped once, so the scan is O(n) even though there is a loop inside a loop.`],probe:`Maximum of every subarray of length k?`,say:`A deque of indices, values decreasing from the front. I pop the front when it leaves the window, and I pop the back while it is smaller than the new element. The front is the max. O(n).`,traps:[`A heap per window, O(n log k), when the deque is linear.`,`Storing values and then being unable to tell whether the max has slid out of the window.`],follow:[`Largest rectangle in a histogram. What does the stack store, and when do you pop?`,`The window is k = 1. What does the deque contain after each step?`],example:`std::vector<int> window_max(const std::vector<int>& a, int k) {
  std::deque<int> dq;
  std::vector<int> out;
  for (int i = 0; i < (int)a.size(); ++i) {
    while (!dq.empty() && dq.front() <= i - k) dq.pop_front();
    while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
    dq.push_back(i);
    if (i >= k - 1) out.push_back(a[dq.front()]);
  }
  return out;
}`,related:[`dsa:window`]},{id:`dsa:list`,label:`Linked lists`,group:`Linear`,parent:`dsa:linear`,tone:`dsa`,priority:!0,level:`senior`,revise:`Draw the two pointers. Save next before you overwrite it. A dummy head makes the head a normal node.`,summary:`Reversal, cycle, merge, and the node where two lists meet. The bugs are a lost next pointer and an off-by-one on the dummy.`,what:`A singly linked list gives you no random access and no previous pointer. Every algorithm is a handful of node pointers with an invariant you can point at. Fast and slow is the cycle detector and the middle. Reversal is three pointers. A dummy node is how delete and merge stop being special at the head.`,bullets:[`Reverse: prev, cur, next. next is saved before cur->next changes.`,`Cycle: Floyd. If they meet, the cycle exists. Reset one pointer to the head and walk both one step to find the entrance.`,`Merge k lists is a heap of heads, not k nested loops. Merge two is the dummy-head pattern.`,`Intersection of two lists: walk both, switch heads at the end. They meet after equalizing length. Or measure the lengths and line them up.`],probe:`Reverse a list in place. What do you lose if you are not careful?`,say:`The rest of the list. I keep next before I point cur back at prev. The new head is prev when cur becomes null.`,traps:[`Recursing down a list of a million nodes. That is a stack overflow, not a clever reverse.`,`Checking only cur->next for the end and then dereferencing null when the length is even.`],follow:[`Reverse nodes in groups of k. What do you do with the tail that is shorter than k?`,`Fast and slow meet. Why does resetting one pointer to the head find the entrance?`],example:`struct ListNode { int val; ListNode* next; };

ListNode* reverse(ListNode* head) {
  ListNode* prev = nullptr;
  while (head) {
    ListNode* nxt = head->next;
    head->next = prev;
    prev = head;
    head = nxt;
  }
  return prev;
}`,related:[`dsa:two`]},{id:`dsa:cache`,label:`LRU / LFU cache`,group:`Hash`,parent:`dsa:hash`,tone:`dsa`,priority:!0,level:`senior`,revise:`Hash map to a list iterator. Move on get. Evict from the other end. LFU adds a frequency.`,summary:`LRU is a hash map plus a list, O(1) get and put. LFU is the same idea with a bucket per frequency, and you evict the lowest frequency, oldest first.`,what:`The interview wants the data structure, not a distributed cache. LRU: the list order is recency, the map finds the node in O(1), splice moves it to the front. When size exceeds capacity, pop the back and erase that key. LFU: a map from key to (value, freq), and a map from freq to a list of keys. Evict the least recent key in the smallest frequency. Bump the frequency by moving the key to the next bucket. Track the minimum frequency so you do not scan.`,bullets:[`Capacity zero and a put of an existing key are the tests. Update does not grow the cache.`,`get must count as a use. A get that does not move the node is a bug.`,`One list cannot be LFU. Frequency is a second key. Ties inside a frequency are LRU.`,`std::list splice is O(1) and does not invalidate the other iterators. That is why the map stores iterators.`],probe:`Design an LRU cache with O(1) get and put.`,say:`unordered_map from key to a list iterator, and a list of pairs. get splices that node to the front. put updates or pushes front, and if I am over capacity I drop the back. I do not scan the list to find the key.`,traps:[`A map ordered by timestamp, O(log n), presented as O(1).`,`LFU that evicts the least recent key and ignores frequency.`,`Erasing from the list before erasing the map, then touching a dangling iterator.`],follow:[`How does LFU choose between two keys that have been used the same number of times?`,`put is called with a key that is already present, at capacity. What is the size after?`],example:`class LRU {
  int cap;
  std::list<std::pair<int, int>> order; // front = newest
  std::unordered_map<int, std::list<std::pair<int, int>>::iterator> at;
 public:
  explicit LRU(int c) : cap(c) {}
  int get(int k) {
    auto it = at.find(k);
    if (it == at.end()) return -1;
    order.splice(order.begin(), order, it->second);
    return it->second->second;
  }
  void put(int k, int v) {
    if (cap <= 0) return;
    if (auto it = at.find(k); it != at.end()) {
      it->second->second = v;
      order.splice(order.begin(), order, it->second);
      return;
    }
    if ((int)order.size() == cap) {
      at.erase(order.back().first);
      order.pop_back();
    }
    order.push_front({k, v});
    at[k] = order.begin();
  }
};`,jumps:[{label:`Cache, as a service`,to:`/design`,focus:`sd:cache`}],related:[`dsa:hash`]},{id:`dsa:sort`,label:`Quickselect & sorting`,group:`Search`,parent:`dsa:search`,tone:`dsa`,level:`senior`,revise:`nth is average linear if the pivot is honest. A full sort is n log n and you say which sort.`,summary:`Quickselect finds the kth by partitioning and recurring into one side. Sorting is the n log n tool when you need the whole order, not one rank.`,what:`Partition puts the pivot in its final index and rearranges the sides. Quickselect repeats on the side that contains k. Average time is linear if the pivot is random or the input is not adversarial. Worst case is quadratic, the same family as quicksort. std::nth_element is this, with a worst-case fallback you do not have to write. A full sort is introsort in the library: quicksort, heapsort when the depth gets bad, insertion sort on tiny runs. Say stable only if you need it. std::sort is not stable. std::stable_sort is.`,bullets:[`kth smallest is index k after a 0-based partition, if you defined the pivot that way. Say the index out loud.`,`Randomize the pivot or shuffle first if you claim average O(n). A sorted array and a fixed end pivot is the quadratic case.`,`Top-k can be quickselect, a size-k heap, or a partial sort. Heap is better when the stream does not fit, or k is tiny.`,`Lower bound after a sort is how you answer many rank queries. Don't re-sort per query.`],probe:`Find the kth largest without sorting the whole array.`,say:`Quickselect, or nth_element. I partition, and I only recur into the side that holds k. Average O(n), worst O(n^2) unless the pivot is chosen with a fallback. If k is small I may use a heap of size k instead.`,traps:[`Quickselect is always O(n). It is average O(n).`,`std::sort is stable. Equal elements may reorder.`,`Sorting to find one order statistic, then claiming you had no choice.`],follow:[`The pivot is always the last element and the array is sorted. What is the complexity?`,`You need the k smallest in any order, streaming. Heap or quickselect?`],example:`int partition(std::vector<int>& a, int lo, int hi) {
  int pivot = a[hi], i = lo;
  for (int j = lo; j < hi; ++j)
    if (a[j] < pivot) std::swap(a[i++], a[j]);
  std::swap(a[i], a[hi]);
  return i;
}
int kth(std::vector<int> a, int k) { // 0-based, average O(n)
  int lo = 0, hi = (int)a.size() - 1;
  while (lo <= hi) {
    int p = partition(a, lo, hi);
    if (p == k) return a[p];
    if (p < k) lo = p + 1;
    else hi = p - 1;
  }
  return -1;
}`,related:[`dsa:heaps`,`dsa:binsearch`]},{id:`dsa:trie`,label:`Trie`,group:`Trees`,parent:`dsa:trees`,tone:`dsa`,priority:!0,level:`senior`,revise:`One edge per character. A word ends at a node, it is not the node itself.`,summary:`A tree of prefixes. Insert and lookup are O(length), independent of how many words you stored, until the alphabet or the allocator says otherwise.`,what:`Each node is an array, or a map, of children, plus a bit that says a word ends here. Sharing prefixes is the point: 'cat' and 'car' share the 'ca' nodes. Autocomplete is a walk to the prefix and then a DFS of that subtree. A hashmap of the whole word is simpler when you never ask about prefixes. Say that trade before you build a trie out of habit.`,bullets:[`Alphabet 26 and lowercase is an array of 26. A unicode key is a map, and you say so.`,`The end marker matters. 'app' can be a word and also a prefix of 'apple'.`,`Delete is the one people skip: unmark the end, then prune nodes that have no children and are not ends.`,`On a board, raw new is fine if you say the production version owns the nodes. unique_ptr or a pool.`],probe:`When do you build a trie instead of hashing the strings?`,say:`When the queries are prefixes, or I am inserting and searching character by character, as in a word search on a board. A full-key lookup of a dictionary is a hash set.`,traps:[`A trie is always faster than a hash map. It is faster at prefixes, and it costs a pointer per character slot.`,`Forgetting the end bit, so every prefix looks like a stored word.`],follow:[`Word search on a board. Where does the trie stop you early?`,`How do you represent a child when the alphabet is not a-z?`],example:`struct Trie {
  struct Node {
    std::array<Node*, 26> next{};
    bool end = false;
  };
  Node root;
  void insert(std::string_view w) {
    Node* n = &root;
    for (char ch : w) {
      auto& slot = n->next[ch - 'a'];
      if (!slot) slot = new Node;
      n = slot;
    }
    n->end = true;
  }
  bool has_prefix(std::string_view w) const {
    const Node* n = &root;
    for (char ch : w) {
      n = n->next[ch - 'a'];
      if (!n) return false;
    }
    return true;
  }
};`,related:[`dsa:strings`]},{id:`dsa:segtree`,label:`Segment tree & Fenwick`,group:`Trees`,parent:`dsa:trees`,tone:`dsa`,level:`senior`,revise:`Fenwick is prefix sums with point updates. A segment tree is what you use when the operation is not invertible.`,summary:`Both answer range queries in O(log n) after O(n) build, with point or range updates. Fenwick is shorter. The segment tree is the general one.`,what:`A Fenwick tree (binary indexed tree) stores partial sums so a prefix is a walk of lowbit steps, i += i & -i on update and i -= i & -i on query. It wants an invertible operation, almost always addition. A segment tree stores the answer for a segment in each node and combines children with the same operation: sum, min, max, gcd. Lazy propagation pushes a range update down so you do not touch every leaf. If you only add at points and ask prefix sums, write the Fenwick. If you assign a range or you need range minimum, write the segment tree.`,bullets:[`Fenwick is 1-based in the usual loop. Index 0 is unused because lowbit of 0 is 0 and the loop never ends.`,`Range sum [l, r] on a Fenwick is prefix(r) - prefix(l - 1).`,`Segment tree size is 4n on an array implementation, not 2n, unless you are careful with the exact power of two.`,`Lazy is a promise stored on a node. You push it before you read or write a child. Forgetting the push is the bug.`],probe:`Point updates and prefix sums, n and q around 10^5. What do you write?`,say:`A Fenwick tree. add and prefix are both O(log n). A segment tree also works and is more code. A plain prefix array dies on the first update.`,traps:[`A Fenwick tree for range minimum. You cannot subtract minima.`,`Rebuilding a prefix array on every update and calling it log n.`,`1-based and 0-based mixed in the same Fenwick. The loop at 0 hangs.`],follow:[`Range add and range sum. Fenwick with a difference, or a lazy segment tree?`,`Why is the lowbit i & -i the length of the segment stored at i?`],example:`struct Fenwick {
  std::vector<long> bit; // 1-based
  explicit Fenwick(int n) : bit(n + 1) {}
  void add(int i, long d) {
    for (++i; i < (int)bit.size(); i += i & -i) bit[i] += d;
  }
  long prefix(int i) const { // sum of [0, i)
    long s = 0;
    for (; i > 0; i -= i & -i) s += bit[i];
    return s;
  }
  long range(int l, int r) const { return prefix(r) - prefix(l); }
};`,related:[`dsa:prefix`]},{id:`dsa:mst`,label:`MST`,group:`Graphs`,parent:`dsa:graphs`,tone:`dsa`,level:`senior`,revise:`Kruskal sorts edges and unions. Prim grows one cut with a heap. Both stop at n - 1 edges.`,summary:`A minimum spanning tree connects every node at minimum total weight, with no cycle. Kruskal and Prim are the two you should be able to start from memory.`,what:`Kruskal sorts edges by weight and adds an edge when its ends are in different union-find sets. It is happy on a sparse graph because the sort is E log E and the unions are nearly constant. Prim grows a single tree. The heap holds the cheapest edge that leaves the current cut, which is Dijkstra's shape with a different meaning: you record the edge into the tree, not a path length. A dense graph with a matrix can run Prim in O(n^2) without a heap. Negative weights are allowed. This is not shortest paths.`,bullets:[`If the graph is disconnected you get a forest. Say that, and count components, instead of forcing n - 1 edges.`,`Kruskal needs union-find. If you cannot write find with path compression, you are not done.`,`Prim's heap can contain stale edges. Skip a pop whose vertex is already in the tree, same as Dijkstra.`,`The MST is not unique when weights tie. Any correct one is usually accepted. Say 'a' minimum tree.`],probe:`Connect every city at minimum cable cost. Kruskal or Prim?`,say:`Kruskal if I already have the edge list: sort, union if not connected, stop at n - 1 edges. Prim if I am growing from one city and the graph is dense. Negative costs do not change the algorithm. A negative edge would break Dijkstra, and this is not Dijkstra.`,traps:[`Running Dijkstra from every node and calling the union of those paths a spanning tree.`,`Adding an edge whose ends are already connected. That is a cycle, and it is not free.`,`Refusing Kruskal because a weight is negative.`],follow:[`Two edges have the same weight. Can both MSTs be correct?`,`The graph has two components. What does Kruskal return, and how do you notice?`],example:`// Kruskal. edges are (weight, u, v). uf from the union-find card.
long kruskal(int n, std::vector<std::tuple<long, int, int>> edges, UF& uf) {
  std::sort(edges.begin(), edges.end());
  long cost = 0;
  int taken = 0;
  for (auto [w, u, v] : edges) {
    if (!uf.unite(u, v)) continue;
    cost += w;
    if (++taken == n - 1) break;
  }
  return taken == n - 1 ? cost : -1;
}`,related:[`dsa:uf`,`dsa:short`]},{id:`dsa:edit`,label:`Edit distance`,group:`Dynamic`,parent:`dsa:dp`,tone:`dsa`,level:`senior`,revise:`dp[i][j] is the distance between the prefixes a[0, i) and b[0, j). Match is free. Otherwise one edit.`,summary:`Levenshtein distance. Insert, delete, or replace one character. The table is the LCS table with a cost.`,what:`State: dp[i][j] is the minimum edits to turn the first i characters of a into the first j of b. If a[i-1] == b[j-1], the cell is the diagonal, no cost. Otherwise it is 1 plus the min of the diagonal (replace), the cell above (delete from a), and the cell to the left (insert into a). Base row and column are 0, 1, 2, ... because that many inserts or deletes turn an empty string into the prefix. Two strings of length n and m are O(nm) time. The rolling array is O(min(n, m)) memory if you only need the number.`,bullets:[`Say the cell out loud before the recurrence. The off-by-one is the empty prefix.`,`Replace is the diagonal, not 'the min of the three plus something I will fix later'.`,`If they only want the length, one row plus the previous diagonal is enough. If they want the operations, keep the parent or the full table.`,`Weighted edits are the same table with different costs. Don't invent a new problem.`],probe:`Minimum edits from word a to word b. What is a cell?`,say:`dp[i][j] is the distance between the prefixes of length i and j. Equal characters take the diagonal. Otherwise one plus the best of insert, delete, and replace. O(n m).`,traps:[`Treating it as LCS and returning n + m - 2 LCS without saying that this counts only insert and delete, not replace the same way.`,`Forgetting dp[0][j] = j, so every answer is short by the empty-string case.`],follow:[`They ask for the list of operations, not the number. What do you store besides the cost?`,`One string is huge and the other is 2 characters. What space do you actually need?`],example:`int edit(std::string_view a, std::string_view b) {
  std::vector<int> dp(b.size() + 1);
  std::iota(dp.begin(), dp.end(), 0);
  for (size_t i = 1; i <= a.size(); ++i) {
    int diag = dp[0];
    dp[0] = (int)i;
    for (size_t j = 1; j <= b.size(); ++j) {
      int above = dp[j];
      if (a[i - 1] == b[j - 1]) dp[j] = diag;
      else dp[j] = 1 + std::min({diag, above, dp[j - 1]});
      diag = above;
    }
  }
  return dp.back();
}`,related:[`dsa:subseq`]},{id:`dsa:coin`,label:`Coin change`,group:`Dynamic`,parent:`dsa:dp`,tone:`dsa`,level:`senior`,revise:`Unbounded knapsack. The capacity loop runs forward so a coin can be reused. Greedy coins are a trap.`,summary:`Fewest coins that sum to an amount, or the number of combinations. Coins may be reused unless the problem says otherwise. The loop direction is the whole question.`,what:`This is unbounded knapsack. dp[x] is the best way to make amount x. The transition tries every coin: dp[x] = min(dp[x], dp[x - coin] + 1), and you iterate x upward so dp[x - coin] may already include this coin. Downward would be the 0/1 version, each coin once. Combinations versus permutations is the order of the loops: coins outside and amount inside counts combinations. Amount outside counts permutations, and the interviewer will ask which one you built. Greedy, always taking the largest coin, is wrong for arbitrary denominations. It is right for canonical systems like US coins, and you should not assume that.`,bullets:[`Seed dp[0] = 0. Every other cell starts at an impossible value, amount + 1 or a large sentinel, not zero.`,`If the answer stays impossible, return -1. Don't return the sentinel.`,`Order matters for 'number of ways'. Say combinations or permutations before you write the loops.`,`The 0/1 cousin, each coin once, is the knapsack card. Point at the loop direction.`],probe:`Fewest coins to make amount, unlimited supply. Why not always take the largest coin?`,say:`Because a large coin can block a better combination. I fill dp upward: dp[x] is 1 plus the best of dp[x - coin] for each coin. dp[0] is 0. If dp[amount] is still the sentinel, it is impossible.`,traps:[`Greedy largest-coin on denominations you have not proved are canonical.`,`Looping the amount downward and wondering why a coin is only used once.`,`dp initialized to 0, so every amount looks free.`],follow:[`Count the combinations, not the fewest coins. Which loop is outside?`,`Each coin may be used at most once. Which direction does the amount loop run?`],example:`int coin_change(const std::vector<int>& coins, int amount) {
  const int INF = amount + 1;
  std::vector<int> dp(amount + 1, INF);
  dp[0] = 0;
  for (int coin : coins)
    for (int x = coin; x <= amount; ++x) // forward: reuse the coin
      dp[x] = std::min(dp[x], dp[x - coin] + 1);
  return dp[amount] > amount ? -1 : dp[amount];
}`,related:[`dsa:knap`]},{id:`dsa:choice`,label:`Decisions`,group:`Choice`,parent:`dsa:root`,tone:`dsa`,summary:`Greedy commits. Backtracking undoes. Bits are a third toolbox, not a mood. If the same state comes back, stop searching and store it.`,bullets:[`A greedy algorithm without a proof is a guess. Say the proof or don't commit.`,`Backtracking is DFS on the decision tree. Prune before you recurse, not after you have built the answer.`,`If two branches ask the same question, that is DP. Memoize the state you already named.`],probe:`The locally best coin is not the globally best. What do you switch to?`,say:`I stop being greedy. If the subproblems repeat I use DP. If they don't, I backtrack and prune.`,example:`// commit only when the local choice is safe
// otherwise: push choice, recur, pop
// if the state repeated, you wanted a table, not a search`},{id:`dsa:back`,label:`Backtracking`,group:`Choice`,parent:`dsa:choice`,tone:`dsa`,priority:!0,level:`senior`,revise:`Choose, explore, unchoose. Prune with a bound. State the branching so the complexity is not 'exponential, I guess'.`,summary:`Search a space of decisions and undo the last one when you return. Permutations, combinations, subsets, and N-queens are this shape.`,what:`The template is a recursive function that either records a finished solution or loops over the next choice, checks a prune, pushes, recurses, and pops. The pop is not optional. Forgetting it is why the second branch sees the first branch's leftovers. Complexity is the number of nodes in the decision tree. Subsets are O(2^n). Permutations are O(n!). Say which one you are in. Sorting the candidates and skipping duplicates is how you avoid repeated combinations. If the same partial state is solved twice, leave backtracking and write the DP.`,bullets:[`The prune belongs before the recursive call. A prune after you have copied the path does not save the copy.`,`Combinations: start the loop at the previous index, so order does not count twice.`,`Permutations: a used array, or swap the current slot with each later index and swap back.`,`Board problems, sudoku and N-queens, are the same template plus a constraint check that is cheaper than finishing the board.`],probe:`Generate all subsets. What is the time, and where is the undo?`,say:`Each element is in or out, so 2^n leaves, and the work to copy a subset makes it O(n 2^n). The undo is the pop_back after the recursive call. If I need the best subset under a capacity instead of all of them, I stop enumerating and use knapsack.`,traps:[`Calling it DP because it is recursive. No overlapping subproblem, no table.`,`Popping before the recursive call returns, or not popping at all.`,`A complexity of 'exponential' with no base. Say 2^n or n!.`],follow:[`The input has duplicate numbers and they want unique combinations. What do you sort, and what do you skip?`,`N-queens. What do you check in O(1) so the prune is not a scan of the whole board?`],example:`void subsets(const std::vector<int>& a, int i, std::vector<int>& path,
             std::vector<std::vector<int>>& out) {
  if (i == (int)a.size()) { out.push_back(path); return; }
  subsets(a, i + 1, path, out);          // leave a[i] out
  path.push_back(a[i]);
  subsets(a, i + 1, path, out);          // take a[i]
  path.pop_back();                       // undo
}`,related:[`dsa:dp`,`dsa:state`]},{id:`dsa:greedy`,label:`Greedy`,group:`Choice`,parent:`dsa:choice`,tone:`dsa`,level:`senior`,revise:`Commit only with an exchange argument. If a local choice can regret, it is not greedy.`,summary:`Take the step that looks best and never undo it. Interval scheduling, jump game, and Huffman work. Arbitrary coin systems do not.`,what:`A greedy algorithm sorts or scans once and commits. The proof is an exchange: if your choice and an optimal solution differ at the first decision, you can swap the optimal decision for yours without getting worse. Interval scheduling by earliest finish time has that proof. Jump game works because the furthest reach only grows. Huffman works by merging the two lightest. Coin change on arbitrary denominations does not: a locally largest coin can block an exact combination. When you cannot say the exchange, use DP or backtracking and say why greedy died.`,bullets:[`Name the sort key. Earliest finish, furthest reach, smallest cost. 'Greedy' is not a key.`,`If you sort, the sort is part of the complexity. O(n log n) plus a linear scan is the usual answer.`,`A counterexample with three items is enough to kill a greedy idea. Give it before you write DP.`,`Activity selection, minimum platforms, and jump game II are the ones to have cold.`],probe:`Schedule the most meetings in one room. What do you sort by, and why not by start time?`,say:`By finish time. Taking the meeting that ends first leaves the largest remainder. Sorting by start does not have that exchange. The scan then takes the next meeting that starts at or after the current finish. O(n log n).`,traps:[`Greedy because the input is sorted. Sorted is not a proof.`,`Largest coin first, on denominations you invented in the example.`,`A greedy scan that quietly backtracks. That is search.`],follow:[`Give a coin set where the largest-first choice is wrong.`,`Jump game: you only need to know if the last index is reachable. What one variable do you keep?`],example:`int most_meetings(std::vector<std::pair<int, int>> a) { // start, finish
  std::sort(a.begin(), a.end(), [](auto& x, auto& y) { return x.second < y.second; });
  int taken = 0, end = INT_MIN;
  for (auto [s, f] : a)
    if (s >= end) { end = f; ++taken; }
  return taken;
}`,related:[`dsa:intervals`,`dsa:coin`]},{id:`dsa:bits`,label:`Bit manipulation`,group:`Choice`,parent:`dsa:choice`,tone:`dsa`,level:`senior`,revise:`Unsigned for bit boards. lowbit is x & -x. A power of two is x && (x & (x - 1)) == 0.`,summary:`Masks, xor, shifts, and popcount. The interview versions are small. The traps are signed shifts and operator precedence.`,what:`Treat the integer as 32 or 64 independent bits and say which width you mean. xor is its own inverse, so a ^ a is 0 and a ^ 0 is a. That is the single-number problem and the reason you can swap with xor, which you should not do in real code. x & (x - 1) clears the lowest set bit. x & -x isolates it, which is also the Fenwick lowbit. Shifting a signed negative is not how you divide. Use an unsigned type for a mask. << and >> bind looser than addition, so parentheses are part of the answer. C++20 has std::popcount, std::countl_zero, and rotl. Know the loop too, in case they want it written out.`,bullets:[`Say the width. 1 << 31 on a signed 32-bit int is undefined. 1u << 31 is fine.`,`Checking a bit is (x >> k) & 1, or x & (1u << k). Parentheses. & loses to ==.`,`xor of the whole array finds the value that appears once when every other value appears twice.`,`Subsets of a mask: for (int s = m; s; s = (s - 1) & m). n * 2^n over all masks, which is the DP-on-subsets loop.`],probe:`Every element appears twice except one. How do you find it in linear time and constant memory?`,say:`xor the array. Pairs cancel, the singleton remains. If there are two singletons I still xor, then split the array on a bit where the two differ.`,traps:[`1 << n with a signed int and n >= 31. That is undefined, not a clever mask.`,`Using ^ to swap in production code. It breaks when the two locations alias, and it is harder to read than a temporary.`,`Arithmetic right shift of a negative number, presented as a division by two. It rounds the wrong way, and the old language left the direction implementation-defined.`],follow:[`Two numbers appear once, the rest twice. How do you split them after the first xor?`,`Count the set bits without a library call. What loop do you write?`],example:`unsigned lowbit(unsigned x) { return x & -x; }
bool is_pow2(unsigned x) { return x && (x & (x - 1)) == 0; }
int bits(unsigned x) { // Kernighan, or std::popcount in C++20
  int n = 0;
  while (x) { x &= x - 1; ++n; }
  return n;
}
int single(const std::vector<int>& a) {
  int x = 0;
  for (int v : a) x ^= v;
  return x;
}`},{id:`dsa:telem`,label:`Telemetry drills`,group:`Telemetry drills`,parent:`dsa:root`,tone:`dsa`,summary:`Coding prompts wearing a sensor. Same bar as any other round: invariant, complexity, and the input that makes the obvious code lie.`,bullets:[`Say expected versus worst case. A hash of event keys is expected linear, and a hostile key is a real input.`,`The failure mode is a wrong parent, a missed beacon, or an allocation of an attacker-chosen length. Name it before the loop.`,`Untrusted bytes are not an array problem until you have rejected the frame.`],probe:`How do you start a telemetry prompt that looks like a system design?`,say:`I turn it back into a function. Input, output, bound, then the structure. The fleet story can wait until the complexity is on the board.`,example:`// n events, say the bound, then the structure
// hash: expected O(1), not a promise
// length from the wire: check, then slice, never allocate first`},{id:`dsa:tree`,label:`Process tree`,group:`Telemetry drills`,parent:`dsa:telem`,tone:`dsa`,priority:!0,level:`senior`,revise:`Key is PID plus start time. A child that arrives first waits. Never attach on PID alone.`,summary:`Rebuild a process tree from create events that arrive out of order, on a system that reuses PIDs.`,what:`Each create event has a process id, a start time, a parent id, and the parent's start time when the sensor knew it. The node key is (pid, start), not pid. Windows will reuse a pid. If you link on pid alone, the new process inherits the old one's children. Events are not sorted: a child can arrive before its parent. You insert the child, hang it on a pending list keyed by the parent key, and drain that list when the parent arrives. If the parent start is missing, you do not guess. The design write-up of the same service is on the process-tree card. This card is the function.`,bullets:[`Expected O(n) with a hash map from key to node, plus a pending multimap. Worst case is a degenerate hash.`,`Space is O(n) for the nodes plus the unresolved children. Say what you do when a parent never arrives.`,`A query that only has a pid is ambiguous. Return the candidates or refuse.`],probe:`Given create events (pid, start, parent pid, parent start) in any order, build the parent edges. PIDs are reused. What is the complexity?`,say:`Key every process on pid plus start time. Hash map, expected O(1) per event, O(n) overall. If the parent key is already inserted I link. If not, I push the child onto a pending list for that key and link it when the parent event arrives. I never link on pid alone. A parent that never comes stays unresolved. That is O(n) extra space.`,walk:[`Define the key as pid and start. Parent start of zero means unknown, not 'pid 0'.`,`On each event, assign a node id and store key to id.`,`If the parent key is present, set the edge. Otherwise append this node to pending[parent key].`,`After inserting, if this key has pending children, point them at this node and drop the list.`,`Parents that never arrive stay pending. Do not scan for 'the live process with that pid'.`],traps:[`A map from pid to node. The second life of that pid steals the children.`,`Sorting by time and assuming the parent is earlier in the batch. The stream is not a total order.`,`O(n^2) parent scans, presented as simpler, without saying n is events per host per day.`],example:`struct Key { uint32_t pid; uint64_t start; };
struct Ev { Key self; Key parent; }; // parent.start == 0: unknown
void build(const std::vector<Ev>& ev, std::vector<int>& parent_of) {
  auto hash = [](Key k) { return (size_t)k.pid ^ (size_t)(k.start * 0x9E3779B97F4A7C15ull); };
  auto eq = [](Key a, Key b) { return a.pid == b.pid && a.start == b.start; };
  std::unordered_map<Key, int, decltype(hash), decltype(eq)> id(0, hash, eq);
  std::unordered_map<Key, std::vector<int>, decltype(hash), decltype(eq)> wait(0, hash, eq);
  for (const Ev& e : ev) {
    int me = (int)parent_of.size();
    parent_of.push_back(-1);
    id[e.self] = me;
    if (e.parent.start) {
      if (auto it = id.find(e.parent); it != id.end()) parent_of[me] = it->second;
      else wait[e.parent].push_back(me);
    }
    if (auto w = wait.find(e.self); w != wait.end()) {
      for (int c : w->second) parent_of[c] = me;
      wait.erase(w);
    }
  }
}`,jumps:[{label:`Process tree service`,to:`/design`,focus:`sd:graph`},{label:`Injection observables`,to:`/threats`,focus:`th:inject`}],related:[`dsa:hash`]},{id:`dsa:beacon`,label:`Beacon window`,group:`Telemetry drills`,parent:`dsa:telem`,tone:`dsa`,priority:!0,level:`senior`,revise:`Sort if you must, then a sliding window of gaps. Regular means max gap minus min gap, not a pretty average.`,summary:`Detect a nearly constant cadence inside a time window. Jitter is a bound. A mean gap is not a detector.`,what:`You get timestamps for one series, already one host and one destination or you have grouped them. A beacon is a run of events whose gaps are almost equal. Sort if the series is not sorted, which is O(n log n) and you say so. Then walk a right endpoint and advance a left endpoint while the window is wider than W. The gaps inside that window are the values. Keep their min and max in monotonic deques, the same trick as a sliding-window maximum. If the window holds at least k events and max(gap) - min(gap) is within the jitter, you have a candidate. One long sleep must fall out of the window or it dominates the max.`,bullets:[`O(n log n) if you sort, then O(n) for the two deques. Space O(n).`,`State k, W, and the jitter as parameters. They are the detector, not magic numbers you hide.`,`A histogram of all gaps is a different answer: O(n) buckets, and it ignores whether the regular gaps were contiguous.`],probe:`Given sorted timestamps, report whether some window of duration W holds at least k events whose gaps differ by at most a jitter. Complexity?`,say:`Two pointers on the timestamps, O(n). Inside the window I keep the min and max gap with monotonic deques, also O(n). I flag when the event count is at least k and max gap minus min gap is at most the jitter. If the input is not sorted I sort first and the bound becomes O(n log n). A mean gap would hide one huge stall.`,walk:[`Sort timestamps if needed. Say that cost separately.`,`Gaps are t[i+1] - t[i]. The window of events [L, R] owns gaps [L, R).`,`Advance R. Move L while t[R] - t[L] > W. Drop deque indices that fell left of L.`,`Push the new gap onto a decreasing deque and an increasing deque.`,`If R - L + 1 >= k and front max minus front min <= jitter, emit the window.`],traps:[`Average gap under the jitter. One stall and many fast retries still look periodic.`,`A nested loop per window with no deque, called O(n), when it is O(n W).`,`Comparing absolute times to a period without converting to gaps first.`],example:`bool beacon(const std::vector<int64_t>& t, int64_t W, int64_t jitter, int k) {
  const int n = (int)t.size();
  std::deque<int> mx, mn; // indices of gaps inside the current window
  auto gap = [&](int i) { return t[i + 1] - t[i]; };
  for (int L = 0, R = 1; R < n; ++R) {
    while (t[R] - t[L] > W) ++L;
    while (!mx.empty() && mx.front() < L) mx.pop_front();
    while (!mn.empty() && mn.front() < L) mn.pop_front();
    int g = R - 1;
    while (!mx.empty() && gap(mx.back()) <= gap(g)) mx.pop_back();
    while (!mn.empty() && gap(mn.back()) >= gap(g)) mn.pop_back();
    mx.push_back(g);
    mn.push_back(g);
    if (R - L + 1 >= k && gap(mx.front()) - gap(mn.front()) <= jitter) return true;
  }
  return false;
}`,related:[`dsa:window`,`dsa:mono`]},{id:`dsa:topk`,label:`Top-K rules`,group:`Telemetry drills`,parent:`dsa:telem`,tone:`dsa`,level:`senior`,revise:`Exact is a count map plus a heap of size K. A sketch is for when the id space is hostile. Count-min overestimates.`,summary:`The noisiest rule ids in a stream. Exact if the id set is yours. A count-min sketch if you cannot store every id.`,what:`If the ids are your own rule ids, there are thousands, not billions. Count them in a hash map, expected O(n), then keep a min-heap of size K while you scan the unique counts. That is O(u log K) after the count, and it is exact. A heap of the last K events is not this problem. If the id is attacker-controlled, or the cardinality does not fit in memory, a count-min sketch uses a fixed table: several rows, each a hash. Every event increments one cell per row. The estimate is the minimum across rows. It never underestimates, so a rare id can look hotter than it is, and a truly hot id will not look cold. You still keep a small heap of candidates, and you say the error is a fraction of the stream length, not zero.`,bullets:[`Exact: expected O(n) counts, then O(u log K). Space O(u).`,`Sketch: O(1) per event, space O(depth times width), independent of u. Width is about 2/epsilon.`,`Say which one you picked and what a lie looks like. The sketch's lie is an over-count.`],probe:`A stream of rule ids, too long to sort twice. Return the K ids with the highest counts. What do you store?`,say:`If the ids are our rules, a hash map of counts and a min-heap of size K. Expected linear in the stream, then u log K. If I cannot bound u, a count-min sketch with a fixed table, and I tell them the estimate only goes up. I do not claim the sketch is exact.`,walk:[`Ask whether the id space is bounded by the product or by the attacker.`,`Bounded: increment a hash map. Then push (count, id) into a min-heap and pop when the heap exceeds K.`,`Unbounded: pick epsilon and delta. Width about 2/epsilon, depth about log(1/delta). Increment one column per row.`,`Estimate is the min across the depth hashes. Keep a heap of the heavy candidates you have actually seen, not of every cell.`,`State the failure: two rare ids can share a bucket and look frequent. A hot id does not disappear.`],traps:[`A max-heap of every event, which is just sorting and uses O(n) memory.`,`Count-min underestimates, so we might miss a noisy rule. It does not underestimate.`,`Top K by latest timestamp. The question was frequency.`],example:`std::vector<int> topk(const std::vector<int>& ids, int k) {
  std::unordered_map<int, int> freq;
  for (int id : ids) ++freq[id]; // expected O(n), space O(u)
  using P = std::pair<int, int>; // count, id
  std::priority_queue<P, std::vector<P>, std::greater<P>> heap;
  for (auto [id, c] : freq) {
    heap.push({c, id});
    if ((int)heap.size() > k) heap.pop(); // O(u log k)
  }
  std::vector<int> out;
  while (!heap.empty()) { out.push_back(heap.top().second); heap.pop(); }
  return out;
}
// hostile ids: ++table[r][hash_r(id)]; estimate = min over r. Never low.`,related:[`dsa:heaps`,`dsa:hash`]},{id:`dsa:dedupe`,label:`Dedup with TTL`,group:`Telemetry drills`,parent:`dsa:telem`,tone:`dsa`,level:`senior`,revise:`The key includes the schema version. Expire with a queue, and only erase a key if the queued time is still the stored time.`,summary:`Drop a repeat of the same event inside a TTL. A new schema version is not a repeat. The map must not grow without bound.`,what:`The key is the identity the product means, mixed with the schema version, not the receive timestamp and not a pointer. Version belongs in the key so a parser change does not throw away a new shape as a duplicate of the old bytes. On each event at time t, expire from the front of a deque anything older than the TTL. Erase the map entry only when the stored time equals that queued time, because a later sighting refreshed it. Then if the key is still inside the TTL, drop the event. Otherwise store t and push (t, key). Expected O(1) per event. Space is the number of distinct keys inside one TTL window, not the length of the stream. A clock that jumps backward must not underflow the subtraction.`,bullets:[`Expected O(1) amortized per event if every queued pair is popped once. Space O(distinct keys in the window).`,`Lazy delete on read is fine only if you still bound the map. A key that never repeats again stays forever unless something sweeps.`,`Schema version in the key. Receipt time is not part of the key.`],probe:`Dedup events for a TTL. The same logical event may be re-parsed under a new schema. How do you key it, and what is the space?`,say:`Key is schema version mixed with the stable id, not the arrival time. Hash map of key to last seen, plus a deque of (time, key) so I can expire. Expected O(1) per event. Space is the distinct keys in one TTL, because I pop the deque and erase only if that timestamp is still the one stored. A clock step backward is not an underflow.`,walk:[`Build the key from schema version and the identity fields. Leave out fields that change on every hop.`,`While the deque front is older than ttl, pop it and erase the map entry only if map[key] equals that timestamp.`,`If the key is present and now is within ttl of the stored time, it is a duplicate.`,`Otherwise set the stored time to now and push the pair. A refresh must not leave the old pair able to delete the new time.`,`If now < stored time, treat the clock jump as a new sighting or as 'still inside', and say which. Do not subtract.`],traps:[`Keying on the address of the buffer, or on the raw payload including a timestamp that always changes.`,`Erasing the key when an old deque entry pops, after the key was seen again.`,`An unbounded map with a comment that says TTL, and no structure that enforces it.`],example:`struct Seen {
  std::unordered_map<uint64_t, uint64_t> last;
  std::deque<std::pair<uint64_t, uint64_t>> q; // time, key
  uint64_t ttl;
  static uint64_t mix(uint32_t schema, uint64_t id) {
    return id ^ (0x9E3779B97F4A7C15ull * schema);
  }
  bool fresh(uint64_t key, uint64_t now) {
    while (!q.empty() && now > q.front().first && now - q.front().first > ttl) {
      auto [t, k] = q.front();
      q.pop_front();
      if (auto it = last.find(k); it != last.end() && it->second == t) last.erase(it);
    }
    if (auto it = last.find(key); it != last.end() && now >= it->second && now - it->second <= ttl)
      return false;
    last[key] = now;
    q.emplace_back(now, key);
    return true;
  }
};`,related:[`dsa:hash`]},{id:`dsa:parse`,label:`Safe framing`,group:`Telemetry drills`,parent:`dsa:telem`,tone:`dsa`,priority:!0,level:`senior`,revise:`Check the length against the bytes you still have and against a cap. Then slice. Never allocate the claimed length first.`,summary:`Pull length-prefixed frames out of an untrusted buffer. Overflow and a huge length are rejects, not truncations.`,what:`The frame is a little-endian u32 length and then that many bytes. The length is attacker-controlled. You need four bytes before you read it. You reject if the length is above a cap you chose, on the order of a megabyte for an event, not two gigabytes because a u32 allows it. You reject or ask for more data if the length is greater than the bytes still in the buffer. The comparison is len > n - off - 4 after you have already proved that off + 4 does not pass n. The expression off + 4 + len < n is the bug: the addition wraps. You do not call malloc with the untrusted length. A short buffer at the end of a finished stream is a reject. A short buffer in a streaming reader is need-more. Say which API you are writing. Time is O(n) to walk the bytes once. Extra space is O(1) beyond the output slices into the existing buffer.`,bullets:[`O(n) time, O(1) extra memory if the payload is a span into the input. Copying is a separate cost you name.`,`Cap first, then remaining, then slice. Allocation is not a parser.`,`A length inside the payload that indexes a second buffer is a second check. One check does not cover both.`],probe:`Parse a buffer of length-prefixed frames from an untrusted sensor. What do you reject, and what is the complexity?`,say:`I read a u32 only when four bytes remain. If it is over the cap, I reject and do not allocate. If it is longer than the bytes left, I reject on a finished buffer. The check is against n - off - 4, not an addition that can wrap. Then I slice. Walking the buffer is O(n), and I do not allocate the claimed size.`,walk:[`If fewer than four bytes remain on a finished buffer, reject. Do not read past n.`,`Load the u32. State the endianness. Reject if len > cap.`,`Reject if len > n - off - 4. That subtraction is safe only because off <= n - 4.`,`Hand back a pointer and a length into the existing buffer. Advance off by 4 + len, which cannot wrap once len is capped and in range.`,`Only then parse fields inside the slice. A nested length repeats the same checks.`],traps:[`malloc(len) and then memcpy. The length was the attack.`,`if (off + 4 + len <= n). The sum wraps for a large len.`,`A signed int length, compared after a conversion you did not look at.`,`Truncating the payload to the bytes you have and parsing a partial frame as valid.`],example:`bool next_frame(const uint8_t* buf, size_t n, size_t& off, const uint8_t*& p, uint32_t& len) {
  constexpr uint32_t kMax = 1u << 20;
  if (off > n || n - off < 4) return false;
  uint32_t claim = 0;
  std::memcpy(&claim, buf + off, 4); // little-endian host; swap if it is not
  if (claim > kMax) return false;
  if ((size_t)claim > n - off - 4) return false;
  p = buf + off + 4;
  len = claim;
  off += 4u + (size_t)claim;
  return true;
}`}]);export{t};