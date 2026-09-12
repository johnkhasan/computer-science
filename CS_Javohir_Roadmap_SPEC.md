# CS.JAVOHIR.RU — COMPUTER SCIENCE ROADMAP

## 1. Maqsad

Bu bo‘lim foydalanuvchini 24 oy davomida kuniga o‘rtacha **1–1.5 soat** ajratgan holda Computer Science fundamentals'dan Advanced CS va Final Project darajasigacha olib boradi.

### Asosiy prinsip

> Course → Reading → Practice → Project → Review

Bu roadmap foydalanuvchi allaqachon software/frontend development bilan shug‘ullanishini hisobga oladi. Shuning uchun HTML/CSS/JS/TS kabi boshlang‘ich frontend mavzulari emas, CS fundamentals asosiy e’tiborda.

### Vaqt modeli

- Kuniga: 60–90 daqiqa
- Haftasiga: 7–10.5 soat
- Oyiga: taxminan 30–45 soat
- Haftasiga 6 kun o‘qish + 1 kun dam/review
- 24 oy
- Har hafta yakunida checkpoint
- Har oy yakunida milestone

> Muhim: bu roadmap tezlik emas, izchillik uchun yaratilgan. Bir hafta tugamasa, keyingi haftaga o'tish shart emas.

---

# 2. Website konsepsiyasi

## Dashboard

Bosh sahifada quyidagilar ko‘rinsin:

- Overall progress: `0%`
- Current month
- Current week
- Today's task
- Current topic
- Streak
- Completed hours
- Completed exercises
- Projects completed
- Next milestone

### Progress

Har bir task uchun:

- `todo`
- `in-progress`
- `completed`
- `skipped`

Statuslari bo‘lsin.

Progress faqat foydalanuvchi `completed` qilgan tasklardan hisoblanadi.

---

# 3. Navigation

```text
CS.JAVOHIR.RU
│
├── Dashboard
├── Roadmap
│   ├── Month 01
│   ├── Month 02
│   ├── ...
│   └── Month 24
│
├── Today
├── Courses
├── Books
├── Projects
├── Algorithms
├── Notes
├── Progress
└── Resources
```

---

# 4. Har kungi learning format

Har bir o‘quv kuni 60–90 daqiqaga moslashtiriladi.

## Standard 75-minute session

```text
10 min  — previous topic review
25 min  — lecture/course
25 min  — reading/coding
10 min  — exercise
5 min   — notes
```

Project kunlarida:

```text
10 min  — review
50 min  — coding/project
10 min  — testing/debugging
5 min   — notes
```

### Yakshanba

Dam olish yoki:

```text
30–60 min
weekly review
```

---

# 5. Resource philosophy

Har bir topic uchun imkon qadar:

1. Primary course
2. Primary book
3. Practice
4. Project
5. Optional reference

beriladi.

Bitta mavzuda 5–6 ta kursni parallel boshlash taqiqlanadi.

---

# 6. 24 OYLIK ROADMAP

---

# MONTH 01 — INTRODUCTION TO COMPUTER SCIENCE

## Goal

Computer Science qanday fikrlashga asoslanganini tushunish.

## Week 1 — Computation

### Topics

- What is Computer Science?
- Computation
- Algorithms
- Problem solving
- Abstraction
- Programming languages

### Resources

- Harvard CS50 — Week 0
- CS50 Introduction material

### Practice

- 5 algorithmic thinking exercises
- 3 simple programming problems

### Deliverable

```text
Explain:
"What is Computer Science?"
"What is an algorithm?"
```

---

## Week 2 — C Fundamentals

### Topics

- C syntax
- Variables
- Types
- Conditions
- Loops
- Functions

### Practice

Write:

- calculator
- number guessing game
- temperature converter
- simple CLI menu

---

## Week 3 — Arrays, Strings, Memory Introduction

### Topics

- Arrays
- Strings
- Character arrays
- Memory basics
- Pointers introduction

### Practice

- reverse string
- count characters
- find max/min
- implement simple string utilities

---

## Week 4 — Algorithms + Review

### Topics

- Linear search
- Binary search
- Sorting introduction
- Big-O intuition

### Project

**CLI Task Manager**

Features:

```text
add
list
complete
delete
save
load
```

### Monthly checkpoint

User should explain:

- algorithm
- variable
- function
- array
- pointer
- linear search
- binary search

---

# MONTH 02 — C + MEMORY

## Week 5

- Pointers
- Addresses
- Dereferencing
- Pointer arithmetic

