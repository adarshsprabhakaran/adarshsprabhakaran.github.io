---
title: "EE 010 606 L04 — Object Oriented Programming"
linkTitle: "Object Oriented Programming"
weight: 90
description: "MGU B.Tech EE (2010 Scheme) · Semester 6 · EE 010 606 L04 — Object Oriented Programming (4 credits)."
tags: ["B.Tech EE", "Semester 6", "Elective", "MGU", "Coursework", "TechLab"]
showTableOfContents: true
---
{{< katex >}}

- **Course Code:** `EE 010 606 L04`
- **Semester:** Semester 6
- **Category:** Elective
- **Credits:** 4
- **Teaching Scheme:** 2 hours lecture and 2 hours tutorial per week
- **Source:** [MGU B.Tech EE 2010 Syllabus PDF (pp. 58–59)](https://www.mgu.ac.in/uploads/2018/04/6MGU-Btech2010_EE.pdf?x92693)

## Objectives

- To impart knowledge on concepts of object-oriented programming.
- To enable the students to master OOP using C++.

Pre-requisites

- EE 010 406 Computer Programming

### Module 1 — (10 hours)

OOP concepts: Objects-classes-data abstraction-data encapsulation- inheritance- polymorphism-
dynamic binding, comparison of OOP and Procedure oriented programming, object oriented
languages.
OOP using C++: Classes and objects, class declaration-data members and member functions-
private and public members-member function definition, inline functions, creating objects,
accessing class members.

### Module 2 — (14 hours)

Arrays of objects, objects as function arguments-pass by value-reference variables/aliases-pass by
reference, function returning objects, static class members.
Constructors and destructors -declaration, definition and use, default, parameterized and copy
constructors, constructor overloading.

### Module 3 — (11 hours)

Polymorphism: function overloading-declaration and definition, calling overloaded functions.
Friend classes, friend functions, operator overloading-overloading unary and binary operators-
use of friend functions.

### Module 4 — (14 hours)

Inheritance: different forms of inheritance, base class, derived class, visibility modes , single
Inheritance, characteristics of derived class, abstract class.
File handling in C++: file stream classes, file pointers and their manipulations, open (), close (),
read (), write () functions, detecting end of file.

### Module 5 — (11 hours)

Dynamic memory allocation: pointer variables, pointers to objects, new and delete operators,
accessing member functions using object pointers, 'this' pointer.
Run time polymorphism: pointers to base class, pointers to derived class, virtual functions-
dynamic binding.

## Text Books

1. Balagurusamy, Object Oriented Programming with C++ , Tata McGraw Hill
2. D Ravichandran, Programming with C++, Tata Mc-Graw Hill

## References

1. Robert Lafore, Object Oriented Programming in Turbo C++, Galgotia Publications
2. K R Venugopal, Rajkumar, T Ravishankar, Mastering C++, Tata Mc_Graw Hill
3. John R Hubbard, Programming with C++, Schaum's series, Mc_Graw Hill
4. Stanely B.Lippman, C++ primer, Pearson Education Asia
5. Bjame Stroustrup, C++Programming Language, Addison Wesley

## Notes & Resources

### Module 1: Fundamentals of OOP and Classes in C++

#### 1.1 Evolution of Programming Paradigms

Large electrical engineering software—power-flow solvers, SCADA HMIs, protection relay firmware, and finite-element packages—quickly breaks down under unstructured or purely procedural designs because global state becomes difficult to audit and modify safely.

| Feature | Procedure-Oriented Programming (POP) | Object-Oriented Programming (OOP) |
| :--- | :--- | :--- |
| Primary emphasis | Algorithms / procedures (functions) | Data and the operations acting on it (objects) |
| Program decomposition | Top-down into functions | Bottom-up into interacting objects |
| Data accessibility | Global data freely shared across functions | Data encapsulated inside objects; controlled access via interfaces |
| Communication | Function calls passing raw data | Message passing (invoking member functions on objects) |
| Reusability & extension | Limited; adding new data types alters many functions | High via inheritance, composition, and templates |
| Representative languages | C, Pascal, FORTRAN, COBOL | C++, Java, Python, Smalltalk, C# |

#### 1.2 Core Concepts of OOP

1. **Class:** A user-defined blueprint specifying the attributes (data members) and behaviors (member functions) common to a group of entities. Declaring a class allocates **zero runtime storage**.
2. **Object:** A concrete runtime instance of a class occupying memory for its own non-static data members.
3. **Data Abstraction:** Representing essential features without exposing internal implementation details (e.g., calling `motor.start()` without manipulating low-level timer registers).
4. **Data Encapsulation:** Wrapping data and the functions that operate on it into a single unit (`class`) and restricting direct external access via access specifiers (`private`, `protected`, `public`).
5. **Inheritance:** Mechanism by which a derived class acquires properties and behavior of one or more base classes, modeling an **IS-A** relationship and promoting code reuse.
6. **Polymorphism:** "Many forms"—allowing one interface (function name or operator symbol) to behave differently depending on argument types (compile-time) or dynamic object type (run-time).
7. **Dynamic Binding (Late Binding):** Linking a function call to the actual code to be executed at run time rather than compile time (implemented in C++ via `virtual` functions).
8. **Message Passing:** Objects collaborate by invoking each other's public member functions: `receiver.message(arguments);`.

**Object-Oriented Languages Classification:**
- **Object-based languages:** Support encapsulation and object identity but lack inheritance and dynamic binding (e.g., early Ada).
- **Pure object-oriented languages:** Every entity is an object (e.g., Smalltalk, Ruby).
- **Hybrid / multi-paradigm OOP languages:** Support both procedural and OOP styles plus generic programming (e.g., C++, Python, C#).

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 270" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="18" width="230" height="234" rx="8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5,4"/>
  <text x="129" y="40" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">Class: InductionMotor</text>
  <rect x="28" y="54" width="202" height="72" rx="6" fill="rgba(239,68,68,0.10)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="38" y="72" fill="#ef4444" font-size="11" font-weight="700">private: (Encapsulated Data)</text>
  <text x="38" y="91" fill="currentColor" font-size="11" font-family="monospace">- int poles;</text>
  <text x="38" y="108" fill="currentColor" font-size="11" font-family="monospace">- double freqHz, slip;</text>
  <rect x="28" y="140" width="202" height="96" rx="6" fill="rgba(16,185,129,0.10)" stroke="#10b981" stroke-width="1.4"/>
  <text x="38" y="158" fill="#10b981" font-size="11" font-weight="700">public: (Interface Methods)</text>
  <text x="38" y="177" fill="currentColor" font-size="11" font-family="monospace">+ setParams(int, double)</text>
  <text x="38" y="195" fill="currentColor" font-size="11" font-family="monospace">+ syncSpeed() const</text>
  <text x="38" y="213" fill="currentColor" font-size="11" font-family="monospace">+ rotorSpeed() const</text>

  <text x="360" y="34" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">Runtime Memory Layout</text>
  <rect x="278" y="52" width="165" height="82" rx="6" fill="rgba(59,130,246,0.10)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="360" y="72" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">Object m1 (own data)</text>
  <text x="292" y="93" fill="currentColor" font-size="11" font-family="monospace">poles  = 4</text>
  <text x="292" y="109" fill="currentColor" font-size="11" font-family="monospace">freqHz = 50.0</text>
  <text x="292" y="125" fill="currentColor" font-size="11" font-family="monospace">slip   = 0.03</text>

  <rect x="278" y="152" width="165" height="82" rx="6" fill="rgba(139,92,246,0.10)" stroke="#8b5cf6" stroke-width="1.5"/>
  <text x="360" y="172" text-anchor="middle" fill="#8b5cf6" font-size="12" font-weight="700">Object m2 (own data)</text>
  <text x="292" y="193" fill="currentColor" font-size="11" font-family="monospace">poles  = 6</text>
  <text x="292" y="209" fill="currentColor" font-size="11" font-family="monospace">freqHz = 60.0</text>
  <text x="292" y="225" fill="currentColor" font-size="11" font-family="monospace">slip   = 0.04</text>

  <rect x="505" y="78" width="236" height="128" rx="6" fill="rgba(245,158,11,0.10)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="623" y="100" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="700">Code Segment (Shared Once)</text>
  <text x="520" y="124" fill="currentColor" font-size="11" font-family="monospace">setParams(this, ...)</text>
  <text x="520" y="146" fill="currentColor" font-size="11" font-family="monospace">syncSpeed(this)</text>
  <text x="520" y="168" fill="currentColor" font-size="11" font-family="monospace">rotorSpeed(this)</text>
  <text x="623" y="192" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.75">Zero duplicate method copies</text>

  <defs>
    <marker id="arr-oop1" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
      <polygon points="0 0, 8 3.5, 0 7" fill="currentColor"/>
    </marker>
  </defs>
  <line x1="244" y1="93" x2="274" y2="93" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr-oop1)"/>
  <line x1="244" y1="193" x2="274" y2="193" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr-oop1)"/>
  <line x1="443" y1="98" x2="501" y2="128" stroke="#3b82f6" stroke-width="1.4" marker-end="url(#arr-oop1)"/>
  <line x1="443" y1="188" x2="501" y2="156" stroke="#8b5cf6" stroke-width="1.4" marker-end="url(#arr-oop1)"/>
  <text x="470" y="102" text-anchor="middle" fill="#3b82f6" font-size="9.5">this=&amp;m1</text>
  <text x="470" y="190" text-anchor="middle" fill="#8b5cf6" font-size="9.5">this=&amp;m2</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 1.1: Class encapsulation boundary and runtime memory layout. Each object stores its own non-static data members, while all objects share a single copy of member functions in the code segment.</figcaption></figure>

