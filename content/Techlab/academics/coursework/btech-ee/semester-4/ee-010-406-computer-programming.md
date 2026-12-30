---
title: "EE 010 406 — Computer Programming"
linkTitle: "Computer Programming"
weight: 60
description: "MGU B.Tech EE (2010 Scheme) · Semester 4 · EE 010 406 — Computer Programming (4 credits)."
tags: ["B.Tech EE", "Semester 4", "Core", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 406`
- **Semester:** Semester 4
- **Category:** Core
- **Credits:** 4
- **Teaching Scheme:** 3 hours lecture and 1 hour tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 25–26)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To impart the concepts of structured programming.
- To develop programming skill in students

### Module 1 — (10 hours)

Introduction to C: Steps in executing a C program – C Tokens- C character set – identifiers
and keywords – data types – constants and variables – declarations – type casting - operators
– expressions – statements – special operators: comma and sizeof operators- library input-
output functions.
Branching control statements: if, if-else, nested if-else, switch, goto statements –
conditional operators.

### Module 2 — (14 hours)

Looping control statements : 'while', 'do-while', 'for' statements – nested loops, break and
continue statements.
Arrays: single dimensional arrays –– declaring and initializing arrays- searching & sorting in
arrays.
Strings: Declaration – initialization.
Multidimensional arrays -declaration – initialization - matrix operations – addition, transpose
and multiplication.

### Module 3 — (13 hours)

Functions: Declaration, definition and access – passing arguments to a function – pass by
value and pass by reference – recursion- - passing arrays to a function –– string handling
functions – comparison, concatenation and sorting of strings.
Storage classes: automatic variables – external variables – register variables – scope and life
time of variables.
Pointers: Concept of pointers– pointer declaration – operations on pointers-pointers as
function arguments.

### Module 4 — (12 hours)

Structures and union: definition – declaration of structure variables- initialization –
accessing structure members – array of structures – passing structure to a function – sorting of
structures –– union.
Dynamic memory allocation – self referential structures – basic concepts of linked lists.

### Module 5 — (11 hours)

Files: File pointers – data files: text mode & binary mode – file operations- opening and
closing – reading and writing- file handling functions.
Command line arguments – macros – C pre processor

## Text Books

1. Balagurusamy, Programming in ANSI C , TMH
2. K.R. Venugopal and S.R. Prasad, Mastering C , TMH

## References

1. Kernighannn & Ritchie, The C programming language, Pearson Education, Asia
2. Mullish & Cooper, The Spirit of C, An Introduction to modern programming,,
Jaico Publishing Co.
3. Yashwant Kanetkar, Let us C, BPB publ.
4. Byron S. Gottfried, Programming with C, Schaum Outlines –,McGraw Hill.
5. Ashok Kamthane, Programming with ANSI & Turbo C-, Pearson Education Asia

---

## Detailed Lecture Notes

> **Standard Reference:** Code listings follow portable **ANSI C (C89/C99)** semantics so they compile cleanly with `gcc -Wall -Wextra -std=c99` as well as older academic compilers (with `<stdio.h>`, `<stdlib.h>`, `<string.h>`, `<math.h>`).

### Module 1 — Introduction to C & Branching Control Statements

#### 1.1 Steps in Executing a C Program

Transforming human-readable C source code into running machine instructions follows a deterministic multi-stage translation pipeline:

1. **Editing (`.c`):** Write source code in a text editor (e.g., `program.c`).
2. **Preprocessing (`.i`):** The C preprocessor (`cpp`) removes comments, expands `#include` headers, substitutes `#define` macros, and evaluates conditional compilation directives (`#ifdef`, `#if`).
3. **Compilation (`.s`):** The compiler checks lexical, syntactic, and semantic rules, optimizes intermediate code, and translates the preprocessed C code into target-specific assembly language.
4. **Assembly (`.o` / `.obj`):** The assembler converts mnemonics into relocatable binary object code containing machine opcodes and a symbol table with unresolved external references.
5. **Linking (`a.out` / `.exe`):** The linker resolves references across multiple object files and standard library archives (`libc`, `libm`) to produce a single executable image.
6. **Loading & Execution:** The OS loader copies the executable into main memory (text/code, data, BSS, heap, and stack segments), initializes registers, and transfers control to `main()`.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 155" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="380" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">C Program Compilation, Linking &amp; Execution Pipeline</text><rect x="12" y="42" width="90" height="54" rx="7" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/><text x="57" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b82f6">Source Code</text><text x="57" y="81" text-anchor="middle" font-size="9.5" fill="currentColor">prog.c</text><line x1="102" y1="69" x2="122" y2="69" stroke="currentColor" stroke-width="1.6"/><polygon points="122,64 130,69 122,74" fill="currentColor"/><rect x="130" y="42" width="96" height="54" rx="7" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.6"/><text x="178" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8b5cf6">Preprocessor</text><text x="178" y="81" text-anchor="middle" font-size="9.5" fill="currentColor">prog.i (#)</text><line x1="226" y1="69" x2="246" y2="69" stroke="currentColor" stroke-width="1.6"/><polygon points="246,64 254,69 246,74" fill="currentColor"/><rect x="254" y="42" width="92" height="54" rx="7" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.6"/><text x="300" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f59e0b">Compiler</text><text x="300" y="81" text-anchor="middle" font-size="9.5" fill="currentColor">prog.s (asm)</text><line x1="346" y1="69" x2="366" y2="69" stroke="currentColor" stroke-width="1.6"/><polygon points="366,64 374,69 366,74" fill="currentColor"/><rect x="374" y="42" width="92" height="54" rx="7" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.6"/><text x="420" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">Assembler</text><text x="420" y="81" text-anchor="middle" font-size="9.5" fill="currentColor">prog.o (obj)</text><line x1="466" y1="69" x2="486" y2="69" stroke="currentColor" stroke-width="1.6"/><polygon points="486,64 494,69 486,74" fill="currentColor"/><rect x="494" y="42" width="90" height="54" rx="7" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.6"/><text x="539" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ef4444">Linker</text><text x="539" y="81" text-anchor="middle" font-size="9.5" fill="currentColor">a.out / .exe</text><line x1="584" y1="69" x2="604" y2="69" stroke="currentColor" stroke-width="1.6"/><polygon points="604,64 612,69 604,74" fill="currentColor"/><rect x="612" y="42" width="136" height="54" rx="7" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.6"/><text x="680" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3b82f6">Loader &amp; CPU</text><text x="680" y="81" text-anchor="middle" font-size="9.5" fill="currentColor">RAM Segments -&gt; main()</text><rect x="492" y="114" width="94" height="28" rx="5" fill="none" stroke="#ef4444" stroke-width="1.3" stroke-dasharray="4,2"/><text x="539" y="132" text-anchor="middle" font-size="9" fill="#ef4444">libc / libm</text><line x1="539" y1="114" x2="539" y2="100" stroke="#ef4444" stroke-width="1.4"/><polygon points="535,102 539,96 543,102" fill="#ef4444"/><text x="178" y="118" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">gcc -E</text><text x="300" y="118" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">gcc -S</text><text x="420" y="118" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">gcc -c</text><text x="680" y="118" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">./a.out</text><text x="300" y="142" text-anchor="middle" font-size="9" fill="#f59e0b">Syntax &amp; Type Errors caught here</text><text x="539" y="149" text-anchor="middle" font-size="8.5" fill="#ef4444">Undefined reference errors</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 1.1: Translation stages from C source file to loaded executable image. Linker resolves library routines such as <code>printf</code> and <code>sqrt</code>.</figcaption></figure>

#### 1.2 C Character Set, Tokens, Identifiers, and Keywords

The **C character set** consists of letters (`A–Z`, `a–z`), digits (`0–9`), special symbols (`+ - * / = % & | ^ ~ ! < > ? : ; , . ( ) [ ] { } # _ ' " \`), and whitespace characters (space, tab `\t`, newline `\n`, form feed `\f`, vertical tab `\v`).

A **token** is the smallest individual lexical unit recognized by the compiler. C has six token classes:
1. **Keywords** (32 reserved words in ANSI C89, e.g., `auto`, `break`, `case`, `char`, `const`, `continue`, `default`, `do`, `double`, `else`, `enum`, `extern`, `float`, `for`, `goto`, `if`, `int`, `long`, `register`, `return`, `short`, `signed`, `sizeof`, `static`, `struct`, `switch`, `typedef`, `union`, `unsigned`, `void`, `volatile`, `while`).
2. **Identifiers:** User-defined names for variables, functions, arrays, structs, and labels. Rules: must start with a letter or `_`, contain only letters/digits/`_`, are case-sensitive (`Sum` \(\neq\) `sum`), cannot equal a keyword, and at least the first 31 characters are significant in C89 (63 in C99).
3. **Constants (Literals):** Integer (`42`, `052` octal, `0x2A` hex), floating-point (`3.14`, `1.5e-3`), character (`'A'`, `'\n'`, `'\0'`), and enumeration constants.
4. **String Literals:** Double-quoted character sequences automatically null-terminated with `'\0'` (e.g., `"EE406"` occupies 6 bytes).
5. **Operators:** `+`, `-`, `*`, `/`, `%`, `&&`, `<<`, `->`, `?:`, etc.
6. **Special Symbols / Punctuators:** `;`, `{ }`, `[ ]`, `( )`, `,`, `#`.

#### 1.3 Primary Data Types, Sizes, Ranges & Modifiers

| Data Type | Typical Size (Bytes) | Format Specifier | Approximate Value Range |
|---|---:|:---:|---|
| `signed char` / `char` | 1 | `%c` / `%hhd` | \(-128\) to \(+127\) |
| `unsigned char` | 1 | `%hhu` | \(0\) to \(255\) |
| `short int` | 2 | `%hd` | \(-32{,}768\) to \(+32{,}767\) |
| `int` (32-bit LP64/ILP32) | 4 (2 on 16-bit Turbo C) | `%d` / `%i` | \(-2^{31}\) to \(2^{31}-1\) (\(\approx \pm 2.14\times 10^9\)) |
| `unsigned int` | 4 | `%u` | \(0\) to \(2^{32}-1\) (\(\approx 4.29\times 10^9\)) |
| `long int` | 4 or 8 | `%ld` | Platform-dependent (`<limits.h>`) |
| `float` (IEEE-754 single) | 4 | `%f`, `%e`, `%g` | \(\pm 3.4\times 10^{-38}\) to \(\pm 3.4\times 10^{38}\) (~6–7 digits) |
| `double` (IEEE-754 double) | 8 | `%lf` | \(\pm 1.7\times 10^{-308}\) to \(\pm 1.7\times 10^{308}\) (~15 digits) |
| `long double` | 10 or 16 | `%Lf` | Extended precision (`<float.h>`) |
| `void` | — | — | No value (generic pointer / no return) |

For an \(n\)-bit two's-complement signed integer, the exact representable range is \([-2^{n-1},\; 2^{n-1}-1]\). For an \(n\)-bit unsigned integer, it is \([0,\; 2^n - 1]\). Constants can be made immutable via `const float PI = 3.14159f;` (type-checked, occupies storage) or `#define PI 3.14159` (textual substitution before compilation).

#### 1.4 Type Casting (Implicit vs Explicit)

- **Implicit Type Conversion (Usual Arithmetic Conversions):** When operands have mixed types, C promotes narrower types to wider types to avoid data loss:
  $$\text{char} / \text{short} \longrightarrow \text{int} \longrightarrow \text{unsigned int} \longrightarrow \text{long} \longrightarrow \text{float} \longrightarrow \text{double} \longrightarrow \text{long double}$$
  Note that integer division truncates toward zero: `7 / 2` evaluates to `3`, whereas `7 / 2.0` evaluates to `3.5`.
- **Explicit Type Casting:** Syntax `(target_type) expression`. Example: `float avg = (float)sum / n;` converts `sum` *before* division, ensuring floating-point division rather than truncated integer division.

#### 1.5 Operators, Precedence, and Special Operators

| Precedence Group (High → Low) | Operators | Associativity |
|---|---|---|
| Postfix / Primary | `() [] -> . ++ --` (postfix) | Left → Right |
| Unary | `+ - ! ~ ++ --` (prefix) `* & (type) sizeof` | Right → Left |
| Multiplicative | `* / %` | Left → Right |
| Additive | `+ -` | Left → Right |
| Bitwise Shift | `<< >>` | Left → Right |
| Relational | `< <= > >=` | Left → Right |
| Equality | `== !=` | Left → Right |
| Bitwise AND / XOR / OR | `&` then `^` then `\|` | Left → Right |
| Logical AND / OR | `&&` then `\|\|` | Left → Right |
| Conditional (Ternary) | `?:` | Right → Left |
| Assignment | `= += -= *= /= %= <<= >>= &= ^= \|=` | Right → Left |
| Comma | `,` | Left → Right |

- **Short-Circuit Evaluation:** In `A && B`, `B` is **not** evaluated if `A` is false (`0`). In `A || B`, `B` is **not** evaluated if `A` is true (non-zero). This prevents faults like `(n != 0) && (sum / n > 10)`.
- **Comma Operator (`,`):** Evaluates operands left-to-right and yields the value (and type) of the **rightmost** expression. Example: `x = (a = 3, b = 4, a + b);` sets `a = 3`, `b = 4`, and `x = 7`. Note the parentheses: `=` has higher precedence than `,`.
- **`sizeof` Operator:** Compile-time unary operator (except for C99 VLAs) returning byte size of a type or expression as `size_t` (print with `%zu`). Note that expressions inside `sizeof(...)` are **not** evaluated: `int i = 5; sizeof(i++);` leaves `i == 5`.

#### 1.6 Library Input–Output Functions

| Category | Function | Purpose |
|---|---|---|
| Formatted Output | `printf("fmt", args...)` | Writes formatted output to `stdout`; returns number of chars printed. |
| Formatted Input | `scanf("fmt", &vars...)` | Reads formatted input from `stdin` into addresses; returns items matched. |
| Character I/O | `getchar()` / `putchar(c)` | Reads / writes a single character (returns `int` to hold `EOF`). |
| String I/O | `fgets(s, n, stdin)` / `puts(s)` | Safe bounded string read (`gets` removed in C11 due to buffer overflow) / prints string with `\n`. |

Common `printf` flags/width/precision: `%8.2f` (minimum width 8, 2 decimals), `%-10s` (left-aligned string in 10 cols), `%04d` (zero-padded 4-digit integer).

#### 1.7 Branching Control Statements

- **`if` / `if-else` / `else-if` ladder / nested `if-else`:** Selects one execution branch based on whether a scalar condition is non-zero (true) or zero (false). Always pair `{}` braces to avoid the **dangling-`else` problem** (an `else` always binds to the nearest unmatched `if`).
- **`switch (expr)`:** Multi-way branch where `expr` must evaluate to an **integer or character** type (never `float`/`double`), and `case` labels must be compile-time constant expressions. Omitting `break;` causes **fall-through** into subsequent cases.
- **Conditional Operator (`?:`):** `max = (a > b) ? a : b;` — compact expression-level alternative to simple `if-else`.
- **`goto label;`:** Unconditional jump within the same function. Discouraged in general structured programming (spaghetti code), though occasionally used to exit deeply nested loops cleanly to a single error-cleanup block.

```c
#include <stdio.h>

int main(void) {
    double a, b;
    char op;
    printf("Enter expression (e.g., 12.5 * 4): ");
    if (scanf("%lf %c %lf", &a, &op, &b) != 3) {
        printf("Invalid input.\n");
        return 1;
    }

    switch (op) {
        case '+': printf("Result = %.2f\n", a + b); break;
        case '-': printf("Result = %.2f\n", a - b); break;
        case '*': printf("Result = %.2f\n", a * b); break;
        case '/':
            if (b != 0.0)
                printf("Result = %.2f\n", a / b);
            else
                printf("Error: Division by zero.\n");
            break;
        default:
            printf("Unknown operator '%c'\n", op);
    }
    return 0;
}
```

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="125" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">if–else Selection</text><line x1="125" y1="28" x2="125" y2="44" stroke="currentColor" stroke-width="1.5"/><polygon points="121,42 125,49 129,42" fill="currentColor"/><polygon points="125,49 175,78 125,107 75,78" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="125" y="81" text-anchor="middle" font-size="9.5" fill="currentColor">cond?</text><line x1="75" y1="78" x2="48" y2="78" stroke="#10b981" stroke-width="1.5"/><line x1="48" y1="78" x2="48" y2="124" stroke="#10b981" stroke-width="1.5"/><polygon points="44,122 48,129 52,122" fill="#10b981"/><text x="58" y="72" font-size="9" fill="#10b981" font-weight="600">T</text><rect x="14" y="129" width="68" height="32" rx="4" fill="rgba(16,185,129,0.1)" stroke="#10b981" stroke-width="1.4"/><text x="48" y="149" text-anchor="middle" font-size="9.5" fill="currentColor">Stmt 1</text><line x1="175" y1="78" x2="202" y2="78" stroke="#ef4444" stroke-width="1.5"/><line x1="202" y1="78" x2="202" y2="124" stroke="#ef4444" stroke-width="1.5"/><polygon points="198,122 202,129 206,122" fill="#ef4444"/><text x="186" y="72" font-size="9" fill="#ef4444" font-weight="600">F</text><rect x="168" y="129" width="68" height="32" rx="4" fill="rgba(239,68,68,0.1)" stroke="#ef4444" stroke-width="1.4"/><text x="202" y="149" text-anchor="middle" font-size="9.5" fill="currentColor">Stmt 2</text><polyline points="48,161 48,186 202,186 202,161" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="125" y1="186" x2="125" y2="204" stroke="currentColor" stroke-width="1.5"/><polygon points="121,202 125,209 129,202" fill="currentColor"/><line x1="258" y1="16" x2="258" y2="208" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="380" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8b5cf6">while / for (Entry-Controlled)</text><line x1="380" y1="28" x2="380" y2="44" stroke="currentColor" stroke-width="1.5"/><polygon points="376,42 380,49 384,42" fill="currentColor"/><polygon points="380,49 430,78 380,107 330,78" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.5"/><text x="380" y="81" text-anchor="middle" font-size="9.5" fill="currentColor">cond?</text><line x1="380" y1="107" x2="380" y2="126" stroke="#10b981" stroke-width="1.5"/><polygon points="376,124 380,131 384,124" fill="#10b981"/><text x="388" y="121" font-size="9" fill="#10b981" font-weight="600">T</text><rect x="334" y="131" width="92" height="32" rx="4" fill="rgba(16,185,129,0.1)" stroke="#10b981" stroke-width="1.4"/><text x="380" y="151" text-anchor="middle" font-size="9.5" fill="currentColor">Body + Update</text><polyline points="334,147 298,147 298,37 374,37" fill="none" stroke="currentColor" stroke-width="1.4"/><polygon points="372,33 379,37 372,41" fill="currentColor"/><polyline points="430,78 468,78 468,188 380,188 380,204" fill="none" stroke="#ef4444" stroke-width="1.4"/><polygon points="376,202 380,209 384,202" fill="#ef4444"/><text x="444" y="72" font-size="9" fill="#ef4444" font-weight="600">F (0+ times)</text><line x1="498" y1="16" x2="498" y2="208" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="628" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f59e0b">do–while (Exit-Controlled)</text><line x1="628" y1="28" x2="628" y2="48" stroke="currentColor" stroke-width="1.5"/><polygon points="624,46 628,53 632,46" fill="currentColor"/><rect x="582" y="53" width="92" height="32" rx="4" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.4"/><text x="628" y="73" text-anchor="middle" font-size="9.5" fill="currentColor">Loop Body</text><line x1="628" y1="85" x2="628" y2="106" stroke="currentColor" stroke-width="1.5"/><polygon points="624,104 628,111 632,104" fill="currentColor"/><polygon points="628,111 678,140 628,169 578,140" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.5"/><text x="628" y="143" text-anchor="middle" font-size="9.5" fill="currentColor">cond?</text><polyline points="578,140 538,140 538,39 622,39" fill="none" stroke="#10b981" stroke-width="1.4"/><polygon points="620,35 627,39 620,43" fill="#10b981"/><text x="556" y="134" font-size="9" fill="#10b981" font-weight="600">T</text><line x1="628" y1="169" x2="628" y2="204" stroke="#ef4444" stroke-width="1.5"/><polygon points="624,202 628,209 632,202" fill="#ef4444"/><text x="636" y="191" font-size="9" fill="#ef4444" font-weight="600">F (min 1 run)</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 1.2: Structured control-flow diagrams comparing <code>if–else</code> branching, entry-controlled loops (<code>while</code>/<code>for</code>), and exit-controlled loops (<code>do–while</code>).</figcaption></figure>

---

### Module 2 — Looping Statements, Arrays, Strings & Matrices

#### 2.1 Looping Control Statements, `break`, and `continue`

| Loop | Control Type | Minimum Executions | Best Use Case |
|---|---|:---:|---|
| `while (cond) { ... }` | Entry-controlled | 0 | Iteration count unknown beforehand (sentinel input, convergence) |
| `do { ... } while (cond);` | Exit-controlled | 1 | Menus, input validation loops that must execute at least once |
| `for (init; cond; update) { ... }` | Entry-controlled | 0 | Count-controlled iterations, array/matrix traversals |

- **`break`:** Immediately terminates the innermost enclosing loop (`for`/`while`/`do-while`) or `switch`.
- **`continue`:** Skips the remaining body of the current iteration and jumps to the loop condition check (`while`/`do-while`) or the `update` expression (`for`).
- **Nested loops:** Total iterations of an \(m \times n\) nested loop is \(m \cdot n\) (common for patterns, matrix operations, and \(O(n^2)\) sorting).

#### 2.2 Single-Dimensional Arrays: Declaration, Initialization, Searching & Sorting

An **array** is a fixed-size, contiguous block of elements of identical data type indexed from `0` to `n - 1`:

```c
int a[5] = {10, 20, 30, 40, 50};   /* explicit size & initializer */
int b[]  = {1, 2, 3};              /* compiler deduces size = 3   */
int c[5] = {7};                    /* {7, 0, 0, 0, 0} partial init */
```

- **Address Formula (1D):** \(\text{addr}(a[i]) = \text{Base}(a) + i \times \text{sizeof}(T)\).
- **No Bounds Checking:** Accessing `a[5]` or `a[-1]` invokes **undefined behavior** (corrupts adjacent memory or crashes).

**Searching Algorithms:**
1. **Linear Search:** Scans sequentially from index `0` to `n-1`. Works on unsorted data. Time complexity: \(O(n)\) worst case, \(O(1)\) best case.
2. **Binary Search:** Requires a **sorted** array. Repeatedly compares target `key` against middle element `mid = low + (high - low) / 2`, discarding half the search interval each step. Time complexity: \(O(\log_2 n)\).

**Sorting Algorithms:**
1. **Bubble Sort:** Repeatedly swaps adjacent out-of-order pairs so the largest element "bubbles" to the end on each pass. Early-exit optimization with a `swapped` flag gives \(O(n)\) best case and \(O(n^2)\) worst case.
2. **Selection Sort:** On pass `i`, locates the minimum element in `a[i..n-1]` and swaps it with `a[i]`. Performs at most \(n-1\) swaps; always \(O(n^2)\) comparisons.

```c
/* Binary Search (requires sorted ascending array) */
int binary_search(const int a[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == key)      return mid;
        else if (a[mid] < key)  low = mid + 1;
        else                    high = mid - 1;
    }
    return -1;  /* not found */
}

/* Optimized Bubble Sort (ascending) */
void bubble_sort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int tmp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = tmp;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}
```

#### 2.3 Strings in C

C has no built-in primitive `string` type; a string is a 1D `char` array terminated by the null character `'\0'` (ASCII `0`):

```c
char s1[6] = {'H', 'e', 'l', 'l', 'o', '\0'};
char s2[]  = "Hello";     /* compiler reserves 6 bytes including '\0' */
char s3[20] = "MGU";      /* first 4 bytes: 'M','G','U','\0'; rest 0  */
```

Never assign strings with `=` after declaration (`s3 = "EE";` is illegal) and never compare strings with `==` (compares memory addresses, not contents).

#### 2.4 Multidimensional Arrays & Matrix Operations

A 2D array `int M[R][C]` is stored in **row-major order** (row 0 followed contiguously by row 1, etc.). Address of element `M[i][j]` for base address \(B\) and element size \(w\):
$$\text{addr}(M[i][j]) = B + (i \cdot C + j) \times w$$

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="370" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">1D Binary Search Partitioning &amp; 2D Row-Major Memory Layout</text><text x="20" y="40" font-size="10.5" font-weight="600" fill="#3b82f6">1D Sorted Array (int a[7], 4 bytes each, Base = 1000):</text><rect x="20" y="48" width="60" height="30" fill="rgba(59,130,246,0.08)" stroke="currentColor" stroke-width="1.3"/><rect x="80" y="48" width="60" height="30" fill="rgba(59,130,246,0.08)" stroke="currentColor" stroke-width="1.3"/><rect x="140" y="48" width="60" height="30" fill="rgba(59,130,246,0.08)" stroke="currentColor" stroke-width="1.3"/><rect x="200" y="48" width="60" height="30" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2"/><rect x="260" y="48" width="60" height="30" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.4"/><rect x="320" y="48" width="60" height="30" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.4"/><rect x="380" y="48" width="60" height="30" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.4"/><text x="50" y="67" text-anchor="middle" font-size="11" fill="currentColor">12</text><text x="110" y="67" text-anchor="middle" font-size="11" fill="currentColor">18</text><text x="170" y="67" text-anchor="middle" font-size="11" fill="currentColor">25</text><text x="230" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">37</text><text x="290" y="67" text-anchor="middle" font-size="11" fill="currentColor">44</text><text x="350" y="67" text-anchor="middle" font-size="11" fill="currentColor">59</text><text x="410" y="67" text-anchor="middle" font-size="11" fill="currentColor">73</text><text x="50" y="92" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">a[0]:1000</text><text x="110" y="92" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">a[1]:1004</text><text x="170" y="92" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">a[2]:1008</text><text x="230" y="92" text-anchor="middle" font-size="8.5" fill="#10b981" font-weight="700">mid=3:1012</text><text x="290" y="92" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">a[4]:1016</text><text x="350" y="92" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">a[5]:1020</text><text x="410" y="92" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">a[6]:1024</text><text x="470" y="67" font-size="9.5" fill="#f59e0b" font-weight="600">If key = 59 &gt; a[mid], search</text><text x="470" y="81" font-size="9.5" fill="#f59e0b">right half: low = mid + 1 = 4</text><text x="20" y="124" font-size="10.5" font-weight="600" fill="#8b5cf6">2D Matrix M[2][3] — Logical View vs Linear Row-Major Storage (Base = 2000, w = 4):</text><rect x="20" y="135" width="46" height="24" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.3"/><rect x="66" y="135" width="46" height="24" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.3"/><rect x="112" y="135" width="46" height="24" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.3"/><rect x="20" y="159" width="46" height="24" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.3"/><rect x="66" y="159" width="46" height="24" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.3"/><rect x="112" y="159" width="46" height="24" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.3"/><text x="43" y="151" text-anchor="middle" font-size="9" fill="currentColor">M[0][0]</text><text x="89" y="151" text-anchor="middle" font-size="9" fill="currentColor">M[0][1]</text><text x="135" y="151" text-anchor="middle" font-size="9" fill="currentColor">M[0][2]</text><text x="43" y="175" text-anchor="middle" font-size="9" fill="currentColor">M[1][0]</text><text x="89" y="175" text-anchor="middle" font-size="9" fill="currentColor">M[1][1]</text><text x="135" y="175" text-anchor="middle" font-size="9" fill="currentColor">M[1][2]</text><line x1="168" y1="158" x2="210" y2="158" stroke="currentColor" stroke-width="1.5"/><polygon points="208,154 216,158 208,162" fill="currentColor"/><text x="191" y="150" text-anchor="middle" font-size="8.5" fill="currentColor">RAM</text><rect x="224" y="142" width="80" height="32" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.3"/><rect x="304" y="142" width="80" height="32" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.3"/><rect x="384" y="142" width="80" height="32" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.3"/><rect x="464" y="142" width="80" height="32" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" stroke-width="1.5"/><rect x="544" y="142" width="80" height="32" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" stroke-width="1.5"/><rect x="624" y="142" width="80" height="32" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" stroke-width="1.5"/><text x="264" y="162" text-anchor="middle" font-size="9.5" fill="currentColor">M[0][0]</text><text x="344" y="162" text-anchor="middle" font-size="9.5" fill="currentColor">M[0][1]</text><text x="424" y="162" text-anchor="middle" font-size="9.5" fill="currentColor">M[0][2]</text><text x="504" y="162" text-anchor="middle" font-size="9.5" fill="currentColor">M[1][0]</text><text x="584" y="162" text-anchor="middle" font-size="9.5" fill="currentColor">M[1][1]</text><text x="664" y="162" text-anchor="middle" font-size="9.5" fill="currentColor">M[1][2]</text><text x="264" y="189" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">2000</text><text x="344" y="189" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">2004</text><text x="424" y="189" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">2008</text><text x="504" y="189" text-anchor="middle" font-size="8.5" fill="#8b5cf6" font-weight="700">2012</text><text x="584" y="189" text-anchor="middle" font-size="8.5" fill="#8b5cf6">2016</text><text x="664" y="189" text-anchor="middle" font-size="8.5" fill="#8b5cf6">2020</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 2.1: Binary search halving on a sorted 1D array (top) and C's row-major contiguous layout for a 2D matrix <code>M[2][3]</code> (bottom).</figcaption></figure>

**Matrix Multiplication Condition:** If \(A\) is \(m \times n\) and \(B\) is \(p \times q\), multiplication \(C = AB\) is defined iff \(n = p\), yielding an \(m \times q\) matrix:
$$C[i][j] = \sum_{k=0}^{n-1} A[i][k]\, B[k][j]$$

```c
/* Matrix Multiplication: C(m x q) = A(m x n) * B(n x q) */
void mat_mul(int m, int n, int q,
             const int A[][10], const int B[][10], int C[][10]) {
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < q; j++) {
            C[i][j] = 0;
            for (int k = 0; k < n; k++)
                C[i][j] += A[i][k] * B[k][j];
        }
    }
}
```
> Notice that when passing a 2D array to a function in C, **all dimensions except the first (number of rows)** must be specified so the compiler knows the stride \(C\) in `(i * C + j) * w`.

---

### Module 3 — Functions, Storage Classes & Pointers

#### 3.1 Functions: Declaration, Definition, and Parameter Passing

Structured programming decomposes a problem into cohesive, reusable functions:
1. **Function Prototype (Declaration):** Tells the compiler the return type, name, and parameter types before first call — e.g., `double power(double base, int exp);`.
2. **Function Definition:** Contains the actual body enclosed in `{ ... }`.
3. **Function Call:** Transfers execution to a new **stack frame** (activation record) holding parameters, return address, and local variables.

**Pass by Value vs Pass by Reference (Simulated via Pointers):**
- **Pass by Value:** A *copy* of the argument's value is pushed onto the callee's stack frame. Modifying the formal parameter does **not** alter the caller's actual variable.
- **Pass by Reference (Address):** The caller passes the memory address `&x`; the callee receives a pointer `int *p` and modifies the caller's variable directly through dereferencing `*p`.

#### 3.2 Recursion

A function is **recursive** if it calls itself directly or indirectly. Every correct recursion requires:
- A **base case** that terminates recursion without making another call.
- A **recursive step** that reduces the problem strictly toward the base case.

```c
long factorial(int n) {
    if (n <= 1) return 1L;          /* base case */
    return n * factorial(n - 1);    /* recursive step */
}

int gcd(int a, int b) {
    if (b == 0) return a;           /* Euclid's base case */
    return gcd(b, a % b);
}
```

#### 3.3 Passing Arrays & String Handling Functions

When an array is passed to a function (`process(arr, n)`), the array name **decays** to a pointer to its first element (`&arr[0]`). Therefore:
- No full array copy is made; changes made inside the callee modify the caller's array directly (pass by reference semantics).
- Always pass the element count `n` separately because `sizeof(arr)` inside the callee gives the size of a **pointer** (4 or 8 bytes), not the array.

Standard `<string.h>` functions:
- `strlen(s)`: length excluding `'\0'`.
- `strcpy(dst, src)` / `strncpy(dst, src, n)`: copies string.
- `strcat(dst, src)` / `strncat(dst, src, n)`: appends `src` onto `dst`.
- `strcmp(s1, s2)`: returns `< 0`, `0`, or `> 0` based on lexicographical (ASCII) difference at the first mismatching byte.

```c
/* Sorting an array of strings (rows of 2D char array) */
void sort_names(char names[][30], int n) {
    char tmp[30];
    for (int i = 0; i < n - 1; i++) {
        for (int j = i + 1; j < n; j++) {
            if (strcmp(names[i], names[j]) > 0) {
                strcpy(tmp, names[i]);
                strcpy(names[i], names[j]);
                strcpy(names[j], tmp);
            }
        }
    }
}
```

#### 3.4 Storage Classes: Scope, Lifetime, and Linkage

| Storage Class | Storage Location | Default Initial Value | Scope | Lifetime |
|---|---|---|---|---|
| `auto` (default local) | Stack | Garbage (indeterminate) | Local block | Until block exits |
| `register` | CPU register (hint) or stack | Garbage | Local block | Until block exits (cannot take `&x`) |
| `static` (local) | Data / BSS segment | `0` | Local block | Entire program execution |
| `static` (file/global) | Data / BSS segment | `0` | Current file (internal linkage) | Entire program execution |
| `extern` (global) | Data / BSS segment | `0` | All files (external linkage) | Entire program execution |

#### 3.5 Pointers and Pointer Arithmetic

A **pointer** is a variable storing the memory address of another object:
- `int *p;` declares `p` as a pointer to `int`.
- `&x` (address-of) yields the address of `x`; `*p` (dereference/indirection) accesses the value stored at address `p`.
- **Scaled Pointer Arithmetic:** Adding integer `k` to pointer `p` of type `T *` advances the address by:
  $$\text{addr}(p + k) = \text{addr}(p) + k \times \text{sizeof}(T)$$
  Valid pointer operations: `p + k`, `p - k`, `p++`, `p--`, `p1 - p2` (number of elements between two pointers into the same array), and relational comparisons (`<`, `==`). Invalid: `p1 + p2`, `p * 2`, `p / 2`.
- **Pointers and Arrays:** `a[i]` is strictly equivalent to `*(a + i)`, and `&a[i]` equals `a + i`.
- **Special Pointers:** `NULL` pointer (points to nothing, safe sentinel), `void *` (generic untyped pointer, must be cast before dereferencing), **wild pointer** (uninitialized), and **dangling pointer** (points to freed or out-of-scope memory).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="370" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Call Stack Frames: Pass-by-Value vs Pass-by-Reference (swap)</text><rect x="20" y="34" width="320" height="156" rx="8" fill="rgba(239,68,68,0.05)" stroke="#ef4444" stroke-width="1.4"/><text x="180" y="53" text-anchor="middle" font-size="11" font-weight="700" fill="#ef4444">Pass-by-Value (fails to swap)</text><rect x="40" y="64" width="120" height="106" rx="5" fill="none" stroke="currentColor" stroke-width="1.3"/><text x="100" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b82f6">main() frame</text><rect x="52" y="92" width="96" height="28" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/><text x="100" y="110" text-anchor="middle" font-size="10" fill="currentColor">x = 10 @100</text><rect x="52" y="130" width="96" height="28" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/><text x="100" y="148" text-anchor="middle" font-size="10" fill="currentColor">y = 20 @104</text><rect x="200" y="64" width="120" height="106" rx="5" fill="none" stroke="currentColor" stroke-width="1.3"/><text x="260" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ef4444">swap(a, b)</text><rect x="212" y="92" width="96" height="28" fill="rgba(239,68,68,0.12)" stroke="#ef4444"/><text x="260" y="110" text-anchor="middle" font-size="10" fill="currentColor">a = 20 @200</text><rect x="212" y="130" width="96" height="28" fill="rgba(239,68,68,0.12)" stroke="#ef4444"/><text x="260" y="148" text-anchor="middle" font-size="10" fill="currentColor">b = 10 @204</text><line x1="148" y1="106" x2="206" y2="106" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/><polygon points="204,102 211,106 204,110" fill="currentColor"/><text x="180" y="100" text-anchor="middle" font-size="8" fill="currentColor">copy</text><text x="180" y="182" text-anchor="middle" font-size="8.5" fill="#ef4444">x, y stay 10, 20 after return</text><rect x="380" y="34" width="340" height="156" rx="8" fill="rgba(16,185,129,0.05)" stroke="#10b981" stroke-width="1.4"/><text x="550" y="53" text-anchor="middle" font-size="11" font-weight="700" fill="#10b981">Pass-by-Reference via Pointers (swaps x &amp; y)</text><rect x="400" y="64" width="128" height="106" rx="5" fill="none" stroke="currentColor" stroke-width="1.3"/><text x="464" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3b82f6">main() frame</text><rect x="412" y="92" width="104" height="28" fill="rgba(16,185,129,0.15)" stroke="#10b981"/><text x="464" y="110" text-anchor="middle" font-size="10" fill="currentColor">x: 10&#8594;20 @100</text><rect x="412" y="130" width="104" height="28" fill="rgba(16,185,129,0.15)" stroke="#10b981"/><text x="464" y="148" text-anchor="middle" font-size="10" fill="currentColor">y: 20&#8594;10 @104</text><rect x="572" y="64" width="128" height="106" rx="5" fill="none" stroke="currentColor" stroke-width="1.3"/><text x="636" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#10b981">swap(&amp;x, &amp;y)</text><rect x="584" y="92" width="104" height="28" fill="rgba(245,158,11,0.12)" stroke="#f59e0b"/><text x="636" y="110" text-anchor="middle" font-size="10" fill="currentColor">p = 100 @200</text><rect x="584" y="130" width="104" height="28" fill="rgba(245,158,11,0.12)" stroke="#f59e0b"/><text x="636" y="148" text-anchor="middle" font-size="10" fill="currentColor">q = 104 @204</text><path d="M584,106 Q550,92 521,104" fill="none" stroke="#10b981" stroke-width="1.6"/><polygon points="523,100 516,106 525,107" fill="#10b981"/><path d="M584,144 Q550,158 521,146" fill="none" stroke="#10b981" stroke-width="1.6"/><polygon points="525,143 516,144 523,150" fill="#10b981"/><text x="550" y="182" text-anchor="middle" font-size="8.5" fill="#10b981">*p and *q directly mutate main's x and y</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 3.1: Stack-frame memory view contrasting pass-by-value copies (left) against pointer-based pass-by-reference dereferencing (right).</figcaption></figure>

---

### Module 4 — Structures, Unions, Dynamic Memory & Linked Lists

#### 4.1 Structures: Definition, Initialization, Access, Arrays & Passing

A **structure** groups heterogeneous fields under one user-defined composite type:

```c
typedef struct {
    int   roll;
    char  name[30];
    float marks;
} Student;

Student s1 = {101, "Ananya", 89.5f};   /* aggregate initialization */
Student cls[60];                       /* array of structures      */
Student *ptr = &s1;

printf("%s: %.1f\n", s1.name, s1.marks);     /* dot operator (value)   */
printf("%s: %.1f\n", ptr->name, ptr->marks); /* arrow operator (ptr)   */
```

- **Memory Alignment / Padding:** Compilers insert unused padding bytes between members so each member sits at an address aligned to its natural boundary (e.g., 4-byte `int` on a 4-byte boundary). Thus `sizeof(struct S)` may exceed the sum of individual member sizes.
- **Passing to Functions:** Small structs can be passed by value; large structs should be passed by pointer (`const Student *p`) to avoid copying overhead and allow mutation.
- **Sorting Structures:** Compare the chosen key field (`cls[i].marks < cls[j].marks`) and swap whole structure variables directly (`Student tmp = cls[i]; cls[i] = cls[j]; cls[j] = tmp;`).

#### 4.2 Unions

A **union** shares a **single** memory block among all its members. Its size equals at least the size of its largest member (rounded up for alignment):

```c
union Data {
    int   i;    /* 4 bytes */
    float f;    /* 4 bytes */
    char  ch;   /* 1 byte  */
};              /* sizeof(union Data) == 4 bytes */
```

Only **one** member holds a valid value at any instant — writing a new member overwrites the shared bytes of the previous one. Unions are used in memory-constrained embedded systems, hardware register overlays, and tagged variants.

#### 4.3 Dynamic Memory Allocation (Heap)

All dynamic allocation routines reside in `<stdlib.h>` and allocate from the **heap**, persisting until explicitly released with `free()`:

| Function | Signature | Behavior |
|---|---|---|
| `malloc` | `void *malloc(size_t bytes)` | Allocates `bytes` uninitialized memory; returns `NULL` on failure. |
| `calloc` | `void *calloc(size_t n, size_t sz)` | Allocates `n * sz` bytes and **zero-initializes** every byte. |
| `realloc` | `void *realloc(void *ptr, size_t new_bytes)` | Resizes an existing allocation, preserving contents up to min(old, new). |
| `free` | `void free(void *ptr)` | Returns heap block to allocator (always set `ptr = NULL;` afterward). |

Always check for `NULL` after allocation. Failing to call `free()` causes a **memory leak**; freeing twice causes **double-free undefined behavior**.

#### 4.4 Self-Referential Structures & Singly Linked Lists

A **self-referential structure** contains a pointer member pointing to a structure of its own type, enabling dynamically sized linked data structures:

```c
typedef struct Node {
    int data;
    struct Node *next;
} Node;

Node *insert_front(Node *head, int val) {
    Node *new_node = (Node *)malloc(sizeof(Node));
    if (!new_node) return head;
    new_node->data = val;
    new_node->next = head;
    return new_node;
}
```

Unlike arrays, linked lists do **not** require contiguous memory and allow \(O(1)\) insertion/deletion at the head, at the cost of extra pointer memory per node and \(O(n)\) sequential access (no random `O(1)` indexing).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 205" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="175" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">struct (Separate Slots = 12 bytes w/ padding)</text><rect x="20" y="30" width="90" height="36" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="65" y="52" text-anchor="middle" font-size="9.5" fill="currentColor">char c (1B)</text><rect x="110" y="30" width="90" height="36" fill="rgba(148,163,184,0.15)" stroke="currentColor" stroke-dasharray="3,2"/><text x="155" y="52" text-anchor="middle" font-size="8.5" fill="currentColor">pad (3B)</text><rect x="200" y="30" width="130" height="36" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.5"/><text x="265" y="52" text-anchor="middle" font-size="9.5" fill="currentColor">int i (4B) + float f (4B)</text><text x="20" y="80" font-size="8.5" fill="currentColor" opacity="0.75">Offset 0</text><text x="110" y="80" font-size="8.5" fill="currentColor" opacity="0.75">Offset 1</text><text x="200" y="80" font-size="8.5" fill="currentColor" opacity="0.75">Offset 4..11</text><line x1="365" y1="10" x2="365" y2="90" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="550" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8b5cf6">union (Shared Slot = max size = 4 bytes)</text><rect x="420" y="30" width="260" height="36" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.6"/><line x1="485" y1="30" x2="485" y2="66" stroke="#8b5cf6" stroke-dasharray="3,2"/><text x="452" y="47" text-anchor="middle" font-size="8.5" fill="currentColor">char c</text><text x="550" y="61" text-anchor="middle" font-size="9.5" fill="#8b5cf6" font-weight="600">int i / float f (all start at Offset 0)</text><text x="420" y="80" font-size="8.5" fill="currentColor" opacity="0.75">0</text><text x="676" y="80" font-size="8.5" fill="currentColor" opacity="0.75">3</text><text x="370" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#10b981">Singly Linked List in Heap Memory (Self-Referential struct Node)</text><rect x="24" y="138" width="64" height="32" rx="4" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.5"/><text x="56" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#f59e0b">head</text><line x1="88" y1="154" x2="122" y2="154" stroke="#f59e0b" stroke-width="1.6"/><polygon points="120,150 128,154 120,158" fill="#f59e0b"/><rect x="128" y="132" width="110" height="44" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/><line x1="184" y1="132" x2="184" y2="176" stroke="#10b981" stroke-width="1.3"/><text x="156" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">10</text><text x="211" y="158" text-anchor="middle" font-size="9" fill="#10b981">next</text><text x="183" y="191" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">@0x5010</text><line x1="238" y1="154" x2="278" y2="154" stroke="currentColor" stroke-width="1.5"/><polygon points="276,150 284,154 276,158" fill="currentColor"/><rect x="284" y="132" width="110" height="44" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/><line x1="340" y1="132" x2="340" y2="176" stroke="#10b981" stroke-width="1.3"/><text x="312" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">20</text><text x="367" y="158" text-anchor="middle" font-size="9" fill="#10b981">next</text><text x="339" y="191" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">@0x5040</text><line x1="394" y1="154" x2="434" y2="154" stroke="currentColor" stroke-width="1.5"/><polygon points="432,150 440,154 432,158" fill="currentColor"/><rect x="440" y="132" width="110" height="44" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/><line x1="496" y1="132" x2="496" y2="176" stroke="#10b981" stroke-width="1.3"/><text x="468" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">30</text><text x="523" y="158" text-anchor="middle" font-size="9" fill="#ef4444">next</text><text x="495" y="191" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.75">@0x5080</text><line x1="550" y1="154" x2="594" y2="154" stroke="#ef4444" stroke-width="1.5"/><polygon points="592,150 600,154 592,158" fill="#ef4444"/><rect x="600" y="138" width="66" height="32" rx="4" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.5"/><text x="633" y="158" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ef4444">NULL</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 4.1: Comparison of <code>struct</code> padding vs <code>union</code> shared storage (top), and non-contiguous heap nodes chained into a singly linked list (bottom).</figcaption></figure>

---

### Module 5 — Files, Command-Line Arguments & C Preprocessor

#### 5.1 File Pointers, Modes, and Text vs Binary Files

C abstracts external storage devices as **streams** accessed through a `FILE *` pointer defined in `<stdio.h>`. Three streams open automatically: `stdin`, `stdout`, and `stderr`.

| Mode | Meaning | If File Exists | If Missing |
|---|---|---|---|
| `"r"` / `"rb"` | Read (text / binary) | Opens at start | Returns `NULL` |
| `"w"` / `"wb"` | Write | **Truncates to 0 bytes** | Creates new file |
| `"a"` / `"ab"` | Append | Preserves data; writes at EOF | Creates new file |
| `"r+"` / `"rb+"` | Read + Update | Opens without truncating | Returns `NULL` |
| `"w+"` / `"wb+"` | Write + Read | Truncates to 0 bytes | Creates new file |
| `"a+"` / `"ab+"` | Append + Read | Writes at EOF | Creates new file |

- **Text Mode:** Human-readable ASCII characters; newline translation may occur (`\n` ↔ `\r\n` on Windows), numbers stored as digits (e.g., `12345` takes 5 bytes).
- **Binary Mode:** Raw byte-for-byte memory dump; no character translation, exact size (`int` always takes 4 bytes), ideal for structs (`fread`/`fwrite`) and random access (`fseek`).

#### 5.2 Essential File Handling Functions

| Task | Functions | Notes |
|---|---|---|
| Open / Close | `fopen(path, mode)`, `fclose(fp)` | `fclose` flushes buffer and releases OS handle. |
| Character I/O | `fgetc(fp)`, `fputc(ch, fp)` | `fgetc` returns `int` so `EOF` (`-1`) is distinguishable from byte `0xFF`. |
| Line/String I/O | `fgets(buf, n, fp)`, `fputs(s, fp)` | `fgets` reads up to `n-1` chars or `\n` and null-terminates. |
| Formatted I/O | `fprintf(fp, fmt, ...)`, `fscanf(fp, fmt, ...)` | Ideal for structured text records/tables. |
| Block/Binary I/O | `fread(ptr, sz, n, fp)`, `fwrite(ptr, sz, n, fp)` | Returns count of items successfully read/written. |
| Random Access | `fseek(fp, offset, origin)`, `ftell(fp)`, `rewind(fp)` | Origins: `SEEK_SET` (0), `SEEK_CUR` (1), `SEEK_END` (2). |
| Status | `feof(fp)`, `ferror(fp)` | Check *after* a read fails (avoid `while (!feof(fp))`). |

```c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("records.txt", "r");
    if (!fp) {
        perror("Cannot open records.txt");
        return 1;
    }
    int roll;
    float marks;
    while (fscanf(fp, "%d %f", &roll, &marks) == 2) {
        printf("Roll %d -> %.2f\n", roll, marks);
    }
    fclose(fp);
    return 0;
}
```

#### 5.3 Command-Line Arguments (`argc`, `argv`)

Parameters passed from the shell when launching the executable are received by `main`:

```c
int main(int argc, char *argv[])
```
- `argc` (**argument count**): Total number of tokens, including the program name (`argc >= 1`).
- `argv` (**argument vector**): Array of `char *` pointers; `argv[0]` is the executable name, `argv[1]` .. `argv[argc-1]` are the user arguments, and `argv[argc]` is guaranteed to be `NULL`. Numeric arguments must be converted using `atoi()`, `atol()`, or `atof()` (or `strtol`/`strtod`).

#### 5.4 C Preprocessor & Macros

Lines beginning with `#` are processed **before** compilation (no trailing semicolon):
- **File Inclusion:** `#include <stdio.h>` searches system directories; `#include "myhdr.h"` searches the local directory first.
- **Object-like Macro:** `#define MAX 100`
- **Function-like Macro:** `#define SQR(x) ((x) * (x))` — **Always parenthesize** every parameter *and* the whole expansion! Without parentheses, `#define SQR(x) x*x` expands `SQR(2+3)` into `2+3*2+3 = 11` instead of `25`. Never pass expressions with side effects like `SQR(i++)` (evaluates `i++` twice).
- **Conditional Compilation:** `#ifdef DEBUG`, `#ifndef HDR_H` (include guards), `#if`, `#elif`, `#else`, `#endif`.
- **Stringizing & Token-Pasting:** `#x` turns argument into a string literal; `a##b` concatenates tokens.
- **Predefined Macros:** `__FILE__`, `__LINE__`, `__DATE__`, `__TIME__`.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 740 190" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg"><text x="180" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">Buffered File I/O Stream (FILE *fp)</text><rect x="20" y="42" width="90" height="58" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/><text x="65" y="67" text-anchor="middle" font-size="10" font-weight="700" fill="#3b82f6">C Program</text><text x="65" y="83" text-anchor="middle" font-size="8.5" fill="currentColor">fprintf / fread</text><line x1="110" y1="71" x2="146" y2="71" stroke="currentColor" stroke-width="1.5"/><polygon points="144,67 152,71 144,75" fill="currentColor"/><rect x="152" y="42" width="90" height="58" rx="6" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/><text x="197" y="67" text-anchor="middle" font-size="10" font-weight="700" fill="#f59e0b">RAM Buffer</text><text x="197" y="83" text-anchor="middle" font-size="8.5" fill="currentColor">FILE struct</text><line x1="242" y1="71" x2="278" y2="71" stroke="currentColor" stroke-width="1.5"/><polygon points="276,67 284,71 276,75" fill="currentColor"/><rect x="284" y="42" width="76" height="58" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/><text x="322" y="67" text-anchor="middle" font-size="10" font-weight="700" fill="#10b981">Disk File</text><text x="322" y="83" text-anchor="middle" font-size="8.5" fill="currentColor">EOF sentinel</text><text x="197" y="122" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.8">flushed on full buffer, fflush(), or fclose()</text><text x="197" y="142" text-anchor="middle" font-size="8.5" fill="#10b981">fseek(fp, offset, SEEK_SET/CUR/END)</text><line x1="382" y1="12" x2="382" y2="178" stroke="rgba(148,163,184,0.35)" stroke-dasharray="4,4"/><text x="560" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8b5cf6">Command Line: ./copy in.txt out.txt</text><rect x="404" y="38" width="84" height="28" rx="4" fill="rgba(139,92,246,0.14)" stroke="#8b5cf6" stroke-width="1.4"/><text x="446" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#8b5cf6">argc = 3</text><rect x="404" y="78" width="84" height="24" fill="rgba(59,130,246,0.1)" stroke="#3b82f6"/><text x="446" y="94" text-anchor="middle" font-size="9.5" fill="currentColor">argv[0]</text><rect x="404" y="102" width="84" height="24" fill="rgba(59,130,246,0.1)" stroke="#3b82f6"/><text x="446" y="118" text-anchor="middle" font-size="9.5" fill="currentColor">argv[1]</text><rect x="404" y="126" width="84" height="24" fill="rgba(59,130,246,0.1)" stroke="#3b82f6"/><text x="446" y="142" text-anchor="middle" font-size="9.5" fill="currentColor">argv[2]</text><rect x="404" y="150" width="84" height="24" fill="rgba(239,68,68,0.1)" stroke="#ef4444"/><text x="446" y="166" text-anchor="middle" font-size="9.5" fill="#ef4444">argv[3]</text><line x1="488" y1="90" x2="546" y2="90" stroke="currentColor" stroke-width="1.3"/><polygon points="544,86 552,90 544,94" fill="currentColor"/><line x1="488" y1="114" x2="546" y2="114" stroke="currentColor" stroke-width="1.3"/><polygon points="544,110 552,114 544,118" fill="currentColor"/><line x1="488" y1="138" x2="546" y2="138" stroke="currentColor" stroke-width="1.3"/><polygon points="544,134 552,138 544,142" fill="currentColor"/><rect x="552" y="79" width="120" height="22" rx="3" fill="none" stroke="currentColor"/><text x="612" y="94" text-anchor="middle" font-size="9.5" fill="currentColor">"./copy\0"</text><rect x="552" y="103" width="120" height="22" rx="3" fill="none" stroke="currentColor"/><text x="612" y="118" text-anchor="middle" font-size="9.5" fill="currentColor">"in.txt\0"</text><rect x="552" y="127" width="120" height="22" rx="3" fill="none" stroke="currentColor"/><text x="612" y="142" text-anchor="middle" font-size="9.5" fill="currentColor">"out.txt\0"</text><text x="552" y="166" font-size="10" font-weight="700" fill="#ef4444">NULL</text></svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Fig 5.1: Buffered stream path between C program and disk storage (left), and <code>argc</code>/<code>argv</code> layout created by the OS loader (right).</figcaption></figure>

---

## Worked Tracing & Numerical Problems

### Problem 1 — Operator Precedence & Short-Circuit Evaluation
Trace: `int a = 0, b = 1, c = 2, r; r = a && ++b || ++c;`
- `&&` has higher precedence than `||`, so expression groups as `(a && ++b) || ++c`.
- Since `a` is `0`, `&&` short-circuits: `++b` is **skipped** (`b` remains `1`), and `(a && ++b)` yields `0`.
- `0 || ++c` must evaluate `++c`, incrementing `c` to `3`, yielding `1` (true).
- **Result:** `a = 0, b = 1, c = 3, r = 1`.

### Problem 2 — Integer vs Floating-Point Casting
Evaluate `float x = 5 / 2; float y = (float)5 / 2; float z = (float)(5 / 2);`
- `5 / 2` is integer division → `2` → promoted to `2.0f` for `x`.
- `(float)5 / 2` converts `5` to `5.0f`, promotes `2` to `2.0f` → `y = 2.5f`.
- `(float)(5 / 2)` truncates `5 / 2` to `2` *first*, then casts → `z = 2.0f`.

### Problem 3 — Binary Search Trace
Sorted array `a[] = {10, 22, 35, 47, 58, 63, 79, 88}`, `key = 63` (`n = 8`).

| Iteration | `low` | `high` | `mid` | `a[mid]` | Action |
|:---:|:---:|:---:|:---:|:---:|---|
| 1 | 0 | 7 | 3 | 47 | `47 < 63` → `low = 4` |
| 2 | 4 | 7 | 5 | 63 | **Match found at index 5** |

Comparisons required = **2** (vs 6 for linear search).

### Problem 4 — 2D Row-Major Address Calculation
An array `double M[10][15]` (`sizeof(double) = 8`) starts at base address `3000`. Find address of `M[4][7]`:
$$\text{addr}(M[4][7]) = 3000 + (4 \times 15 + 7) \times 8 = 3000 + 67 \times 8 = 3000 + 536 = \mathbf{3536}$$

### Problem 5 — Recursion Call-Stack Trace
Trace `fib(4)` where `fib(0)=0, fib(1)=1, fib(n)=fib(n-1)+fib(n-2)`:
- `fib(4) = fib(3) + fib(2)`
- `fib(3) = fib(2) + fib(1) = (fib(1)+fib(0)) + 1 = (1+0)+1 = 2`
- `fib(2) = fib(1) + fib(0) = 1 + 0 = 1`
- Total calls made = **9**; **Result:** `fib(4) = 3`. (Demonstrates exponential redundancy \(O(2^n)\) vs iterative \(O(n)\).)

### Problem 6 — Pointer Arithmetic
Given `int arr[] = {10, 20, 30, 40, 50}; int *p = arr + 1;`:
- `*p` = `20`; `*(p + 2)` = `40`; `p[-1]` = `10`; `(arr + 4) - p` = `3` (element difference, NOT byte difference \(3 \times 4 = 12\)).

### Problem 7 — Macro Expansion Pitfall
Given `#define MUL(a, b) a * b` and `#define SAFE_MUL(a, b) ((a) * (b))`:
- `MUL(2 + 3, 4 + 1)` expands to `2 + 3 * 4 + 1` = `2 + 12 + 1` = **`15`**.
- `SAFE_MUL(2 + 3, 4 + 1)` expands to `((2 + 3) * (4 + 1))` = **`25`**.

### Problem 8 — `fseek` / `ftell` File Size
If a binary file stores 12 `struct Student` records, each of size `40` bytes:
- After `fseek(fp, 0, SEEK_END);`, `ftell(fp)` returns \(12 \times 40 = \mathbf{480}\) bytes.
- To jump straight to the 5th record (index `4`): `fseek(fp, 4L * sizeof(struct Student), SEEK_SET);` → byte offset **160**.

---

## Practice Problems (with Answers)

1. What is printed by `int x = 10; printf("%d %zu", x, sizeof(x++)); printf(" %d", x);`?
   *Answer:* `10 4 10` (on 4-byte `int` systems; operand of `sizeof` is not evaluated).
2. Convert `if (a > b) if (a > c) m = a; else m = c; else m = (b > c) ? b : c;` to a single ternary expression.
   *Answer:* `m = (a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c);`
3. How many bytes does `float A[6][8];` occupy if `sizeof(float) = 4`? If `Base = 4000`, find `addr(A[3][5])`.
   *Answer:* \(6 \times 8 \times 4 = 192\) bytes; `addr = 4000 + (3*8 + 5)*4 = 4116`.
4. What is the maximum number of comparisons in binary search for a sorted array of `1024` elements?
   *Answer:* \(\lfloor \log_2 1024 \rfloor + 1 = 11\).
5. Trace the output of a function containing `static int c = 0; c++; printf("%d ", c);` when called 4 times.
   *Answer:* `1 2 3 4`.
6. Why does `strcmp("abc", "abC")` return a positive integer?
   *Answer:* At index 2, ASCII `'c'` (`99`) > ASCII `'C'` (`67`), so `99 - 67 = +32 > 0`.
7. What is the size of `struct { char a; int b; char c; }` vs `struct { int b; char a; char c; }` on a 4-byte aligned system?
   *Answer:* `12` bytes (1+3 pad+4+1+3 pad) vs `8` bytes (4+1+1+2 pad).
8. What happens if `realloc(p, new_size)` fails and you wrote `p = realloc(p, new_size);`?
   *Answer:* `realloc` returns `NULL` and **overwrites `p`**, leaking the original memory block; always assign to a temporary pointer first.
9. In `main(int argc, char *argv[])`, if you run `./stats 12 45 78`, what are `argc`, `argv[0]`, and `atoi(argv[2])`?
   *Answer:* `argc = 4`, `argv[0] = "./stats"`, `atoi(argv[2]) = 45`.
10. Which mode should you pass to `fopen()` to update a single struct record in the middle of an existing binary file without erasing the rest?
    *Answer:* `"rb+"` (read/write existing binary file without truncation).
