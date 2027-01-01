import type { Lesson } from "../lessons";

export const programmingBasics: Lesson = {
  theory: [
    ["What is it?", "The building blocks of every program: variables hold values, types say what kind of value, conditions choose a path, loops repeat work and functions name reusable steps."],
    ["Why learn it?", "Every data structure and algorithm is written with these pieces."],
    ["When to use each", "Use if for a decision, for when you know the range, while when you repeat until something changes, and a function when logic needs a name or reuse."],
    ["How it works", "Statements run top to bottom. For example, total = total + i reads the old total, adds i and stores the result. The % operator gives a remainder, so n % 2 == 0 means n is even."],
    ["Watch out for", "Off-by-one loop limits, integer division, and overflow in fixed-size types such as int in Java, C++ and C."],
    ["Time complexity", "One operation is O(1). A loop of n steps is O(n). Two nested loops over n are O(n²)."],
    ["Space complexity", "A fixed number of variables is O(1); a list of n values is O(n)."],
  ],
  exampleTitle: "Add the even numbers from 1 to n",
  code: {
    Python: `def even_sum(n):
    total = 0
    for i in range(1, n + 1):
        if i % 2 == 0:
            total += i
    return total`,
    Java: `static int evenSum(int n) {
    int total = 0;
    for (int i = 1; i <= n; i++) {
        if (i % 2 == 0) total += i;
    }
    return total;
}`,
    "C++": `int evenSum(int n) {
    int total = 0;
    for (int i = 1; i <= n; i++) {
        if (i % 2 == 0) total += i;
    }
    return total;
}`,
    C: `int even_sum(int n) {
    int total = 0;
    for (int i = 1; i <= n; i++) {
        if (i % 2 == 0) total += i;
    }
    return total;
}`,
  },
  problems: [
    {
      level: "Easy", title: "Sum of digits", statement: "Return the sum of the digits of a non-negative integer.",
      example: "Input: 4072  Output: 13", complexity: "Time O(d) for d digits, space O(1)",
      approach: "1. Take the last digit with n % 10.\n2. Add it to a total.\n3. Drop it by dividing by 10.\n4. Repeat until n is 0.",
      solution: {
        Python: `def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total`,
        Java: `static int digitSum(int n) {
    int total = 0;
    while (n > 0) {
        total += n % 10;
        n /= 10;
    }
    return total;
}`,
        "C++": `int digitSum(int n) {
    int total = 0;
    while (n > 0) {
        total += n % 10;
        n /= 10;
    }
    return total;
}`,
        C: `int digit_sum(int n) {
    int total = 0;
    while (n > 0) {
        total += n % 10;
        n /= 10;
    }
    return total;
}`,
      },
    },
    {
      level: "Medium", title: "Prime check", statement: "Decide whether n is prime: greater than 1, divisible only by 1 and itself.",
      example: "Input: 29  Output: true", complexity: "Time O(√n), space O(1)",
      approach: "1. Reject numbers below 2.\n2. Try divisors while d ≤ n / d; factors come in pairs, so larger ones need no check.\n3. Any exact division means not prime.",
      solution: {
        Python: `def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d <= n // d:
        if n % d == 0:
            return False
        d += 1
    return True`,
        Java: `static boolean isPrime(int n) {
    if (n < 2) return false;
    for (int d = 2; d <= n / d; d++) {
        if (n % d == 0) return false;
    }
    return true;
}`,
        "C++": `bool isPrime(int n) {
    if (n < 2) return false;
    for (int d = 2; d <= n / d; d++) {
        if (n % d == 0) return false;
    }
    return true;
}`,
        C: `#include <stdbool.h>

bool is_prime(int n) {
    if (n < 2) return false;
    for (int d = 2; d <= n / d; d++) {
        if (n % d == 0) return false;
    }
    return true;
}`,
      },
    },
    {
      level: "Hard", title: "Count primes", statement: "Count the primes strictly below n (0 ≤ n ≤ 1,000,000).",
      example: "Input: 30  Output: 10", complexity: "Time O(n log log n), space O(n)",
      approach: "Sieve of Eratosthenes:\n1. Keep a crossed-out flag per number.\n2. Visit numbers from 2; an unflagged one is prime, so count it.\n3. Flag its multiples, starting at its square.",
      solution: {
        Python: `def count_primes(n):
    crossed = [False] * n
    count = 0
    for i in range(2, n):
        if not crossed[i]:
            count += 1
            for j in range(i * i, n, i):
                crossed[j] = True
    return count`,
        Java: `static int countPrimes(int n) {
    boolean[] crossed = new boolean[n];
    int count = 0;
    for (int i = 2; i < n; i++) {
        if (crossed[i]) continue;
        count++;
        for (long j = (long) i * i; j < n; j += i) crossed[(int) j] = true;
    }
    return count;
}`,
        "C++": `#include <vector>

int countPrimes(int n) {
    std::vector<bool> crossed(n);
    int count = 0;
    for (int i = 2; i < n; i++) {
        if (crossed[i]) continue;
        count++;
        for (long long j = 1LL * i * i; j < n; j += i) crossed[j] = true;
    }
    return count;
}`,
        C: `#include <stdlib.h>

int count_primes(int n) {
    char *crossed = calloc(n > 0 ? n : 1, 1);
    if (!crossed) return -1;
    int count = 0;
    for (int i = 2; i < n; i++) {
        if (crossed[i]) continue;
        count++;
        for (long long j = 1LL * i * i; j < n; j += i) crossed[j] = 1;
    }
    free(crossed);
    return count;
}`,
      },
    },
  ],
};
