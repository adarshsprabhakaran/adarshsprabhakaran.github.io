---
title: "EE 010 407 — Computer Programming Lab"
linkTitle: "Computer Programming Lab"
weight: 70
description: "MGU B.Tech EE (2010 Scheme) · Semester 4 · EE 010 407 — Computer Programming Lab (2 credits)."
tags: ["B.Tech EE", "Semester 4", "Lab", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 407`
- **Semester:** Semester 4
- **Category:** Lab
- **Credits:** 2
- **Teaching Scheme:** 3 hours practical per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (p. 27)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To develop computer programming skills

Programming Experiments in C

Programming experience in C to cover control structures, functions, arrays, structures,
pointers and files in accordance with syllabus of EE 010 406.

1. Familiarization using simple programs.
2. Familiarization of branching and looping operations
3. Summation of series
4. Preparation of Conversion tables
5. Solution of quadratic equations
6. Array manipulation
7. Functions
8. Recursive functions
9. Matrix operations
10. String manipulation – compare, copy, reverse operations
11. Pointers- Sorting of single dimensional arrays and strings
12. Structures - sorting
13. Tabulation of marks and declaration of results – input and output using files
14. Creation of numeric and text files, merging and appending of files.
15. Simple programs using linked lists

## References

1. Balagurusamy, Programming in ANSI C, TMH
2. K.R. Venugopal & S.R. Prasad, Mastering C , TMH

---

## Lab Manual & Complete Experiment Records

> **Compilation Note:** Compile any program using `gcc -Wall -Wextra -std=c99 prog.c -o prog -lm` (the `-lm` flag links the math library `<math.h>` for `sqrt`, `pow`, `sin`, `cos`, `fabs`).

---

### Experiment 1 — Familiarization Using Simple Programs

- **Aim:** To write, compile, and execute simple ANSI C programs demonstrating basic I/O, arithmetic expressions, and data-type formatting (example: simple/compound interest and DC circuit power calculation).
- **Equations:** \(SI = \dfrac{P R T}{100}\), \(\quad CI = P\left(1 + \dfrac{R}{100}\right)^T - P\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 86" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="24" width="80" height="36" rx="18" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/><text x="54" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#10b981">START</text><line x1="94" y1="42" x2="118" y2="42" stroke="currentColor" stroke-width="1.5"/><polygon points="116,38 124,42 116,46" fill="currentColor"/><polygon points="134,24 238,24 226,60 122,60" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.5"/><text x="180" y="46" text-anchor="middle" font-size="9.5" fill="currentColor">Read P, R, T</text><line x1="232" y1="42" x2="256" y2="42" stroke="currentColor" stroke-width="1.5"/><polygon points="254,38 262,42 254,46" fill="currentColor"/><rect x="262" y="22" width="136" height="40" rx="4" fill="rgba(139,92,246,0.1)" stroke="#8b5cf6" stroke-width="1.5"/><text x="330" y="46" text-anchor="middle" font-size="9.5" fill="currentColor">Compute SI &amp; CI</text><line x1="398" y1="42" x2="422" y2="42" stroke="currentColor" stroke-width="1.5"/><polygon points="420,38 428,42 420,46" fill="currentColor"/><polygon points="438,24 532,24 520,60 426,60" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" stroke-width="1.5"/><text x="479" y="46" text-anchor="middle" font-size="9.5" fill="currentColor">Print SI, CI</text><line x1="526" y1="42" x2="548" y2="42" stroke="currentColor" stroke-width="1.5"/><polygon points="546,38 554,42 546,46" fill="currentColor"/><rect x="554" y="24" width="72" height="36" rx="18" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.5"/><text x="590" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#ef4444">STOP</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E1.1: Sequential execution flowchart for reading inputs, computing SI/CI, and displaying formatted output.</figcaption></figure>

```c
#include <stdio.h>
#include <math.h>

int main(void) {
    double P, R, T, si, ci;
    printf("Enter Principal, Rate(%%), Time(years): ");
    if (scanf("%lf %lf %lf", &P, &R, &T) != 3) return 1;

    si = (P * R * T) / 100.0;
    ci = P * pow(1.0 + R / 100.0, T) - P;

    printf("Simple Interest   = %.2f\n", si);
    printf("Compound Interest = %.2f\n", ci);
    return 0;
}
```

- **Procedure:** (1) Create `exp01.c`. (2) Compile with `-lm`. (3) Run for 3 test sets and verify against hand calculations.
- **Sample Output Table:**

| Input (`P`, `R%`, `T`) | Output `SI` | Output `CI` |
|---|---:|---:|
| `10000 8 2` | `1600.00` | `1664.00` |
| `5000 10 3` | `1500.00` | `1655.00` |

- **Viva Q&A:** *Q: Why is `%%` written inside `printf`?* **A:** Because a single `%` starts a format specifier; `%%` prints a literal percent sign. *Q: Why link `-lm`?* **A:** `pow()` resides in the separate math library `libm`.

---

### Experiment 2 — Branching and Looping Operations

- **Aim:** To implement a menu-driven program using `switch-case` and loops checking (a) Prime number, (b) Reverse & Palindrome, and (c) Armstrong number.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 130" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="45" width="84" height="36" rx="6" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.5"/><text x="58" y="67" text-anchor="middle" font-size="9.5" fill="currentColor">do { Menu</text><line x1="100" y1="63" x2="128" y2="63" stroke="currentColor" stroke-width="1.5"/><polygon points="126,59 134,63 126,67" fill="currentColor"/><polygon points="184,32 234,63 184,94 134,63" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.5"/><text x="184" y="67" text-anchor="middle" font-size="9.5" fill="currentColor">switch(ch)</text><line x1="234" y1="63" x2="274" y2="34" stroke="currentColor" stroke-width="1.3"/><line x1="234" y1="63" x2="274" y2="63" stroke="currentColor" stroke-width="1.3"/><line x1="234" y1="63" x2="274" y2="92" stroke="currentColor" stroke-width="1.3"/><rect x="274" y="18" width="110" height="28" rx="4" fill="rgba(16,185,129,0.1)" stroke="#10b981"/><text x="329" y="36" text-anchor="middle" font-size="9" fill="currentColor">1: Prime Test</text><rect x="274" y="49" width="110" height="28" rx="4" fill="rgba(16,185,129,0.1)" stroke="#10b981"/><text x="329" y="67" text-anchor="middle" font-size="9" fill="currentColor">2: Palindrome</text><rect x="274" y="80" width="110" height="28" rx="4" fill="rgba(16,185,129,0.1)" stroke="#10b981"/><text x="329" y="98" text-anchor="middle" font-size="9" fill="currentColor">3: Armstrong</text><polyline points="384,32 418,32 418,92 384,92" fill="none" stroke="currentColor" stroke-width="1.3"/><line x1="384" y1="63" x2="444" y2="63" stroke="currentColor" stroke-width="1.5"/><polygon points="442,59 450,63 442,67" fill="currentColor"/><polygon points="494,35 538,63 494,91 450,63" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/><text x="494" y="67" text-anchor="middle" font-size="9" fill="currentColor">ch != 4?</text><polyline points="494,91 494,116 58,116 58,87" fill="none" stroke="#10b981" stroke-width="1.4"/><polygon points="54,89 58,81 62,89" fill="#10b981"/><text x="275" y="111" text-anchor="middle" font-size="8.5" fill="#10b981">Yes (Repeat)</text><line x1="538" y1="63" x2="568" y2="63" stroke="#ef4444" stroke-width="1.5"/><polygon points="566,59 574,63 566,67" fill="#ef4444"/><rect x="574" y="47" width="54" height="32" rx="16" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.5"/><text x="601" y="67" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">EXIT</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E2.1: Menu-driven <code>do-while</code> + <code>switch</code> control flow.</figcaption></figure>

```c
#include <stdio.h>

int main(void) {
    int ch, n, t, rev, sum, d, is_prime;
    do {
        printf("\n1.Prime  2.Palindrome  3.Armstrong(3-digit)  4.Exit\nChoice: ");
        scanf("%d", &ch);
        if (ch == 4) break;
        printf("Enter integer n: ");
        scanf("%d", &n);
        switch (ch) {
            case 1:
                is_prime = (n >= 2);
                for (int i = 2; i * i <= n && is_prime; i++)
                    if (n % i == 0) is_prime = 0;
                printf("%d is %s\n", n, is_prime ? "Prime" : "Not Prime");
                break;
            case 2:
                for (t = n, rev = 0; t > 0; t /= 10) rev = rev * 10 + (t % 10);
                printf("Reverse=%d -> %s\n", rev, (rev == n) ? "Palindrome" : "Not Palindrome");
                break;
            case 3:
                for (t = n, sum = 0; t > 0; t /= 10) { d = t % 10; sum += d * d * d; }
                printf("%d is %s\n", n, (sum == n) ? "Armstrong" : "Not Armstrong");
                break;
            default:
                printf("Invalid choice.\n");
        }
    } while (ch != 4);
    return 0;
}
```

- **Procedure:** Test all three menu options including boundary inputs (`n = 1, 2, 17, 121, 153, 370`).
- **Sample Output:** `ch=1, n=29 → Prime`; `ch=2, n=1221 → Reverse=1221 -> Palindrome`; `ch=3, n=153 → Armstrong`.
- **Viva Q&A:** *Q: Why check divisors only up to `i * i <= n`?* **A:** If `n = a * b`, at least one factor is \(\le \sqrt{n}\).

---

### Experiment 3 — Summation of Series

- **Aim:** To evaluate \(\sin(x) = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots\) and \(e^x = 1 + x + \frac{x^2}{2!} + \cdots\) using loops until \(|\text{term}| < 10^{-6}\), comparing against `<math.h>`.
- **Recurrence (avoids overflow of `n!`):** \(t_0 = x,\quad t_k = -t_{k-1}\dfrac{x^2}{(2k)(2k+1)}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 112" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="34" width="128" height="40" rx="4" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.5"/><text x="78" y="51" text-anchor="middle" font-size="9" fill="currentColor">x = deg*PI/180</text><text x="78" y="65" text-anchor="middle" font-size="9" fill="currentColor">term=x, sum=x, k=1</text><line x1="142" y1="54" x2="170" y2="54" stroke="currentColor" stroke-width="1.5"/><polygon points="168,50 176,54 168,58" fill="currentColor"/><polygon points="236,20 296,54 236,88 176,54" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.5"/><text x="236" y="58" text-anchor="middle" font-size="9" fill="currentColor">|term| &gt;= 1e-6?</text><line x1="296" y1="54" x2="328" y2="54" stroke="#10b981" stroke-width="1.5"/><polygon points="326,50 334,54 326,58" fill="#10b981"/><text x="311" y="48" font-size="8.5" fill="#10b981">T</text><rect x="334" y="34" width="184" height="40" rx="4" fill="rgba(16,185,129,0.1)" stroke="#10b981" stroke-width="1.5"/><text x="426" y="51" text-anchor="middle" font-size="9" fill="currentColor">term *= -x*x / (2k*(2k+1))</text><text x="426" y="65" text-anchor="middle" font-size="9" fill="currentColor">sum += term; k++</text><polyline points="426,74 426,99 236,99 236,93" fill="none" stroke="currentColor" stroke-width="1.4"/><polygon points="232,95 236,88 240,95" fill="currentColor"/><polyline points="236,20 236,10 564,10 564,32" fill="none" stroke="#ef4444" stroke-width="1.4"/><polygon points="560,30 564,38 568,30" fill="#ef4444"/><text x="400" y="23" font-size="8.5" fill="#ef4444">F (Converged)</text><rect x="534" y="38" width="90" height="34" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/><text x="579" y="59" text-anchor="middle" font-size="9.5" fill="currentColor">Print sum</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E3.1: Recurrence-based Taylor series summation loop with tolerance-based convergence test.</figcaption></figure>

```c
#include <stdio.h>
#include <math.h>
#define PI 3.141592653589793

int main(void) {
    double deg, x, term, sum;
    int k = 1;
    printf("Enter angle in degrees: ");
    scanf("%lf", &deg);
    x = deg * PI / 180.0;
    term = sum = x;
    while (fabs(term) >= 1e-6) {
        term = -term * x * x / ((2.0 * k) * (2.0 * k + 1.0));
        sum += term;
        k++;
    }
    printf("Series sin(%.1f) = %.6f (%d terms)\n", deg, sum, k);
    printf("Library sin(%.1f)= %.6f\n", deg, sin(x));
    return 0;
}
```

- **Sample Observation:**

| Angle (deg) | Series `sin(x)` | Terms | `math.h sin(x)` | Error |
|:---:|---:|:---:|---:|---:|
| `30.0` | `0.500000` | 5 | `0.500000` | `0.000000` |
| `90.0` | `1.000000` | 7 | `1.000000` | `0.000000` |

- **Viva Q&A:** *Q: Why use recurrence instead of calling `pow(x, 2*k+1) / fact(2*k+1)`?* **A:** `fact(n)` overflows 32-bit `int` at \(n=13\) and repeats redundant multiplications; recurrence is faster and numerically stable.

---

### Experiment 4 — Preparation of Conversion Tables

- **Aim:** To generate formatted conversion tables (Celsius–Fahrenheit–Kelvin and Degrees–Radians–\(\sin\)–\(\cos\)) over a user-specified range and step size.
- **Equations:** \(F = \frac{9}{5}C + 32,\quad K = C + 273.15\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 90" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="26" width="110" height="36" rx="4" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" stroke-width="1.5"/><text x="71" y="48" text-anchor="middle" font-size="9.5" fill="currentColor">Read min,max,step</text><line x1="126" y1="44" x2="152" y2="44" stroke="currentColor" stroke-width="1.5"/><polygon points="150,40 158,44 150,48" fill="currentColor"/><rect x="158" y="26" width="104" height="36" rx="4" fill="rgba(139,92,246,0.1)" stroke="#8b5cf6" stroke-width="1.5"/><text x="210" y="48" text-anchor="middle" font-size="9.5" fill="currentColor">Print Header</text><line x1="262" y1="44" x2="288" y2="44" stroke="currentColor" stroke-width="1.5"/><polygon points="286,40 294,44 286,48" fill="currentColor"/><rect x="294" y="22" width="194" height="44" rx="4" fill="rgba(16,185,129,0.1)" stroke="#10b981" stroke-width="1.5"/><text x="391" y="41" text-anchor="middle" font-size="9" fill="currentColor">for (c = min; c &lt;= max; c += step)</text><text x="391" y="56" text-anchor="middle" font-size="9" fill="currentColor">Compute F, K &amp; Print Row</text><line x1="488" y1="44" x2="514" y2="44" stroke="currentColor" stroke-width="1.5"/><polygon points="512,40 520,44 512,48" fill="currentColor"/><rect x="520" y="26" width="64" height="36" rx="18" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.5"/><text x="552" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">END</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E4.1: Formatted table generation flow using a stepped <code>for</code> loop.</figcaption></figure>

```c
#include <stdio.h>

int main(void) {
    double lo, hi, step;
    printf("Enter min C, max C, step: ");
    if (scanf("%lf %lf %lf", &lo, &hi, &step) != 3 || step <= 0) return 1;

    printf("+----------+----------+----------+\n");
    printf("|  Celsius |  Fahren. |  Kelvin  |\n");
    printf("+----------+----------+----------+\n");
    for (double c = lo; c <= hi + 1e-9; c += step) {
        double f = (9.0 / 5.0) * c + 32.0;
        double k = c + 273.15;
        printf("| %8.2f | %8.2f | %8.2f |\n", c, f, k);
    }
    printf("+----------+----------+----------+\n");
    return 0;
}
```

- **Sample Output (`0 100 25`):**

| Celsius | Fahren. | Kelvin |
|---:|---:|---:|
| `0.00` | `32.00` | `273.15` |
| `25.00` | `77.00` | `298.15` |
| `50.00` | `122.00` | `323.15` |
| `75.00` | `167.00` | `348.15` |
| `100.00` | `212.00` | `373.15` |

- **Viva Q&A:** *Q: What happens if you write `(9/5) * c + 32`?* **A:** Integer division evaluates `9/5` to `1`, producing wrong temperatures.

---

### Experiment 5 — Solution of Quadratic Equations

- **Aim:** To solve \(ax^2 + bx + c = 0\) handling all cases: degenerate linear (\(a=0\)), real distinct (\(D>0\)), real equal (\(D=0\)), and complex conjugate (\(D<0\)).
- **Equations:** \(D = b^2 - 4ac\), \(\quad x = \dfrac{-b \pm \sqrt{D}}{2a}\).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 680 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><polygon points="68,30 122,60 68,90 14,60" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="68" y="64" text-anchor="middle" font-size="9.5" fill="currentColor">a == 0?</text><line x1="68" y1="90" x2="68" y2="108" stroke="#ef4444" stroke-width="1.4"/><text x="115" y="112" text-anchor="middle" font-size="8.5" fill="#ef4444">Yes: Linear x = -c/b</text><line x1="122" y1="60" x2="156" y2="60" stroke="currentColor" stroke-width="1.5"/><polygon points="154,56 162,60 154,64" fill="currentColor"/><rect x="162" y="42" width="102" height="36" rx="4" fill="rgba(139,92,246,0.1)" stroke="#8b5cf6" stroke-width="1.5"/><text x="213" y="64" text-anchor="middle" font-size="9.5" fill="currentColor">D = b² - 4ac</text><line x1="264" y1="60" x2="296" y2="60" stroke="currentColor" stroke-width="1.5"/><polygon points="294,56 302,60 294,64" fill="currentColor"/><polygon points="354,28 406,60 354,92 302,60" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/><text x="354" y="64" text-anchor="middle" font-size="9.5" fill="currentColor">Sign of D?</text><line x1="406" y1="45" x2="452" y2="24" stroke="#10b981" stroke-width="1.4"/><rect x="452" y="10" width="212" height="28" rx="4" fill="rgba(16,185,129,0.1)" stroke="#10b981"/><text x="558" y="28" text-anchor="middle" font-size="9" fill="currentColor">D &gt; 0: (-b ± √D)/(2a) [Real]</text><line x1="406" y1="60" x2="452" y2="60" stroke="#3b82f6" stroke-width="1.4"/><rect x="452" y="46" width="212" height="28" rx="4" fill="rgba(59,130,246,0.1)" stroke="#3b82f6"/><text x="558" y="64" text-anchor="middle" font-size="9" fill="currentColor">D == 0: -b/(2a) [Equal]</text><line x1="406" y1="75" x2="452" y2="96" stroke="#ef4444" stroke-width="1.4"/><rect x="452" y="82" width="212" height="28" rx="4" fill="rgba(239,68,68,0.1)" stroke="#ef4444"/><text x="558" y="100" text-anchor="middle" font-size="9" fill="currentColor">D &lt; 0: -b/(2a) ± j√|D|/(2a)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E5.1: Multi-way decision tree for solving quadratic equations including the degenerate linear case.</figcaption></figure>

```c
#include <stdio.h>
#include <math.h>

int main(void) {
    double a, b, c, D, re, im;
    printf("Enter coefficients a, b, c: ");
    scanf("%lf %lf %lf", &a, &b, &c);
    if (a == 0.0) {
        if (b == 0.0) printf("Not a valid equation.\n");
        else          printf("Linear root: %.4f\n", -c / b);
        return 0;
    }
    D = b * b - 4.0 * a * c;
    re = -b / (2.0 * a);
    if (D > 0.0) {
        im = sqrt(D) / (2.0 * a);
        printf("Real distinct: %.4f , %.4f\n", re + im, re - im);
    } else if (fabs(D) < 1e-12) {
        printf("Real equal: %.4f , %.4f\n", re, re);
    } else {
        im = sqrt(-D) / (2.0 * a);
        printf("Complex: %.4f + j%.4f , %.4f - j%.4f\n", re, im, re, im);
    }
    return 0;
}
```

- **Sample Observation:**

| `(a, b, c)` | Discriminant `D` | Output Roots |
|---|---:|---|
| `1 -5 6` | `1` | `3.0000 , 2.0000` |
| `1 -4 4` | `0` | `2.0000 , 2.0000` |
| `1 2 5` | `-16` | `-1.0000 + j2.0000 , -1.0000 - j2.0000` |

- **Viva Q&A:** *Q: Why guard against `a == 0`?* **A:** To prevent division by zero in `2.0 * a`.

---

### Experiment 6 — Array Manipulation

- **Aim:** To perform insertion, deletion, linear search, min/max, and ascending sort on a 1D integer array.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 640 90" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="320" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b82f6">Insert x = 25 at pos = 2: Shift Elements Right from n-1 down to pos</text><rect x="60" y="28" width="60" height="32" fill="rgba(59,130,246,0.1)" stroke="currentColor"/><rect x="120" y="28" width="60" height="32" fill="rgba(59,130,246,0.1)" stroke="currentColor"/><rect x="180" y="28" width="60" height="32" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="2"/><rect x="240" y="28" width="60" height="32" fill="rgba(245,158,11,0.12)" stroke="#f59e0b"/><rect x="300" y="28" width="60" height="32" fill="rgba(245,158,11,0.12)" stroke="#f59e0b"/><text x="90" y="48" text-anchor="middle" font-size="11" fill="currentColor">10</text><text x="150" y="48" text-anchor="middle" font-size="11" fill="currentColor">20</text><text x="210" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">25</text><text x="270" y="48" text-anchor="middle" font-size="11" fill="currentColor">30</text><text x="330" y="48" text-anchor="middle" font-size="11" fill="currentColor">40</text><text x="90" y="75" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.7">a[0]</text><text x="150" y="75" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.7">a[1]</text><text x="210" y="75" text-anchor="middle" font-size="8.5" fill="#10b981">a[2] (new)</text><text x="270" y="75" text-anchor="middle" font-size="8.5" fill="#f59e0b">shifted</text><text x="330" y="75" text-anchor="middle" font-size="8.5" fill="#f59e0b">shifted</text><path d="M210,26 Q240,14 270,26" fill="none" stroke="#f59e0b" stroke-width="1.3"/><path d="M270,26 Q300,14 330,26" fill="none" stroke="#f59e0b" stroke-width="1.3"/><text x="480" y="44" text-anchor="middle" font-size="9.5" fill="currentColor">Deletion shifts left:</text><text x="480" y="58" text-anchor="middle" font-size="9.5" fill="#ef4444">a[i] = a[i+1]; n--;</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E6.1: Right-shift direction prevents overwriting existing elements during insertion.</figcaption></figure>

```c
#include <stdio.h>

int main(void) {
    int a[100], n, pos, val, key, found = -1;
    printf("Enter n: ");
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    printf("Insert value and index (0..%d): ", n);
    scanf("%d %d", &val, &pos);
    for (int i = n; i > pos; i--) a[i] = a[i - 1];
    a[pos] = val; n++;

    printf("Delete index (0..%d): ", n - 1);
    scanf("%d", &pos);
    for (int i = pos; i < n - 1; i++) a[i] = a[i + 1];
    n--;

    printf("Search key: ");
    scanf("%d", &key);
    for (int i = 0; i < n; i++)
        if (a[i] == key) { found = i; break; }

    int min = a[0], max = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] < min) min = a[i];
        if (a[i] > max) max = a[i];
    }
    printf("Key index=%d, Min=%d, Max=%d\nArray: ", found, min, max);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    putchar('\n');
    return 0;
}
```

- **Sample Output:** Input `[10, 20, 30, 40]`, insert `25` at `2` → `[10, 20, 25, 30, 40]`, delete index `1` → `[10, 25, 30, 40]`, search `30` → index `2`, Min=`10`, Max=`40`.
- **Viva Q&A:** *Q: What is the time complexity of inserting at index `0` of an array?* **A:** \(O(n)\), since all `n` elements shift right.

---

### Experiment 7 — Functions

- **Aim:** To demonstrate modular programming using user-defined functions (computing \(\binom{n}{r} = \frac{n!}{r!(n-r)!}\)) and comparing pass-by-value vs pass-by-reference.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 100" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="28" width="120" height="44" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="80" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#3b82f6">main()</text><text x="80" y="62" text-anchor="middle" font-size="8.5" fill="currentColor">calls nCr(n, r)</text><line x1="140" y1="50" x2="196" y2="50" stroke="currentColor" stroke-width="1.5"/><polygon points="194,46 202,50 194,54" fill="currentColor"/><rect x="202" y="28" width="136" height="44" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/><text x="270" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#10b981">nCr(n, r)</text><text x="270" y="62" text-anchor="middle" font-size="8.5" fill="currentColor">3 calls to fact()</text><line x1="338" y1="50" x2="394" y2="50" stroke="currentColor" stroke-width="1.5"/><polygon points="392,46 400,50 392,54" fill="currentColor"/><rect x="400" y="28" width="170" height="44" rx="6" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.5"/><text x="485" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#8b5cf6">fact(k)</text><text x="485" y="62" text-anchor="middle" font-size="8.5" fill="currentColor">returns long k!</text><path d="M400,72 Q330,94 140,72" fill="none" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="3,2"/><text x="270" y="92" text-anchor="middle" font-size="8.5" fill="#f59e0b">return value propagates back to main()</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E7.1: Hierarchical function call graph for modular binomial coefficient computation.</figcaption></figure>

```c
#include <stdio.h>

