import type { Language, Lesson, Problem } from "../lessons";
import { toJava } from "./graphs";

// Written once in C (also valid C++); Java is derived. AT and LEN cover string access.
export function variants(src: string): Record<"Java" | "C++" | "C", string> {
  const helpers = (src.includes("mn(") ? "int mn(int a, int b) { return a < b ? a : b; }\n" : "") +
    (src.includes("mx(") ? "int mx(int a, int b) { return a > b ? a : b; }\n" : "");
  const all = helpers + src;
  const c = (all.includes("LEN(") ? "#include <string.h>\n\n" : "") +
    all.replace(/AT\((\w+), ([^)]*)\)/g, "$1[$2]").replace(/LEN\((\w+)\)/g, "(int) strlen($1)");
  const java = toJava(all.replace(/const char \*/g, "String ")
    .replace(/AT\((\w+), ([^)]*)\)/g, "$1.charAt($2)").replace(/LEN\((\w+)\)/g, "$1.length()")
    .replace(/int (\w+)\[(\w+)\]\[(\w+)\](?: = \{0\})?;/g, "int[][] $1 = new int[$2][$3];"));
  return { Java: java, "C++": c, C: c };
}
const p = (level: Problem["level"], title: string, statement: string, format: string, example: string,
  [state, rule, base, run]: string[], complexity: string, Python: string, c: string): Problem => ({
  level, title, statement, format, example, complexity,
  approach: `State: ${state}\nRecurrence: ${rule}\nBase: ${base}\nDry run: ${run}`,
  solution: { Python, ...variants(c) } as Record<Language, string>,
});