#### 1.3 Classes, Objects, Access Specifiers & Member Functions in C++

In C++, a `class` defaults to **`private`** access (unlike `struct`, which defaults to `public`).

- **Inside the class definition:** Member functions defined inside the class body are implicitly treated as `inline`.
- **Outside the class definition:** Declared inside the class and defined externally using the **scope resolution operator** (`::`), keeping interfaces concise and readable.
- **Inline functions (`inline`):** Request that the compiler replace a function call with the function body to eliminate call/return stack overhead. Note that `inline` is a **request**, not a command—compilers typically refuse inlining for loops, recursion, `switch` statements, or static local variables.

```cpp
#include <iostream>
using namespace std;

class InductionMotor {
private:
    int poles;
    double freqHz;
    double slip;

public:
    void setParams(int p, double f, double s);      // declaration
    inline double syncSpeed() const {               // implicitly inline
        return (120.0 * freqHz) / poles;
    }
    double rotorSpeed() const;                      // declared here
};

// Definition outside class using scope resolution operator (::)
void InductionMotor::setParams(int p, double f, double s) {
    poles  = (p > 0 && p % 2 == 0) ? p : 4;
    freqHz = (f > 0.0) ? f : 50.0;
    slip   = (s >= 0.0 && s <= 1.0) ? s : 0.03;
}

inline double InductionMotor::rotorSpeed() const {  // explicitly inline
    return syncSpeed() * (1.0 - slip);
}

int main() {
    InductionMotor m1;
    m1.setParams(4, 50.0, 0.03);
    cout << "Ns = " << m1.syncSpeed() << " rpm\n";
    cout << "Nr = " << m1.rotorSpeed() << " rpm\n";
    return 0;
}
```

#### 1.4 Worked Problem — Module 1 (Object Memory Footprint & Alignment)

**Problem:** On a 64-bit LP64 Linux platform (`sizeof(int) = 4`, `sizeof(double) = 8`, `sizeof(char) = 1`), calculate `sizeof(MotorA)` and `sizeof(MotorB)` for the two classes below (ignoring empty base optimization).