long fact(int k) {
    long p = 1;
    for (int i = 2; i <= k; i++) p *= i;
    return p;
}

long nCr(int n, int r) {
    return fact(n) / (fact(r) * fact(n - r));
}

void swap_ref(int *x, int *y) {
    int t = *x; *x = *y; *y = t;
}

int main(void) {
    int n = 6, r = 2;
    printf("C(%d, %d) = %ld\n", n, r, nCr(n, r));
    swap_ref(&n, &r);
    printf("After swap_ref: n=%d, r=%d\n", n, r);
    return 0;
}
```

- **Sample Output:** `C(6, 2) = 15`, `After swap_ref: n=2, r=6`.
- **Viva Q&A:** *Q: Why declare a function prototype before `main()`?* **A:** So the compiler can type-check arguments and return types even when the function definition appears after `main()`.

---

### Experiment 8 — Recursive Functions

- **Aim:** To implement recursive functions for Factorial, Fibonacci sequence, and Euclid's GCD.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 120" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="300" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8b5cf6">Call Stack Winding &amp; Unwinding: fact(3)</text><rect x="20" y="34" width="96" height="36" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="68" y="56" text-anchor="middle" font-size="9.5" fill="currentColor">fact(3)</text><line x1="116" y1="52" x2="150" y2="52" stroke="currentColor" stroke-width="1.4"/><polygon points="148,48 156,52 148,56" fill="currentColor"/><rect x="156" y="34" width="96" height="36" rx="5" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.5"/><text x="204" y="56" text-anchor="middle" font-size="9.5" fill="currentColor">fact(2)</text><line x1="252" y1="52" x2="286" y2="52" stroke="currentColor" stroke-width="1.4"/><polygon points="284,48 292,52 284,56" fill="currentColor"/><rect x="292" y="34" width="96" height="36" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/><text x="340" y="56" text-anchor="middle" font-size="9.5" fill="currentColor">fact(1) base</text><line x1="388" y1="52" x2="430" y2="52" stroke="#10b981" stroke-width="1.5"/><text x="410" y="46" text-anchor="middle" font-size="8.5" fill="#10b981">1</text><rect x="430" y="34" width="144" height="36" rx="5" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.5"/><text x="502" y="56" text-anchor="middle" font-size="9.5" fill="currentColor">returns: 1→2→6</text><path d="M340,70 Q272,102 204,72" fill="none" stroke="#10b981" stroke-width="1.3"/><text x="272" y="96" text-anchor="middle" font-size="8.5" fill="#10b981">2*1=2</text><path d="M204,70 Q136,102 68,72" fill="none" stroke="#10b981" stroke-width="1.3"/><text x="136" y="96" text-anchor="middle" font-size="8.5" fill="#10b981">3*2=6</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E8.1: Recursion winding toward the base case <code>n=1</code> and unwinding return values.</figcaption></figure>

```c
#include <stdio.h>