## Week 6

- Stack
- Heap
- malloc
- calloc
- realloc
- free

## Week 7

- Structs
- Linked structures
- Dynamic memory
- Memory bugs

## Week 8

- Compilation
- Linking
- Debugging
- Segmentation faults

### Project

Build:

```text
Dynamic Array
```

Required API:

```text
push()
pop()
get()
set()
resize()
```

### Book

**The C Programming Language — K&R**

---

# MONTH 03 — DATA STRUCTURES

## Week 9

- Linked Lists
- Singly linked list
- Doubly linked list

## Week 10

- Stack
- Queue
- Deque

## Week 11

- Hash tables
- Hash functions
- Collision handling

## Week 12

- Trees
- Binary Search Trees
- Traversals

### Project

Build a small **Data Structures Library**.

Required:

```text
LinkedList
Stack
Queue
HashMap
BST
```

---

# MONTH 04 — ALGORITHMS

## Week 13

- Big-O
- Time complexity
- Space complexity
- Best/worst/average case

## Week 14

- Sorting
- Bubble sort
- Selection sort
- Insertion sort
- Merge sort
- Quick sort

## Week 15

- Binary search
- Divide and conquer
- Recursion

## Week 16

- Review
- Algorithm comparison
- Complexity analysis

### Practice

Every week:

```text
3 Easy
2 Medium
```

LeetCode.

### Project

**Sorting Visualizer**

---

# MONTH 05 — GRAPH + ADVANCED DATA STRUCTURES

## Week 17

- Graph representation
- Adjacency list
- Adjacency matrix

## Week 18

- BFS
- DFS

## Week 19

- Heap
- Priority Queue
- Trie

## Week 20

- Union Find
- Topological Sort

### Project

**Graph Visualizer**

Implement:

```text
BFS
DFS
Dijkstra
Topological Sort
```

---

# MONTH 06 — ALGORITHMIC THINKING

## Week 21

- Greedy algorithms

## Week 22

- Dynamic Programming introduction

## Week 23

- Memoization
- Tabulation

## Week 24

- Backtracking
- Recursion patterns

### Book

**Grokking Algorithms**

### Practice

```text
3 Easy
3 Medium
```

per week.

### Monthly checkpoint

User should be able to choose an appropriate data structure and explain complexity.

---

# MONTH 07 — DISCRETE MATHEMATICS

## Week 25

- Logic
- Propositions
- Truth tables
- Logical equivalence

## Week 26

- Sets
- Relations
- Functions

## Week 27

- Proofs
- Induction
- Contradiction

## Week 28

- Counting
- Combinatorics
- Recurrence

### Resource

**MIT Mathematics for Computer Science**

### Practice

5–10 mathematical problems per week.

---

# MONTH 08 — DISCRETE MATH + GRAPH THEORY

## Week 29

- Graphs
- Paths
- Cycles
- Connectivity

## Week 30

- Trees
- Spanning trees

## Week 31

- Probability basics

## Week 32

- Discrete probability
- Review

### Project

Create an interactive **Graph Theory Playground**.

---

# MONTH 09 — COMPUTER ORGANIZATION

## Week 33

- Binary
- Hexadecimal
- Bits
- Bytes
- Number representation

## Week 34

- Boolean algebra
- Logic gates
- NAND

## Week 35

- ALU
- Registers
- CPU

## Week 36

- Machine instructions
- Assembly basics

### Resource

**Nand2Tetris Part I**

---

# MONTH 10 — COMPUTER ARCHITECTURE

## Week 37

- Memory
- RAM
- Registers

## Week 38

- CPU architecture
- Instruction cycle

## Week 39

- Assembly
- Machine language

## Week 40

- Computer construction review

### Project

Complete Nand2Tetris hardware projects.

---

# MONTH 11 — OPERATING SYSTEMS I

## Week 41

- OS responsibilities
- Kernel
- System calls

## Week 42

- Processes
- Process lifecycle
- Context switching

## Week 43

- Threads
- Concurrency
- Scheduling

## Week 44

- CPU scheduling
- Review

### Book

**Operating Systems: Three Easy Pieces**

---

# MONTH 12 — OPERATING SYSTEMS II

## Week 45

- Virtual memory
- Address spaces

## Week 46

- Paging
- Page tables

## Week 47

- File systems
- Storage
- I/O

## Week 48

- Locks
- Race conditions
- Deadlocks

### Project

Work through selected **xv6** labs.

### Year 1 checkpoint