```cpp
class MotorA { char tag; double rpm; int poles; public: void show(); };
class MotorB { double rpm; int poles; char tag; public: void show(); };
```

**Solution:**
Member functions occupy zero bytes inside an object; only non-static data members contribute, subject to alignment padding:
- **`MotorA`:** `tag` at offset 0 (1 byte) + 7 bytes padding so `rpm` aligns on an 8-byte boundary + `rpm` at offset 8 (8 bytes) + `poles` at offset 16 (4 bytes) + 4 bytes trailing padding so array elements stay 8-byte aligned.
  $$\text{sizeof(MotorA)} = 1 + 7 + 8 + 4 + 4 = 24\ \text{bytes}$$
- **`MotorB`:** `rpm` at offset 0 (8 bytes) + `poles` at offset 8 (4 bytes) + `tag` at offset 12 (1 byte) + 3 bytes trailing padding for 8-byte alignment.
  $$\text{sizeof(MotorB)} = 8 + 4 + 1 + 3 = 16\ \text{bytes}$$

Ordering data members from largest to smallest alignment saves 8 bytes per object—an 33% RAM reduction for large arrays of objects.

---

### Module 2: Arrays of Objects, Parameter Passing, Static Members & Constructors

#### 2.1 Arrays of Objects

An array of objects reserves contiguous memory for \(N\) independent instances:
```cpp
Resistor bank[5];           // invokes default constructor 5 times
bank[2].setValue(470.0);    // accesses 3rd object's member function
```

#### 2.2 Objects as Function Arguments & Reference Variables

- **Reference variable (alias):** `int& ref = x;` creates an alternative name bound to the exact same memory address as `x`. Unlike pointers, references must be initialized at declaration, cannot be null, and cannot be reseated.
- **Pass by value:** Copies the entire object into the callee's stack frame. Safe against side effects, but expensive for large objects.
- **Pass by reference (`T&` or `const T&`):** Passes an alias—zero copy overhead. Use `const T&` when the callee must not modify the argument.
- **Functions returning objects:** Returns a value (modern compilers apply NRVO/RVO to elide redundant copies). Never return a reference to a local stack object (dangling reference!).

```cpp
#include <iostream>
#include <cmath>
using namespace std;

class ComplexImpedance {
    double r, x;
public:
    ComplexImpedance(double r_val = 0.0, double x_val = 0.0) : r(r_val), x(x_val) {}

    // Pass by const reference, return object by value
    ComplexImpedance seriesWith(const ComplexImpedance& other) const {
        return ComplexImpedance(r + other.r, x + other.x);
    }

    double magnitude() const { return sqrt(r * r + x * x); }
    void display() const { cout << r << " + j" << x << " ohm (|Z|=" << magnitude() << ")\n"; }
};
```

#### 2.3 Static Class Members

- **`static` data member:** Shared by **all** objects of the class (one single copy in static storage). Must be declared inside the class and **defined once outside** (or `inline static` in C++17+). Exists even if zero objects are instantiated.
- **`static` member function:** Has **no `this` pointer**, can access **only `static` members**, and is invoked via `ClassName::func()` or an object.

#### 2.4 Constructors and Destructors

A **constructor** shares the exact name of the class, has **no return type** (not even `void`), runs automatically when an object is created, and can be overloaded. A **destructor** (`~ClassName()`) takes **no arguments**, returns nothing, **cannot be overloaded**, and executes automatically when an object leaves scope (in **reverse/LIFO order** of construction) or is deleted via `delete`.

| Constructor Kind | Signature Example | Purpose |
| :--- | :--- | :--- |
| Default | `Matrix()` | Initializes with safe defaults (synthesized if none user-declared) |
| Parameterized | `Matrix(int r, int c)` | Initializes with caller-supplied arguments |
| With default args | `Phasor(double m = 1, double a = 0)` | Acts as both default and parameterized (avoid ambiguity!) |
| Copy | `Buffer(const Buffer& src)` | Initializes a new object from an existing one; essential for **deep copy** when owning raw heap pointers |

> **Rule of Three (Classic C++):** If a class manages a resource and requires a custom destructor, copy constructor, or copy assignment operator (`operator=`), it almost certainly requires **all three** to prevent double-free bugs caused by shallow pointer copying.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 220" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-oop2" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
      <polygon points="0 0, 8 3.5, 0 7" fill="currentColor"/>
    </marker>
  </defs>
  <rect x="20" y="34" width="135" height="62" rx="7" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/>
  <text x="87" y="59" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="700">1. Construction</text>
  <text x="87" y="79" text-anchor="middle" fill="currentColor" font-size="10.5" font-family="monospace">obj1(a) -&gt; obj2(obj1)</text>

  <rect x="195" y="34" width="145" height="62" rx="7" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="267" y="59" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">2. Active Lifetime</text>
  <text x="267" y="79" text-anchor="middle" fill="currentColor" font-size="10.5" font-family="monospace">obj.method() / count</text>

  <rect x="380" y="34" width="160" height="62" rx="7" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.5"/>
  <text x="460" y="59" text-anchor="middle" fill="#ef4444" font-size="11.5" font-weight="700">3. Destruction (LIFO)</text>
  <text x="460" y="79" text-anchor="middle" fill="currentColor" font-size="10.5" font-family="monospace">~obj2() then ~obj1()</text>

  <line x1="155" y1="65" x2="191" y2="65" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr-oop2)"/>
  <line x1="340" y1="65" x2="376" y2="65" stroke="currentColor" stroke-width="1.4" marker-end="url(#arr-oop2)"/>

  <rect x="575" y="24" width="165" height="82" rx="7" fill="rgba(245,158,11,0.10)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="657" y="47" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="700">Static Storage</text>
  <text x="657" y="68" text-anchor="middle" fill="currentColor" font-size="10.5" font-family="monospace">static int liveCount</text>
  <text x="657" y="88" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.8">Shared by ALL objects</text>

  <line x1="87" y1="96" x2="87" y2="122" stroke="#10b981" stroke-width="1.3"/>
  <line x1="87" y1="122" x2="657" y2="122" stroke="#10b981" stroke-width="1.3" stroke-dasharray="4,3"/>
  <line x1="657" y1="122" x2="657" y2="109" stroke="#10b981" stroke-width="1.3" marker-end="url(#arr-oop2)"/>
  <text x="370" y="138" text-anchor="middle" fill="#10b981" font-size="10">Constructor increments liveCount; destructor decrements liveCount</text>

  <rect x="20" y="158" width="340" height="48" rx="6" fill="rgba(239,68,68,0.08)" stroke="#ef4444" stroke-width="1.2"/>
  <text x="190" y="178" text-anchor="middle" fill="#ef4444" font-size="11" font-weight="700">Shallow Copy (Default): p2 = p1</text>
  <text x="190" y="195" text-anchor="middle" fill="currentColor" font-size="10">Both pointers alias SAME heap block -&gt; double free!</text>

  <rect x="398" y="158" width="342" height="48" rx="6" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.2"/>
  <text x="569" y="178" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">Deep Copy (Custom): new + copy elements</text>
  <text x="569" y="195" text-anchor="middle" fill="currentColor" font-size="10">Each object owns an independent heap allocation</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 2.1: Object lifetime with LIFO destructor order, shared static counter tracking, and shallow vs. deep copy behavior.</figcaption></figure>

