import type { Language, Lesson } from "../lessons";

const q = (Python: string, Java: string, cpp: string, C: string): Record<Language, string> => ({ Python, Java, "C++": cpp, C });
// For number-only code, Java differs from C/C++ just by `static` and `long`.
const num = (py: string, c: string, cpp = c) =>
  q(py, c.replace(/long long/g, "long").replace(/^(int|long|void) /gm, "static $1 "), cpp, c);
const a = (name: string, steps: string, complexity: string, code: Record<Language, string>) => ({ name, steps, complexity, code });
const io = (include: string, body: string) => `#include ${include}\n\n${body}`;

const searchBody = `    if (lo > hi) return -1;
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == x) return mid;
    if (a[mid] < x) return search(a, mid + 1, hi, x);
    return search(a, lo, mid - 1, x);
}`;

export const recursion: Lesson = {
  theory: [
    ["What is it?", "A function that solves a problem by calling itself on a smaller version of the same problem."],
    ["Why and when?", "It suits problems that are naturally nested or branching: trees, divide and conquer, and trying choices."],
    ["Base case and recursive case", "The base case answers directly and stops. The recursive case moves towards it and combines the result."],
    ["Call stack and stack frames", "Each call gets a frame holding its own arguments and locals. The caller waits; frames finish in reverse order."],
    ["Trace: factorial(3)", "factorial(3) waits for 3 × factorial(2)\n  factorial(2) waits for 2 × factorial(1)\n    factorial(1) returns 1   (base case)\n  factorial(2) returns 2\nfactorial(3) returns 6"],
    ["Recursion tree: fib(4)", "fib(4)\n├─ fib(3)\n│  ├─ fib(2) → fib(1) + fib(0)\n│  └─ fib(1)\n└─ fib(2) → fib(1) + fib(0)\nfib(2) is computed twice. Repeated work like this is why dynamic programming helps."],
    ["Recursion vs iteration", "Both repeat work. Loops usually use less memory; recursion often mirrors branching problems more clearly."],
    ["Advantages and disadvantages", "Short and natural for nested structures, but calls add overhead and deep recursion can overflow the stack."],
    ["Common mistakes", "A missing or unreachable base case, not shrinking the input, forgetting to return, and not undoing a choice when backtracking. Infinite recursion ends in RecursionError (Python), StackOverflowError (Java) or usually a crash (C, C++)."],
    ["Time complexity", "Roughly number of calls × work per call. One call per step is often O(n); two calls per step can be O(2ⁿ)."],
    ["Space complexity", "The deepest chain of waiting calls, plus any extra data."],
  ],
  exampleTitle: "Factorial with a loop, for comparison",
  code: num(`def factorial_loop(n):
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result`, `long long factorialLoop(int n) {
    long long result = 1;
    for (int i = 2; i <= n; i++) result *= i;
    return result;
}`),
  algorithms: [
    a("Basic recursion: countdown", "Print n, then count down from n - 1. Stop below 1.", "Time O(n), space O(n)", q(`def countdown(n):
    if n <= 0:
        return
    print(n)
    countdown(n - 1)`, `static void countdown(int n) {
    if (n <= 0) return;
    System.out.println(n);
    countdown(n - 1);
}`, io("<iostream>", `void countdown(int n) {
    if (n <= 0) return;
    std::cout << n << '\\n';
    countdown(n - 1);
}`), io("<stdio.h>", `void countdown(int n) {
    if (n <= 0) return;
    printf("%d\\n", n);
    countdown(n - 1);
}`))),
    a("Factorial", "0! and 1! are 1. Otherwise n × (n - 1)!. Negative input returns -1. Valid up to 20 in 64-bit types.", "Time O(n), space O(n)", num(`def factorial(n):
    if n < 0:
        return -1
    return 1 if n < 2 else n * factorial(n - 1)`, `long long factorial(int n) {
    if (n < 0) return -1;
    return n < 2 ? 1 : n * factorial(n - 1);
}`)),
    a("Sum of N natural numbers", "The sum up to n is n plus the sum up to n - 1. Zero or less gives 0.", "Time O(n), space O(n)", num(`def sum_to(n):
    return 0 if n <= 0 else n + sum_to(n - 1)`, `long long sum(int n) {
    return n <= 0 ? 0 : n + sum(n - 1);
}`)),
    a("Fibonacci", "fib(0) = 0 and fib(1) = 1. Each later term adds the previous two. Negative input returns -1.", "Time O(2ⁿ), space O(n)", num(`def fib(n):
    if n < 0:
        return -1
    return n if n < 2 else fib(n - 1) + fib(n - 2)`, `long long fib(int n) {
    if (n < 0) return -1;
    return n < 2 ? n : fib(n - 1) + fib(n - 2);
}`)),
    a("Reverse a string", "Reverse the rest and put the first character last. The C version swaps both ends in place.", "Python, Java, C++: time and space O(n²) from copying. C: time and space O(n).", q(`def reverse(s):
    return "" if not s else reverse(s[1:]) + s[0]`, `static String reverse(String s) {
    return s.isEmpty() ? "" : reverse(s.substring(1)) + s.charAt(0);
}`, io("<string>", `std::string reverse(const std::string& s) {
    return s.empty() ? "" : reverse(s.substr(1)) + s[0];
}`), `// Call with l = 0, r = strlen(s) - 1
void reverse(char *s, int l, int r) {
    if (l >= r) return;
    char t = s[l]; s[l] = s[r]; s[r] = t;
    reverse(s, l + 1, r - 1);
}`)),
    a("Palindrome check", "Compare both ends, then check the inside. Zero or one character is a palindrome.", "Time O(n), space O(n)", q(`def palindrome(s, l=0, r=None):
    if r is None:
        r = len(s) - 1
    if l >= r:
        return True
    return s[l] == s[r] and palindrome(s, l + 1, r - 1)`, `static boolean palindrome(String s, int l, int r) {
    if (l >= r) return true;
    return s.charAt(l) == s.charAt(r) && palindrome(s, l + 1, r - 1);
}`, io("<string>", `bool palindrome(const std::string& s, int l, int r) {
    if (l >= r) return true;
    return s[l] == s[r] && palindrome(s, l + 1, r - 1);
}`), io("<stdbool.h>", `bool palindrome(const char *s, int l, int r) {
    if (l >= r) return true;
    return s[l] == s[r] && palindrome(s, l + 1, r - 1);
}`))),
    a("Power", "Compute half the power once, square it, and multiply by the base if the exponent is odd. Exponent must be 0 or more.", "Time O(log n), space O(log n)", num(`def power(x, n):
    if n == 0:
        return 1
    half = power(x, n // 2)
    return half * half * (x if n % 2 else 1)`, `long long power(long long x, int n) {
    if (n == 0) return 1;
    long long half = power(x, n / 2);
    return half * half * (n % 2 != 0 ? x : 1);
}`)),
    a("Greatest common divisor", "Euclid: gcd(a, b) equals gcd(b, a % b). When b is 0, the answer is |a|.", "Time O(log min(|a|, |b|)), same space", num(`def gcd(a, b):
    return abs(a) if b == 0 else gcd(b, a % b)`, `long long gcd(long long a, long long b) {
    if (b == 0) return a < 0 ? -a : a;
    return gcd(b, a % b);
}`)),
    a("Recursive binary search", "In a sorted array, check the middle and recurse into one half. Start with lo = 0, hi = length - 1.", "Time O(log n), space O(log n)", q(`def search(a, lo, hi, x):
    if lo > hi:
        return -1
    mid = (lo + hi) // 2
    if a[mid] == x:
        return mid
    if a[mid] < x:
        return search(a, mid + 1, hi, x)
    return search(a, lo, mid - 1, x)`, `static int search(int[] a, int lo, int hi, int x) {\n${searchBody}`, io("<vector>", `int search(const std::vector<int>& a, int lo, int hi, int x) {\n${searchBody}`), `int search(const int a[], int lo, int hi, int x) {\n${searchBody}`)),
    a("Generate subsequences", "For each character, recurse once without it and once with it. Print at the end, including the empty one.", "Time O(n·2ⁿ), space O(n) (Java, Python: O(n²) for string copies)", q(`def subsequences(s, i=0, chosen=""):
    if i == len(s):
        print(chosen)
        return
    subsequences(s, i + 1, chosen)
    subsequences(s, i + 1, chosen + s[i])`, `static void subsequences(String s, int i, String chosen) {
    if (i == s.length()) {
        System.out.println(chosen);
        return;
    }
    subsequences(s, i + 1, chosen);
    subsequences(s, i + 1, chosen + s.charAt(i));
}`, io("<iostream>\n#include <string>", `void subsequences(const std::string& s, int i, std::string chosen) {
    if (i == (int) s.size()) {
        std::cout << chosen << '\\n';
        return;
    }
    subsequences(s, i + 1, chosen);
    subsequences(s, i + 1, chosen + s[i]);
}`), io("<stdio.h>", `// out needs room for strlen(s) + 1. Start with i = 0, len = 0.
void subsequences(const char *s, int i, char *out, int len) {
    if (s[i] == '\\0') {
        out[len] = '\\0';
        puts(out);
        return;
    }
    subsequences(s, i + 1, out, len);
    out[len] = s[i];
    subsequences(s, i + 1, out, len + 1);
}`))),
    a("Tower of Hanoi", "Move n - 1 disks to the spare peg, move the largest, then move the n - 1 back on top. It takes 2ⁿ - 1 moves.", "Time O(2ⁿ), space O(n)", q(`def hanoi(n, source, spare, target):
    if n <= 0:
        return
    hanoi(n - 1, source, target, spare)
    print(source + target)
    hanoi(n - 1, spare, source, target)`, `static void hanoi(int n, char source, char spare, char target) {
    if (n <= 0) return;
    hanoi(n - 1, source, target, spare);
    System.out.println("" + source + target);
    hanoi(n - 1, spare, source, target);
}`, io("<iostream>", `void hanoi(int n, char source, char spare, char target) {
    if (n <= 0) return;
    hanoi(n - 1, source, target, spare);
    std::cout << source << target << '\\n';
    hanoi(n - 1, spare, source, target);
}`), io("<stdio.h>", `void hanoi(int n, char source, char spare, char target) {
    if (n <= 0) return;
    hanoi(n - 1, source, target, spare);
    printf("%c%c\\n", source, target);
    hanoi(n - 1, spare, source, target);
}`))),
    a("Backtracking: permutations", "Choose a character for position i, recurse, then undo the swap before the next choice. Repeated letters give repeated results.", "Time O(n·n!), space O(n) (Java, Python: O(n²))", q(`def permutations(s, i=0):
    if i == len(s):
        print("".join(s))
        return
    for j in range(i, len(s)):
        s[i], s[j] = s[j], s[i]
        permutations(s, i + 1)
        s[i], s[j] = s[j], s[i]  # undo`, `static void permutations(char[] s, int i) {
    if (i == s.length) {
        System.out.println(new String(s));
        return;
    }
    for (int j = i; j < s.length; j++) {
        char t = s[i]; s[i] = s[j]; s[j] = t;
        permutations(s, i + 1);
        t = s[i]; s[i] = s[j]; s[j] = t; // undo
    }
}`, io("<iostream>\n#include <string>\n#include <utility>", `void permutations(std::string& s, int i) {
    if (i == (int) s.size()) {
        std::cout << s << '\\n';
        return;
    }
    for (int j = i; j < (int) s.size(); j++) {
        std::swap(s[i], s[j]);
        permutations(s, i + 1);
        std::swap(s[i], s[j]); // undo
    }
}`), io("<stdio.h>", `void permutations(char *s, int i) {
    if (s[i] == '\\0') {
        puts(s);
        return;
    }
    for (int j = i; s[j]; j++) {
        char t = s[i]; s[i] = s[j]; s[j] = t;
        permutations(s, i + 1);
        t = s[i]; s[i] = s[j]; s[j] = t; // undo
    }
}`))),
  ],
  problems: [
    {
      level: "Easy", title: "Count digits", statement: "Count the digits of a whole number. Ignore the minus sign.",
      format: "Input: one 32-bit integer n. Output: its number of digits.",
      example: "Input: -4072  Output: 4", complexity: "Time O(d), space O(d) for d digits",
      approach: "1. A value between -9 and 9, including 0, has one digit.\n2. Otherwise drop the last digit.\n3. Add 1 to the count for the rest.",
      solution: num(`def digits(n):
    n = abs(n)
    return 1 if n < 10 else 1 + digits(n // 10)`, `int digits(int n) {
    if (n > -10 && n < 10) return 1;
    return 1 + digits(n / 10);
}`),
    },
    {
      level: "Medium", title: "Subset sum", statement: "Decide whether some of the numbers (possibly none) add up to the target. Use each at most once.",
      format: "Input: up to 20 integers and a target. Output: true or false.",
      example: "Input: [3, 34, 4, 12, 5, 2], target 9  Output: true", complexity: "Time O(2ⁿ), space O(n)",
      approach: "1. Track the index and the amount still needed.\n2. At the end, succeed only if nothing is needed.\n3. Otherwise try skipping the number, then taking it.",
      solution: q(`def subset(a, target, i=0):
    if i == len(a):
        return target == 0
    return subset(a, target, i + 1) or subset(a, target - a[i], i + 1)`, `static boolean subset(int[] a, int target, int i) {
    if (i == a.length) return target == 0;
    return subset(a, target, i + 1) || subset(a, target - a[i], i + 1);
}`, io("<vector>", `bool subset(const std::vector<int>& a, int target, int i) {
    if (i == (int) a.size()) return target == 0;
    return subset(a, target, i + 1) || subset(a, target - a[i], i + 1);
}`), io("<stdbool.h>", `bool subset(const int a[], int n, int target, int i) {
    if (i == n) return target == 0;
    return subset(a, n, target, i + 1) || subset(a, n, target - a[i], i + 1);
}`)),
    },
    {
      level: "Hard", title: "N-Queens count", statement: "Count the ways to place n queens on an n × n board so that none attack each other.",
      format: "Input: n, from 1 to 9. Output: the number of arrangements.",
      example: "Input: 4  Output: 2", complexity: "Time O(n·n!), space O(n)",
      approach: "1. Place one queen per row.\n2. Mark used columns and both diagonals as bits.\n3. Try each safe column and recurse to the next row.\n4. The marks are passed by value, so returning undoes the choice.",
      solution: num(`def queens(n, row=0, cols=0, down=0, up=0):
    if row == n:
        return 1
    total = 0
    for c in range(n):
        d, u = row + c, row - c + n - 1
        if not (cols >> c & 1 or down >> d & 1 or up >> u & 1):
            total += queens(n, row + 1, cols | 1 << c, down | 1 << d, up | 1 << u)
    return total`, `int queens(int n, int row, int cols, int down, int up) {
    if (row == n) return 1;
    int total = 0;
    for (int c = 0; c < n; c++) {
        int d = row + c, u = row - c + n - 1;
        if (((cols >> c) & 1) != 0 || ((down >> d) & 1) != 0 || ((up >> u) & 1) != 0) continue;
        total += queens(n, row + 1, cols | (1 << c), down | (1 << d), up | (1 << u));
    }
    return total;
}`),
    },
  ],
};