User should be able to explain:

```text
CPU
Memory
Process
Thread
Virtual Memory
File System
System Call
```

---

# MONTH 13 — NETWORKING I

## Week 49

- Network fundamentals
- OSI
- TCP/IP
- Ethernet

## Week 50

- IP
- MAC
- ARP
- Routing

## Week 51

- TCP
- UDP
- Ports
- Sockets

## Week 52

- DNS
- DHCP
- NAT

### Book

**Computer Networking: A Top-Down Approach**

---

# MONTH 14 — NETWORKING II

## Week 53

- HTTP
- HTTP methods
- Status codes
- Headers

## Week 54

- HTTPS
- TLS
- Certificates

## Week 55

- WebSockets
- HTTP/2
- HTTP/3 basics

## Week 56

- CDN
- Reverse proxy
- Load balancing

### Tool

**Wireshark**

### Project

Build a simple HTTP server.

---

# MONTH 15 — DATABASES I

## Week 57

- Relational model
- Tables
- Keys
- Relationships

## Week 58

- SQL
- SELECT
- JOIN
- GROUP BY
- Subqueries

## Week 59

- Normalization
- Constraints
- Transactions

## Week 60

- ACID
- Isolation
- Locks

### Book

**Database System Concepts**

---

# MONTH 16 — DATABASES II

## Week 61

- Indexes
- B-Trees
- Hash indexes

## Week 62

- Query optimization
- EXPLAIN

## Week 63

- Replication

## Week 64

- Partitioning
- Sharding

### Project

Build a production-style PostgreSQL application and document:

```text
schema
indexes
transactions
query plans
performance
```

---

# MONTH 17 — SOFTWARE ENGINEERING

## Week 65

- Clean Code
- Naming
- Functions
- Modules

## Week 66

- SOLID
- Coupling
- Cohesion

## Week 67

- Design Patterns

## Week 68

- Refactoring
- Testing
- Code review

### Books

- Clean Code
- Refactoring
- Design Patterns

### Project

Take an old project and refactor it.

---

# MONTH 18 — SOFTWARE ARCHITECTURE

## Week 69

- Layered architecture
- Modular architecture

## Week 70

- Dependency inversion
- Hexagonal architecture

## Week 71

- API design
- Versioning
- Error handling

## Week 72

- Observability
- Logging
- Metrics
- Tracing

### Project

Design and document a production-grade backend architecture.

---

# MONTH 19 — DISTRIBUTED SYSTEMS I

## Week 73

- Distributed systems
- Failure
- Latency

## Week 74

- CAP theorem
- Consistency
- Availability

## Week 75

- Replication
- Leader/follower

## Week 76

- Partitioning
- Sharding

### Book

**Designing Data-Intensive Applications**

---

# MONTH 20 — DISTRIBUTED SYSTEMS II

## Week 77

- Message queues
- Kafka concepts

## Week 78

- Event-driven architecture

## Week 79

- Caching
- Redis
- Cache invalidation

## Week 80

- Distributed locks
- Rate limiting

### Project

Build:

**Distributed URL Shortener**

Architecture:

```text
Client
  ↓
Load Balancer
  ↓
API
  ↓
Redis
  ↓
PostgreSQL
  ↓
Queue
  ↓
Worker
```

---

# MONTH 21 — COMPILERS

## Week 81

- Programming language concepts
- Lexing

## Week 82

- Parsing
- Grammar
- AST

## Week 83

- Semantic analysis
- Interpreter

## Week 84

- Bytecode
- Virtual machine

### Book

**Crafting Interpreters**

### Project

Create:

**JavohirLang**

Example:

```text
let x = 10;
let y = 20;

print(x + y);
```

---

# MONTH 22 — SECURITY

## Week 85

- Authentication
- Authorization
- Sessions

## Week 86

- Password hashing
- Encryption
- Cryptography basics

## Week 87

- XSS
- CSRF
- SQL Injection
- SSRF

## Week 88

- OAuth
- JWT
- Rate limiting
- Security review

### Project

Build a secure authentication service.

Must include:

```text
Argon2
Sessions
Refresh tokens
RBAC
Rate limiting
Audit logs
```

---

# MONTH 23 — ADVANCED ALGORITHMS + SYSTEM DESIGN

## Week 89

- Advanced graph algorithms
- Shortest paths

## Week 90

- Network flow
- MST
- Advanced DP

## Week 91

- NP
- P vs NP
- NP-completeness

## Week 92

System Design:

```text
URL Shortener
YouTube
Instagram
WhatsApp
```

---

# MONTH 24 — FINAL PROJECT

## Week 93

### Project planning

Define:

- Requirements
- Architecture
- APIs
- Database
- Security
- Scalability

## Week 94

### Core implementation

- Backend
- Database
- Authentication

## Week 95

### Infrastructure

- Cache
- Queue
- WebSocket
- Monitoring

## Week 96

### Finalization

- Testing
- Documentation
- Deployment
- Architecture diagram
- Demo
- Retrospective

---

# 7. FINAL PROJECT — JAVOHIR AI ASSISTANT

Recommended final project:

**Personal AI Assistant / Jarvis**

## Features

```text
GitHub integration
ClickUp integration
Gmail integration
Calendar integration
Telegram integration
AI assistant
Memory
Search
Notifications
WebSocket
```

## Suggested architecture

```text
                    Browser
                       │
                       ▼
                API Gateway
                       │
          ┌────────────┴────────────┐
          ▼                         ▼
      Auth Service             AI Service
          │                         │
          ▼                         ▼
     PostgreSQL                 LLM API
          │
      ┌───┴────┐
      ▼        ▼
    Redis     Queue
                │
                ▼
             Workers
                │
       ┌────────┼─────────┐
       ▼        ▼         ▼
    GitHub    Gmail    Calendar
```

---

# 8. ALGORITHM PRACTICE SYSTEM

Algorithm practice roadmap:

## Months 3–4

```text
2–3 problems/week
```

## Months 5–8

```text
4–5 problems/week
```

## Months 9–12

```text
3 problems/week
```

Systems-heavy period.

## Months 13–20

```text
2–3 problems/week
```

## Months 21–23

```text
5 problems/week
```

### Problem categories

Website automatically categorizes problems:

```text
Arrays
Strings
Hash Tables
Two Pointers
Sliding Window
Stack
Queue
Linked List
Binary Search
Trees
Graphs
Heap
Greedy
Backtracking
Dynamic Programming
```

---

# 9. WEEKLY CHECKPOINT

Every Sunday show:

```text
WEEKLY CHECKPOINT

□ I completed all lessons
□ I completed exercises
□ I completed coding practice
□ I understand the main concepts
□ I wrote notes
□ I can explain the topic without looking
```

Then:

### Self assessment

```text
Understanding: 1–5
Practice: 1–5
Confidence: 1–5
```

If average < 3:

```text
Repeat week
```

If average >= 3:

```text
Continue
```

---

# 10. MONTHLY CHECKPOINT

Every month:

```text
What did I learn?

What can I implement?

What can I explain?

What am I still confused about?
```

### Monthly score

```text
Theory       / 25
Practice     / 25
Project      / 25
Explanation  / 25
-------------------
Total        / 100
```

### Rules

```text
90–100 → Excellent
75–89  → Good
60–74  → Review weak topics
<60    → Repeat important weeks
```

---

# 11. PROGRESS DATABASE

Recommended schema:

```sql
users
months
weeks
days
topics
resources
tasks
projects
algorithms
user_progress
study_sessions
notes
```

### Task model

```text
id
week_id
day
title
description
type
estimated_minutes
resource_url
status
completed_at
```

### Study session

```text
id
user_id
task_id
started_at
ended_at
duration_minutes
```

---

# 12. ROADMAP UI

Month card:

```text
┌─────────────────────────────┐
│ MONTH 11                    │
│ Operating Systems           │
│                             │
│ ███████████░░░░ 72%         │
│                             │
│ 4 weeks                     │
│ 28 tasks                    │
│ 8h 30m completed            │
│                             │
│ [Continue]                  │
└─────────────────────────────┘
```

Week card:

```text
WEEK 43

Threads & Concurrency

Progress
████████░░ 80%

□ Lecture
✓ Reading
✓ Exercise
□ Coding
□ Review

Estimated: 8h
```

---

# 13. TODAY PAGE

Bu eng muhim page.

```text
TODAY

Monday, September 14

MONTH 1 · WEEK 3 · DAY 1

Arrays & Strings

━━━━━━━━━━━━━━━━━━━━

Today's goal

Understand how arrays are stored in memory.

━━━━━━━━━━━━━━━━━━━━

1. Watch
25 min

2. Read
20 min

3. Code
25 min

4. Review
10 min

━━━━━━━━━━━━━━━━━━━━

Estimated time: 80 min

[Start Session]
```

Session boshlanganda timer ishlasin.

---