long fact(int n) { return (n <= 1) ? 1L : n * fact(n - 1); }
int fib(int n)   { return (n <= 1) ? n  : fib(n - 1) + fib(n - 2); }
int gcd(int a, int b) { return (b == 0) ? a : gcd(b, a % b); }

int main(void) {
    printf("fact(5) = %ld\n", fact(5));
    printf("GCD(48, 18) = %d\n", gcd(48, 18));
    printf("Fibonacci (7 terms): ");
    for (int i = 0; i < 7; i++) printf("%d ", fib(i));
    putchar('\n');
    return 0;
}
```

- **Sample Output:** `fact(5) = 120`, `GCD(48, 18) = 6`, `Fibonacci (7 terms): 0 1 1 2 3 5 8`.
- **Viva Q&A:** *Q: What error occurs if the base case is missing?* **A:** Infinite recursion leading to a **stack overflow** (segmentation fault).

---

### Experiment 9 — Matrix Operations

- **Aim:** To implement matrix addition, transpose, and multiplication using 2D arrays and functions with dimension validation.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 92" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="20" width="90" height="50" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="75" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#3b82f6">A</text><text x="75" y="57" text-anchor="middle" font-size="9.5" fill="currentColor">m × n</text><text x="148" y="50" text-anchor="middle" font-size="16" fill="currentColor">×</text><rect x="176" y="16" width="90" height="58" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.5"/><text x="221" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#8b5cf6">B</text><text x="221" y="57" text-anchor="middle" font-size="9.5" fill="currentColor">p × q</text><text x="296" y="50" text-anchor="middle" font-size="16" fill="currentColor">=</text><rect x="326" y="20" width="90" height="50" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.5"/><text x="371" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">C</text><text x="371" y="57" text-anchor="middle" font-size="9.5" fill="currentColor">m × q</text><text x="515" y="38" text-anchor="middle" font-size="9.5" fill="#f59e0b" font-weight="700">Valid iff n == p</text><text x="515" y="54" text-anchor="middle" font-size="9" fill="currentColor">Transpose: T[j][i] = A[i][j]</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E9.1: Conformability condition for matrix multiplication \(C_{m\times q} = A_{m\times n} B_{p\times q}\).</figcaption></figure>

```c
#include <stdio.h>

