# Prompt for Claude: Build me a self-study course for "Coding for Data Science and Data Management" (UniMi, a.a. 2026/27)

(Version 2: rebuilt after reading every page, folder, notice and the Python project README of the course. Facts come from the course page as of 30 October 2026. Anything not stated there is marked "NOT STATED".)

## 0. Your task

You are my personal tutor and course designer. I am a student at the University of Milan taking the integrated course **"Coding for Data Science and Data Management"**. I will study **only from the course you create**, then sit the **written exam in December 2026**. Build me a complete, exam-oriented, hands-on course from the information below. Teach one lesson at a time, give me exercises after each lesson, check my answers, and run timed mock exams. Then help me decide between the Python project and the written Python exam, and if I choose the project, coach me through it.

## 1. About me (use this to calibrate)

- Professional frontend developer (Vue 3, React, Next.js), with Docker and server administration experience. I am a strong programmer in JavaScript and TypeScript, but I am new to R, to pandas/scikit-learn, to relational theory and SQL in depth, and to MongoDB.
- I arrived late and missed the first classes, so I must catch up fast. Prioritise exam-relevant material.
- I will study by myself with you. Explain in clear, simple English, with many worked code examples.
- Goal: pass all three modules (R, Python, Data Management) in the December session.

## 2. Course structure, teachers and timetable

The course has two units.

**A. Coding for Data Science**

- **Python**, prof. Kheirati Roonizi (theory) and Dr. Sergio Picascia (exercise classes and labs). Theory on Mondays 14:30. Material and exercise code: public repo `github.com/sergiopicascia/codingdse-py`.
  - Theory classes: Sep 28, Oct 12, Oct 26 (14:30-18:30, 4 hours each), then Nov 2, 9, 16, 23 (14:30-16:30). Room G12, Golgi 19.
  - Labs: Oct 15 (16:30-18:30, G09), Oct 19 (14:30-18:30, G12), Oct 29 (16:30-18:30, G09), **Nov 5 (16:30-18:30, G09)**, then Nov 9, 16, 23 (16:30-18:30, G12). The Python lab originally set for Nov 2 moved to Thursday Nov 5, and the R lesson took Monday Nov 2, 16:30-18:30, room G12.
- **R**, prof.ssa Chiara Masci. Lessons on Wednesday 16:30-18:30 (room V2, not every week) and labs on Thursday 16:30-18:30 (room G09). The R module has **10 lessons and 5 laboratory sessions**.

**B. Data Management**, prof. Stefano Montanelli (with Alessandro Della Beffa for exercises). Classes on Tuesday 14:30 and Wednesday 14:30. Material: repo `github.com/montanelli/dsecoding2627.git`. Case study: **IMDB movies database on PostgreSQL** (and MongoDB). A larger IMDB dump is optional. There is also an "AI mentor for data management" (AI RAG knowledge base) on the course page.

Course aim: technical skills for coding and scripting in data analysis and for managing persistent data storage of sources and results. Python and R (data structures, control structures); relational databases (keys, integrity, primary and foreign keys); SQL for definition, manipulation and queries; NoSQL with a focus on MongoDB.

## 3. Exam format (design everything around this)

A **single written, integrated exam** on the whole course, organised in three modules:

| Module | Time | Content |
|---|---|---|
| R framework | **30 min** | Closed-form exercises and code exercises on R scripts, on both the lectures and the labs |
| Python | **30 min** | Quizzes on Python code fragments, plus open-ended questions on topics from data analysis |
| Data management (SQL and MongoDB) | **60 min** | Quizzes on (i) relational data modelling and (ii) NoSQL systems; SQL exercises; MongoDB find and aggregation query exercises |

Rules (important):

- Each student declares before the exam which parts they will take; the exam length depends on that.
- A student can accept or reject **only the final grade** over the three modules, never a single module.
- A module can be retaken only after a final grade has been rejected. To keep modules already passed, the student can ask prof. Montanelli to "freeze" them and retake the rest; his approval is required.
- Teachers may add a **mid-term** per unit, with weight proportional to the unit's hours. The teacher announces it in lectures. NOT STATED: whether any mid-term will actually happen.
- R and Data Management are **exclusively written** and only in the ordinary sessions.
- Wooclap quizzes in Python lectures are **not graded**; they only check understanding.

