import type { Language, Lesson } from "../lessons";

// Graph code uses plain int arrays, so it is written once in C. It is also valid C++; Java is derived.
export function toJava(c: string): string {
  return c
    .replace(/^(int|void) (?=\w+\()/gm, "static $1 ")
    .replace(/^int (\w+)\[(\w+)\];/gm, "static int[] $1 = new int[$2];")
    .replace(/^int (\w+);/gm, "static int $1;")
    .replace(/int (\w+)\[(\w+)\](?: = \{0\})?;/g, "int[] $1 = new int[$2];")
    .replace(/int (\w+)\[\]/g, "int[] $1")
    .replace(/printf\("%d\\n", /g, "System.out.println(");
}
const code = (Python: string, c: string): Record<Language, string> => ({
  Python, Java: toJava(c), "C++": (c.includes("printf") ? "#include <cstdio>\n\n" : "") + c, C: (c.includes("printf") ? "#include <stdio.h>\n\n" : "") + c,
});

const dsuPy = `def find(p, x):
    while p[x] != x:
        p[x] = p[p[x]]
        x = p[x]
    return x

`;
const dsuC = `int find(int p[], int x) {
    while (p[x] != x) {
        p[x] = p[p[x]];
        x = p[x];
    }
    return x;
}

`;
const limits = "Vertices are 0 to n - 1. n ≤ 100, up to 1000 edges. Edges are a flat list in C, C++ and Java.";

export const graphs: Lesson = {
  theory: [
    ["What is it?", "A set of vertices (items) joined by edges (relationships). V is the number of vertices, E the number of edges."],
    ["Why and where?", "Maps, social networks, computer networks, course prerequisites and build dependencies."],
    ["Directed and weighted", "A directed edge goes one way. A weighted edge carries a cost. Otherwise edges go both ways, or all cost the same."],
    ["Paths, cycles, connectivity", "A path follows edges between vertices. A cycle returns to its start. An undirected graph is connected if every vertex reaches every other. A DAG is a directed graph without cycles."],
    ["Degree", "Degree counts edges at a vertex. In directed graphs, indegree counts incoming and outdegree outgoing edges."],
    ["Example", "0 - 1 - 2     3 - 4\nTwo components. Vertex 1 has degree 2. The path 0 → 1 → 2 has length 2."],
    ["Adjacency matrix", "A V×V table. Edge lookup O(1), listing neighbours O(V), space O(V²). Good for dense graphs."],
    ["Adjacency list", "Each vertex stores its neighbours. Space O(V+E), listing neighbours O(degree), edge lookup O(degree). Good for sparse graphs."],
    ["Edge list", "A list of (u, v) pairs. Space O(E), lookup O(E). Suits Kruskal and Bellman-Ford."],
    ["Lists using arrays", "head[u] is u’s first edge, next[i] the following one and to[i] its target. This is a linked list stored in arrays, used in the code below."],
    ["BFS", "Use a queue and mark on entry; visits level by level, e.g. 0, then 1 and 2, then 3. Finds fewest-edge paths. O(V+E) time, O(V) space."],
    ["DFS", "Go as deep as possible, then backtrack: 0 → 1 → 3, back, then 2. For structure and cycles. O(V+E), O(V)."],
    ["Connected components", "Start a traversal at each unvisited vertex; each start is one component. O(V+E), O(V)."],
    ["Cycle, undirected", "In DFS, a visited neighbour reached by a different edge than the one used to arrive means a cycle. Triangle 0-1-2 has one. O(V+E), O(V)."],
    ["Cycle, directed", "Reaching a vertex still on the DFS stack means a cycle, e.g. 0→1→2→0. O(V+E), O(V)."],
    ["Topological sort", "Order a DAG so each edge points forward: 0→1, 0→2 gives 0, 1, 2. Reverse DFS finishing order. O(V+E), O(V)."],
    ["Kahn’s algorithm", "Repeatedly remove a vertex with indegree 0. If some remain, there is a cycle. O(V+E), O(V)."],
    ["Dijkstra", "Settle the closest unsettled vertex, then relax its edges. No negative weights. From 0 with 0→1 (4), 0→2 (1), 2→1 (2): distance to 1 is 3. O((V+E) log V) with a heap."],
    ["Bellman-Ford", "Relax every edge V-1 times. Handles negative weights; a further improvement reveals a reachable negative cycle. O(VE), O(V)."],
    ["Floyd-Warshall", "For each middle vertex k, try d[i][k] + d[k][j] for all pairs. All-pairs distances for small graphs. O(V³), O(V²)."],
    ["Prim", "Grow one tree by adding the cheapest edge leaving it. Connected, undirected, weighted graphs. O(E log V) with a heap."],
    ["Kruskal", "Take edges from cheapest, skipping any that would form a cycle: weights 1, 2, 3 on a triangle keep 1 and 2. O(E log E)."],
    ["Disjoint set union", "Each set is a tree with a representative. union joins two roots, e.g. union(0,1) then find(1) equals find(0). Space O(V)."],
    ["Path compression", "While finding, point nodes closer to the root. With union by size, operations are nearly O(1) amortised; compression alone gives O(log V) amortised."],
    ["Bipartite check", "Colour neighbours with opposite colours during BFS. A clash means an odd cycle; a square works, a triangle does not. O(V+E), O(V)."],
  ],
  exampleTitle: "Count each vertex’s degree from an edge list",
  code: code(`def degrees(n, edges):
    d = [0] * n
    for u, v in edges:
        d[u] += 1
        d[v] += 1
    return d`, `// e holds m pairs; d has n entries
void degrees(int n, int e[], int m, int d[]) {
    for (int i = 0; i < n; i++) d[i] = 0;
    for (int i = 0; i < 2 * m; i++) d[e[i]]++;
}`),
  algorithms: [
    {
      name: "BFS and DFS", steps: "Print the vertices reached from vertex 0 in a directed graph. BFS uses a queue; DFS uses recursion. Newest edges are explored first.", complexity: "O(V+E) time, O(V+E) space.",
      code: code(`def build(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].insert(0, v)
    return adj

def bfs(n, edges):
    adj, seen, queue = build(n, edges), {0}, [0]
    for u in queue:
        print(u)
        for v in adj[u]:
            if v not in seen:
                seen.add(v)
                queue.append(v)

def dfs(n, edges):
    adj, seen = build(n, edges), set()
    def visit(u):
        seen.add(u)
        print(u)
        for v in adj[u]:
            if v not in seen:
                visit(v)
    visit(0)`, `int head[100];
int nxt[1000];
int to[1000];
int seen[100];
void build(int n, int e[], int m) {
    for (int i = 0; i < n; i++) { head[i] = -1; seen[i] = 0; }
    for (int i = 0; i < m; i++) {
        to[i] = e[2 * i + 1];
        nxt[i] = head[e[2 * i]];
        head[e[2 * i]] = i;
    }
}
void bfs(int n, int e[], int m) {
    build(n, e, m);
    int q[100];
    int front = 0, back = 1;
    q[0] = 0;
    seen[0] = 1;
    while (front < back) {
        int u = q[front++];
        printf("%d\\n", u);
        for (int i = head[u]; i >= 0; i = nxt[i]) {
            if (seen[to[i]] == 0) { seen[to[i]] = 1; q[back++] = to[i]; }
        }
    }
}
void visit(int u) {
    seen[u] = 1;
    printf("%d\\n", u);
    for (int i = head[u]; i >= 0; i = nxt[i]) {
        if (seen[to[i]] == 0) visit(to[i]);
    }
}
void dfs(int n, int e[], int m) {
    build(n, e, m);
    visit(0);
}`),
    },
  ],
  problems: [
    { level: "Easy", title: "Find if a path exists", statement: "Decide whether two vertices are connected in an undirected graph.", format: `${limits} Output: 1 or 0.`, example: "Input: n=3, edges (0,1),(1,2), 0 to 2  Output: 1", approach: "Join the ends of every edge with union-find, then compare roots.", complexity: "Time O((V+E) log V) bound, space O(V)", solution: code(`${dsuPy}def has_path(n, edges, a, b):
    p = list(range(n))
    for u, v in edges:
        p[find(p, u)] = find(p, v)
    return int(find(p, a) == find(p, b))`, `${dsuC}int hasPath(int n, int e[], int m, int a, int b) {
    int p[100];
    for (int i = 0; i < n; i++) p[i] = i;
    for (int i = 0; i < m; i++) p[find(p, e[2 * i])] = find(p, e[2 * i + 1]);
    return find(p, a) == find(p, b) ? 1 : 0;
}`) },
    { level: "Easy", title: "Number of connected components", statement: "Count the separate groups in an undirected graph.", format: `${limits} Output: count.`, example: "Input: n=5, edges (0,1),(1,2),(3,4)  Output: 2", approach: "Start with n groups. Each edge that joins two different roots removes one.", complexity: "Time O((V+E) log V) bound, space O(V)", solution: code(`${dsuPy}def components(n, edges):
    p, count = list(range(n)), n
    for u, v in edges:
        a, b = find(p, u), find(p, v)
        if a != b:
            p[a] = b
            count -= 1
    return count`, `${dsuC}int components(int n, int e[], int m) {
    int p[100];
    int count = n;
    for (int i = 0; i < n; i++) p[i] = i;
    for (int i = 0; i < m; i++) {
        int a = find(p, e[2 * i]), b = find(p, e[2 * i + 1]);
        if (a != b) { p[a] = b; count--; }
    }
    return count;
}`) },
    { level: "Easy", title: "Flood fill", statement: "Recolour the region connected (up, down, left, right) to a starting cell.", format: "Input: grid stored row by row (rows, cols ≤ 100), start index, new colour. The grid is modified.", example: "Input: 1×3 grid [1,1,0], start 0, colour 2  Output: [2,2,0]", approach: "Use a stack. Colour each matching cell when pushing it, so it is pushed once. Stop if the colour is unchanged.", complexity: "Time and space O(rows × cols)", solution: code(`def fill(g, rows, cols, start, colour):
    old = g[start]
    if old == colour:
        return
    g[start] = colour
    stack = [start]
    while stack:
        r, c = divmod(stack.pop(), cols)
        for y, x in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
            if 0 <= y < rows and 0 <= x < cols and g[y*cols+x] == old:
                g[y*cols+x] = colour
                stack.append(y*cols+x)`, `void fill(int g[], int rows, int cols, int start, int colour) {
    int old = g[start];
    if (old == colour) return;
    int st[10000];
    int top = 1;
    st[0] = start;
    g[start] = colour;
    while (top > 0) {
        int u = st[--top];
        int r = u / cols, c = u % cols;
        if (r + 1 < rows && g[u + cols] == old) { g[u + cols] = colour; st[top++] = u + cols; }
        if (r > 0 && g[u - cols] == old) { g[u - cols] = colour; st[top++] = u - cols; }
        if (c + 1 < cols && g[u + 1] == old) { g[u + 1] = colour; st[top++] = u + 1; }
        if (c > 0 && g[u - 1] == old) { g[u - 1] = colour; st[top++] = u - 1; }
    }
}`) },
    { level: "Medium", title: "Course schedule (I and II)", statement: "Edge (u, v) means course u must come before v. Produce a valid order, or report that none exists.", format: `${limits} Output: order written to out and its length n, or 0 if there is a cycle.`, example: "Input: n=3, edges (0,1),(1,2)  Output: 0 1 2", approach: "Kahn’s algorithm: queue courses with no prerequisites, and release others as their prerequisites are taken.", complexity: "Time and space O(V+E)", solution: code(`def order(n, edges):
    adj, deg = [[] for _ in range(n)], [0] * n
    for u, v in edges:
        adj[u].append(v)
        deg[v] += 1
    out = [i for i in range(n) if deg[i] == 0]
    for u in out:
        for v in reversed(adj[u]):
            deg[v] -= 1
            if deg[v] == 0:
                out.append(v)
    return out if len(out) == n else []`, `int order(int n, int e[], int m, int out[]) {
    int head[100];
    int nxt[1000];
    int deg[100] = {0};
    int size = 0;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        nxt[i] = head[e[2 * i]];
        head[e[2 * i]] = i;
        deg[e[2 * i + 1]]++;
    }
    for (int i = 0; i < n; i++) if (deg[i] == 0) out[size++] = i;
    for (int k = 0; k < size; k++) {
        for (int i = head[out[k]]; i >= 0; i = nxt[i]) {
            int v = e[2 * i + 1];
            if (--deg[v] == 0) out[size++] = v;
        }
    }
    return size == n ? n : 0;
}`) },
    { level: "Medium", title: "Redundant connection", statement: "Find the first edge, in input order, that closes a cycle in an undirected graph.", format: `${limits} Output: edge index, or -1.`, example: "Input: n=3, edges (0,1),(1,2),(0,2)  Output: 2", approach: "An edge whose ends already share a root is redundant.", complexity: "Time O((V+E) log V) bound, space O(V)", solution: code(`${dsuPy}def redundant(n, edges):
    p = list(range(n))
    for i, (u, v) in enumerate(edges):
        a, b = find(p, u), find(p, v)
        if a == b:
            return i
        p[a] = b
    return -1`, `${dsuC}int redundant(int n, int e[], int m) {
    int p[100];
    for (int i = 0; i < n; i++) p[i] = i;
    for (int i = 0; i < m; i++) {
        int a = find(p, e[2 * i]), b = find(p, e[2 * i + 1]);
        if (a == b) return i;
        p[a] = b;
    }
    return -1;
}`) },
    { level: "Medium", title: "Network delay time", statement: "A signal starts at s and follows directed weighted edges. Find when all vertices have received it.", format: `${limits} Edges are triples (u, v, weight), weights 0 to 1000. Output: time, or -1.`, example: "Input: n=3, (0,1,4),(0,2,1),(2,1,2), s=0  Output: 3", approach: "Dijkstra: repeatedly settle the closest vertex and relax its edges. The answer is the largest distance.", complexity: "Time O(V² + VE) in this simple version, space O(V)", solution: code(`def delay(n, edges, s):
    dist, done = [10**9] * n, [False] * n
    dist[s] = 0
    for _ in range(n):
        u = min((i for i in range(n) if not done[i]), key=lambda i: dist[i])
        done[u] = True
        for a, b, w in edges:
            if a == u:
                dist[b] = min(dist[b], dist[u] + w)
    return -1 if max(dist) == 10**9 else max(dist)`, `int delay(int n, int e[], int m, int s) {
    int dist[100];
    int done[100] = {0};
    for (int i = 0; i < n; i++) dist[i] = 1000000000;
    dist[s] = 0;
    for (int k = 0; k < n; k++) {
        int u = -1;
        for (int i = 0; i < n; i++) if (done[i] == 0 && (u < 0 || dist[i] < dist[u])) u = i;
        done[u] = 1;
        for (int i = 0; i < 3 * m; i += 3) {
            if (e[i] == u && dist[u] + e[i + 2] < dist[e[i + 1]]) dist[e[i + 1]] = dist[u] + e[i + 2];
        }
    }
    int worst = 0;
    for (int i = 0; i < n; i++) if (dist[i] > worst) worst = dist[i];
    return worst == 1000000000 ? -1 : worst;
}`) },
    { level: "Medium", title: "Cheapest flights within K stops", statement: "Find the cheapest route from s to t using at most k intermediate stops.", format: `${limits} Edges are triples (u, v, price), prices 0 to 1000; 0 ≤ k < n. Output: price, or -1.`, example: "Input: (0,1,100),(1,2,100),(0,2,500), k=1  Output: 200", approach: "Bellman-Ford with k + 1 rounds. Read the previous round’s prices so each round adds at most one flight.", complexity: "Time O(k(V+E)), space O(V)", solution: code(`def cheapest(n, edges, s, t, k):
    cost = [10**9] * n
    cost[s] = 0
    for _ in range(k + 1):
        prev = cost[:]
        for u, v, w in edges:
            cost[v] = min(cost[v], prev[u] + w)
    return -1 if cost[t] == 10**9 else cost[t]`, `int cheapest(int n, int e[], int m, int s, int t, int k) {
    int cost[100];
    int prev[100];
    for (int i = 0; i < n; i++) cost[i] = 1000000000;
    cost[s] = 0;
    for (int r = 0; r <= k; r++) {
        for (int i = 0; i < n; i++) prev[i] = cost[i];
        for (int i = 0; i < 3 * m; i += 3) {
            if (prev[e[i]] + e[i + 2] < cost[e[i + 1]]) cost[e[i + 1]] = prev[e[i]] + e[i + 2];
        }
    }
    return cost[t] == 1000000000 ? -1 : cost[t];
}`) },
    { level: "Hard", title: "Critical connections", statement: "Find every edge whose removal disconnects some vertices (a bridge).", format: "Undirected, no duplicate edges; n ≤ 100, up to 1000 edges. Output: edge indexes in discovery order and their count.", example: "Input: (0,1),(1,2),(2,0),(1,3)  Output: edge 3", approach: "1. DFS numbers each vertex.\n2. low is the earliest number its subtree can reach.\n3. A tree edge u-v is a bridge if low[v] > number[u].", complexity: "Time and space O(V+E)", solution: code(`def bridges(n, edges):
    adj = [[] for _ in range(n)]
    for i, (u, v) in enumerate(edges):
        adj[u].append((v, i))
        adj[v].append((u, i))
    disc, low, out = [0] * n, [0] * n, []
    time = 0
    def visit(u, via):
        nonlocal time
        time += 1
        disc[u] = low[u] = time
        for v, i in reversed(adj[u]):
            if i == via:
                continue
            if not disc[v]:
                visit(v, i)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]:
                    out.append(i)
            else:
                low[u] = min(low[u], disc[v])
    for u in range(n):
        if not disc[u]:
            visit(u, -1)
    return out`, `int head[100];
int nxt[2000];
int to[2000];
int disc[100];
int low[100];
int timer;
int found;
void visit(int u, int via, int out[]) {
    disc[u] = low[u] = ++timer;
    for (int i = head[u]; i >= 0; i = nxt[i]) {
        int v = to[i];
        if (i / 2 == via) continue;
        if (disc[v] == 0) {
            visit(v, i / 2, out);
            if (low[v] < low[u]) low[u] = low[v];
            if (low[v] > disc[u]) out[found++] = i / 2;
        } else if (disc[v] < low[u]) low[u] = disc[v];
    }
}
int bridges(int n, int e[], int m, int out[]) {
    timer = 0;
    found = 0;
    for (int i = 0; i < n; i++) { head[i] = -1; disc[i] = 0; }
    for (int i = 0; i < 2 * m; i++) {
        to[i] = e[i ^ 1];
        nxt[i] = head[e[i]];
        head[e[i]] = i;
    }
    for (int u = 0; u < n; u++) if (disc[u] == 0) visit(u, -1, out);
    return found;
}`) },
  ],
};