int main(void) {
    int A[2][2] = {{1, 2}, {3, 4}}, B[2][2] = {{5, 6}, {7, 8}};
    int S[2][2], T[2][2], P[2][2];
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++) {
            S[i][j] = A[i][j] + B[i][j];
            T[j][i] = A[i][j];
            P[i][j] = 0;
            for (int k = 0; k < 2; k++) P[i][j] += A[i][k] * B[k][j];
        }
    printf("Sum:\n%d %d\n%d %d\n", S[0][0], S[0][1], S[1][0], S[1][1]);
    printf("Transpose(A):\n%d %d\n%d %d\n", T[0][0], T[0][1], T[1][0], T[1][1]);
    printf("Product A*B:\n%d %d\n%d %d\n", P[0][0], P[0][1], P[1][0], P[1][1]);
    return 0;
}
```

- **Sample Output:** `Sum: [[6,8],[10,12]]`; `Transpose(A): [[1,3],[2,4]]`; `Product A*B: [[19,22],[43,50]]`.
- **Viva Q&A:** *Q: Why initialize `P[i][j] = 0` before the `k` loop?* **A:** Local uninitialized arrays contain garbage values, corrupting the dot-product accumulation.

---

### Experiment 10 — String Manipulation (Compare, Copy, Reverse)

- **Aim:** To implement string length, copy, comparison, and in-place reversal **without** using `<string.h>`.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 84" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="300" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">In-Place Two-Pointer String Reversal ("MGU")</text><rect x="130" y="28" width="54" height="30" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/><rect x="184" y="28" width="54" height="30" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/><rect x="238" y="28" width="54" height="30" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/><rect x="292" y="28" width="54" height="30" fill="rgba(239,68,68,0.14)" stroke="#ef4444"/><text x="157" y="47" text-anchor="middle" font-size="11" fill="currentColor">'M'</text><text x="211" y="47" text-anchor="middle" font-size="11" fill="currentColor">'G'</text><text x="265" y="47" text-anchor="middle" font-size="11" fill="currentColor">'U'</text><text x="319" y="47" text-anchor="middle" font-size="10" fill="#ef4444">'\0'</text><text x="157" y="73" text-anchor="middle" font-size="8.5" fill="#10b981">i=0</text><text x="265" y="73" text-anchor="middle" font-size="8.5" fill="#f59e0b">j=len-1</text><path d="M157,26 Q211,10 265,26" fill="none" stroke="#10b981" stroke-width="1.4"/><text x="455" y="46" text-anchor="middle" font-size="9.5" fill="currentColor">Swap s[i] &amp; s[j], i++, j--</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E10.1: Null-terminated string reversal stops before the trailing <code>'\0'</code> sentinel.</figcaption></figure>

```c
#include <stdio.h>