#### 2.5 Worked Problem — Module 2 (Constructor/Destructor Execution Trace & Static Count)

**Problem:** Trace the exact output of the following program:
```cpp
#include <iostream>
using namespace std;

class Node {
    int id;
    static int active;
public:
    Node(int i = 0) : id(i) { ++active; cout << "+N" << id << "(" << active << ") "; }
    Node(const Node& n) : id(n.id + 10) { ++active; cout << "cN" << id << "(" << active << ") "; }
    ~Node() { --active; cout << "-N" << id << "(" << active << ") "; }
    static int count() { return active; }
};
int Node::active = 0;

int main() {
    Node a(1);
    {
        Node b(2);
        Node c = a;   // copy constructor
    }
    cout << "[mid=" << Node::count() << "] ";
    return 0;
}
```
**Solution:**
1. `Node a(1);` → `active` becomes 1 → prints `+N1(1) `.
2. Inner block begins: `Node b(2);` → `active = 2` → prints `+N2(2) `.
3. `Node c = a;` invokes copy constructor (`id = 1 + 10 = 11`, `active = 3`) → prints `cN11(3) `.
4. Inner block ends; LIFO destruction destroys `c` then `b` → prints `-N11(2) -N2(1) `.
5. Prints `[mid=1] `.
6. `main()` ends; destroys `a` → prints `-N1(0) `.

Final output: `+N1(1) +N2(2) cN11(3) -N11(2) -N2(1) [mid=1] -N1(0) `

---

### Module 3: Compile-Time Polymorphism, Friends & Operator Overloading

#### 3.1 Function Overloading

Multiple functions in the same scope share the same name provided their **parameter lists differ** in count, types, or order. Return type alone **cannot** distinguish overloaded functions.

**Resolution order:** Exact match → Integral/floating promotion (`char`→`int`, `float`→`double`) → Standard numeric conversion → User-defined conversion. Two equally good matches produce a **compile-time ambiguity error**.

```cpp
double power(double v, double i);                 // DC power: V*I
double power(double v, double i, double pf);      // 1-phase AC: V*I*cos(phi)
double power(double vl, double il, double pf, bool threePhase); // 3-phase AC
```

#### 3.2 Friend Functions and Friend Classes

A `friend` function is a **non-member function** granted access to `private` and `protected` members of a class:
- Declared inside the class with keyword `friend`; defined **without** `friend` and **without** `ClassName::`.
- Called normally (`bridge(a, b)`), **not** with dot syntax (`a.bridge()`), because it has no `this` pointer.
- **Not mutual** (`A` friending `B` does not grant `A` access to `B`) and **not transitive** (friend of a friend is not a friend).
- Ideal for **bridging two independent classes** (e.g., comparing `Transformer` and `Generator` ratings) and for **binary operators whose left operand is not a class object** (e.g., `2.0 * v` or `cout << v`).

#### 3.3 Operator Overloading

Operator overloading assigns user-defined meanings to existing C++ operators without changing **precedence**, **associativity**, or **arity**.

**Operators that CANNOT be overloaded:** `::` (scope resolution), `.` (member access), `.*` (pointer-to-member), `?:` (ternary conditional), `sizeof`, `typeid`.

**Operators that MUST be non-static member functions:** `=`, `[]`, `()`, `->`.

| Operator Form | As Member Function | As Friend Function |
| :--- | :--- | :--- |
| Unary prefix (`-a`, `++a`) | `T operator-();` (0 args) | `friend T operator-(const T& a);` (1 arg) |
| Unary postfix (`a++`) | `T operator++(int);` (dummy `int`) | `friend T operator++(T& a, int);` |
| Binary (`a + b`) | `T operator+(const T& b) const;` (1 arg) | `friend T operator+(const T& a, const T& b);` (2 args) |
| Left-scalar (`k * v`) | *Impossible* | `friend T operator*(double k, const T& v);` |
| Stream (`cout << v`) | *Impossible* (LHS is `ostream`) | `friend ostream& operator<<(ostream& os, const T& v);` |

```cpp
#include <iostream>
using namespace std;

class Phasor {
    double re, im;
public:
    Phasor(double r = 0.0, double i = 0.0) : re(r), im(i) {}

    Phasor operator-() const { return Phasor(-re, -im); }                  // unary -
    Phasor operator+(const Phasor& b) const { return Phasor(re + b.re, im + b.im); } // binary +

    friend Phasor operator*(double k, const Phasor& p) {                   // scalar * Phasor
        return Phasor(k * p.re, k * p.im);
    }
    friend ostream& operator<<(ostream& os, const Phasor& p) {
        return os << p.re << (p.im >= 0 ? " + j" : " - j") << (p.im >= 0 ? p.im : -p.im);
    }
};
```