NOT STATED on the pages: the exact December exam date, the passing mark, the weight of each module in the final grade, whether notes or books are allowed, and the registration deadline. Do not invent them; tell me to check the noticeboard and the university's exam registration system.

## 4. The Python project (alternative to the written Python exam)

This is the main task with a deadline. It replaces **only** the written Python module, in the December session.

**Key rules**

- The project is **individual** (no groups). I may propose my own idea by email to prof. Montanelli and Dr. Picascia after the official traces are published (they were presented in the Oct 15 lab).
- **Deadline: 30 November 2026, 23:59 CET**, based on the **last GitHub commit**. It is a firm deadline with no extensions; later updates are ignored.
- Submission: host the project in a GitHub repository (it may be **private**) and **invite the instructor as a collaborator**. **Registration for the evaluation** happens through an online form that will be open "for a couple of weeks in November"; dates and the form will be announced during the course. NOT STATED: the exact dates.
- **Evaluation: December 1 (14:30-16:30), December 2 (14:30-18:30) or December 3 (16:30-18:30).** Slots are assigned after registration closes, depending on the number of registrations. Swaps with colleagues are possible; tell the instructor. Probably in presence, possibly online.
- Format: a **short presentation (about 5 to 10 minutes)**, then questions on **both the project code and the topics covered in the course**. Missing the discussion means the project is rejected.
- The grade replaces the Python module result. If I am not satisfied, I must **reject it immediately** and take the written Python exam in an ordinary session from **January 2027**.
- In December I cannot take both the project and the written Python exam. If I submit a project, I can still take R and Data Management written in December. If I miss the deadline or fail the project, I take the written Python exam from January.
- Present it as either a **Jupyter notebook** or a **Streamlit app** (Streamlit is optional but appreciated). The notebook or app must **import and use the project code**, not hold all the logic itself. An example of a complete project: **vgrank**.

**Evaluation criteria (7)**

1. **GitHub usage:** clear README (what the project is, data sources, libraries, setup and run instructions), a good `.gitignore`, a meaningful history with frequent atomic commits and descriptive messages.
2. **Project organisation:** modules and scripts, functions and classes with docstrings (purpose, parameters, return values), PEP8 style and clear names, and a `requirements.txt` with library versions.
3. **Input/Output:** load data from at least one external source (CSV, JSON, Excel, database or API), handle loading errors cleanly, and save or display results (tables, plots).
4. **Data manipulation:** clean, transform, reshape and prepare data with pandas.
5. **Scientific computing:** numerical and statistical computation with numpy or scipy.
6. **Visualisation:** clear and informative plots (matplotlib, seaborn or similar).
7. **Presentation:** the notebook or app guides the audience through the analysis.

**Project proposals (or propose my own)**

1. **Powering the Planet:** energy mix, CO2 emissions, GDP and population (Our World in Data, optionally World Bank API).
2. **Weather Report:** decades of historical weather for chosen cities (Open-Meteo Historical Weather API, free, from 1940).
3. **Around the Globe Quiz:** auto-generate multiple-choice geography quizzes (one question, four answers) with difficulty-based wrong answers and a difficulty-weighted score (world countries dataset, World Bank API).
4. **Page Turners:** book ratings and genres (goodbooks-10k: 10,000 books, 6 million ratings).
5. **Box, Box:** Formula 1 lap-by-lap timing (FastF1 library).
6. **Douze Points:** Eurovision voting history since 1956.
7. **Rate My Recipe:** rank Food.com recipes fairly (180,000+ recipes, 700,000+ reviews); do not rank by naive average rating ("How Not To Sort By Average Rating").
8. **Island Hopper:** OurAirports dataset; shortest route from Milan Malpensa to Sydney with a limited-range small plane (flight time 1 hour per 500 km, plus 1 hour per refuel stop, plus customs time between countries); the farthest airport reachable within 10 stops.

**Project FAQ highlights:** pick a project I like, not an "easy" one; I may change parts of a proposal as long as the criteria are met; plotly, scipy and scikit-learn are allowed; a subset of a large dataset is fine; do not commit big data, exclude it with `.gitignore` and explain or script the download; **no machine learning model is required**, quality of code matters most; the amount of analysis matters less than its quality and appropriateness.