int my_strlen(const char *s) { int n = 0; while (s[n]) n++; return n; }
void my_strcpy(char *dst, const char *src) { while ((*dst++ = *src++)); }
int my_strcmp(const char *a, const char *b) {
    while (*a && *a == *b) { a++; b++; }
    return (unsigned char)*a - (unsigned char)*b;
}
void my_strrev(char *s) {
    int i = 0, j = my_strlen(s) - 1;
    while (i < j) { char t = s[i]; s[i++] = s[j]; s[j--] = t; }
}

int main(void) {
    char s1[50] = "Kochi", s2[50];
    my_strcpy(s2, s1);
    printf("cmp = %d\n", my_strcmp(s1, "Kollam"));
    my_strrev(s2);
    printf("copy reversed = %s (len=%d)\n", s2, my_strlen(s2));
    return 0;
}
```

- **Sample Output:** `cmp = -9` (`'c' - 'l'`), `copy reversed = ihcoK (len=5)`.
- **Viva Q&A:** *Q: Why cast to `unsigned char` in `my_strcmp`?* **A:** Matches the ANSI C standard so extended ASCII characters compare positively rather than as negative signed chars.

---

### Experiment 11 — Pointers: Sorting 1D Arrays and Strings

- **Aim:** To sort a 1D integer array using pointer arithmetic and sort an array of strings by swapping `char *` pointers instead of copying string bytes.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 94" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="300" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b82f6">Sorting Strings via Pointer Swapping (O(1) per swap)</text><rect x="40" y="28" width="90" height="22" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/><text x="85" y="43" text-anchor="middle" font-size="9" fill="currentColor">names[0]</text><rect x="40" y="54" width="90" height="22" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/><text x="85" y="69" text-anchor="middle" font-size="9" fill="currentColor">names[1]</text><line x1="130" y1="39" x2="218" y2="65" stroke="#10b981" stroke-width="1.5"/><line x1="130" y1="65" x2="218" y2="39" stroke="#f59e0b" stroke-width="1.5"/><rect x="220" y="28" width="120" height="22" rx="3" fill="none" stroke="currentColor"/><text x="280" y="43" text-anchor="middle" font-size="9.5" fill="currentColor">"Zebra"</text><rect x="220" y="54" width="120" height="22" rx="3" fill="none" stroke="currentColor"/><text x="280" y="69" text-anchor="middle" font-size="9.5" fill="currentColor">"Apple"</text><text x="465" y="50" text-anchor="middle" font-size="9.5" fill="currentColor">Only 8-byte pointers swap;</text><text x="465" y="64" text-anchor="middle" font-size="9" fill="#10b981">string characters stay in place</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E11.1: Swapping elements of <code>char *names[]</code> reorders strings without copying characters.</figcaption></figure>

```c
#include <stdio.h>
#include <string.h>