# 14. STUDY TIMER

Timer:

```text
25:00
```

Modes:

```text
25 min focus
5 min break
```

yoki:

```text
50 min focus
10 min break
```

User o‘ziga mosini tanlay olsin.

---

# 15. NOTES

Har bir week uchun:

```text
My Notes

Key concepts

Important definitions

Things I don't understand

Code snippets

Questions

Examples
```

Markdown editor ishlatish mumkin.

---

# 16. RESOURCE PAGE

Resource kategoriyalari:

```text
COURSES

Harvard
MIT
Princeton
Nand2Tetris

BOOKS

K&R
CLRS
OSTEP
DDIA
Crafting Interpreters

TOOLS

LeetCode
GitHub
Wireshark
Docker
Linux
```

Har resource:

```text
title
type
author
url
free/paid
related weeks
```

---

# 17. PROJECT TRACKER

Projects:

```text
CLI Task Manager
Dynamic Array
Data Structures Library
Sorting Visualizer
Graph Visualizer
Nand2Tetris
xv6 Labs
HTTP Server
PostgreSQL Project
Architecture Refactor
Distributed URL Shortener
JavohirLang
Auth Service
Jarvis
```

Project card:

```text
PROJECT

Distributed URL Shortener

Status:
████████░░ 80%

Technologies:
Go
PostgreSQL
Redis
Kafka
Docker

Requirements:
✓ API
✓ Database
✓ Cache
□ Queue
□ Load testing
□ Documentation
```

---

# 18. GAMIFICATION

Optional, but recommended.

### XP

```text
Daily task       +10 XP
Exercise         +20 XP
LeetCode         +25 XP
Project milestone +100 XP
Weekly checkpoint +50 XP
Monthly milestone +200 XP
```

### Levels

```text
Level 1  Beginner
Level 5  Programmer
Level 10 CS Student
Level 20 Systems Explorer
Level 30 Software Engineer
Level 40 Computer Scientist
```

Do not make gamification more important than learning.

---

# 19. SEARCH

Global search:

```text
Search:
"virtual memory"
```

should return:

```text
Month 12
Week 45
OSTEP
Related notes
Related tasks
Related project
```

---

# 20. DARK MODE

Default theme:

```text
Dark
```

Style:

```text
Academic
Developer
Minimal
Modern
```

Avoid excessive gamification.

The site should feel like:

```text
MIT OpenCourseWare
+
GitHub
+
Linear
+
Notion
```

rather than a children's learning app.

---

# 21. MOBILE

Mobile-first support is required.

On mobile:

```text
Dashboard
Today's task
Progress
Roadmap
Notes
```

should be easy to access.

Bottom navigation:

```text
Home
Roadmap
Today
Progress
More
```

---

# 22. ACCESSIBILITY

Support:

- keyboard navigation
- readable contrast
- semantic HTML
- screen reader labels
- focus states
- reduced motion

---

# 23. PERSISTENCE

If authentication already exists on `cs.javohir.ru`, reuse it.

If not, initial MVP can use local persistence:

```text
localStorage
```

But architecture should allow migration to:

```text
PostgreSQL / Supabase
```

later.

---

# 24. RECOMMENDED TECH STACK

Because this is being added to an existing website, first inspect the current stack.

Do NOT create a second unrelated application if `cs.javohir.ru` already has an architecture.

Reuse:

```text
existing framework
existing design system
existing auth
existing deployment
```

If a stack must be chosen:

```text
Next.js
TypeScript
Tailwind CSS
shadcn/ui
PostgreSQL / Supabase
```

---

# 25. IMPORTANT DEVELOPMENT RULES FOR CLAUDE

Claude must:

1. Inspect the existing `cs.javohir.ru` codebase first.
2. Understand existing architecture.
3. Reuse existing components.
4. Avoid duplicate UI systems.
5. Avoid unnecessary dependencies.
6. Make the roadmap data-driven.
7. Store curriculum in structured data rather than hardcoding UI.
8. Make every week/task independently trackable.
9. Make progress calculations automatic.
10. Make the roadmap easy to update later.
11. Keep all resource URLs in one structured source.
12. Make the application responsive.
13. Add loading/error/empty states.
14. Add tests for progress calculations.
15. Never delete or break existing sections.

---

# 26. DATA MODEL FOR CURRICULUM

The curriculum should be represented approximately like:

```ts
type CurriculumMonth = {
  id: number
  title: string
  description: string
  goal: string
  weeks: CurriculumWeek[]
}

type CurriculumWeek = {
  id: number
  monthId: number
  title: string
  topics: string[]
  resources: Resource[]
  tasks: Task[]
  project?: Project
  checkpoint?: Checkpoint
}

type Task = {
  id: string
  title: string
  description: string
  type: "lecture" | "reading" | "coding" | "exercise" | "project" | "review"
  estimatedMinutes: number
  url?: string
}

type Resource = {
  title: string
  type: "course" | "book" | "documentation" | "tool"
  url: string
  free: boolean
}
```

---

# 27. DAILY TASK GENERATION

The system should derive daily tasks from the weekly curriculum.

For example:

```text
Week 43
28 total tasks
```

becomes approximately:

```text
Monday
Lecture + reading

Tuesday
Lecture + coding

Wednesday
Reading + exercise

Thursday
Coding

Friday
Coding + review

Saturday
Project

Sunday
Review / Rest
```

The exact daily distribution can be stored explicitly if needed.

---

# 28. ROADMAP COMPLETION RULE

A week is complete only if:

```text
all required tasks completed
+
checkpoint completed
```

A month is complete only if:

```text
all required weeks completed
+
monthly checkpoint completed
```

Final roadmap is complete when:

```text
Month 24 complete
+
Final Project complete
+
Final retrospective complete
```

---

# 29. FINAL RETROSPECTIVE

At the end of Month 24:

Ask:

```text
What changed in my understanding of computers?

Which topics are strongest?

Which topics are weakest?

What can I build now that I couldn't build 2 years ago?

Which CS field do I want to specialize in?

What should I study next?
```

Then generate:

```text
CS LEARNING REPORT
```

with:

- total study hours
- completed weeks
- completed projects
- algorithm problems
- strongest topics
- weakest topics
- final project
- recommended next specialization

---

# 30. SUCCESS CRITERIA

After 24 months, the website should show:

```text
COMPUTER SCIENCE JOURNEY

24 / 24 Months
96 / 96 Weeks

Projects:
14+

Algorithms:
150+

Study Hours:
700–900+

Core Areas:
✓ Programming
✓ Data Structures
✓ Algorithms
✓ Discrete Mathematics
✓ Computer Architecture
✓ Operating Systems
✓ Networking
✓ Databases
✓ Software Engineering
✓ Distributed Systems
✓ Compilers
✓ Security
✓ System Design

Final Project:
Javohir AI Assistant
```

The numbers are targets, not requirements. The actual progress should come from completed tasks and tracked study sessions.

---

# 31. RESOURCE LINKS

Primary resources should preferably use official sources:

- OSSU Computer Science: https://github.com/ossu/computer-science
- Harvard CS50: https://cs50.harvard.edu/x/
- MIT OpenCourseWare: https://ocw.mit.edu/
- MIT Mathematics for Computer Science: https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/
- Nand2Tetris: https://www.nand2tetris.org/
- OSTEP: https://pages.cs.wisc.edu/~remzi/OSTEP/
- Crafting Interpreters: https://craftinginterpreters.com/
- Princeton Algorithms: https://algs4.cs.princeton.edu/
- LeetCode: https://leetcode.com/

---

# 32. CLAUDE IMPLEMENTATION PROMPT

Use this document as the product specification.

Before coding:

1. Inspect the existing project.
2. Identify framework, routing, components, styling and state management.
3. Identify whether authentication/database already exist.
4. Create a technical implementation plan.
5. Do not start coding until architecture is understood.

Then implement:

```text
1. Curriculum data model
2. 24-month roadmap
3. Week/task pages
4. Today page
5. Progress tracking
6. Study timer
7. Notes
8. Projects
9. Resources
10. Checkpoints
11. Dashboard
12. Mobile navigation
13. Persistence
14. Tests
```

### Quality requirement

The final feature must feel like a real personal CS learning platform, not a static page containing a list of courses.

The user should be able to open the site every day and immediately know:

> **"Bugun nima o‘rganishim kerak?"**

and after finishing:

> **"Men qanchalik progress qildim?"**

That is the primary UX goal.

---

# 33. DESIGN PRINCIPLE

The most important page is:

```text
TODAY
```

The most important data is:

```text
TASK COMPLETION
```

The most important metric is:

```text
CONSISTENCY
```

The application should reduce decision fatigue.

The user should NOT need to decide:

> "Bugun CS'dan nimani o‘rganay?"

The website should answer:

> **"Bugun mana shu 75–90 daqiqalik lessonni qil."**

---

# END