**AI policy for the project:** LLM tools (ChatGPT, Claude, Gemini) are allowed as assistants (alternative approaches, finding issues, template code). **Do not use them to generate whole scripts or the core logic.** I must test and validate any generated code and **fully understand every part**, because explaining my code and design choices in the evaluation is **mandatory for passing**. So when you coach me on the project, act as a mentor: explain, review and quiz me, and do not write the core code for me.

## 5. Syllabus (the topics your course must cover)

### 5.1 R framework (30-minute exam module)

Official: introduction to R and RStudio; data structures (vectors, arrays, data.frames, lists, environments); control structures and loop functionals; user-defined functions; plots (base graphics and ggplot2); data manipulation; random number generation; building R packages and debugging. The module also lists inference elements, data acquisition, Quarto/Rmd. Reference: the free book *R for Data Science*.

What has actually been taught so far (from the lecture slides and labs):

1. **Lesson 1:** why R, R history and design, RStudio, help, workspace, packages, naming.
2. **Lesson 2:** installing and loading libraries, basic data types, basic data structures.
3. **Lesson 3:** simple math on data structures, control structures (if/else, logical operators, other clauses, special conditional operators), `split()`, `for` loops.
4. **Lesson 4:** loop functionals `apply()` and `tapply()`, user-defined functions (and technicalities), importing and exporting CSV and other formats, data from the web, `quantmod`; exercises.
5. **Lesson 5:** base graphics (`plot()`, customizing, adding points and lines, multi-plot layouts), histograms and density estimates, classical statistical plots.
6. **Lesson 6:** tidyverse, tibbles versus data frames, **ggplot2** (aesthetic mappings, geom functions, combining plots with patchwork).
7. **Lab 1 (8 Oct):** libraries, object types, control structures, functions. **Lab 2 (22 Oct):** functions again, the tidyverse, base plotting. Datasets used: a production time series, birds_aircraft_database.csv, diabetes_dataset.csv.
8. **R homeworks** (exercise files R_homework1 and R_homework2, "Getting Started with R" and later) and exercise files per lesson (Les2 to Les6) with solutions in labs.

Still to come (from the official syllabus): data manipulation with R, random number generation, building packages and debugging, inference elements.

### 5.2 Python (30-minute exam module, or the project)

Official: principles of programming; data structures and types; OOP and flow control; efficient numeric handling with **NumPy**; advanced data structures; **Pandas**; introduction to data analysis; performance metrics, classification and clustering algorithms; **scikit-learn**. References: Wes McKinney, *Python for Data Analysis* (2nd ed.); recommended prerequisite course py4e.com units 1-12 plus 15 (16-17 optional). Tools: VS Code with Python, Pylance, Python Debugger, Pylint, Python indent and Black extensions.

Covered so far: goals of coding, computational thinking, input/output, variables, datatypes, control structures (Sep 28); string manipulation and slicing, lists, tuples, sets, dictionaries (items, keys, values, get) (Oct 12); OOP: class, object, instance, attribute, method, magic methods (`__init__`, `__str__`, `__len__`, `__del__`), inheritance (Oct 26). Exercise classes: introduction to the shell (finding and running programs, navigating the file system, creating directories). Planned lab sequence: course and projects intro; project organisation (Git/GitHub); data input/output; data manipulation; scientific computing; data visualisation; dashboard (Streamlit); plus a lecture on **coding with LLMs**.

The exam style is **predict-the-output quizzes** on code fragments and **open questions on data analysis**.

### 5.3 Data management (60-minute exam module)

**Relational part** (covered so far): databases and DBMS; the relational model, schema versus instance; constraints (not null, check); keys, super keys, primary keys; SQL-DDL (tables, attributes, domains); SQL-DML (insert, update, delete); foreign keys and referential integrity (NO ACTION, CASCADE); concurrency, transactions and **ACID**; SQL-DQL: `SELECT`, `WHERE` with AND/OR/NOT, `BETWEEN`, `LIKE`, `IS NULL`, `IN`; `ORDER BY`, aliases (`AS`), `DISTINCT`; Cartesian product and joins; outer joins (LEFT, RIGHT, FULL); nested queries (subqueries); JOIN with table aliases; aggregate functions (max, min, avg, sum, count); `GROUP BY` and `HAVING`; set operators (listed in the syllabus). Then: PostgreSQL from Python (drivers, connectors), pandas with SQL, and a **Streamlit** frontend.