#### 3.4 Worked Problem — Module 3 (Prefix vs. Postfix Overloading & Overload Resolution)

**Problem:** Suppose `Counter` starts at `c = 5`, and implements both prefix `++c` (returns reference to incremented object) and postfix `c++` (saves old copy, increments, returns old copy). Evaluate:
1. `int x = (++c).val();`
2. `int y = (c++).val();`
3. What is `c.val()` afterward?

**Solution:**
1. Prefix `++c` increments `c` from `5` to `6`, returns `c` by reference → `x = 6`, `c = 6`.
2. Postfix `c++` saves temporary `old(6)`, increments `c` from `6` to `7`, returns `old(6)` by value → `y = 6`, `c = 7`.
3. Final value: `c.val() == 7`. (Note: in tight loops, prefer `++c` over `c++` to avoid constructing and returning a temporary copy.)

---

### Module 4: Inheritance and File Handling in C++

#### 4.1 Forms of Inheritance & Visibility Modes

Inheritance derives a specialized class (`Derived`) from a general class (`Base`):
```cpp
class Derived : visibility_mode Base { /* new members */ };
```

**Visibility Mode Transformation Table (Base member access → Derived member access):**

| Member in `Base` | `public` inheritance | `protected` inheritance | `private` inheritance (default for `class`) |
| :--- | :--- | :--- | :--- |
| `public` | `public` | `protected` | `private` |
| `protected` | `protected` | `protected` | `private` |
| `private` | *Not directly accessible* | *Not directly accessible* | *Not directly accessible* |

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 270" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="inh-arr" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
      <polygon points="0 0, 10 5, 0 10" fill="none" stroke="currentColor" stroke-width="1.3"/>
    </marker>
  </defs>

  <!-- Single -->
  <text x="72" y="24" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">Single</text>
  <rect x="42" y="42" width="60" height="30" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="72" y="61" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">A</text>
  <rect x="42" y="114" width="60" height="30" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="72" y="133" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">B</text>
  <line x1="72" y1="114" x2="72" y2="75" stroke="currentColor" stroke-width="1.3" marker-end="url(#inh-arr)"/>

  <!-- Multilevel -->
  <text x="192" y="24" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">Multilevel</text>
  <rect x="162" y="42" width="60" height="30" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="192" y="61" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">A</text>
  <rect x="162" y="114" width="60" height="30" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="192" y="133" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">B</text>
  <rect x="162" y="186" width="60" height="30" rx="5" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="192" y="205" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">C</text>
  <line x1="192" y1="114" x2="192" y2="75" stroke="currentColor" stroke-width="1.3" marker-end="url(#inh-arr)"/>
  <line x1="192" y1="186" x2="192" y2="147" stroke="currentColor" stroke-width="1.3" marker-end="url(#inh-arr)"/>

  <!-- Multiple -->
  <text x="336" y="24" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">Multiple</text>
  <rect x="276" y="42" width="52" height="30" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="302" y="61" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">A</text>
  <rect x="344" y="42" width="52" height="30" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="370" y="61" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">B</text>
  <rect x="310" y="114" width="52" height="30" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="336" y="133" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">C</text>
  <line x1="326" y1="114" x2="305" y2="75" stroke="currentColor" stroke-width="1.3" marker-end="url(#inh-arr)"/>
  <line x1="346" y1="114" x2="367" y2="75" stroke="currentColor" stroke-width="1.3" marker-end="url(#inh-arr)"/>

  <!-- Hierarchical -->
  <text x="488" y="24" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">Hierarchical</text>
  <rect x="462" y="42" width="52" height="30" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="488" y="61" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">A</text>
  <rect x="428" y="114" width="52" height="30" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="454" y="133" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">B</text>
  <rect x="496" y="114" width="52" height="30" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="522" y="133" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">C</text>
  <line x1="464" y1="114" x2="482" y2="75" stroke="currentColor" stroke-width="1.3" marker-end="url(#inh-arr)"/>
  <line x1="512" y1="114" x2="494" y2="75" stroke="currentColor" stroke-width="1.3" marker-end="url(#inh-arr)"/>

  <!-- Hybrid / Diamond -->
  <text x="658" y="24" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="700">Hybrid (Diamond)</text>
  <rect x="632" y="42" width="52" height="30" rx="5" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="658" y="61" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">A</text>
  <rect x="592" y="114" width="52" height="30" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="618" y="133" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">B</text>
  <rect x="672" y="114" width="52" height="30" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="698" y="133" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">C</text>
  <rect x="632" y="186" width="52" height="30" rx="5" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="1.4"/>
  <text x="658" y="205" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">D</text>
  <line x1="628" y1="114" x2="649" y2="75" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="3,2" marker-end="url(#inh-arr)"/>
  <line x1="688" y1="114" x2="667" y2="75" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="3,2" marker-end="url(#inh-arr)"/>
  <line x1="648" y1="186" x2="624" y2="147" stroke="currentColor" stroke-width="1.3" marker-end="url(#inh-arr)"/>
  <line x1="668" y1="186" x2="692" y2="147" stroke="currentColor" stroke-width="1.3" marker-end="url(#inh-arr)"/>
  <text x="658" y="236" text-anchor="middle" fill="#f59e0b" font-size="9.5">Use virtual public A to</text>
  <text x="658" y="250" text-anchor="middle" fill="#f59e0b" font-size="9.5">keep one shared A subobject</text>

  <text x="290" y="246" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.78">Hollow UML triangle points from Derived class to Base class ("IS-A").</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.1: UML class diagrams of the five forms of inheritance in C++, including the diamond problem solved via <code>virtual</code> base classes.</figcaption></figure>