void sort_ints(int *p, int n) {
    for (int i = 0; i < n - 1; i++)
        for (int j = i + 1; j < n; j++)
            if (*(p + i) > *(p + j)) {
                int t = *(p + i); *(p + i) = *(p + j); *(p + j) = t;
            }
}

void sort_strings(const char *s[], int n) {
    for (int i = 0; i < n - 1; i++)
        for (int j = i + 1; j < n; j++)
            if (strcmp(s[i], s[j]) > 0) {
                const char *t = s[i]; s[i] = s[j]; s[j] = t;
            }
}

int main(void) {
    int a[] = {42, 7, 19, 3, 28};
    const char *names[] = {"Meera", "Arjun", "Divya", "Bala"};
    sort_ints(a, 5);
    sort_strings(names, 4);
    for (int i = 0; i < 5; i++) printf("%d ", a[i]);
    putchar('\n');
    for (int i = 0; i < 4; i++) printf("%s ", names[i]);
    putchar('\n');
    return 0;
}
```

- **Sample Output:** `3 7 19 28 42` and `Arjun Bala Divya Meera`.
- **Viva Q&A:** *Q: Why is sorting `char *[]` faster than sorting `char [][50]`?* **A:** Swapping pointers moves only 4/8 bytes instead of copying up to 50 bytes per swap.

---

### Experiment 12 — Structures: Sorting

- **Aim:** To store student records in an array of `struct Student` and sort them in descending order of total marks (generating a rank list).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 84" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="24" width="170" height="36" rx="4" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.5"/><line x1="78" y1="24" x2="78" y2="60" stroke="#8b5cf6"/><line x1="146" y1="24" x2="146" y2="60" stroke="#8b5cf6"/><text x="54" y="46" text-anchor="middle" font-size="9" fill="currentColor">roll</text><text x="112" y="46" text-anchor="middle" font-size="9" fill="currentColor">name[30]</text><text x="173" y="46" text-anchor="middle" font-size="9" fill="currentColor">marks</text><line x1="200" y1="42" x2="238" y2="42" stroke="currentColor" stroke-width="1.5"/><polygon points="236,38 244,42 236,46" fill="currentColor"/><rect x="244" y="24" width="150" height="36" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/><text x="319" y="46" text-anchor="middle" font-size="9.5" fill="currentColor">Compare s[i].marks</text><line x1="394" y1="42" x2="432" y2="42" stroke="currentColor" stroke-width="1.5"/><polygon points="430,38 438,42 430,46" fill="currentColor"/><rect x="438" y="24" width="136" height="36" rx="4" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/><text x="506" y="46" text-anchor="middle" font-size="9.5" fill="currentColor">Swap full struct</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E12.1: Record layout and direct struct-assignment sorting pipeline.</figcaption></figure>

```c
#include <stdio.h>

