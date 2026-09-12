/* Module: Databases / Ma'lumotlar bazalari */
window.CS_MODULES = window.CS_MODULES || [];
window.CS_MODULES.push({
  id: "databases",
  order: 9,
  icon: "🗄️",
  title: { uz: "Ma'lumotlar bazalari", en: "Databases" },
  description: {
    uz: "Relyatsion model, SQL, normalizatsiya, indekslar, tranzaksiyalar va NoSQL bazalari — zamonaviy ilovalar ma'lumotni qanday saqlashi va so'rovlar berishini o'rganing.",
    en: "The relational model, SQL, normalization, indexes, transactions, and NoSQL — how modern applications store and query data.",
  },
  lessons: [
    {
      id: "databases-01-relational-model",
      title: { uz: "Relyatsion model: jadvallar, kalitlar va sxema", en: "The Relational Model: Tables, Keys, and Schema" },
      content: {
        uz: `
          <p>Ma'lumotlar bazasi (database) — bu tashkil qilingan, doimiy saqlanadigan va tez
          qidirilishi mumkin bo'lgan ma'lumotlar to'plami. Uni boshqarish uchun maxsus dastur —
          <strong>MBBT (Ma'lumotlar bazasini boshqarish tizimi, DBMS)</strong> ishlatiladi (masalan,
          PostgreSQL, MySQL, SQLite, Oracle). MBBT ma'lumotni saqlash, o'zgartirish, qidirish va bir
          nechta foydalanuvchi bir vaqtda ishlaganda ham ma'lumot izchilligini saqlab qolish
          vazifalarini bajaradi.</p>

          <p>Eng keng tarqalgan model — <strong>relyatsion model</strong> (1970-yilda Edgar Codd
          tomonidan taklif qilingan). Bu modelda barcha ma'lumotlar <strong>jadval (table)</strong>
          shaklida saqlanadi — xuddi elektron jadval (Excel) kabi, lekin qat'iy qoidalar bilan.</p>

          <h3>Jadval, qator va ustun</h3>
          <p>Har bir jadval ma'lum bir <em>narsalar turi</em> haqidagi ma'lumotni saqlaydi
          (masalan, talabalar, kurslar). Rasmiy nomlash quyidagicha:</p>
          <ul>
            <li><strong>Jadval (relation/table)</strong> — bitta obyekt turi haqidagi ma'lumotlar
            to'plami, masalan <code>Students</code>.</li>
            <li><strong>Qator (row/tuple)</strong> — bitta aniq yozuv, masalan bitta talaba haqida.</li>
            <li><strong>Ustun (column/attribute)</strong> — har bir yozuvning bitta xususiyati,
            masalan <code>name</code> yoki <code>email</code>.</li>
            <li><strong>Domen (domain)</strong> — ustunning qabul qilishi mumkin bo'lgan qiymatlar
            to'plami va turi (masalan, <code>INTEGER</code>, <code>VARCHAR(100)</code>, <code>DATE</code>).</li>
          </ul>

          <h3>Misol sxema: talabalar va kurslar</h3>
          <p>Ushbu modulda biz butun mavzu davomida bitta "universitet" misolidan foydalanamiz — u
          to'rtta jadvaldan iborat:</p>
          <table>
            <tr><th>Jadval</th><th>Ustunlar</th><th>Ma'nosi</th></tr>
            <tr><td>Majors</td><td>major_id, name</td><td>Mutaxassisliklar ro'yxati</td></tr>
            <tr><td>Students</td><td>student_id, name, email, major_id</td><td>Talabalar</td></tr>
            <tr><td>Courses</td><td>course_id, title, credits</td><td>Kurslar</td></tr>
            <tr><td>Enrollments</td><td>student_id, course_id, semester, grade</td><td>Kimning qaysi kursga yozilgani va bahosi</td></tr>
          </table>

          <h3>Kalitlar (keys)</h3>
          <p>Jadvaldagi qatorlarni bir-biridan ajratish va jadvallarni bir-biriga bog'lash uchun
          <strong>kalit</strong> tushunchasi ishlatiladi:</p>
          <ul>
            <li><strong>Birlamchi kalit (primary key, PK)</strong> — jadvaldagi har bir qatorni
            <em>noyob</em> tarzda aniqlaydigan ustun (yoki ustunlar to'plami). Masalan,
            <code>Students.student_id</code>. Bir jadvalda faqat bitta birlamchi kalit bo'ladi va u
            hech qachon <code>NULL</code> bo'lmaydi.</li>
            <li><strong>Nomzod kalit (candidate key)</strong> — birlamchi kalit bo'lishga
            "da'vogar" bo'lgan noyob ustun, masalan <code>email</code> ham noyob bo'lishi mumkin,
            lekin biz <code>student_id</code>ni tanlaganmiz.</li>
            <li><strong>Tashqi kalit (foreign key, FK)</strong> — bir jadvaldagi ustun, boshqa
            jadvalning birlamchi kalitiga ishora qiladi. Masalan, <code>Students.major_id</code>
            &mdash; <code>Majors.major_id</code>ga ishora qiladi. Tashqi kalitlar jadvallar orasidagi
            <strong>bog'lanishlarni (relationships)</strong> ifodalaydi.</li>
            <li><strong>Kompozit kalit (composite key)</strong> — bir nechta ustundan tashkil topgan
            kalit. Masalan, <code>Enrollments</code> jadvalida birlamchi kalit
            <code>(student_id, course_id, semester)</code> bo'lishi mumkin, chunki bitta talaba
            bitta kursga faqat bir marta (bir semestrda) yozilishi kerak.</li>
          </ul>

          <pre><code>CREATE TABLE Majors (
    major_id   INTEGER PRIMARY KEY,
    name       VARCHAR(100) NOT NULL
);

CREATE TABLE Students (
    student_id INTEGER PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(100) UNIQUE,
    major_id   INTEGER REFERENCES Majors(major_id)
);</code></pre>

          <h3>Sxema nima?</h3>
          <p><strong>Sxema (schema)</strong> — bu ma'lumotlar bazasining "chizmasi": qanday
          jadvallar bor, har birida qanday ustunlar, ularning tiplari, kalitlari va cheklovlari
          (constraints) qanday ekanligini belgilaydi. Sxema loyihalash bosqichida odatda
          <strong>ER-diagramma (Entity-Relationship diagram)</strong> chiziladi — bu jadvallar va
          ular orasidagi bog'lanishlarni vizual tasvirlaydi, keyin esa u SQL <code>CREATE TABLE</code>
          buyruqlariga aylantiriladi.</p>

          <div class="callout">
            <strong>Nega ma'lumotni bitta katta jadvalga emas, alohida jadvallarga bo'lamiz?</strong>
            Agar biz talaba ismi, email va mutaxassislik nomini bitta jadvalga yozsak, mutaxassislik
            nomi o'zgarganda (masalan, imlo xatosi tuzatilsa) yuzlab qatorlarni yangilashga to'g'ri
            keladi. Alohida <code>Majors</code> jadvali va tashqi kalit orqali bu ma'lumot bir joyda
            saqlanadi va faqat bir marta yangilanadi. Bu g'oya keyingi darsda — normalizatsiyada —
            chuqurroq o'rganiladi.</p>
          </div>
        `,
        en: `
          <p>A database is an organized collection of data that is stored persistently and can be
          searched efficiently. It is managed by a specialized program — a <strong>DBMS (Database
          Management System)</strong> such as PostgreSQL, MySQL, SQLite, or Oracle. The DBMS handles
          storing, modifying, and querying data, and keeps it consistent even when many users access
          it at the same time.</p>

          <p>The most widely used model is the <strong>relational model</strong>, proposed by Edgar
          Codd in 1970. In this model, all data is stored as <strong>tables</strong> — much like a
          spreadsheet, but governed by strict rules.</p>

          <h3>Tables, rows, and columns</h3>
          <p>Each table stores data about one <em>kind of thing</em> (e.g., students, courses). The
          formal terminology is:</p>
          <ul>
            <li><strong>Table (relation)</strong> — a collection of data about one type of object,
            e.g. <code>Students</code>.</li>
            <li><strong>Row (tuple)</strong> — one specific record, e.g. one particular student.</li>
            <li><strong>Column (attribute)</strong> — one property of every record, e.g.
            <code>name</code> or <code>email</code>.</li>
            <li><strong>Domain</strong> — the set and type of values a column can hold (e.g.
            <code>INTEGER</code>, <code>VARCHAR(100)</code>, <code>DATE</code>).</li>
          </ul>

          <h3>Example schema: students and courses</h3>
          <p>Throughout this module we'll use one running "university" example made of four tables:</p>
          <table>
            <tr><th>Table</th><th>Columns</th><th>Meaning</th></tr>
            <tr><td>Majors</td><td>major_id, name</td><td>List of majors</td></tr>
            <tr><td>Students</td><td>student_id, name, email, major_id</td><td>Students</td></tr>
            <tr><td>Courses</td><td>course_id, title, credits</td><td>Courses</td></tr>
            <tr><td>Enrollments</td><td>student_id, course_id, semester, grade</td><td>Who is enrolled in which course, and their grade</td></tr>
          </table>

          <h3>Keys</h3>
          <p>To distinguish rows within a table and to connect tables to each other, we use the
          concept of a <strong>key</strong>:</p>
          <ul>
            <li><strong>Primary key (PK)</strong> — the column (or set of columns) that
            <em>uniquely</em> identifies every row in a table, e.g. <code>Students.student_id</code>.
            A table has exactly one primary key, and it is never <code>NULL</code>.</li>
            <li><strong>Candidate key</strong> — any unique column that could have served as the
            primary key. For example, <code>email</code> could also be unique, but we chose
            <code>student_id</code> instead.</li>
            <li><strong>Foreign key (FK)</strong> — a column in one table that references the
            primary key of another table. For example, <code>Students.major_id</code> references
            <code>Majors.major_id</code>. Foreign keys express the <strong>relationships</strong>
            between tables.</li>
            <li><strong>Composite key</strong> — a key made of more than one column. For example,
            the primary key of <code>Enrollments</code> might be
            <code>(student_id, course_id, semester)</code>, since a student should be enrolled in a
            given course only once per semester.</li>
          </ul>

          <pre><code>CREATE TABLE Majors (
    major_id   INTEGER PRIMARY KEY,
    name       VARCHAR(100) NOT NULL
);

CREATE TABLE Students (
    student_id INTEGER PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(100) UNIQUE,
    major_id   INTEGER REFERENCES Majors(major_id)
);</code></pre>

          <h3>What is a schema?</h3>
          <p>A <strong>schema</strong> is the "blueprint" of a database: it defines what tables
          exist, what columns each has, their types, keys, and constraints. During design, an
          <strong>ER diagram (Entity-Relationship diagram)</strong> is typically drawn first — a
          visual picture of the tables and the relationships between them — and this is then
          translated into SQL <code>CREATE TABLE</code> statements.</p>

          <div class="callout">
            <strong>Why split data into separate tables instead of one big table?</strong> If we
            stored a student's name, email, and major name all in one table, changing a major's name
            (say, fixing a typo) would require updating hundreds of rows. With a separate
            <code>Majors</code> table and a foreign key, that piece of information lives in exactly
            one place and is updated exactly once. This idea is explored in depth in the next lesson
            on normalization.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Birlamchi kalit (primary key) nima uchun ishlatiladi?", en: "What is a primary key used for?" },
          options: [
            { uz: "Jadvaldagi har bir qatorni noyob tarzda aniqlash uchun", en: "To uniquely identify every row in a table" },
            { uz: "Ustun nomini chiroyli qilish uchun", en: "To make the column name look nicer" },
            { uz: "Jadvaldagi barcha qiymatlarni takrorlash uchun", en: "To duplicate all values in a table" },
            { uz: "Faqat matn ma'lumotlarini saqlash uchun", en: "To store only text data" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Tashqi kalit (foreign key) nimani ifodalaydi?", en: "What does a foreign key express?" },
          options: [
            { uz: "Jadval nomini", en: "A table's name" },
            { uz: "Bir jadvaldagi ustunning boshqa jadval birlamchi kalitiga bog'lanishini", en: "A column in one table referencing another table's primary key" },
            { uz: "Ustunning ma'lumot tipini", en: "A column's data type" },
            { uz: "Jadvaldagi qatorlar sonini", en: "The number of rows in a table" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Enrollments jadvalida (student_id, course_id, semester) kompozit kalit sifatida ishlatilishining sababi nima?", en: "Why might (student_id, course_id, semester) serve as a composite key in the Enrollments table?" },
          options: [
            { uz: "Chunki jadvalda faqat uchta ustun bor", en: "Because the table only has three columns" },
            { uz: "Bitta talaba bitta kursga bir semestrda faqat bir marta yozilishi kerakligi uchun", en: "Because a student should be enrolled in a given course only once per semester" },
            { uz: "Chunki SQL boshqa yo'l bilan ishlamaydi", en: "Because SQL has no other way to work" },
            { uz: "Chunki bitta ustunli kalitlar taqiqlangan", en: "Because single-column keys are forbidden" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "databases-02-sql-basics",
      title: { uz: "SQL asoslari: SELECT, JOIN va filtrlash", en: "SQL Basics: SELECT, JOIN, and Filtering" },
      content: {
        uz: `
          <p><strong>SQL (Structured Query Language)</strong> — relyatsion ma'lumotlar bazalari
          bilan ishlash uchun standart til. U ikkita katta qismga bo'linadi: <strong>DDL (Data
          Definition Language)</strong> — jadval tuzilmasini belgilaydi (<code>CREATE</code>,
          <code>ALTER</code>, <code>DROP</code>) va <strong>DML (Data Manipulation Language)</strong>
          — ma'lumot bilan ishlaydi (<code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>,
          <code>DELETE</code>). Bu darsda biz eng ko'p ishlatiladigan buyruq — <code>SELECT</code> —
          ustida to'xtalamiz.</p>

          <h3>Oddiy SELECT va WHERE</h3>
          <p>Oldingi darsdagi <code>Students</code> jadvalidan foydalanamiz. Barcha ustunlarni
          olish uchun <code>*</code> belgisi ishlatiladi, ma'lum ustunlarni tanlash uchun ular
          nomma-nom ko'rsatiladi:</p>
          <pre><code>-- Barcha talabalarni olish
SELECT * FROM Students;

-- Faqat ism va emailni olish
SELECT name, email FROM Students;

-- Filtrlash: faqat 3-mutaxassislikdagi talabalar
SELECT name FROM Students
WHERE major_id = 3;

-- Bir nechta shart: VA / YOKI
SELECT name FROM Students
WHERE major_id = 3 AND name LIKE 'A%';</code></pre>
          <p><code>WHERE</code> bandi qatorlarni filtrlaydi — faqat shartga mos keladigan qatorlar
          natijaga qaytadi. <code>LIKE 'A%'</code> — "A" harfi bilan boshlanadigan qiymatlarni
          topadi; <code>%</code> — istalgan belgilar ketma-ketligi o'rniga turuvchi joker belgi.</p>

          <h3>Tartiblash va cheklash</h3>
          <pre><code>SELECT name, credits FROM Courses
ORDER BY credits DESC
LIMIT 5;</code></pre>
          <p><code>ORDER BY ... DESC</code> — natijalarni kamayish tartibida saralaydi
          (<code>ASC</code> — o'sish tartibi, standart holat). <code>LIMIT</code> — natijalar sonini
          cheklaydi, masalan "eng yuqori 5 ta" natijani ko'rsatish uchun.</p>

          <h3>JOIN: jadvallarni birlashtirish</h3>
          <p>Haqiqiy kuch — bir nechta jadvaldagi ma'lumotni birlashtirishda. Masalan, talaba ismi
          va uning mutaxassisligi nomini bir vaqtda ko'rish uchun <code>Students</code> va
          <code>Majors</code> jadvallarini <strong>JOIN</strong> qilamiz:</p>
          <pre><code>SELECT Students.name, Majors.name AS major_name
FROM Students
INNER JOIN Majors ON Students.major_id = Majors.major_id;</code></pre>
          <p><strong>INNER JOIN</strong> — faqat ikkala jadvalda ham mos kelgan qatorlarni
          qaytaradi (agar talabaning <code>major_id</code>si <code>Majors</code>da topilmasa, u
          natijaga kirmaydi). <strong>LEFT JOIN</strong> esa chap jadvaldagi barcha qatorlarni
          saqlab qoladi, hatto mos yozuv topilmasa ham (o'ng tarafdagi ustunlar <code>NULL</code>
          bo'ladi):</p>
          <pre><code>-- Har bir talaba, hatto kursga yozilmagan bo'lsa ham
SELECT Students.name, Enrollments.course_id
FROM Students
LEFT JOIN Enrollments ON Students.student_id = Enrollments.student_id;</code></pre>
          <p><strong>RIGHT JOIN</strong> — bu LEFT JOIN ning aksi (o'ng jadval ustunlik qiladi),
          <strong>FULL OUTER JOIN</strong> esa ikkala tarafdagi barcha qatorlarni saqlaydi. Amalda
          <code>INNER</code> va <code>LEFT JOIN</code> eng ko'p ishlatiladi.</p>

          <h3>Uchta jadvalni birlashtirish</h3>
          <p>Talaba yozilgan kurslar nomini ko'rish uchun uchta jadval kerak bo'ladi:</p>
          <pre><code>SELECT Students.name, Courses.title, Enrollments.grade
FROM Enrollments
JOIN Students ON Enrollments.student_id = Students.student_id
JOIN Courses ON Enrollments.course_id = Courses.course_id;</code></pre>

          <h3>Guruhlash va agregatsiya: GROUP BY</h3>
          <p><code>GROUP BY</code> qatorlarni guruhlarga bo'ladi va har bir guruh uchun agregat
          funksiyalarni (<code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MAX</code>,
          <code>MIN</code>) hisoblaydi:</p>
          <pre><code>-- Har bir mutaxassislikda nechta talaba bor?
SELECT major_id, COUNT(*) AS student_count
FROM Students
GROUP BY major_id;

-- Faqat 10 tadan ortiq talabasi bo'lgan mutaxassisliklar
SELECT major_id, COUNT(*) AS student_count
FROM Students
GROUP BY major_id
HAVING COUNT(*) > 10;</code></pre>
          <p><strong>Muhim farq:</strong> <code>WHERE</code> qatorlarni guruhlashdan <em>oldin</em>
          filtrlaydi, <code>HAVING</code> esa guruhlangan natijalarni <em>keyin</em> filtrlaydi —
          shuning uchun agregat funksiya natijasi bo'yicha filtrlash uchun faqat
          <code>HAVING</code> ishlatiladi.</p>

          <div class="callout">
            <strong>Buyruqlar bajarilish tartibi:</strong> SQL yozilishi bilan bajarilishi bir xil
            emas! Konseptual tartib taxminan quyidagicha: <code>FROM</code> → <code>WHERE</code> →
            <code>GROUP BY</code> → <code>HAVING</code> → <code>SELECT</code> → <code>ORDER BY</code>
            → <code>LIMIT</code>. Shuning uchun <code>WHERE</code> ichida hali hisoblanmagan
            agregatlardan foydalanib bo'lmaydi.</p>
          </div>
        `,
        en: `
          <p><strong>SQL (Structured Query Language)</strong> is the standard language for working
          with relational databases. It splits into two big parts: <strong>DDL (Data Definition
          Language)</strong>, which defines table structure (<code>CREATE</code>,
          <code>ALTER</code>, <code>DROP</code>), and <strong>DML (Data Manipulation
          Language)</strong>, which works with data (<code>SELECT</code>, <code>INSERT</code>,
          <code>UPDATE</code>, <code>DELETE</code>). This lesson focuses on the most-used
          statement — <code>SELECT</code>.</p>

          <h3>Simple SELECT and WHERE</h3>
          <p>We'll use the <code>Students</code> table from the previous lesson. <code>*</code>
          retrieves all columns; naming columns explicitly retrieves only those:</p>
          <pre><code>-- Get all students
SELECT * FROM Students;

-- Get only name and email
SELECT name, email FROM Students;

-- Filter: only students in major 3
SELECT name FROM Students
WHERE major_id = 3;

-- Multiple conditions: AND / OR
SELECT name FROM Students
WHERE major_id = 3 AND name LIKE 'A%';</code></pre>
          <p>The <code>WHERE</code> clause filters rows — only rows matching the condition are
          returned. <code>LIKE 'A%'</code> matches values starting with "A"; <code>%</code> is a
          wildcard standing for any sequence of characters.</p>

          <h3>Ordering and limiting</h3>
          <pre><code>SELECT name, credits FROM Courses
ORDER BY credits DESC
LIMIT 5;</code></pre>
          <p><code>ORDER BY ... DESC</code> sorts results in descending order (<code>ASC</code>,
          ascending, is the default). <code>LIMIT</code> caps how many rows come back — useful for
          "top 5" style queries.</p>

          <h3>JOIN: combining tables</h3>
          <p>The real power comes from combining data across tables. To see a student's name
          together with their major's name, we <strong>JOIN</strong> <code>Students</code> and
          <code>Majors</code>:</p>
          <pre><code>SELECT Students.name, Majors.name AS major_name
FROM Students
INNER JOIN Majors ON Students.major_id = Majors.major_id;</code></pre>
          <p>An <strong>INNER JOIN</strong> returns only rows that match in both tables (if a
          student's <code>major_id</code> isn't found in <code>Majors</code>, that student is
          dropped). A <strong>LEFT JOIN</strong> keeps every row from the left table even when
          there's no match (the columns from the right table come back as <code>NULL</code>):</p>
          <pre><code>-- Every student, even ones not enrolled in any course
SELECT Students.name, Enrollments.course_id
FROM Students
LEFT JOIN Enrollments ON Students.student_id = Enrollments.student_id;</code></pre>
          <p>A <strong>RIGHT JOIN</strong> is the mirror image of LEFT JOIN (the right table takes
          priority), and a <strong>FULL OUTER JOIN</strong> keeps all rows from both sides. In
          practice, <code>INNER</code> and <code>LEFT JOIN</code> are used the vast majority of the
          time.</p>

          <h3>Joining three tables</h3>
          <p>To see which courses each student is enrolled in, by title, we need all three tables:</p>
          <pre><code>SELECT Students.name, Courses.title, Enrollments.grade
FROM Enrollments
JOIN Students ON Enrollments.student_id = Students.student_id
JOIN Courses ON Enrollments.course_id = Courses.course_id;</code></pre>

          <h3>Grouping and aggregation: GROUP BY</h3>
          <p><code>GROUP BY</code> collapses rows into groups and computes aggregate functions
          (<code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MAX</code>,
          <code>MIN</code>) per group:</p>
          <pre><code>-- How many students are in each major?
SELECT major_id, COUNT(*) AS student_count
FROM Students
GROUP BY major_id;

-- Only majors with more than 10 students
SELECT major_id, COUNT(*) AS student_count
FROM Students
GROUP BY major_id
HAVING COUNT(*) > 10;</code></pre>
          <p><strong>A key distinction:</strong> <code>WHERE</code> filters rows <em>before</em>
          grouping happens; <code>HAVING</code> filters groups <em>after</em> aggregation — so
          filtering by an aggregate result requires <code>HAVING</code>, not <code>WHERE</code>.</p>

          <div class="callout">
            <strong>Logical execution order:</strong> SQL's written order isn't its execution
            order! Conceptually it runs roughly as: <code>FROM</code> → <code>WHERE</code> →
            <code>GROUP BY</code> → <code>HAVING</code> → <code>SELECT</code> →
            <code>ORDER BY</code> → <code>LIMIT</code>. That's why <code>WHERE</code> can't
            reference an aggregate that hasn't been computed yet.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "INNER JOIN va LEFT JOIN o'rtasidagi asosiy farq nima?", en: "What's the main difference between INNER JOIN and LEFT JOIN?" },
          options: [
            { uz: "Ular bir xil natija qaytaradi", en: "They return identical results" },
            { uz: "LEFT JOIN chap jadvaldagi barcha qatorlarni saqlaydi, mos kelmasa ham; INNER JOIN faqat mos kelgan qatorlarni qaytaradi", en: "LEFT JOIN keeps all rows from the left table even without a match; INNER JOIN returns only matching rows" },
            { uz: "INNER JOIN faqat bitta jadval bilan ishlaydi", en: "INNER JOIN only works with a single table" },
            { uz: "LEFT JOIN faqat raqamli ustunlar bilan ishlaydi", en: "LEFT JOIN only works with numeric columns" },
          ],
          correct: 1,
        },
        {
          q: { uz: "WHERE va HAVING o'rtasidagi farq nimada?", en: "What is the difference between WHERE and HAVING?" },
          options: [
            { uz: "Ular bir xil vazifani bajaradi", en: "They do the exact same thing" },
            { uz: "WHERE guruhlashdan oldin qatorlarni, HAVING guruhlashdan keyin natijalarni filtrlaydi", en: "WHERE filters rows before grouping; HAVING filters grouped results after aggregation" },
            { uz: "HAVING faqat JOIN bilan ishlatiladi", en: "HAVING can only be used with JOIN" },
            { uz: "WHERE faqat matn ustunlari uchun ishlatiladi", en: "WHERE can only be used on text columns" },
          ],
          correct: 1,
        },
        {
          q: { uz: "SELECT name, credits FROM Courses ORDER BY credits DESC LIMIT 5; nimani qaytaradi?", en: "What does SELECT name, credits FROM Courses ORDER BY credits DESC LIMIT 5; return?" },
          options: [
            { uz: "Kredit soni bo'yicha eng yuqori 5 ta kurs", en: "The 5 courses with the highest credit counts" },
            { uz: "Alifbo bo'yicha birinchi 5 ta kurs", en: "The first 5 courses alphabetically" },
            { uz: "Barcha kurslar, tartiblanmagan", en: "All courses, unsorted" },
            { uz: "Faqat 5 ta kreditga ega kurslar", en: "Only courses with exactly 5 credits" },
          ],
          correct: 0,
        },
      ],
    },

    {
      id: "databases-03-normalization",
      title: { uz: "Normalizatsiya", en: "Normalization" },
      content: {
        uz: `
          <p><strong>Normalizatsiya</strong> — bu ma'lumotlar bazasi sxemasini takrorlanishlarni
          kamaytirish va ma'lumot izchilligini ta'minlash maqsadida qadamma-qadam qayta
          tuzish jarayoni. Yaxshi normalizatsiya qilinmagan sxema uchta muammoga olib keladi —
          ularni <strong>anomaliyalar</strong> deb ataymiz:</p>
          <ul>
            <li><strong>Yangilash anomaliyasi (update anomaly)</strong> — bir ma'lumot bir nechta
            joyda takrorlansa, uni yangilashda ba'zi joylarni unutish xavfi bor.</li>
            <li><strong>Kiritish anomaliyasi (insertion anomaly)</strong> — yangi ma'lumot
            qo'shish uchun boshqa, aloqasi yo'q ma'lumotni ham kiritishga majbur bo'lish.</li>
            <li><strong>O'chirish anomaliyasi (deletion anomaly)</strong> — bir yozuvni o'chirish
            boshqa muhim ma'lumotni ham yo'qotib qo'yishi.</li>
          </ul>

          <h3>Normalizatsiyalanmagan jadval misoli</h3>
          <p>Tasavvur qiling, biz talaba va uning kurslarini bitta "yassi" jadvalda saqlayapmiz:</p>
          <table>
            <tr><th>student_name</th><th>major_name</th><th>courses</th></tr>
            <tr><td>Aziza</td><td>Computer Science</td><td>Algorithms, Databases</td></tr>
            <tr><td>Bekzod</td><td>Computer Science</td><td>Databases</td></tr>
          </table>
          <p>Bu jadvalda ikkita muammo darhol ko'zga tashlanadi: <code>courses</code> ustunida
          bir nechta qiymat vergul bilan yozilgan (bu — <strong>1NF buzilishi</strong>), va
          "Computer Science" nomi ikki marta takrorlanmoqda (agar nom o'zgarsa, ikkala qatorni
          ham yangilash kerak bo'ladi).</p>

          <h3>1NF (Birinchi normal forma)</h3>
          <p><strong>Qoida:</strong> har bir ustun faqat bitta atomik (bo'linmaydigan) qiymatni
          saqlashi kerak, va takrorlanuvchi guruhlar bo'lmasligi kerak. Yuqoridagi jadvalni 1NF ga
          keltirish uchun har bir (talaba, kurs) juftligini alohida qatorga ajratamiz:</p>
          <table>
            <tr><th>student_name</th><th>major_name</th><th>course</th></tr>
            <tr><td>Aziza</td><td>Computer Science</td><td>Algorithms</td></tr>
            <tr><td>Aziza</td><td>Computer Science</td><td>Databases</td></tr>
            <tr><td>Bekzod</td><td>Computer Science</td><td>Databases</td></tr>
          </table>

          <h3>2NF (Ikkinchi normal forma)</h3>
          <p><strong>Qoida:</strong> jadval 1NF da bo'lishi va barcha nokalitlarga tegishli
          bo'lmagan ustunlar butun kompozit kalitga to'liq bog'liq bo'lishi kerak (qisman
          bog'liqlik bo'lmasligi kerak). Yuqoridagi jadvalda kompozit kalit (student_name, course)
          bo'lsa, <code>major_name</code> faqat <code>student_name</code>ga bog'liq (course ga
          bog'liq emas) — bu <strong>qisman bog'liqlik</strong> va 2NF qoidasini buzadi. Yechim —
          <code>major_name</code>ni alohida jadvalga chiqarish:</p>
          <table>
            <tr><th>Students</th><th></th></tr>
            <tr><td>student_name</td><td>major_name</td></tr>
            <tr><td>Aziza</td><td>Computer Science</td></tr>
            <tr><td>Bekzod</td><td>Computer Science</td></tr>
          </table>
          <table>
            <tr><th>Enrollments</th><th></th></tr>
            <tr><td>student_name</td><td>course</td></tr>
            <tr><td>Aziza</td><td>Algorithms</td></tr>
            <tr><td>Aziza</td><td>Databases</td></tr>
            <tr><td>Bekzod</td><td>Databases</td></tr>
          </table>

          <h3>3NF (Uchinchi normal forma)</h3>
          <p><strong>Qoida:</strong> jadval 2NF da bo'lishi va nokalit ustunlar orasida
          <strong>o'tkinchi bog'liqlik (transitive dependency)</strong> bo'lmasligi kerak — ya'ni
          bir nokalit ustun boshqa nokalit ustun orqali emas, faqat bevosita kalitga bog'liq
          bo'lishi kerak. Agar <code>Students</code> jadvalida <code>major_name</code> bilan
          bir qatorda <code>major_dean</code> (mutaxassislik dekani) ham bo'lsa,
          <code>major_dean</code> aslida <code>student_name</code>ga emas, <code>major_name</code>
          orqali bog'liq bo'ladi — bu o'tkinchi bog'liqlik. Yechim: <code>major_name</code> va
          <code>major_dean</code>ni alohida <code>Majors</code> jadvaliga chiqarib,
          <code>Students</code> jadvalida faqat <code>major_id</code> (tashqi kalit) qoldirish —
          aynan birinchi darsda ko'rgan sxemamiz shu tarzda quriladi.</p>

          <h3>Denormalizatsiya haqida qisqacha</h3>
          <p>Normalizatsiya takrorlanishni yo'qotadi, lekin ko'p JOIN talab qiladi — bu esa
          ba'zida sekinlashtiradi. Shuning uchun amaliyotda, ayniqsa tez o'qish (read-heavy)
          tizimlarda (masalan, hisobot yoki analitika tizimlari), ataylab ba'zi ma'lumotlarni
          takrorlab, JOIN sonini kamaytirish — <strong>denormalizatsiya</strong> — qo'llaniladi.
          Bu har doim tezlik va izchillik o'rtasidagi ongli murosa hisoblanadi.</p>

          <div class="callout">
            <strong>Eslab qoling:</strong> Normalizatsiya darajalari (1NF → 2NF → 3NF → ...) ketma-
            ket kuchaytiriladi — har bir keyingi daraja avvalgisini o'z ichiga oladi va qo'shimcha
            cheklov qo'shadi. Amaliy loyihalarning aksariyati uchun 3NF darajasi yetarli
            hisoblanadi.</p>
          </div>
        `,
        en: `
          <p><strong>Normalization</strong> is the step-by-step process of restructuring a database
          schema to reduce duplication and preserve data consistency. A poorly normalized schema
          suffers from three problems, called <strong>anomalies</strong>:</p>
          <ul>
            <li><strong>Update anomaly</strong> — when a piece of data is duplicated in multiple
            places, updating it risks missing some copies.</li>
            <li><strong>Insertion anomaly</strong> — being forced to insert unrelated data just to
            add one new fact.</li>
            <li><strong>Deletion anomaly</strong> — deleting one record accidentally destroys other
            important information along with it.</li>
          </ul>

          <h3>An unnormalized table</h3>
          <p>Imagine we store students and their courses in one "flat" table:</p>
          <table>
            <tr><th>student_name</th><th>major_name</th><th>courses</th></tr>
            <tr><td>Aziza</td><td>Computer Science</td><td>Algorithms, Databases</td></tr>
            <tr><td>Bekzod</td><td>Computer Science</td><td>Databases</td></tr>
          </table>
          <p>Two problems are visible right away: the <code>courses</code> column packs multiple
          values into one comma-separated field (a <strong>1NF violation</strong>), and "Computer
          Science" is duplicated across rows (if the name changes, every row must be updated).</p>

          <h3>1NF (First Normal Form)</h3>
          <p><strong>Rule:</strong> every column must hold a single, atomic value, and there must be
          no repeating groups. To bring the table above into 1NF, we split each (student, course)
          pair into its own row:</p>
          <table>
            <tr><th>student_name</th><th>major_name</th><th>course</th></tr>
            <tr><td>Aziza</td><td>Computer Science</td><td>Algorithms</td></tr>
            <tr><td>Aziza</td><td>Computer Science</td><td>Databases</td></tr>
            <tr><td>Bekzod</td><td>Computer Science</td><td>Databases</td></tr>
          </table>

          <h3>2NF (Second Normal Form)</h3>
          <p><strong>Rule:</strong> the table must be in 1NF, and every non-key column must depend
          on the <em>entire</em> composite key — no partial dependencies. In the table above, if the
          composite key is (student_name, course), then <code>major_name</code> depends only on
          <code>student_name</code> (not on course) — a <strong>partial dependency</strong>, which
          violates 2NF. The fix is to move <code>major_name</code> into its own table:</p>
          <table>
            <tr><th>Students</th><th></th></tr>
            <tr><td>student_name</td><td>major_name</td></tr>
            <tr><td>Aziza</td><td>Computer Science</td></tr>
            <tr><td>Bekzod</td><td>Computer Science</td></tr>
          </table>
          <table>
            <tr><th>Enrollments</th><th></th></tr>
            <tr><td>student_name</td><td>course</td></tr>
            <tr><td>Aziza</td><td>Algorithms</td></tr>
            <tr><td>Aziza</td><td>Databases</td></tr>
            <tr><td>Bekzod</td><td>Databases</td></tr>
          </table>

          <h3>3NF (Third Normal Form)</h3>
          <p><strong>Rule:</strong> the table must be in 2NF, and there must be no
          <strong>transitive dependency</strong> between non-key columns — a non-key column must
          depend only directly on the key, not through another non-key column. If the
          <code>Students</code> table also stored <code>major_dean</code> alongside
          <code>major_name</code>, then <code>major_dean</code> actually depends on
          <code>major_name</code>, not directly on <code>student_name</code> — a transitive
          dependency. The fix: move <code>major_name</code> and <code>major_dean</code> into their
          own <code>Majors</code> table, leaving only a <code>major_id</code> foreign key in
          <code>Students</code> — exactly the schema we built in the first lesson.</p>

          <h3>A note on denormalization</h3>
          <p>Normalization eliminates duplication but requires more JOINs, which can sometimes hurt
          performance. In practice, especially for read-heavy systems (e.g., reporting or analytics
          databases), engineers deliberately duplicate some data to reduce the number of JOINs —
          called <strong>denormalization</strong>. It's always a conscious trade-off between speed
          and consistency.</p>

          <div class="callout">
            <strong>Remember:</strong> the normal forms (1NF → 2NF → 3NF → ...) build on each other —
            each level includes the previous one and adds an additional constraint. For most
            practical projects, 3NF is a sufficient target.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "1NF qoidasi nimani talab qiladi?", en: "What does the 1NF rule require?" },
          options: [
            { uz: "Har bir ustunda faqat bitta atomik qiymat bo'lishi va takrorlanuvchi guruhlar bo'lmasligi", en: "Every column holds a single atomic value with no repeating groups" },
            { uz: "Jadvalda faqat bitta ustun bo'lishi", en: "The table can have only one column" },
            { uz: "Barcha ma'lumotlar bir jadvalda birlashtirilishi", en: "All data must be combined into one table" },
            { uz: "Kalitlar bo'lmasligi kerakligi", en: "Keys must not exist" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Qisman bog'liqlik (partial dependency) qaysi normal formani buzadi?", en: "A partial dependency violates which normal form?" },
          options: [
            { uz: "1NF", en: "1NF" },
            { uz: "2NF", en: "2NF" },
            { uz: "3NF", en: "3NF" },
            { uz: "Hech qaysi biri", en: "None of them" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Denormalizatsiya odatda nima uchun qo'llaniladi?", en: "Why is denormalization typically used?" },
          options: [
            { uz: "Ma'lumot izchilligini kuchaytirish uchun", en: "To strengthen data consistency" },
            { uz: "JOIN sonini kamaytirib, o'qish tezligini oshirish uchun, izchillik hisobiga", en: "To reduce JOINs and speed up reads, at the cost of some consistency" },
            { uz: "Jadval sonini oshirish uchun", en: "To increase the number of tables" },
            { uz: "Birlamchi kalitlarni yo'q qilish uchun", en: "To eliminate primary keys" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "databases-04-indexes-optimization",
      title: { uz: "Indekslar va so'rovlarni optimallashtirish", en: "Indexes and Query Optimization" },
      content: {
        uz: `
          <p>Jadvalda million qatorlar bo'lsa-yu, biz faqat bitta talabani <code>email</code>
          bo'yicha qidirsak, MBBT standart holatda jadvalning <em>har bir qatorini</em> birma-bir
          tekshirishi kerak bo'ladi — bu <strong>to'liq skanerlash (full table scan)</strong> deb
          ataladi va katta jadvallarda juda sekin. Bu muammoni <strong>indeks (index)</strong>
          yordamida hal qilamiz.</p>

          <h3>Kitob indeksi analogiyasi</h3>
          <p>Katta darslikning oxirida "indeks" (alfavit bo'yicha tartiblangan atamalar va ular
          joylashgan sahifalar ro'yxati) bo'ladi. Agar siz "normalizatsiya" so'zini qidirmoqchi
          bo'lsangiz, kitobni boshidan oxirigacha varaqlab chiqmaysiz — indeksga qarab, to'g'ridan-
          to'g'ri kerakli sahifaga o'tasiz. Ma'lumotlar bazasidagi indeks aynan shunday ishlaydi:
          u ustun qiymatlari va ularga mos qatorlar manzilini tartiblangan holda alohida saqlaydi,
          shu orqali qidiruvni tezlashtiradi.</p>

          <h3>B-daraxt (B-tree) — kontseptual tushuncha</h3>
          <p>Aksariyat MBBT tizimlari indeksni <strong>B-daraxt</strong> deb ataluvchi
          muvozanatlangan daraxt tuzilmasida saqlaydi. Buni implementatsiya darajasida emas, balki
          g'oya darajasida tushunish kifoya: B-daraxt qiymatlarni tartiblangan holda saqlaydi va
          har bir "tugun" (node) qidiruv doirasini bir necha bo'lakka bo'ladi — xuddi lug'atda
          so'zni qidirganda avval harfga, keyin ikkinchi harfga qarab bo'lim tanlagandek. Natijada
          million qatorli jadvalda ham kerakli yozuvni topish uchun butun jadvalni emas, balki
          daraxtning bir necha "qavatini" (odatda 3-4 ta qadam) ko'rib chiqish kifoya qiladi —
          bu <strong>logarifmik vaqt murakkabligi</strong>, ya'ni O(log n).</p>

          <h3>Indeks yaratish</h3>
          <pre><code>-- email ustuni bo'yicha qidiruvlarni tezlashtirish
CREATE INDEX idx_students_email ON Students(email);

-- Ko'p ishlatiladigan JOIN ustuni uchun indeks
CREATE INDEX idx_enrollments_student ON Enrollments(student_id);

-- Kompozit indeks: ikkita ustun bo'yicha birgalikda qidiruv
CREATE INDEX idx_enroll_student_course
    ON Enrollments(student_id, course_id);</code></pre>
          <p>Birlamchi kalit (primary key) uchun MBBT odatda indeksni avtomatik yaratadi — shuning
          uchun <code>student_id</code> bo'yicha qidiruv allaqachon tez. Lekin <code>email</code>
          yoki tashqi kalit ustunlari (masalan, <code>major_id</code>, <code>student_id</code> boshqa
          jadvalda) uchun indeksni qo'lda yaratish kerak bo'lishi mumkin.</p>

          <h3>Indekslar qayerda yordam beradi</h3>
          <ul>
            <li><strong>WHERE</strong> bandidagi filtrlash — <code>WHERE email = '...'</code> tez
            ishlaydi.</li>
            <li><strong>JOIN</strong> shartlari — <code>ON Students.student_id =
            Enrollments.student_id</code> uchun ikkala tarafda ham indeks bo'lsa, birlashtirish
            tezlashadi.</li>
            <li><strong>ORDER BY</strong> — agar indeks allaqachon kerakli tartibda saqlangan
            bo'lsa, MBBT qayta saralashga hojat qoldirmaydi.</li>
          </ul>

          <h3>Indekslarning narxi</h3>
          <p>Indekslar bepul emas: ular qo'shimcha disk joyini egallaydi, va har safar
          <code>INSERT</code>/<code>UPDATE</code>/<code>DELETE</code> bajarilganda, indeks ham
          yangilanishi kerak — bu yozish amallarini sekinlashtiradi. Shuning uchun indeksni har
          bir ustunga qo'yish noto'g'ri strategiya: faqat tez-tez qidiriladigan, filtrlanadigan
          yoki JOIN qilinadigan ustunlarga indeks qo'yish kerak. Kam qiymatlar to'plamiga ega
          ustunlarda (masalan, "jinsi" — faqat 2 xil qiymat) indeks kam foyda beradi, chunki u
          jadvalni unchalik kichik bo'laklarga bo'la olmaydi.</p>

          <h3>EXPLAIN: so'rov qanday bajarilishini ko'rish</h3>
          <p>Ko'pchilik MBBT larda <code>EXPLAIN</code> (yoki <code>EXPLAIN ANALYZE</code>)
          buyrug'i so'rov bajarilish rejasini (query plan) ko'rsatadi — MBBT indeksdan
          foydalanayaptimi yoki to'liq skanerlash qilyaptimi, buni aniqlash mumkin:</p>
          <pre><code>EXPLAIN SELECT * FROM Students WHERE email = 'aziza@example.com';
-- Natijada "Index Scan using idx_students_email" yoki
-- "Seq Scan on Students" ko'rinishi mumkin</code></pre>

          <div class="callout">
            <strong>Muvozanat:</strong> Indeks — o'qish tezligi bilan yozish tezligi va disk
            xotirasi o'rtasidagi murosa. Ko'p o'qiladigan, kam o'zgaruvchi jadvallarga (masalan,
            <code>Courses</code>) ko'proq indeks qo'yish mumkin; tez-tez yoziladigan jurnal (log)
            jadvallarida esa indekslar sonini minimal saqlash tavsiya etiladi.</p>
          </div>
        `,
        en: `
          <p>If a table has millions of rows and we search for a single student by
          <code>email</code>, a DBMS would by default have to check <em>every single row</em> — this
          is called a <strong>full table scan</strong>, and it's very slow on large tables. We solve
          this with an <strong>index</strong>.</p>

          <h3>The book-index analogy</h3>
          <p>A large textbook has an "index" at the back — an alphabetically sorted list of terms
          and the pages they appear on. If you want to find "normalization," you don't flip through
          the whole book page by page — you check the index and jump straight to the right page. A
          database index works the same way: it stores column values and pointers to their rows in
          sorted order, which speeds up lookups dramatically.</p>

          <h3>The B-tree — a conceptual view</h3>
          <p>Most DBMSs store an index in a balanced tree structure called a <strong>B-tree</strong>.
          You don't need implementation-level detail — just the idea: a B-tree keeps values sorted,
          and each "node" splits the search range into smaller chunks — much like looking up a word
          in a dictionary by first narrowing to a letter, then a second letter, and so on. As a
          result, even in a table with millions of rows, finding a record requires examining only a
          handful of tree "levels" (usually 3-4 steps) rather than the whole table — this is
          <strong>logarithmic time</strong>, O(log n).</p>

          <h3>Creating an index</h3>
          <pre><code>-- Speed up lookups on the email column
CREATE INDEX idx_students_email ON Students(email);

-- Index a column that's frequently used in JOINs
CREATE INDEX idx_enrollments_student ON Enrollments(student_id);

-- Composite index: search on two columns together
CREATE INDEX idx_enroll_student_course
    ON Enrollments(student_id, course_id);</code></pre>
          <p>A DBMS usually creates an index automatically for the primary key — so lookups by
          <code>student_id</code> are already fast. But columns like <code>email</code> or foreign
          keys (e.g. <code>major_id</code>, or <code>student_id</code> in another table) often need
          an index created manually.</p>

          <h3>Where indexes help</h3>
          <ul>
            <li><strong>WHERE</strong> filtering — <code>WHERE email = '...'</code> runs fast.</li>
            <li><strong>JOIN</strong> conditions — for <code>ON Students.student_id =
            Enrollments.student_id</code>, having an index on both sides speeds up the join.</li>
            <li><strong>ORDER BY</strong> — if the index is already stored in the needed order, the
            DBMS can skip re-sorting.</li>
          </ul>

          <h3>The cost of indexes</h3>
          <p>Indexes aren't free: they take extra disk space, and every
          <code>INSERT</code>/<code>UPDATE</code>/<code>DELETE</code> must also update the index —
          slowing down writes. So indexing every column is the wrong strategy: only index columns
          that are frequently searched, filtered, or joined on. Columns with few distinct values
          (e.g. "gender" with only 2 values) benefit little from an index, since it can't split the
          table into meaningfully small chunks.</p>

          <h3>EXPLAIN: seeing how a query actually runs</h3>
          <p>Most DBMSs support an <code>EXPLAIN</code> (or <code>EXPLAIN ANALYZE</code>) command
          that shows the query plan — letting you check whether the DBMS is using an index or doing
          a full scan:</p>
          <pre><code>EXPLAIN SELECT * FROM Students WHERE email = 'aziza@example.com';
-- The output might show "Index Scan using idx_students_email"
-- or "Seq Scan on Students"</code></pre>

          <div class="callout">
            <strong>Trade-off:</strong> an index trades read speed against write speed and disk
            space. Tables that are read often but rarely change (e.g. <code>Courses</code>) can
            afford more indexes; frequently-written log tables should keep the number of indexes to
            a minimum.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Indeks qanday tushunchaga o'xshaydi?", en: "An index is analogous to what?" },
          options: [
            { uz: "Kitob oxiridagi alfavit indeksiga", en: "The alphabetical index at the back of a book" },
            { uz: "Kitobning muqovasiga", en: "A book's cover" },
            { uz: "Bo'sh sahifaga", en: "A blank page" },
            { uz: "Kitobning mundarijasiga o'xshamaydi, umuman aloqasi yo'q", en: "It has no relation to anything in a book" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Indekslarning kamchiligi nimada?", en: "What is a downside of indexes?" },
          options: [
            { uz: "Ular o'qishni sekinlashtiradi", en: "They slow down reads" },
            { uz: "Ular qo'shimcha disk joy egallaydi va yozish amallarini sekinlashtiradi", en: "They take extra disk space and slow down write operations" },
            { uz: "Ular faqat matn ustunlarida ishlaydi", en: "They only work on text columns" },
            { uz: "Ularni yaratib bo'lmaydi", en: "They cannot be created at all" },
          ],
          correct: 1,
        },
        {
          q: { uz: "EXPLAIN buyrug'i nima uchun ishlatiladi?", en: "What is the EXPLAIN command used for?" },
          options: [
            { uz: "Jadvalni o'chirish uchun", en: "To delete a table" },
            { uz: "So'rovning bajarilish rejasini (indeks ishlatilyaptimi yoki yo'qmi) ko'rish uchun", en: "To see the query's execution plan, including whether an index is used" },
            { uz: "Yangi ustun qo'shish uchun", en: "To add a new column" },
            { uz: "Ma'lumotlar bazasini zaxiralash uchun", en: "To back up the database" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "databases-05-transactions-acid",
      title: { uz: "Tranzaksiyalar va ACID xususiyatlari", en: "Transactions and the ACID Properties" },
      content: {
        uz: `
          <p><strong>Tranzaksiya (transaction)</strong> — bir yoki bir nechta SQL amalining
          <em>bir butun</em> sifatida bajarilishi: yoki barchasi muvaffaqiyatli bajariladi, yoki
          hech biri bajarilmaydi. Masalan, bankdagi pul o'tkazmasi ikkita amaldan iborat: bir
          hisobdan pulni ayirish va ikkinchisiga qo'shish. Agar birinchi amal bajarilib, ikkinchisi
          xatolik tufayli bajarilmasa, pul "yo'qolib qoladi" — bu qabul qilib bo'lmaydigan holat.
          Tranzaksiyalar aynan shu turdagi muammolarni oldini oladi.</p>

          <pre><code>BEGIN TRANSACTION;

UPDATE Accounts SET balance = balance - 100 WHERE account_id = 1;
UPDATE Accounts SET balance = balance + 100 WHERE account_id = 2;

COMMIT;  -- ikkala amal ham saqlanadi
-- yoki xatolik bo'lsa: ROLLBACK; -- ikkalasi ham bekor qilinadi</code></pre>

          <p>Tranzaksiyalarning to'g'ri ishlashini ta'minlaydigan to'rtta fundamental xususiyat —
          <strong>ACID</strong> — deb nomlanadi (har bir harf bitta xususiyatni bildiradi).</p>

          <h3>A — Atomiklik (Atomicity)</h3>
          <p>Tranzaksiya <em>bo'linmas</em> birlik sifatida ko'riladi: yoki barcha amallar
          bajariladi ("hammasi yoki hech narsa"). Yuqoridagi bank misolida, agar ikkinchi
          <code>UPDATE</code> xatolik bersa (masalan, hisob raqami topilmasa), MBBT birinchi
          <code>UPDATE</code>ni ham avtomatik bekor qiladi (<code>ROLLBACK</code>) — hisobdan pul
          ayrilib, hech qayerga qo'shilmay qolishining oldi olinadi.</p>

          <h3>C — Izchillik (Consistency)</h3>
          <p>Tranzaksiya ma'lumotlar bazasini bir izchil holatdan boshqa izchil holatga o'tkazishi
          kerak — barcha qoidalar (cheklovlar, tashqi kalitlar, triggerlar) buzilmasligi lozim.
          Masalan, agar <code>balance >= 0</code> degan cheklov bo'lsa va tranzaksiya hisobni
          manfiy qoldirmoqchi bo'lsa, MBBT bunday tranzaksiyani butunlay rad etadi — bazada hech
          qachon "noqonuniy" holat saqlanmaydi.</p>

          <h3>I — Izolyatsiya (Isolation)</h3>
          <p>Bir vaqtning o'zida bir nechta tranzaksiya ishlayotgan bo'lsa, ular bir-biriga
          xalaqit bermasligi, xuddi ketma-ket, yakka o'zi bajarilayotgandek natija berishi kerak.
          Masalan, ikkita foydalanuvchi bir vaqtda bitta hisobdan pul yechmoqchi bo'lsa, izolyatsiya
          ikkalasi ham bir xil boshlang'ich qoldiqni "ko'rib", ikkalasi ham muvaffaqiyatli pul
          yechib, balansni manfiy qilib qo'yishining oldini oladi. Amalda izolyatsiya darajalari
          (masalan, <em>Read Committed</em>, <em>Serializable</em>) mavjud — qat'iyroq izolyatsiya
          ko'proq xavfsizlik, lekin kamroq parallellik degani.</p>

          <h3>D — Barqarorlik (Durability)</h3>
          <p>Tranzaksiya <code>COMMIT</code> qilingandan so'ng, uning natijasi hatto tizim keyingi
          soniyada o'chib qolsa ham (elektr uzilishi, server qulashi) yo'qolmasligi kerak. Bu odatda
          o'zgarishlarni diskka yozib, jurnal (write-ahead log) yuritish orqali ta'minlanadi —
          shunda tizim qayta ishga tushganda, oxirgi muvaffaqiyatli <code>COMMIT</code>gacha bo'lgan
          barcha o'zgarishlarni tiklay oladi.</p>

          <table>
            <tr><th>Xususiyat</th><th>Nimani ta'minlaydi</th><th>Misol</th></tr>
            <tr><td>Atomicity</td><td>Hammasi yoki hech narsa</td><td>Pul o'tkazmasida ikkala UPDATE ham yoki bajariladi, yoki ikkalasi ham bekor qilinadi</td></tr>
            <tr><td>Consistency</td><td>Qoidalar hech qachon buzilmaydi</td><td>Balans hech qachon manfiy bo'lmaydi</td></tr>
            <tr><td>Isolation</td><td>Parallel tranzaksiyalar bir-biriga xalaqit bermaydi</td><td>Ikki foydalanuvchi bir vaqtda pul yechganda, ikkalasi ham noto'g'ri balansni ko'rmaydi</td></tr>
            <tr><td>Durability</td><td>COMMIT qilingan ma'lumot yo'qolmaydi</td><td>Server o'chib qolsa ham, saqlangan tranzaksiya natijasi tiklanadi</td></tr>
          </table>

          <div class="callout">
            <strong>Qachon tranzaksiya kerak bo'ladi?</strong> Bir nechta jadvalga birgalikda
            yozish kerak bo'lgan har qanday amalda (buyurtma yaratish + inventarni kamaytirish,
            ro'yxatdan o'tish + email jo'natishni belgilash va h.k.) tranzaksiyalardan foydalanish
            tavsiya etiladi. Bitta oddiy <code>SELECT</code> yoki bitta <code>UPDATE</code> uchun
            odatda alohida tranzaksiya kerak emas — MBBT ularni avtomatik o'z-o'zidan bitta
            tranzaksiya sifatida bajaradi.</p>
          </div>
        `,
        en: `
          <p>A <strong>transaction</strong> is one or more SQL operations executed as
          <em>a single unit</em>: either all of them succeed, or none of them take effect. Consider
          a bank transfer: it consists of two operations — subtracting money from one account and
          adding it to another. If the first operation succeeds but the second fails due to an
          error, money would simply "disappear" — an unacceptable outcome. Transactions exist
          precisely to prevent this kind of problem.</p>

          <pre><code>BEGIN TRANSACTION;

UPDATE Accounts SET balance = balance - 100 WHERE account_id = 1;
UPDATE Accounts SET balance = balance + 100 WHERE account_id = 2;

COMMIT;  -- both changes are saved
-- or on error: ROLLBACK; -- both changes are undone</code></pre>

          <p>The four fundamental properties that guarantee transactions behave correctly are
          called <strong>ACID</strong> (each letter names one property).</p>

          <h3>A — Atomicity</h3>
          <p>A transaction is treated as an <em>indivisible</em> unit: either all its operations
          take effect, or none do — "all or nothing." In the bank example above, if the second
          <code>UPDATE</code> fails (say, the account number doesn't exist), the DBMS automatically
          undoes the first <code>UPDATE</code> too (<code>ROLLBACK</code>) — preventing money from
          being subtracted without ever being credited anywhere.</p>

          <h3>C — Consistency</h3>
          <p>A transaction must move the database from one consistent state to another — all rules
          (constraints, foreign keys, triggers) must hold. For example, if there's a
          <code>balance >= 0</code> constraint and a transaction would push a balance negative, the
          DBMS rejects the entire transaction — an "illegal" state is never persisted.</p>

          <h3>I — Isolation</h3>
          <p>When multiple transactions run concurrently, they shouldn't interfere with each other
          — the result should look as if they ran one after another, in isolation. For example, if
          two users try to withdraw from the same account at the same time, isolation prevents both
          from "seeing" the same starting balance and both succeeding, which would push the balance
          negative. In practice, DBMSs offer isolation levels (e.g. <em>Read Committed</em>,
          <em>Serializable</em>) — stricter isolation means more safety but less concurrency.</p>

          <h3>D — Durability</h3>
          <p>Once a transaction is <code>COMMIT</code>ted, its effect must survive even if the
          system crashes the very next second (power loss, server failure). This is typically
          guaranteed by writing changes to disk and maintaining a write-ahead log — so that when the
          system restarts, it can recover every change up through the last successful
          <code>COMMIT</code>.</p>

          <table>
            <tr><th>Property</th><th>What it guarantees</th><th>Example</th></tr>
            <tr><td>Atomicity</td><td>All or nothing</td><td>In a transfer, both UPDATEs happen, or neither does</td></tr>
            <tr><td>Consistency</td><td>Rules are never violated</td><td>A balance is never left negative</td></tr>
            <tr><td>Isolation</td><td>Concurrent transactions don't interfere</td><td>Two simultaneous withdrawals never both see a stale balance</td></tr>
            <tr><td>Durability</td><td>Committed data is never lost</td><td>Even after a crash, a committed transaction's effect is recovered</td></tr>
          </table>

          <div class="callout">
            <strong>When do you need a transaction?</strong> Any operation that writes to multiple
            tables together (creating an order + decrementing inventory, registering a user +
            marking a welcome email as queued, etc.) should be wrapped in a transaction. A single
            plain <code>SELECT</code> or a single <code>UPDATE</code> usually doesn't need an
            explicit one — the DBMS automatically treats each on its own as a transaction.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Atomiklik (Atomicity) nimani anglatadi?", en: "What does Atomicity mean?" },
          options: [
            { uz: "Tranzaksiya faqat bitta ustunga ta'sir qiladi", en: "A transaction affects only one column" },
            { uz: "Tranzaksiyadagi barcha amallar yoki to'liq bajariladi, yoki hech biri bajarilmaydi", en: "Every operation in a transaction either fully happens, or none of them do" },
            { uz: "Tranzaksiya hech qachon bekor qilinmaydi", en: "A transaction can never be rolled back" },
            { uz: "Tranzaksiya faqat bir foydalanuvchi uchun ishlaydi", en: "A transaction only works for a single user" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Izolyatsiya (Isolation) xususiyati asosan nimaning oldini oladi?", en: "What does Isolation primarily prevent?" },
          options: [
            { uz: "Diskning to'lib qolishini", en: "The disk from filling up" },
            { uz: "Parallel ishlayotgan tranzaksiyalarning bir-biriga noto'g'ri ta'sir qilishini", en: "Concurrently running transactions from incorrectly interfering with each other" },
            { uz: "Ma'lumotlar bazasi nomining o'zgarishini", en: "The database's name from changing" },
            { uz: "Jadval sxemasining o'zgarishini", en: "The table schema from changing" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Barqarorlik (Durability) nimani kafolatlaydi?", en: "What does Durability guarantee?" },
          options: [
            { uz: "COMMIT qilingan ma'lumot tizim ishdan chiqsa ham yo'qolmasligini", en: "That committed data survives even a system crash" },
            { uz: "So'rovlar tezroq bajarilishini", en: "That queries run faster" },
            { uz: "Barcha ustunlar noyob bo'lishini", en: "That all columns are unique" },
            { uz: "Indekslar avtomatik yaratilishini", en: "That indexes are created automatically" },
          ],
          correct: 0,
        },
      ],
    },

    {
      id: "databases-06-nosql-intro",
      title: { uz: "NoSQL ma'lumotlar bazalariga kirish", en: "Introduction to NoSQL Databases" },
      content: {
        uz: `
          <p>Relyatsion ma'lumotlar bazalari (SQL) qat'iy sxema va kuchli izchillik talab
          qiladigan ko'plab tizimlar uchun ajoyib tanlov. Lekin 2000-yillarda internet
          kompaniyalari (Google, Amazon, Facebook) shunday hajm va tezlikda o'sib borgan
          ma'lumotlarga duch keldiki, qat'iy sxema va bitta serverga bog'liqlik cheklov bo'lib
          qoldi. Shu ehtiyojdan <strong>NoSQL</strong> ("Not Only SQL") ma'lumotlar bazalari
          yo'nalishi rivojlandi — ular moslashuvchan sxema va gorizontal kengaytirish
          (ko'plab serverlarga tarqatish) uchun loyihalangan.</p>

          <h3>To'rtta asosiy NoSQL toifasi</h3>

          <h4>1. Hujjat bazalari (Document stores)</h4>
          <p>Ma'lumot JSON'ga o'xshash "hujjatlar" ko'rinishida saqlanadi, har bir hujjat o'z
          ichida ichma-ich tuzilmalarga ega bo'lishi mumkin. Misol: <strong>MongoDB</strong>.</p>
          <pre><code>{
  "student_id": 101,
  "name": "Aziza",
  "courses": [
    { "title": "Algorithms", "grade": "A" },
    { "title": "Databases", "grade": "B+" }
  ]
}</code></pre>
          <p>E'tibor bering: bu yerda talaba va uning kurslari <em>bitta</em> hujjatda, JOIN
          talab qilmasdan saqlangan — relyatsion modeldagi kabi alohida jadvallarga bo'linmagan.</p>

          <h4>2. Kalit-qiymat bazalari (Key-value stores)</h4>
          <p>Eng sodda model: har bir qiymat noyob kalit orqali saqlanadi va olinadi — xuddi
          katta xesh-jadval (hash table) kabi. Misol: <strong>Redis</strong>. Odatda keshlash
          (caching), sessiya ma'lumotlarini saqlash uchun ishlatiladi — juda tez, lekin
          murakkab so'rovlar (masalan, "grade > B bo'lgan barcha talabalar") uchun mos emas.</p>

          <h4>3. Ustunli bazalar (Column-family / wide-column stores)</h4>
          <p>Ma'lumot qator bo'yicha emas, ustun guruhlari bo'yicha saqlanadi — bu juda katta
          hajmdagi ma'lumotni (masalan, milliardlab qatorli jurnal yozuvlari) tez yozish va
          tahlil qilish uchun optimallashtirilgan. Misol: <strong>Cassandra</strong>.</p>

          <h4>4. Grafik bazalar (Graph databases)</h4>
          <p>Ma'lumot tugunlar (nodes) va ular orasidagi bog'lanishlar (edges) sifatida
          saqlanadi — do'stlik tarmoqlari, tavsiya tizimlari kabi "kim kim bilan bog'liq"
          savollariga juda tez javob beradi. Misol: <strong>Neo4j</strong>.</p>

          <table>
            <tr><th>Toifa</th><th>Misol baza</th><th>Eng mos vazifa</th></tr>
            <tr><td>Document</td><td>MongoDB</td><td>Moslashuvchan, ichma-ich tuzilgan ma'lumotlar (masalan, mahsulot katalogi)</td></tr>
            <tr><td>Key-value</td><td>Redis</td><td>Keshlash, sessiyalar, tezkor lookup</td></tr>
            <tr><td>Column-family</td><td>Cassandra</td><td>Juda katta hajmli, tez yoziladigan ma'lumotlar</td></tr>
            <tr><td>Graph</td><td>Neo4j</td><td>Bog'lanishlarga asoslangan so'rovlar (ijtimoiy tarmoqlar)</td></tr>
          </table>

          <h3>CAP teoremasi — qisqacha</h3>
          <p>Taqsimlangan ma'lumotlar bazalarini loyihalashda <strong>CAP teoremasi</strong>
          muhim: tizim bir vaqtning o'zida uchta xususiyatning faqat ikkitasini to'liq
          ta'minlay oladi — <strong>Consistency</strong> (barcha node bir xil ma'lumotni
          ko'rsatishi), <strong>Availability</strong> (har doim javob berish) va
          <strong>Partition tolerance</strong> (tarmoq uzilishiga chidamlilik). Ko'p NoSQL
          bazalar tarmoq bo'linishi vaqtida Availability'ni Consistency'dan ustun qo'yadi
          (<em>eventual consistency</em> — ma'lumot oxir-oqibat izchil holatga keladi, lekin
          darhol emas), relyatsion bazalar esa odatda qat'iy izchillikni birinchi o'ringa
          qo'yadi.</p>

          <h3>SQL yoki NoSQL — qachon qaysi birini tanlash kerak?</h3>
          <ul>
            <li><strong>SQL tanlang</strong>, agar: ma'lumotlar orasida ko'p va murakkab
            bog'lanishlar bo'lsa, qat'iy izchillik (masalan, moliyaviy tranzaksiyalar) muhim
            bo'lsa, va sxema nisbatan barqaror bo'lsa.</li>
            <li><strong>NoSQL tanlang</strong>, agar: ma'lumot tuzilmasi tez-tez o'zgarib
            tursa (moslashuvchan sxema kerak bo'lsa), juda katta hajm va yuqori yozish
            tezligi talab qilinsa (masalan, IoT sensorlari, log'lar), yoki ma'lumot tabiiy
            ravishda hujjat/grafik ko'rinishida bo'lsa.</li>
          </ul>

          <div class="callout">
            <strong>Muhim eslatma:</strong> "NoSQL SQL'dan tezroq" degan umumiy da'vo noto'g'ri
            — ular turli muammolarni yechish uchun mo'ljallangan. Ko'p zamonaviy tizimlar
            <strong>gibrid yondashuv</strong>dan foydalanadi: asosiy tranzaksion ma'lumotlar
            uchun SQL (masalan, PostgreSQL), keshlash uchun Redis, va qidiruv/analitika uchun
            boshqa ixtisoslashgan bazalarni birgalikda ishlatadi.</p>
          </div>
        `,
        en: `
          <p>Relational (SQL) databases are an excellent choice for systems that need a strict
          schema and strong consistency. But in the 2000s, internet companies (Google, Amazon,
          Facebook) started facing data at such volume and speed that a rigid schema and reliance
          on a single server became a real limitation. This need gave rise to <strong>NoSQL</strong>
          ("Not Only SQL") databases — designed for flexible schemas and horizontal scaling
          (spreading data across many servers).</p>

          <h3>Four main NoSQL categories</h3>

          <h4>1. Document stores</h4>
          <p>Data is stored as JSON-like "documents," each of which can have nested internal
          structure. Example: <strong>MongoDB</strong>.</p>
          <pre><code>{
  "student_id": 101,
  "name": "Aziza",
  "courses": [
    { "title": "Algorithms", "grade": "A" },
    { "title": "Databases", "grade": "B+" }
  ]
}</code></pre>
          <p>Notice that here, a student and their courses live in <em>one</em> document, with no
          JOIN required — unlike the relational model, where they'd be split across separate
          tables.</p>

          <h4>2. Key-value stores</h4>
          <p>The simplest model: every value is stored and retrieved by a unique key — like a giant
          hash table. Example: <strong>Redis</strong>. Commonly used for caching and session
          storage — extremely fast, but poorly suited to complex queries (e.g. "all students with a
          grade above B").</p>

          <h4>3. Column-family (wide-column) stores</h4>
          <p>Data is stored by column groups rather than by row — optimized for writing and
          analyzing very large volumes of data (e.g. billions of log entries). Example:
          <strong>Cassandra</strong>.</p>

          <h4>4. Graph databases</h4>
          <p>Data is stored as nodes and the edges (relationships) between them — extremely fast at
          answering "who is connected to whom" questions, like social networks or recommendation
          systems. Example: <strong>Neo4j</strong>.</p>

          <table>
            <tr><th>Category</th><th>Example database</th><th>Best suited for</th></tr>
            <tr><td>Document</td><td>MongoDB</td><td>Flexible, nested data (e.g. a product catalog)</td></tr>
            <tr><td>Key-value</td><td>Redis</td><td>Caching, sessions, fast lookups</td></tr>
            <tr><td>Column-family</td><td>Cassandra</td><td>Very large-scale, write-heavy data</td></tr>
            <tr><td>Graph</td><td>Neo4j</td><td>Relationship-driven queries (social networks)</td></tr>
          </table>

          <h3>The CAP theorem — briefly</h3>
          <p>When designing distributed databases, the <strong>CAP theorem</strong> matters: a
          system can only fully guarantee two of three properties at once —
          <strong>Consistency</strong> (every node sees the same data), <strong>Availability</strong>
          (the system always responds), and <strong>Partition tolerance</strong> (resilience to
          network splits). Many NoSQL databases favor Availability over Consistency during a network
          partition (<em>eventual consistency</em> — data becomes consistent eventually, but not
          instantly), whereas relational databases usually prioritize strict consistency.</p>

          <h3>SQL or NoSQL — when to choose which?</h3>
          <ul>
            <li><strong>Choose SQL</strong> when: your data has many complex relationships, strict
            consistency matters (e.g., financial transactions), and the schema is relatively
            stable.</li>
            <li><strong>Choose NoSQL</strong> when: your data's shape changes frequently (you need a
            flexible schema), you need very large scale and high write throughput (e.g., IoT
            sensors, logs), or your data is naturally document- or graph-shaped.</li>
          </ul>

          <div class="callout">
            <strong>An important caveat:</strong> the blanket claim "NoSQL is faster than SQL" is
            wrong — they're built to solve different problems. Many modern systems use a
            <strong>hybrid approach</strong>: SQL (e.g. PostgreSQL) for core transactional data,
            Redis for caching, and other specialized databases for search or analytics — all working
            together.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Hujjat bazasi (document store) uchun qaysi baza misol bo'ladi?", en: "Which database is an example of a document store?" },
          options: [
            { uz: "MongoDB", en: "MongoDB" },
            { uz: "Redis", en: "Redis" },
            { uz: "Cassandra", en: "Cassandra" },
            { uz: "Neo4j", en: "Neo4j" },
          ],
          correct: 0,
        },
        {
          q: { uz: "CAP teoremasiga ko'ra, tizim bir vaqtda nechta xususiyatni to'liq ta'minlay oladi?", en: "According to the CAP theorem, how many properties can a system fully guarantee at once?" },
          options: [
            { uz: "Bittasini", en: "One" },
            { uz: "Ikkitasini", en: "Two" },
            { uz: "Uchtasini ham", en: "All three" },
            { uz: "Hech birini", en: "None" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Qaysi holatda NoSQL tanlash ko'proq mos keladi?", en: "In which situation is choosing NoSQL more appropriate?" },
          options: [
            { uz: "Ma'lumotlar orasida qat'iy, murakkab bog'lanishlar va bank darajasidagi izchillik kerak bo'lganda", en: "When data has strict, complex relationships and bank-level consistency is required" },
            { uz: "Ma'lumot tuzilmasi tez-tez o'zgarsa va juda katta hajm/yozish tezligi kerak bo'lsa", en: "When the data's shape changes often and very large scale/write throughput is needed" },
            { uz: "Faqat kichik statik veb-saytlar uchun", en: "Only for small static websites" },
            { uz: "Faqat bitta foydalanuvchi ishlatadigan tizimlarda", en: "Only in systems used by a single user" },
          ],
          correct: 1,
        },
      ],
    },
  ],
});