export const dynamicProgramming: Lesson = {
  theory: [
    ["What is it?", "Dynamic programming (DP) solves each smaller problem once and reuses the answer. Use it when the two properties below hold."],
    ["Overlapping subproblems", "The same question recurs: fib(5) asks for fib(3) twice."],
    ["Optimal substructure", "The best answer is built from best answers to smaller parts, as in a shortest path."],
    ["State, transition, base case", "State: what an entry means. Transition: how it uses smaller entries. Base case: entries known directly."],
    ["Memoization (top-down)", "Recurse from the question and cache each result. Only needed states are computed, but recursion uses stack."],
    ["Tabulation (bottom-up)", "Fill a table from base cases in dependency order."],
    ["1D and 2D", "One changing value needs a row; two need a table, such as prefixes of two strings."],
    ["Space optimization", "If a row uses only the previous row, keep one or two rows."],
    ["Subsequence DP", "A subsequence keeps order but may skip items. Decide to take or skip each one."],
    ["Knapsack patterns", "Track a capacity. Loop it downwards to use an item once, upwards to reuse it."],
    ["Grid DP", "The state is a cell, built from the cells that can move into it."],
    ["Interval DP", "The state is a range, solved by trying each split or last action. Fill short ranges first."],
    ["Longest common subsequence", "Compare prefixes: a match extends the diagonal, otherwise drop one character."],
    ["Longest increasing subsequence", "For each end position, extend the best smaller earlier value. O(n²); a sorted-tails method gives O(n log n)."],
    ["Bitmask DP", "Bits of an integer record which of a few items are used: mask 101 means items 0 and 2. Typically about 2ⁿ states, so n near 20 is the limit."],
  ],
  exampleTitle: "Memoization: Fibonacci, n ≤ 45",
  code: { Python: `def fib_memo(n, memo={}):
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib_memo(n - 1) + fib_memo(n - 2)
    return memo[n]`, ...variants(`// memo has 46 entries, all 0 at the start
int fibMemo(int n, int memo[]) {
    if (n < 2) return n;
    if (memo[n] == 0) memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
    return memo[n];
}`) },
  problems: [
    p("Easy", "Fibonacci Number", "Return the nth Fibonacci number.", "0 ≤ n ≤ 45", "n = 5 → 5",
      ["f(i) is the ith number", "f(i) = f(i-1) + f(i-2)", "f(0)=0, f(1)=1", "0, 1, 1, 2, 3, 5"], "Time O(n), space O(1)",
      `def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a`, `int fib(int n) {
    int a = 0, b = 1;
    for (int i = 0; i < n; i++) { int t = a + b; a = b; b = t; }
    return a;
}`),
    p("Easy", "Climbing Stairs", "Count the ways to climb n steps taking 1 or 2 at a time.", "1 ≤ n ≤ 44", "n = 4 → 5",
      ["w(i) ways to reach step i", "w(i) = w(i-1) + w(i-2)", "w(0)=w(1)=1", "1, 1, 2, 3, 5"], "Time O(n), space O(1)",
      `def climb(n):
    a, b = 1, 1
    for _ in range(n - 1):
        a, b = b, a + b
    return b`, `int climb(int n) {
    int a = 1, b = 1;
    for (int i = 1; i < n; i++) { int t = a + b; a = b; b = t; }
    return b;
}`),
    p("Easy", "Min Cost Climbing Stairs", "Pay a step’s cost to leave it; climb 1 or 2. Start at step 0 or 1 and reach past the end cheaply.", "2 to 100 costs, each 0 to 999", "[10, 15, 20] → 15",
      ["d(i) cheapest way to position i", "d(i) = min(d(i-1)+c[i-1], d(i-2)+c[i-2])", "d(0)=d(1)=0", "d = 0, 0, 10, 15"], "Time O(n), space O(1)",
      `def min_cost(c):
    a = b = 0
    for i in range(2, len(c) + 1):
        a, b = b, min(b + c[i-1], a + c[i-2])
    return b`, `int minCost(int c[], int n) {
    int a = 0, b = 0;
    for (int i = 2; i <= n; i++) { int t = mn(b + c[i - 1], a + c[i - 2]); a = b; b = t; }
    return b;
}`),
    p("Easy", "Tribonacci Number", "Each term is the sum of the previous three.", "0 ≤ n ≤ 35", "n = 4 → 4",
      ["t(i) is the ith term", "t(i) = t(i-1)+t(i-2)+t(i-3)", "0, 1, 1", "0, 1, 1, 2, 4"], "Time O(n), space O(1)",
      `def trib(n):
    a, b, c = 0, 1, 1
    for _ in range(n):
        a, b, c = b, c, a + b + c
    return a`, `int trib(int n) {
    int a = 0, b = 1, c = 1;
    for (int i = 0; i < n; i++) { int t = a + b + c; a = b; b = c; c = t; }
    return a;
}`),
    p("Medium", "House Robber", "Maximise the sum without taking adjacent houses.", "1 to 100 values, each 0 to 1000", "[2, 7, 9, 3, 1] → 12",
      ["best over the houses so far", "best = max(skip, two-back + value)", "0 before any house", "2, 7, 11, 11, 12"], "Time O(n), space O(1)",
      `def rob(v):
    a = b = 0
    for x in v:
        a, b = b, max(b, a + x)
    return b`, `int rob(int v[], int n) {
    int a = 0, b = 0;
    for (int i = 0; i < n; i++) { int t = mx(b, a + v[i]); a = b; b = t; }
    return b;
}`),
    p("Medium", "House Robber II", "As House Robber, but the first and last houses are adjacent.", "1 to 100 values, each 0 to 1000", "[2, 3, 2] → 3",
      ["two straight rows: without the first, or without the last", "max of the two row answers", "one house: its value", "[2,3] → 3; [3,2] → 3"], "Time O(n), space O(1) (Python O(n))",
      `def rob_circle(v):
    def line(row):
        a = b = 0
        for x in row:
            a, b = b, max(b, a + x)
        return b
    return v[0] if len(v) == 1 else max(line(v[1:]), line(v[:-1]))`, `int line(int v[], int lo, int hi) {
    int a = 0, b = 0;
    for (int i = lo; i < hi; i++) { int t = mx(b, a + v[i]); a = b; b = t; }
    return b;
}
int robCircle(int v[], int n) {
    return n == 1 ? v[0] : mx(line(v, 0, n - 1), line(v, 1, n));
}`),
    p("Medium", "Coin Change", "Fewest coins making an amount; coins are reusable. -1 if impossible.", "positive coins; 0 ≤ amount ≤ 1000", "coins [1,2,5], 11 → 3",
      ["d(a) fewest coins for a", "d(a) = 1 + min d(a-coin)", "d(0)=0", "d(1..5) = 1,1,2,2,1; d(11)=3"], "Time O(amount × coins), space O(amount)",
      `def change(coins, t):
    d = [0] + [100000] * t
    for a in range(1, t + 1):
        for c in coins:
            if c <= a:
                d[a] = min(d[a], d[a-c] + 1)
    return -1 if d[t] >= 100000 else d[t]`, `int change(int c[], int n, int t) {
    int d[1001];
    d[0] = 0;
    for (int a = 1; a <= t; a++) {
        d[a] = 100000;
        for (int j = 0; j < n; j++) if (c[j] <= a) d[a] = mn(d[a], d[a - c[j]] + 1);
    }
    return d[t] >= 100000 ? -1 : d[t];
}`),
    p("Medium", "Unique Paths", "Count right/down paths across an m × n grid.", "1 ≤ m, n ≤ 15", "3 × 3 → 6",
      ["paths into a cell", "above + left", "first row and column are 1", "rows: 111, 123, 136"], "Time O(mn), space O(n)",
      `def paths(m, n):
    d = [1] * n
    for _ in range(1, m):
        for c in range(1, n):
            d[c] += d[c-1]
    return d[-1]`, `int paths(int m, int n) {
    int d[15];
    for (int c = 0; c < n; c++) d[c] = 1;
    for (int r = 1; r < m; r++) for (int c = 1; c < n; c++) d[c] += d[c - 1];
    return d[n - 1];
}`),
    p("Medium", "Minimum Path Sum", "Cheapest right/down path through a grid.", "grid row by row, rows and cols 1 to 100, values 0 to 1000", "[[1,3],[1,1]] → 3",
      ["cheapest sum into a cell", "cell + min(above, left)", "edges have one predecessor", "row 1: 1,4; row 2: 2,3"], "Time O(mn), space O(n)",
      `def min_path(g, rows, cols):
    d = [10**9] * cols
    d[0] = 0
    for r in range(rows):
        for c in range(cols):
            if c:
                d[c] = min(d[c], d[c-1])
            d[c] += g[r*cols+c]
    return d[-1]`, `int minPath(int g[], int rows, int cols) {
    int d[100];
    for (int c = 0; c < cols; c++) d[c] = 1000000000;
    d[0] = 0;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (c > 0) d[c] = mn(d[c], d[c - 1]);
            d[c] += g[r * cols + c];
        }
    }
    return d[cols - 1];
}`),
    p("Medium", "Longest Increasing Subsequence", "Length of the longest strictly increasing subsequence.", "1 to 100 integers", "[10,9,2,5,3,7] → 3",
      ["d(i) best length ending at i", "1 + max d(j) with a[j] < a[i]", "every d(i) starts at 1", "1,1,1,2,2,3"], "Time O(n²), space O(n)",
      `def lis(a):
    d = [1] * len(a)
    for i in range(len(a)):
        for j in range(i):
            if a[j] < a[i]:
                d[i] = max(d[i], d[j] + 1)
    return max(d)`, `int lis(int a[], int n) {
    int d[100];
    int best = 0;
    for (int i = 0; i < n; i++) {
        d[i] = 1;
        for (int j = 0; j < i; j++) if (a[j] < a[i]) d[i] = mx(d[i], d[j] + 1);
        best = mx(best, d[i]);
    }
    return best;
}`),
    p("Medium", "Partition Equal Subset Sum", "Can the values be split into two equal sums?", "positive integers, total ≤ 2000; output 1 or 0", "[1,5,11,5] → 1",
      ["d(s): some subset makes s", "d(s) = d(s) or d(s-x), s downwards", "d(0)=true", "half 11: sums 0,1,5,6, then 11"], "Time O(n × total), space O(total)",
      `def partition(a):
    total = sum(a)
    if total % 2:
        return 0
    d = [1] + [0] * (total // 2)
    for x in a:
        for s in range(total // 2, x - 1, -1):
            d[s] |= d[s-x]
    return d[-1]`, `int partition(int a[], int n) {
    int total = 0;
    for (int i = 0; i < n; i++) total += a[i];
    if (total % 2 != 0) return 0;
    int d[1001] = {0};
    d[0] = 1;
    for (int i = 0; i < n; i++) for (int s = total / 2; s >= a[i]; s--) if (d[s - a[i]] == 1) d[s] = 1;
    return d[total / 2];
}`),
    p("Medium", "Longest Common Subsequence", "Length of the longest subsequence shared by two strings.", "ASCII, length ≤ 100", "\"abcde\", \"ace\" → 3",
      ["d(i,j) for the first i and j characters", "match: diagonal+1; else max(above, left)", "empty prefix: 0", "a matches →1, c →2, e →3"], "Time and space O(nm)",
      `def lcs(s, t):
    d = [[0] * (len(t)+1) for _ in range(len(s)+1)]
    for i, x in enumerate(s):
        for j, y in enumerate(t):
            d[i+1][j+1] = d[i][j] + 1 if x == y else max(d[i][j+1], d[i+1][j])
    return d[-1][-1]`, `int lcs(const char *s, const char *t) {
    int n = LEN(s), m = LEN(t);
    int d[101][101] = {0};
    for (int i = 1; i <= n; i++) for (int j = 1; j <= m; j++)
        d[i][j] = AT(s, i - 1) == AT(t, j - 1) ? d[i - 1][j - 1] + 1 : mx(d[i - 1][j], d[i][j - 1]);
    return d[n][m];
}`),
    p("Hard", "Edit Distance", "Fewest insertions, deletions or replacements turning s into t.", "ASCII, length ≤ 100", "\"horse\", \"ros\" → 3",
      ["d(i,j) cost between prefixes", "match: diagonal; else 1+min(diagonal, above, left)", "d(i,0)=i, d(0,j)=j", "replace h→r, delete r, delete e"], "Time and space O(nm)",
      `def edit(s, t):
    d = list(range(len(t)+1))
    for i, x in enumerate(s, 1):
        prev, d[0] = d[0], i
        for j, y in enumerate(t, 1):
            prev, d[j] = d[j], prev if x == y else 1 + min(prev, d[j], d[j-1])
    return d[-1]`, `int edit(const char *s, const char *t) {
    int n = LEN(s), m = LEN(t);
    int d[101][101];
    for (int i = 0; i <= n; i++) for (int j = 0; j <= m; j++) {
        if (i == 0 || j == 0) d[i][j] = i + j;
        else if (AT(s, i - 1) == AT(t, j - 1)) d[i][j] = d[i - 1][j - 1];
        else d[i][j] = 1 + mn(d[i - 1][j - 1], mn(d[i - 1][j], d[i][j - 1]));
    }
    return d[n][m];
}`),
    p("Hard", "Distinct Subsequences", "Count the ways t appears as a subsequence of s.", "length ≤ 100; all counts fit in 32 bits", "\"rabbbit\", \"rabbit\" → 3",
      ["d(j) ways to form the first j characters of t", "on a match, d(j) += d(j-1), j downwards", "d(0)=1", "the three b’s give 3 ways to pick two"], "Time O(nm), space O(m)",
      `def distinct(s, t):
    d = [1] + [0] * len(t)
    for x in s:
        for j in range(len(t), 0, -1):
            if x == t[j-1]:
                d[j] += d[j-1]
    return d[-1]`, `int distinct(const char *s, const char *t) {
    int n = LEN(s), m = LEN(t);
    int d[101] = {0};
    d[0] = 1;
    for (int i = 0; i < n; i++) for (int j = m; j > 0; j--) if (AT(s, i) == AT(t, j - 1)) d[j] += d[j - 1];
    return d[m];
}`),
    p("Hard", "Target Sum", "Count the ways to sign each number + or - to reach the target.", "1 to 20 values ≥ 0, total ≤ 1000", "[1,1,1,1,1], 3 → 5",
      ["plus values must total g = (total+target)/2; d(s) counts subsets", "d(s) += d(s-x), s downwards", "d(0)=1", "g=4: choose 4 of five ones, 5 ways"], "Time and space O(n × total), O(total)",
      `def target_sum(a, t):
    total = sum(a)
    if abs(t) > total or (total + t) % 2:
        return 0
    g = (total + t) // 2
    d = [1] + [0] * g
    for x in a:
        for s in range(g, x - 1, -1):
            d[s] += d[s-x]
    return d[g]`, `int targetSum(int a[], int n, int t) {
    int total = 0;
    for (int i = 0; i < n; i++) total += a[i];
    if (t > total || t < -total || (total + t) % 2 != 0) return 0;
    int g = (total + t) / 2;
    int d[1001] = {0};
    d[0] = 1;
    for (int i = 0; i < n; i++) for (int s = g; s >= a[i]; s--) d[s] += d[s - a[i]];
    return d[g];
}`),
    p("Hard", "Burst Balloons", "Bursting k earns left × k × right of its current neighbours. Maximise coins.", "1 to 100 values 0 to 100; outside counts as 1", "[3,1,5] → 35",
      ["d(l,r) best strictly between l and r", "max d(l,k)+d(k,r)+v[l]v[k]v[r], k burst last", "adjacent ends: 0", "burst 1, 3, then 5: 15+15+5"], "Time O(n³), space O(n²)",
      `def burst(a):
    v = [1] + a + [1]
    n = len(v)
    d = [[0] * n for _ in range(n)]
    for size in range(2, n):
        for l in range(n - size):
            r = l + size
            d[l][r] = max(d[l][k] + d[k][r] + v[l]*v[k]*v[r] for k in range(l+1, r))
    return d[0][-1]`, `int burst(int a[], int n) {
    int v[102];
    int d[102][102] = {0};
    v[0] = 1;
    v[n + 1] = 1;
    for (int i = 0; i < n; i++) v[i + 1] = a[i];
    for (int size = 2; size <= n + 1; size++) for (int l = 0; l + size <= n + 1; l++) {
        int r = l + size;
        for (int k = l + 1; k < r; k++) d[l][r] = mx(d[l][r], d[l][k] + d[k][r] + v[l] * v[k] * v[r]);
    }
    return d[0][n + 1];
}`),
    p("Hard", "Regular Expression Matching", "Match the whole string. . is any character; * repeats the previous one zero or more times.", "length ≤ 100; * always follows a character; output 1 or 0", "\"aab\", \"c*a*b\" → 1",
      ["d(i,j): prefixes match", "*: skip the pair, or consume s[i-1]; else match both", "d(0,0)=true", "c* is empty, a* takes aa, b matches"], "Time and space O(nm)",
      `def match(s, p):
    d = [[0] * (len(p)+1) for _ in range(len(s)+1)]
    d[0][0] = 1
    for i in range(len(s)+1):
        for j in range(1, len(p)+1):
            if p[j-1] == "*":
                d[i][j] = int(d[i][j-2] or (i > 0 and p[j-2] in (".", s[i-1]) and d[i-1][j]))
            elif i and p[j-1] in (".", s[i-1]):
                d[i][j] = d[i-1][j-1]
    return d[-1][-1]`, `int match(const char *s, const char *p) {
    int n = LEN(s), m = LEN(p);
    int d[101][101] = {0};
    d[0][0] = 1;
    for (int i = 0; i <= n; i++) for (int j = 1; j <= m; j++) {
        if (AT(p, j - 1) == '*') {
            d[i][j] = d[i][j - 2];
            if (i > 0 && (AT(p, j - 2) == '.' || AT(p, j - 2) == AT(s, i - 1)) && d[i - 1][j] == 1) d[i][j] = 1;
        } else if (i > 0 && (AT(p, j - 1) == '.' || AT(p, j - 1) == AT(s, i - 1))) d[i][j] = d[i - 1][j - 1];
    }
    return d[n][m];
}`),
    p("Hard", "Best Time to Buy and Sell Stock III", "Maximum profit from at most two trades, one share held at a time.", "1 to 100 prices, 0 to 10000", "[3,3,5,0,0,3,1,4] → 6",
      ["best cash after buy1, sell1, buy2, sell2", "each is max(keep, previous stage ∓ price)", "sells 0, buys very low", "0→3 earns 3, 1→4 earns 3"], "Time O(n), space O(1)",
      `def profit(prices):
    b1 = b2 = -10**6
    s1 = s2 = 0
    for x in prices:
        b1 = max(b1, -x)
        s1 = max(s1, b1 + x)
        b2 = max(b2, s1 - x)
        s2 = max(s2, b2 + x)
    return s2`, `int profit(int a[], int n) {
    int b1 = -1000000, b2 = -1000000, s1 = 0, s2 = 0;
    for (int i = 0; i < n; i++) {
        b1 = mx(b1, -a[i]);
        s1 = mx(s1, b1 + a[i]);
        b2 = mx(b2, s1 - a[i]);
        s2 = mx(s2, b2 + a[i]);
    }
    return s2;
}`),
  ],
};