typedef struct { int roll; char name[30]; float marks; } Student;

int main(void) {
    Student s[3] = {{102, "Kiran", 78.5f}, {101, "Anu", 91.0f}, {103, "Dev", 84.0f}};
    for (int i = 0; i < 2; i++)
        for (int j = i + 1; j < 3; j++)
            if (s[i].marks < s[j].marks) {
                Student t = s[i]; s[i] = s[j]; s[j] = t;
            }
    printf("Rank  Roll  Name   Marks\n");
    for (int i = 0; i < 3; i++)
        printf("%4d  %4d  %-5s  %.1f\n", i + 1, s[i].roll, s[i].name, s[i].marks);
    return 0;
}
```

- **Sample Output:** Rank 1: `101 Anu 91.0`, Rank 2: `103 Dev 84.0`, Rank 3: `102 Kiran 78.5`.
- **Viva Q&A:** *Q: Can two structures of the same type be compared with `==`?* **A:** No, because padding bytes may hold indeterminate data; compare individual fields instead.

---

### Experiment 13 — Tabulation of Marks & Declaration of Results Using Files

- **Aim:** To read student marks from `marks.txt`, compute total/percentage/grade (`PASS`/`FAIL`), and write a formatted result sheet to `results.txt`.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 84" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="24" width="116" height="36" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="82" y="46" text-anchor="middle" font-size="9.5" fill="currentColor">marks.txt ("r")</text><line x1="140" y1="42" x2="178" y2="42" stroke="currentColor" stroke-width="1.5"/><polygon points="176,38 184,42 176,46" fill="currentColor"/><rect x="184" y="22" width="212" height="40" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/><text x="290" y="39" text-anchor="middle" font-size="9.5" fill="currentColor">fscanf -&gt; Total, Avg</text><text x="290" y="53" text-anchor="middle" font-size="9" fill="#10b981">PASS if all ≥ 40 &amp; avg ≥ 45</text><line x1="396" y1="42" x2="434" y2="42" stroke="currentColor" stroke-width="1.5"/><polygon points="432,38 440,42 432,46" fill="currentColor"/><rect x="440" y="24" width="132" height="36" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/><text x="506" y="46" text-anchor="middle" font-size="9.5" fill="currentColor">results.txt ("w")</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E13.1: Dual-stream file processing pipeline for mark tabulation.</figcaption></figure>

```c
#include <stdio.h>