**Characteristics of Derived Classes & Abstract Classes:**
- **Constructor execution order:** Base class constructor(s) execute **first** (left-to-right in declaration order; `virtual` bases before non-virtual bases), followed by member objects, then the derived constructor body. **Destructors execute in exact reverse order.**
- **Abstract Class:** A class containing at least one **pure virtual function** (`virtual double area() const = 0;`). It **cannot be instantiated directly**, but pointers/references to it (`Shape*`) form polymorphic interfaces. Any derived class that fails to override all pure virtual functions also remains abstract.

#### 4.2 File Handling in C++

Standard header `<fstream>` provides file stream classes built on top of `ios`.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="fs-arr" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
      <polygon points="0 0, 8 3.5, 0 7" fill="currentColor"/>
    </marker>
  </defs>
  <rect x="200" y="16" width="90" height="30" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="245" y="35" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700" font-family="monospace">ios</text>

  <rect x="85" y="74" width="110" height="30" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="140" y="93" text-anchor="middle" fill="currentColor" font-size="11" font-family="monospace">istream</text>

  <rect x="295" y="74" width="110" height="30" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.4"/>
  <text x="350" y="93" text-anchor="middle" fill="currentColor" font-size="11" font-family="monospace">ostream</text>

  <rect x="190" y="132" width="110" height="30" rx="5" fill="rgba(139,92,246,0.12)" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="245" y="151" text-anchor="middle" fill="currentColor" font-size="11" font-family="monospace">iostream</text>

  <rect x="30" y="192" width="115" height="32" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="87" y="212" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700" font-family="monospace">ifstream</text>

  <rect x="187" y="192" width="115" height="32" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="245" y="212" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700" font-family="monospace">fstream</text>

  <rect x="345" y="192" width="115" height="32" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="402" y="212" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700" font-family="monospace">ofstream</text>

  <line x1="150" y1="74" x2="225" y2="48" stroke="currentColor" stroke-width="1.2" marker-end="url(#fs-arr)"/>
  <line x1="340" y1="74" x2="265" y2="48" stroke="currentColor" stroke-width="1.2" marker-end="url(#fs-arr)"/>
  <line x1="225" y1="132" x2="155" y2="106" stroke="currentColor" stroke-width="1.2" marker-end="url(#fs-arr)"/>
  <line x1="265" y1="132" x2="335" y2="106" stroke="currentColor" stroke-width="1.2" marker-end="url(#fs-arr)"/>
  <line x1="88" y1="192" x2="128" y2="107" stroke="currentColor" stroke-width="1.2" marker-end="url(#fs-arr)"/>
  <line x1="245" y1="192" x2="245" y2="165" stroke="currentColor" stroke-width="1.2" marker-end="url(#fs-arr)"/>
  <line x1="402" y1="192" x2="362" y2="107" stroke="currentColor" stroke-width="1.2" marker-end="url(#fs-arr)"/>

  <!-- File pointer diagram -->
  <text x="615" y="34" text-anchor="middle" fill="#3b82f6" font-size="11.5" font-weight="700">Binary File Pointer Model</text>
  <rect x="495" y="88" width="40" height="36" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <rect x="535" y="88" width="40" height="36" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.3"/>
  <rect x="575" y="88" width="40" height="36" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <rect x="615" y="88" width="40" height="36" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.3"/>
  <rect x="655" y="88" width="40" height="36" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <rect x="695" y="88" width="40" height="36" fill="none" stroke="currentColor" stroke-width="1.2"/>
  <text x="515" y="110" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">R0</text>
  <text x="555" y="110" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">R1</text>
  <text x="595" y="110" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">R2</text>
  <text x="635" y="110" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">R3</text>
  <text x="675" y="110" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">R4</text>
  <text x="715" y="110" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">EOF</text>

  <text x="495" y="140" text-anchor="middle" fill="currentColor" font-size="9">ios::beg</text>
  <text x="735" y="140" text-anchor="middle" fill="currentColor" font-size="9">ios::end</text>
  <line x1="555" y1="60" x2="555" y2="84" stroke="#3b82f6" stroke-width="1.5" marker-end="url(#fs-arr)"/>
  <text x="555" y="54" text-anchor="middle" fill="#3b82f6" font-size="9.5" font-weight="700">seekg / tellg</text>
  <line x1="635" y1="168" x2="635" y2="128" stroke="#10b981" stroke-width="1.5" marker-end="url(#fs-arr)"/>
  <text x="635" y="182" text-anchor="middle" fill="#10b981" font-size="9.5" font-weight="700">seekp / tellp</text>
  <text x="615" y="210" text-anchor="middle" fill="currentColor" font-size="10" opacity="0.8">offset = index * sizeof(Record)</text>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 4.2: Standard C++ file stream inheritance hierarchy (<code>&lt;fstream&gt;</code>) and random-access get/put pointer positioning.</figcaption></figure>

**Common Open Modes:** `ios::in`, `ios::out`, `ios::app`, `ios::ate`, `ios::trunc`, `ios::binary`. Combine flags with bitwise OR (`|`).

**Binary I/O & Safe EOF Detection:**
```cpp
#include <fstream>
#include <iostream>
using namespace std;

struct Reading { int bus; double kv; };

int main() {
    Reading out[2] = {{1, 220.4}, {2, 219.8}};
    ofstream fout("voltages.bin", ios::binary | ios::out);
    fout.write(reinterpret_cast<const char*>(out), sizeof(out));
    fout.close();

    ifstream fin("voltages.bin", ios::binary | ios::in);
    Reading r;
    // Preferred EOF pattern: test the read operation itself (avoids duplicate last record)
    while (fin.read(reinterpret_cast<char*>(&r), sizeof(r))) {
        cout << "Bus " << r.bus << ": " << r.kv << " kV\n";
    }
    fin.close();
    return 0;
}
```
> **Pitfall:** Avoid `while (!fin.eof()) { fin.read(...); process(r); }` because `eofbit` is set **only after** a read attempts to pass the end of the file, causing the last record to be processed twice.