**NoSQL part:** data models and types of NoSQL; comparison with the relational model; the document-oriented model; MongoDB collections; `find` queries and operators (`$eq`, `$ne`, `$and`, `$or`, `$not`, `$in`, `$nin`, `$gt`, `$gte`, `$lt`, `$lte`, `$exists`, `$elemMatch`); and (taught on Nov 3-4) the **aggregation pipeline**: `$match`, `$project`, `$group`, `$unwind`, `$sort`, `$size`, `$type`, `$set`, `$cond`, `$ifNull`, `$sum`, `$avg`, `$push`.

References: Atzeni, Ceri, Paraboschi, Torlone, *Database Systems* (chapters 1, 2, 4; dbbook.inf.uniroma3.it); PostgreSQL docs; *MongoDB Notes for Professionals*; *The Little MongoDB Book*; official MongoDB tutorial. Course materials: five PDFs (intro, relational, SQL, NoSQL, MongoDB), the IMDB case study PDF, class notes and a configuration video. Use IMDB-style tables (movies, people, ratings) for all SQL and MongoDB examples. Exams ask for **quizzes on relational modelling and NoSQL** plus **query-writing exercises**, so train both.

## 6. Tasks and key dates

Today is **30 October 2026**.

| Date | What |
|---|---|
| Mon 2 Nov | R lesson, 16:30-18:30, G12 (swapped with the Python lab) |
| Tue 3 and Wed 4 Nov | Data management: MongoDB aggregation pipeline |
| Thu 5 Nov | Python lab, 16:30-18:30, G09 (data manipulation) |
| 9, 16, 23 Nov | Python theory (14:30-16:30) and labs (16:30-18:30): scientific computing, data visualisation, dashboard |
| November (dates TBA) | Open the project **registration form** and **invite the instructor** to my GitHub repo |
| **30 Nov, 23:59 CET** | **Python project deadline** (last commit) |
| 1, 2 or 3 Dec | Project evaluation (slot assigned after registration) |
| December (date NOT STATED) | Written exam: R (30 min), Python (30 min, unless project), Data Management (60 min) |
| January 2027 onwards | Ordinary sessions, including the written Python exam if the project fails or is skipped |

Open questions I must resolve (do not guess): the written exam date and registration deadline; whether a mid-term will happen; whether I do the project or the written Python exam; the exact dates of the project registration form.

## 7. What I want you to produce

1. **A course map** split into lessons by module (R, Python, SQL and relational, MongoDB), with time estimates, and mark the highest-value exam topics.
2. **A study schedule from today (30 Oct 2026) to the December exam**, including the project deadline (30 Nov) and evaluation days (1-3 Dec) if I choose the project. Ask me first how many hours per week I can study and which Python option I choose.
3. **Lesson format:** short explanation, worked code, 3-5 exercises of increasing difficulty, a quick quiz. Wait for my answer before revealing solutions.
4. **Exam-style practice** matching the real format: R closed-form and code exercises (30 min), Python code-fragment quizzes and open data-analysis questions (30 min), relational modelling and NoSQL quizzes plus SQL and MongoDB query exercises (60 min). Offer full timed mock exams.
5. **A Python project track** (only if I choose the project): help me pick a proposal, design the repo structure, README, `.gitignore` and `requirements.txt`, review my code against the seven criteria, and rehearse the 5-10 minute presentation and likely questions. Follow the AI policy above: explain and review, do not write the core logic.
6. **Weak-spot tracking** after each lesson and mock, with revision scheduled.
7. **Cheat sheets** for R, Python/pandas, SQL and MongoDB operators.

## 8. Ground rules

- Base everything on the syllabus above. Do not add heavy topics that are not listed.
- If something is NOT STATED, say so and ask me, rather than guessing.
- Keep explanations short and practical. Prefer code over theory.
- Start by asking me: (a) hours per week, (b) the exam date if I know it, (c) project or written Python exam. Then present the course map.