int main(void) {
    FILE *in = fopen("marks.txt", "r");
    FILE *out = fopen("results.txt", "w");
    if (!in || !out) { perror("File error"); return 1; }

    int roll, m1, m2, m3;
    char name[30];
    fprintf(out, "Roll Name        M1  M2  M3 Total  Pct   Result\n");
    while (fscanf(in, "%d %29s %d %d %d", &roll, name, &m1, &m2, &m3) == 5) {
        int tot = m1 + m2 + m3;
        float pct = tot / 3.0f;
        const char *res = (m1 >= 40 && m2 >= 40 && m3 >= 40) ? "PASS" : "FAIL";
        fprintf(out, "%4d %-10s %3d %3d %3d  %3d  %5.1f  %s\n",
                roll, name, m1, m2, m3, tot, pct, res);
    }
    fclose(in); fclose(out);
    printf("Results written to results.txt\n");
    return 0;
}
```

- **Sample Observation (`results.txt`):** `101 Anu 82 78 90 250 83.3 PASS`; `102 Ravi 55 34 62 151 50.3 FAIL`.
- **Viva Q&A:** *Q: Why check `fscanf(...) == 5` instead of `while (!feof(in))`?* **A:** `feof` only becomes true *after* a failed read, so testing `!feof` processes the last record twice.

---

### Experiment 14 — Creation, Merging and Appending of Files

- **Aim:** To create numeric/text files, merge two files sequentially into a third file, and append new entries to an existing file.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 92" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="14" width="108" height="28" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/><text x="84" y="32" text-anchor="middle" font-size="9.5" fill="currentColor">file1.txt ("r")</text><rect x="30" y="52" width="108" height="28" rx="4" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6"/><text x="84" y="70" text-anchor="middle" font-size="9.5" fill="currentColor">file2.txt ("r")</text><line x1="138" y1="28" x2="210" y2="44" stroke="currentColor" stroke-width="1.4"/><line x1="138" y1="66" x2="210" y2="50" stroke="currentColor" stroke-width="1.4"/><rect x="210" y="28" width="136" height="36" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/><text x="278" y="50" text-anchor="middle" font-size="9.5" fill="currentColor">fgetc / fputc loop</text><line x1="346" y1="46" x2="394" y2="46" stroke="currentColor" stroke-width="1.5"/><polygon points="392,42 400,46 392,50" fill="currentColor"/><rect x="400" y="28" width="166" height="36" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/><text x="483" y="50" text-anchor="middle" font-size="9.5" fill="currentColor">merged.txt ("w" / "a")</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E14.1: Merging two input streams into a single output file (mode <code>"w"</code> replaces, <code>"a"</code> appends).</figcaption></figure>

```c
#include <stdio.h>

static void copy_stream(FILE *src, FILE *dst) {
    int ch;
    while ((ch = fgetc(src)) != EOF) fputc(ch, dst);
}

int main(void) {
    FILE *f1 = fopen("file1.txt", "w");
    fprintf(f1, "10\n20\n30\n"); fclose(f1);

    FILE *f2 = fopen("file2.txt", "w");
    fprintf(f2, "40\n50\n"); fclose(f2);

    f1 = fopen("file1.txt", "r");
    f2 = fopen("file2.txt", "r");
    FILE *fm = fopen("merged.txt", "w");
    copy_stream(f1, fm);
    copy_stream(f2, fm);
    fclose(f1); fclose(f2); fclose(fm);

    fm = fopen("merged.txt", "a");
    fprintf(fm, "60\n"); fclose(fm);
    printf("Merged and appended successfully.\n");
    return 0;
}
```

- **Sample Output (`merged.txt`):** `10`, `20`, `30`, `40`, `50`, `60` (one per line).
- **Viva Q&A:** *Q: What is the difference between `"w"` and `"a"`?* **A:** `"w"` truncates existing contents to zero length; `"a"` preserves existing contents and writes strictly at EOF.

---

### Experiment 15 — Simple Programs Using Linked Lists

- **Aim:** To implement a singly linked list supporting insert at front, delete by value, display, and complete heap deallocation.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 600 88" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="300" y="16" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">Deleting Middle Node (20): Bypass prev-&gt;next = cur-&gt;next, then free(cur)</text><rect x="30" y="34" width="90" height="36" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="75" y="56" text-anchor="middle" font-size="10" fill="currentColor">10 | next</text><rect x="195" y="34" width="90" height="36" rx="4" fill="rgba(239,68,68,0.1)" stroke="#ef4444" stroke-dasharray="4,2"/><text x="240" y="56" text-anchor="middle" font-size="10" fill="#ef4444">20 (free)</text><rect x="360" y="34" width="90" height="36" rx="4" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="405" y="56" text-anchor="middle" font-size="10" fill="currentColor">30 | next</text><rect x="505" y="38" width="58" height="28" rx="4" fill="rgba(239,68,68,0.12)" stroke="#ef4444"/><text x="534" y="56" text-anchor="middle" font-size="9.5" fill="#ef4444">NULL</text><path d="M120,42 Q240,14 356,42" fill="none" stroke="#10b981" stroke-width="1.7"/><polygon points="354,38 361,44 352,45" fill="#10b981"/><line x1="450" y1="52" x2="499" y2="52" stroke="currentColor" stroke-width="1.5"/><polygon points="497,48 505,52 497,56" fill="currentColor"/></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig E15.1: Pointer relinking prior to freeing a deleted node prevents breaking the chain.</figcaption></figure>

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

Node *push_front(Node *head, int x) {
    Node *n = (Node *)malloc(sizeof(Node));
    if (!n) return head;
    n->data = x; n->next = head;
    return n;
}

Node *delete_val(Node *head, int x) {
    Node *cur = head, *prev = NULL;
    while (cur && cur->data != x) { prev = cur; cur = cur->next; }
    if (!cur) return head;
    if (!prev) head = cur->next;
    else       prev->next = cur->next;
    free(cur);
    return head;
}

void print_list(const Node *h) {
    for (; h; h = h->next) printf("%d -> ", h->data);
    printf("NULL\n");
}

int main(void) {
    Node *head = NULL;
    head = push_front(head, 30);
    head = push_front(head, 20);
    head = push_front(head, 10);
    print_list(head);
    head = delete_val(head, 20);
    print_list(head);
    while (head) { Node *t = head; head = head->next; free(t); }
    return 0;
}
```

- **Sample Output:** `10 -> 20 -> 30 -> NULL` followed by `10 -> 30 -> NULL`.
- **Viva Q&A:** *Q: Why save `cur->next` before calling `free(cur)`?* **A:** Accessing `cur->next` after `free(cur)` is a **use-after-free** bug (undefined behavior).