#### 4.3 Worked Problem — Module 4 (Binary File Pointer Positioning)

**Problem:** A binary file `meters.dat` stores 20 fixed-size records of `struct Meter` (`sizeof(Meter) == 32` bytes).
1. What byte offset does `seekg` need to read record #12 (0-indexed: `0` to `19`) from the start of the file?
2. After reading record #12, what does `tellg()` return?
3. Write the statement to seek to the **last** record relative to `ios::end`.

**Solution:**
1. Byte offset from `ios::beg`: \(12 \times 32 = 384\) bytes → `fin.seekg(384, ios::beg);`.
2. Reading one 32-byte record advances the get pointer by 32 bytes → `tellg()` returns \(384 + 32 = 416\).
3. Last record starts 32 bytes before EOF: `fin.seekg(-static_cast<streamoff>(sizeof(Meter)), ios::end);`.

---

### Module 5: Dynamic Memory Allocation & Run-Time Polymorphism

#### 5.1 Dynamic Memory Allocation (`new` / `delete`) and `this` Pointer

Stack objects have fixed compile-time sizes and automatic scope-bound lifetime. Heap objects created with `new` live until explicitly freed with `delete`:

| Allocation | Deallocation | Common Bug if Mismatched |
| :--- | :--- | :--- |
| `Motor* p = new Motor(4);` | `delete p; p = nullptr;` | Memory leak if `delete` omitted |
| `Motor* arr = new Motor[n];` | `delete[] arr; arr = nullptr;` | **Undefined behavior** if plain `delete arr;` used |

- **Arrow operator (`->`):** `p->syncSpeed()` is shorthand for `(*p).syncSpeed()`.
- **`this` pointer:** An implicit `const` pointer passed to every non-static member function holding the address of the invoking object. Essential to (a) resolve shadowing (`this->v = v;`), (b) return `*this` for **method chaining**, and (c) guard against self-assignment (`if (this == &rhs) return *this;`).

#### 5.2 Run-Time Polymorphism, Virtual Functions & Dynamic Binding

A **base-class pointer** (`Base* bptr`) can legally point to any publicly derived object (`Derived d`), because every `Derived` *is a* `Base`. Without `virtual`, calling `bptr->show()` executes `Base::show()` (**static binding** based on pointer type). Declaring `virtual void show()` enables **dynamic binding** via a hidden **vptr** (virtual table pointer) inside each object pointing to its class's **vtable** (virtual function dispatch table).

> **Always declare a `virtual` destructor** (`virtual ~Base() = default;`) in any polymorphic base class. Deleting a `Derived` object through a `Base*` pointer without a virtual destructor triggers undefined behavior and leaks derived resources.

<figure style="margin:1.1rem 0;padding:12px;border:1px solid rgba(148,163,184,0.32);border-radius:10px;background:rgba(15,23,42,0.03);overflow-x:auto;"><svg viewBox="0 0 760 250" style="max-width:100%;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="vp-arr" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
      <polygon points="0 0, 8 3.5, 0 7" fill="currentColor"/>
    </marker>
  </defs>
  <!-- Left: vptr / vtable -->
  <text x="240" y="24" text-anchor="middle" fill="#3b82f6" font-size="12" font-weight="700">Dynamic Dispatch via vptr / vtable</text>

  <rect x="20" y="54" width="125" height="44" rx="6" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.4"/>
  <text x="82" y="73" text-anchor="middle" fill="#3b82f6" font-size="10.5" font-weight="700">Machine* ptr</text>
  <text x="82" y="89" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">0x7A00</text>

  <rect x="180" y="42" width="130" height="84" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/>
  <text x="245" y="60" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="700">SyncMachine obj</text>
  <rect x="190" y="68" width="110" height="22" rx="3" fill="rgba(239,68,68,0.14)" stroke="#ef4444" stroke-width="1.1"/>
  <text x="245" y="83" text-anchor="middle" fill="#ef4444" font-size="10" font-family="monospace">__vptr</text>
  <text x="245" y="109" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">powerMW = 50.0</text>

  <rect x="348" y="42" width="142" height="84" rx="6" fill="rgba(245,158,11,0.10)" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="419" y="60" text-anchor="middle" fill="#f59e0b" font-size="10.5" font-weight="700">SyncMachine vtable</text>
  <text x="358" y="82" fill="currentColor" font-size="9.5" font-family="monospace">[0] &amp;Sync::loss()</text>
  <text x="358" y="100" fill="currentColor" font-size="9.5" font-family="monospace">[1] &amp;Sync::~Sync()</text>
  <text x="358" y="117" fill="currentColor" font-size="9.5" font-family="monospace">[2] &amp;Base::tag()</text>

  <line x1="145" y1="76" x2="177" y2="76" stroke="#3b82f6" stroke-width="1.4" marker-end="url(#vp-arr)"/>
  <line x1="300" y1="79" x2="344" y2="79" stroke="#ef4444" stroke-width="1.4" marker-end="url(#vp-arr)"/>

  <rect x="20" y="156" width="470" height="68" rx="6" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4,3"/>
  <text x="255" y="177" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Runtime Cost of ptr-&gt;loss()</text>
  <text x="255" y="196" text-anchor="middle" fill="currentColor" font-size="10" font-family="monospace">1. Load __vptr from *ptr   2. Index vtable[0]   3. Indirect call</text>
  <text x="255" y="213" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.8">Memory overhead: 1 hidden pointer (8 bytes on 64-bit) per polymorphic object</text>

  <!-- Right: STL Triad (Modern C++ context) -->
  <rect x="520" y="28" width="220" height="196" rx="8" fill="rgba(139,92,246,0.06)" stroke="#8b5cf6" stroke-width="1.4"/>
  <text x="630" y="50" text-anchor="middle" fill="#8b5cf6" font-size="11.5" font-weight="700">Modern C++: STL Triad</text>
  <rect x="545" y="68" width="170" height="34" rx="5" fill="rgba(59,130,246,0.12)" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="630" y="89" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600">Containers (vector, map)</text>
  <rect x="545" y="122" width="170" height="34" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.2"/>
  <text x="630" y="143" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600">Iterators (begin / end)</text>
  <rect x="545" y="176" width="170" height="34" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="630" y="197" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="600">Algorithms (sort, find)</text>
  <line x1="630" y1="102" x2="630" y2="119" stroke="currentColor" stroke-width="1.2" marker-end="url(#vp-arr)"/>
  <line x1="630" y1="156" x2="630" y2="173" stroke="currentColor" stroke-width="1.2" marker-end="url(#vp-arr)"/>
</svg><figcaption style="font-size:0.82rem;opacity:0.8;margin-top:6px;text-align:center;">Figure 5.1: Virtual table (<code>vptr</code>/<code>vtable</code>) dispatch enabling run-time polymorphism in C++, alongside the modern STL Container–Iterator–Algorithm triad (templates, compile-time polymorphism).</figcaption></figure>

```cpp
#include <iostream>
#include <memory>
using namespace std;

class Machine {
public:
    virtual double losses() const = 0;         // pure virtual -> abstract class
    virtual ~Machine() = default;              // virtual destructor
};

class Transformer : public Machine {
    double core, cu;
public:
    Transformer(double p0, double pcu) : core(p0), cu(pcu) {}
    double losses() const override { return core + cu; }
};

class DcMotor : public Machine {
    double pFixed, ia, ra;
public:
    DcMotor(double pf, double i, double r) : pFixed(pf), ia(i), ra(r) {}
    double losses() const override { return pFixed + ia * ia * ra; }
};

int main() {
    Machine* fleet[2];
    fleet[0] = new Transformer(1200.0, 2800.0);
    fleet[1] = new DcMotor(600.0, 20.0, 0.8);

    double total = 0.0;
    for (int i = 0; i < 2; ++i) {
        total += fleet[i]->losses();           // dynamic binding via vtable
        delete fleet[i];                       // safe: virtual ~Machine()
    }
    cout << "Total Losses = " << total << " W\n";
    return 0;
}
```

#### 5.3 Modern C++ Extension: Templates & STL Overview

Beyond the core 2010 syllabus, modern C++ complements OOP with **generic programming** (compile-time polymorphism via templates) and the **Standard Template Library (STL)**:
- **Containers:** `std::vector<T>`, `std::array<T,N>`, `std::list<T>`, `std::map<K,V>`, `std::unordered_map<K,V>`.
- **Iterators:** Generalized pointers connecting containers to algorithms (`begin()`, `end()`).
- **Algorithms:** `std::sort`, `std::accumulate`, `std::find_if` (zero virtual-call overhead).
- **Smart pointers (`<memory>`):** `std::unique_ptr<T>` and `std::shared_ptr<T>` automate `delete` (RAII), eliminating raw-pointer memory leaks.

#### 5.4 Worked Problem — Module 5 (Polymorphic Object Size & Heap Leak Analysis)

**Problem:** On a 64-bit platform (`sizeof(void*) = 8`, `sizeof(double) = 8`), class `Sensor` has one `double value;` member and no virtual functions. Class `VSensor` adds one `virtual double read() const;`.
1. Compare `sizeof(Sensor)` vs. `sizeof(VSensor)`.
2. For an array of \(10\,000\) `VSensor` objects, how much extra RAM is consumed by `vptr` overhead?

**Solution:**
1. `sizeof(Sensor) = 8` bytes. `VSensor` requires one hidden `vptr` (8 bytes) plus `value` (8 bytes) → `sizeof(VSensor) = 16` bytes (the vtable itself exists once per class, not per object).
2. Total extra RAM for `vptr`: \(10\,000 \times 8 = 80\,000\ \text{bytes} \approx 78.125\ \text{KiB}\).

---

### Practice Problems (with Answers)

1. A class `Bus` contains `char zone; int id; double kv; char flag;` on a 64-bit LP64 system. Compute `sizeof(Bus)` as declared and after reordering members for minimal padding.
   - **Answer:** As declared: \(1 + 3(\text{pad}) + 4 + 8 + 1 + 7(\text{pad}) = 24\) bytes. Reordered (`kv, id, zone, flag`): \(8 + 4 + 1 + 1 + 2(\text{pad}) = 16\) bytes.
2. In `class A { static int x; };`, how many copies of `x` exist in memory when 50 objects of `A` are created? What if 0 objects are created?
   - **Answer:** Exactly **1** copy in both cases (once defined outside the class).
3. Why must `operator<<` for `cout << obj` be a non-member (usually `friend`) function rather than a member function of `obj`'s class?
   - **Answer:** Because the left-hand operand is `ostream&` (`std::cout`), which is a standard library class we cannot modify to add a new member function.
4. A binary file has 50 fixed-size records of size 48 bytes each. Calculate the file size in bytes and the `seekg` offset from `ios::beg` to jump directly to the 35th record (1-indexed).
   - **Answer:** Total file size = \(50 \times 48 = 2400\) bytes. 35th record is index 34 → offset = \(34 \times 48 = 1632\) bytes.
5. Which binding mechanism is used when calling (a) a non-virtual member via `Base*`, (b) a virtual member via `Base*`, (c) a virtual member directly on a value object `Derived d; d.fn();`?
   - **Answer:** (a) Static binding; (b) Dynamic binding (vtable lookup); (c) Statically resolvable by compiler because the exact concrete type of `d` is known.
6. What happens if you call `delete p;` instead of `delete[] p;` on memory allocated with `p = new double[100];`?
   - **Answer:** **Undefined behavior** (heap corruption, leaked destructors/metadata). Always pair `new[]` with `delete[]`.
