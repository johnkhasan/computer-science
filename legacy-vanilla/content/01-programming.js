/* Module: Programming Fundamentals / Dasturlash asoslari */
window.CS_MODULES = window.CS_MODULES || [];
window.CS_MODULES.push({
  id: "programming",
  order: 1,
  icon: "💻",
  title: { uz: "Dasturlash asoslari", en: "Programming Fundamentals" },
  description: {
    uz: "Dasturlarning qanday bajarilishidan tortib o'zgaruvchilar, shartlar, tsikllar, funksiyalar, massivlar va rekursiyagacha — har qanday dasturlash tilini o'rganish uchun zarur bo'lgan asosiy tushunchalar.",
    en: "From how programs actually run to variables, conditionals, loops, functions, arrays, and recursion — the core building blocks you need before learning any specific programming language.",
  },
  lessons: [
    {
      id: "programming-01-compilation-interpretation",
      title: { uz: "Dastur qanday bajariladi: kompilyatsiya va interpretatsiya", en: "How Programs Run: Compilation and Interpretation" },
      content: {
        uz: `
          <p>Biz dasturlash tilida (Python, JavaScript, C++ kabi) kod yozganimizda, biz aslida
          <em>odamlar o'qiy oladigan</em> matn yozamiz. Lekin protsessor (CPU) faqat bitta tilni
          tushunadi — <strong>mashina kodi</strong> (machine code), ya'ni ikkilik sonlar ketma-ketligi.
          Demak, bizning manba kodimiz (source code) protsessor tushunadigan shaklga qandaydir
          yo'l bilan aylantirilishi kerak. Buning ikkita asosiy yondashuvi bor: <strong>kompilyatsiya
          (compilation)</strong> va <strong>interpretatsiya (interpretation)</strong>.</p>

          <h3>Kompilyatsiya: butun dasturni oldindan tarjima qilish</h3>
          <p>Kompilyatsiyada maxsus dastur — <strong>kompilyator</strong> — butun manba kodini bir
          marta o'qib chiqadi va uni to'liq mashina koduga (yoki oraliq formatga) aylantiradi hamda
          ijro etiladigan fayl (executable) hosil qiladi. Shundan keyin bu faylni istagancha marta,
          kompilyatorsiz ishga tushirish mumkin. C, C++, Rust, Go kabi tillar shu tarzda ishlaydi.</p>
          <pre><code>manba_kod.c  --[kompilyator]-->  dastur.exe

Foydalanuvchi keyin faqat dastur.exe faylini ishga tushiradi,
kompilyatsiya jarayoni endi kerak emas.</code></pre>
          <p>Kompilyatsiyaning afzalligi — natijaviy dastur odatda juda tez ishlaydi, chunki
          barcha tarjima ishi oldindan, bir marta qilib qo'yilgan. Kamchiligi — har bir operatsion
          tizim va protsessor arxitekturasi (Windows, macOS, ARM, x86) uchun alohida kompilyatsiya
          qilish talab qilinishi mumkin, va xatoni topish uchun butun dasturni qayta kompilyatsiya
          qilish kerak bo'ladi.</p>

          <h3>Interpretatsiya: qadam-baqadam bajarish</h3>
          <p><strong>Interpretator</strong> esa manba kodini oldindan to'liq mashina koduga
          aylantirmaydi. Buning o'rniga u kodni qatordan-qatorga o'qiydi va darhol bajaradi — xuddi
          tarjimon konferensiyada gapni eshitgan zahoti tarjima qilib bergani kabi. Python, Ruby va
          (an'anaviy tarzda) JavaScript shu tarzda ishlaydi. Interpretatorning afzalligi — dasturni
          yozish va sinab ko'rish tezroq: kodni o'zgartirib, darhol ishga tushirish mumkin, qayta
          kompilyatsiya qilish shart emas. Kamchiligi — dastur odatda kompilyatsiya qilingan dasturga
          nisbatan sekinroq ishlaydi, chunki tarjima jarayoni har safar, ishga tushirish paytida
          qayta-qayta bajariladi.</p>

          <h3>Oraliq yo'l: bayt-kod va Just-In-Time (JIT) kompilyatsiya</h3>
          <p>Ko'pgina zamonaviy tillar bu ikki yondashuvni birlashtiradi. Masalan, Java va Python
          avval manba kodni <strong>bayt-kod (bytecode)</strong> deb ataluvchi oraliq formatga
          kompilyatsiya qiladi — bu format haqiqiy mashina kodi emas, balki virtual mashina (masalan,
          Java Virtual Machine — JVM) tushunadigan universal ko'rsatmalar to'plami. Keyin bu
          bayt-kod interpretatsiya qilinadi yoki <strong>JIT kompilyatori</strong> yordamida ishga
          tushirish vaqtida (runtime) tezkor ravishda haqiqiy mashina koduga aylantiriladi. Zamonaviy
          JavaScript dvigatellari (masalan, brauzerlardagi V8) ham aynan shu JIT strategiyasidan
          foydalanadi — shu sababli JavaScript hozirgi kunda ilgarigidan ancha tezroq ishlaydi.</p>

          <table>
            <tr><th>Xususiyat</th><th>Kompilyatsiya</th><th>Interpretatsiya</th></tr>
            <tr><td>Bajarilish tezligi</td><td>Odatda tezroq</td><td>Odatda sekinroq</td></tr>
            <tr><td>Ishga tushirishdan oldin</td><td>To'liq tarjima kerak</td><td>Kerak emas</td></tr>
            <tr><td>Xatoni topish</td><td>Kompilyatsiya vaqtida</td><td>Bajarilish vaqtida</td></tr>
            <tr><td>Misol tillar</td><td>C, C++, Rust, Go</td><td>Python, Ruby, PHP</td></tr>
          </table>

          <h3>Nega bu farq muhim?</h3>
          <p>Bu farqni tushunish kod yozganda paydo bo'ladigan ikki turdagi xatoni farqlashga
          yordam beradi. <strong>Kompilyatsiya vaqtidagi xato (compile-time error)</strong> — bu
          sintaksis xatosi kabi narsa, u dastur ishga tushishidan oldin aniqlanadi. <strong>Bajarilish
          vaqtidagi xato (runtime error)</strong> esa dastur allaqachon ishlayotganda, masalan, nolga
          bo'lish kabi holatda yuzaga keladi. Interpretatsiya qilinadigan tillarda ko'p sintaksis
          xatolari ham faqat o'sha qator bajarilganda aniqlanadi, shuning uchun bunday tillarda
          "yashirin" xatolar ko'proq uchraydi.</p>

          <div class="callout">
            <strong>Analogiya:</strong> Kompilyatsiya — bu butun kitobni boshqa tilga oldindan
            tarjima qilib, keyin uni chop etishga o'xshaydi: bir marta ko'p mehnat, keyin tez
            o'qish. Interpretatsiya esa sinxron tarjimonga o'xshaydi: notiq gapirayotganda darhol
            tarjima qiladi — tezkor tayyorlanadi, lekin har safar tarjima jarayoni qaytariladi.</p>
          </div>
        `,
        en: `
          <p>When we write code in a programming language (Python, JavaScript, C++, and so on), we
          are really writing text meant for <em>humans</em> to read. But the processor (CPU)
          understands only one language — <strong>machine code</strong>, a sequence of binary
          numbers. So our source code has to be translated into something the processor can run.
          There are two main approaches to doing that: <strong>compilation</strong> and
          <strong>interpretation</strong>.</p>

          <h3>Compilation: translating the whole program ahead of time</h3>
          <p>With compilation, a special program — the <strong>compiler</strong> — reads the entire
          source code once and translates it completely into machine code (or an intermediate
          format), producing an executable file. That file can then be run as many times as you
          like without the compiler being involved again. Languages like C, C++, Rust, and Go work
          this way.</p>
          <pre><code>source_code.c  --[compiler]-->  program.exe

The user then just runs program.exe;
the compilation step is no longer needed.</code></pre>
          <p>The advantage of compilation is that the resulting program usually runs very fast,
          because all the translation work was done once, up front. The downside is that you often
          need a separate compilation step for each operating system and processor architecture
          (Windows, macOS, ARM, x86), and finding a bug means recompiling the whole program.</p>

          <h3>Interpretation: running step by step</h3>
          <p>An <strong>interpreter</strong>, by contrast, does not translate the source code into
          machine code ahead of time. Instead, it reads the code line by line and executes it
          immediately — much like a live interpreter translating a speech as it's being spoken.
          Python, Ruby, and (traditionally) JavaScript work this way. The advantage is that writing
          and testing code is faster: you can change a line and run it right away, with no separate
          build step. The downside is that the program typically runs slower than a compiled one,
          because the translation happens over and over, every time the program runs.</p>

          <h3>A middle ground: bytecode and Just-In-Time (JIT) compilation</h3>
          <p>Many modern languages combine both approaches. Java and Python, for example, first
          compile the source code into an intermediate format called <strong>bytecode</strong> —
          not real machine code, but a universal instruction set understood by a virtual machine
          (like the Java Virtual Machine, or JVM). That bytecode is then either interpreted, or
          converted into real machine code on the fly at runtime by a <strong>JIT compiler</strong>
          ("Just-In-Time"). Modern JavaScript engines (like V8 inside browsers) use exactly this JIT
          strategy — which is why JavaScript runs much faster today than it used to.</p>

          <table>
            <tr><th>Property</th><th>Compilation</th><th>Interpretation</th></tr>
            <tr><td>Execution speed</td><td>Usually faster</td><td>Usually slower</td></tr>
            <tr><td>Before running</td><td>Full translation required</td><td>Not required</td></tr>
            <tr><td>Error detection</td><td>At compile time</td><td>At run time</td></tr>
            <tr><td>Example languages</td><td>C, C++, Rust, Go</td><td>Python, Ruby, PHP</td></tr>
          </table>

          <h3>Why this distinction matters</h3>
          <p>Understanding this helps you tell apart two kinds of errors you'll run into while
          coding. A <strong>compile-time error</strong> — like a syntax mistake — is caught before
          the program ever runs. A <strong>runtime error</strong> happens while the program is
          already executing, such as dividing by zero. In interpreted languages, many syntax
          mistakes are only caught when that particular line actually runs, which is why "hidden"
          bugs are more common in such languages until you actually exercise that code path.</p>

          <div class="callout">
            <strong>Analogy:</strong> Compilation is like translating an entire book into another
            language ahead of time and then printing it: a lot of upfront work, but fast reading
            afterward. Interpretation is like a live interpreter at a conference: they translate as
            the speaker talks — quick to start, but the translation work repeats every single time.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Kompilyatsiya va interpretatsiya o'rtasidagi asosiy farq nima?", en: "What is the main difference between compilation and interpretation?" },
          options: [
            { uz: "Kompilyatsiya butun dasturni oldindan mashina koduga aylantiradi, interpretatsiya esa qatordan-qatorga bajaradi", en: "Compilation translates the whole program to machine code up front; interpretation runs it line by line" },
            { uz: "Ular aynan bir xil jarayon, faqat nomi boshqacha", en: "They are the exact same process with a different name" },
            { uz: "Interpretatsiya faqat C tilida ishlatiladi", en: "Interpretation is only used in C" },
            { uz: "Kompilyatsiya faqat veb-brauzerlarda ishlatiladi", en: "Compilation is only used in web browsers" },
          ],
          correct: 0,
        },
        {
          q: { uz: "JIT (Just-In-Time) kompilyatsiyaning vazifasi nima?", en: "What does JIT (Just-In-Time) compilation do?" },
          options: [
            { uz: "Kodni yozishdan oldin uni o'chirib tashlaydi", en: "It deletes code before it is written" },
            { uz: "Bayt-kodni ishga tushirish vaqtida tezkor ravishda mashina koduga aylantiradi", en: "It converts bytecode into machine code on the fly at runtime" },
            { uz: "Faqat matnli fayllarni o'qiydi", en: "It only reads text files" },
            { uz: "Dasturni internetga yuklaydi", en: "It uploads the program to the internet" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Quyidagilardan qaysi biri odatda interpretatsiya qilinadigan til hisoblanadi?", en: "Which of the following is typically an interpreted language?" },
          options: [
            { uz: "C", en: "C" },
            { uz: "Rust", en: "Rust" },
            { uz: "Python", en: "Python" },
            { uz: "Go", en: "Go" },
          ],
          correct: 2,
        },
      ],
    },

    {
      id: "programming-02-variables-types-operators",
      title: { uz: "O'zgaruvchilar, ma'lumot turlari va operatorlar", en: "Variables, Data Types, and Operators" },
      content: {
        uz: `
          <p>Har qanday dasturning yuragi — <strong>ma'lumot bilan ishlash</strong>dir. Buning uchun
          eng asosiy vosita — <strong>o'zgaruvchi (variable)</strong>. O'zgaruvchi — bu xotiradagi
          ma'lum bir joyga qo'yilgan "nom yorlig'i" bo'lib, u orqali biz qandaydir qiymatni saqlab,
          keyinroq unga murojaat qilishimiz mumkin.</p>

          <h3>O'zgaruvchi nima va u qanday ishlaydi</h3>
          <p>O'zgaruvchini qutiga o'xshatish mumkin: qutining ustiga nom yozilgan (masalan,
          <code>yosh</code>), qutining ichida esa qandaydir qiymat yotadi (masalan, <code>25</code>).
          O'zgaruvchiga qiymat berish jarayoni <strong>tayinlash (assignment)</strong> deb ataladi
          va odatda <code>=</code> belgisi bilan ifodalanadi.</p>
          <pre><code>yosh = 25
ism = "Aziz"
narx = 19.99

# O'zgaruvchi qiymatini o'zgartirish mumkin:
yosh = yosh + 1   # endi yosh = 26</code></pre>
          <p>Diqqat qiling: dasturlashda <code>=</code> matematikadagi "tenglik" emas, balki
          "o'ngdagi qiymatni hisoblab, natijani chapdagi o'zgaruvchiga saqla" degan ma'noni
          bildiradi. Shu sababli <code>yosh = yosh + 1</code> yozuvi matematik jihatdan g'alati
          ko'rinsa-da, dasturlashda mutlaqo to'g'ri va tez-tez ishlatiladi.</p>

          <h3>Asosiy ma'lumot turlari (data types)</h3>
          <p>Har bir qiymat qandaydir <strong>turga (type)</strong> ega, va tur qiymat ustida qanday
          amallar bajarish mumkinligini belgilaydi. Eng asosiy turlar:</p>
          <ul>
            <li><strong>Butun son (integer, int)</strong> — kasrsiz sonlar: <code>5</code>,
            <code>-42</code>, <code>0</code>.</li>
            <li><strong>Haqiqiy son (float/double)</strong> — kasrli sonlar: <code>3.14</code>,
            <code>-0.5</code>.</li>
            <li><strong>Mantiqiy qiymat (boolean, bool)</strong> — faqat ikkita qiymat:
            <code>True</code> (rost) yoki <code>False</code> (yolg'on).</li>
            <li><strong>Satr (string, str)</strong> — matn: <code>"salom"</code>, <code>"12345"</code>
            (diqqat: qo'shtirnoq ichidagi <code>"12345"</code> son emas, matn hisoblanadi).</li>
          </ul>
          <p>Ba'zi tillar (Python, JavaScript) <strong>dinamik tiplashtirilgan (dynamically typed)</strong>
          bo'lib, o'zgaruvchining turi ishga tushirish vaqtida avtomatik aniqlanadi va hatto
          o'zgarishi mumkin. Boshqa tillar (C, Java) <strong>statik tiplashtirilgan (statically
          typed)</strong> bo'lib, o'zgaruvchining turi kod yozilganda aniq ko'rsatilishi va o'zgarmasligi
          kerak. Statik tiplash xatolarni erta topishga yordam beradi, dinamik tiplash esa kodni
          yozishni tezlashtiradi.</p>

          <h3>Operatorlar: qiymatlar ustida amal bajarish</h3>
          <p><strong>Arifmetik operatorlar</strong> sonlar ustida hisob-kitob qiladi:</p>
          <pre><code>7 + 3   # = 10  (qo'shish)
7 - 3   # = 4   (ayirish)
7 * 3   # = 21  (ko'paytirish)
7 / 3   # = 2.33...  (bo'lish)
7 // 3  # = 2   (butun qismli bo'lish)
7 % 3   # = 1   (qoldiq / modul)
7 ** 2  # = 49  (darajaga ko'tarish)</code></pre>
          <p><strong>Solishtirish operatorlari</strong> ikkita qiymatni solishtirib, mantiqiy natija
          (True/False) qaytaradi: <code>==</code> (teng), <code>!=</code> (teng emas),
          <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>.</p>
          <p><strong>Mantiqiy operatorlar</strong> mantiqiy qiymatlarni birlashtiradi:
          <code>and</code> (ikkalasi ham rost bo'lsa rost), <code>or</code> (kamida bittasi rost
          bo'lsa rost), <code>not</code> (qiymatni teskarisiga o'zgartiradi).</p>

          <div class="callout">
            <strong>Diqqat, keng tarqalgan xato:</strong> <code>=</code> (tayinlash) va <code>==</code>
            (solishtirish) — ikki xil narsa! <code>yosh = 18</code> — bu <code>yosh</code>ga 18
            qiymatini beradi. <code>yosh == 18</code> esa <code>yosh</code> haqiqatan ham 18ga
            tengmi-yo'qmi, shuni tekshiradi va True yoki False qaytaradi. Bu ikkitasini
            chalkashtirish boshlang'ich dasturchilarning eng ko'p uchraydigan xatolaridan biri.</p>
          </div>

          <h3>Konstantalar va o'zgaruvchi nomlash qoidalari</h3>
          <p>Ba'zi qiymatlar dastur davomida hech qachon o'zgarmasligi kerak — ularni
          <strong>konstanta (constant)</strong> deb belgilash mumkin (ko'p tillarda katta harflar
          bilan yoziladi, masalan <code>MAX_SPEED = 120</code>). O'zgaruvchi nomlari odatda kichik
          harflar va pastki chiziqcha bilan yoziladi (<code>umumiy_narx</code>), mazmunli va
          tushunarli bo'lishi kerak — <code>x</code> yoki <code>a1</code> kabi nomlar o'rniga
          <code>talabalar_soni</code> kabi nom kodni ancha o'qishga oson qiladi.</p>
        `,
        en: `
          <p>At the heart of every program is <strong>working with data</strong>. The most basic
          tool for that is the <strong>variable</strong>. A variable is a named location in memory
          that lets us store a value and refer back to it later.</p>

          <h3>What a variable is and how it works</h3>
          <p>You can picture a variable as a labeled box: the label is its name (e.g., <code>age</code>),
          and inside the box sits some value (e.g., <code>25</code>). Giving a variable a value is
          called <strong>assignment</strong>, usually written with the <code>=</code> sign.</p>
          <pre><code>age = 25
name = "Aziz"
price = 19.99

# A variable's value can be changed:
age = age + 1   # now age = 26</code></pre>
          <p>Note that in programming, <code>=</code> is not mathematical "equality" — it means
          "evaluate the right side, and store the result in the variable on the left." That's why
          <code>age = age + 1</code> looks strange mathematically but is perfectly valid and common
          in programming.</p>

          <h3>Core data types</h3>
          <p>Every value has a <strong>type</strong>, and the type determines what operations can be
          performed on it. The most fundamental types are:</p>
          <ul>
            <li><strong>Integer (int)</strong> — whole numbers with no fraction: <code>5</code>,
            <code>-42</code>, <code>0</code>.</li>
            <li><strong>Float/double</strong> — numbers with a fractional part: <code>3.14</code>,
            <code>-0.5</code>.</li>
            <li><strong>Boolean (bool)</strong> — exactly two values: <code>True</code> or
            <code>False</code>.</li>
            <li><strong>String (str)</strong> — text: <code>"hello"</code>, <code>"12345"</code>
            (note: <code>"12345"</code> in quotes is text, not a number).</li>
          </ul>
          <p>Some languages (Python, JavaScript) are <strong>dynamically typed</strong> — a
          variable's type is figured out automatically at runtime and can even change. Others (C,
          Java) are <strong>statically typed</strong> — a variable's type must be declared explicitly
          in the code and cannot change. Static typing helps catch errors early; dynamic typing
          makes writing code faster.</p>

          <h3>Operators: performing actions on values</h3>
          <p><strong>Arithmetic operators</strong> perform calculations on numbers:</p>
          <pre><code>7 + 3   # = 10  (addition)
7 - 3   # = 4   (subtraction)
7 * 3   # = 21  (multiplication)
7 / 3   # = 2.33...  (division)
7 // 3  # = 2   (integer/floor division)
7 % 3   # = 1   (remainder / modulo)
7 ** 2  # = 49  (exponentiation)</code></pre>
          <p><strong>Comparison operators</strong> compare two values and return a boolean result:
          <code>==</code> (equal), <code>!=</code> (not equal), <code>&gt;</code>, <code>&lt;</code>,
          <code>&gt;=</code>, <code>&lt;=</code>.</p>
          <p><strong>Logical operators</strong> combine boolean values: <code>and</code> (true only
          if both are true), <code>or</code> (true if at least one is true), <code>not</code>
          (flips a value).</p>

          <div class="callout">
            <strong>Watch out — a very common mistake:</strong> <code>=</code> (assignment) and
            <code>==</code> (comparison) are two different things! <code>age = 18</code> assigns 18
            to <code>age</code>. <code>age == 18</code> checks whether <code>age</code> is actually
            equal to 18, returning True or False. Mixing these up is one of the most common
            beginner mistakes.</p>
          </div>

          <h3>Constants and variable naming conventions</h3>
          <p>Some values should never change during a program's run — these can be marked as
          <strong>constants</strong> (often written in all caps, e.g., <code>MAX_SPEED = 120</code>).
          Variable names are usually written in lowercase with underscores (<code>total_price</code>)
          and should be meaningful and descriptive — a name like <code>student_count</code> makes
          code far easier to read than a vague name like <code>x</code> or <code>a1</code>.</p>
        `,
      },
      quiz: [
        {
          q: { uz: "Dasturlashda <code>=</code> belgisi nimani anglatadi?", en: "In programming, what does the <code>=</code> sign mean?" },
          options: [
            { uz: "Ikki qiymatning tengligini tekshiradi", en: "It checks whether two values are equal" },
            { uz: "O'ngdagi qiymatni hisoblab, chapdagi o'zgaruvchiga saqlaydi (tayinlash)", en: "It evaluates the right side and stores it in the variable on the left (assignment)" },
            { uz: "Faqat matn bilan ishlaydi", en: "It only works with text" },
            { uz: "Dasturni to'xtatadi", en: "It stops the program" },
          ],
          correct: 1,
        },
        {
          q: { uz: "7 % 3 amalining natijasi nechaga teng?", en: "What is the result of 7 % 3?" },
          options: [ { uz: "2", en: "2" }, { uz: "1", en: "1" }, { uz: "2.33", en: "2.33" }, { uz: "21", en: "21" } ],
          correct: 1,
        },
        {
          q: { uz: "Statik tiplashtirilgan til bilan dinamik tiplashtirilgan til o'rtasidagi farq nima?", en: "What is the difference between a statically typed and a dynamically typed language?" },
          options: [
            { uz: "Statik tilda tur kod yozilganda aniqlanadi va o'zgarmaydi, dinamikda esa ishga tushirish vaqtida aniqlanadi", en: "In a statically typed language the type is fixed when the code is written; in a dynamic one it's determined at runtime" },
            { uz: "Dinamik tillarda o'zgaruvchi bo'lmaydi", en: "Dynamic languages have no variables" },
            { uz: "Statik tillar faqat matn bilan ishlaydi", en: "Static languages only work with text" },
            { uz: "Ular bir xil narsa", en: "They are the same thing" },
          ],
          correct: 0,
        },
      ],
    },

    {
      id: "programming-03-conditionals",
      title: { uz: "Shart operatorlari: if / else / else if", en: "Conditionals: if / else / else if" },
      content: {
        uz: `
          <p>Dasturlarning aksariyati shunchaki qatordan-qatorga ketma-ket bajarilib qolmaydi — ular
          <strong>qaror qabul qilishi</strong> kerak: "agar foydalanuvchi 18 yoshdan katta bo'lsa,
          ruxsat ber", "agar hisob balansi yetarli bo'lsa, to'lovni amalga oshir". Buning uchun
          <strong>shart operatorlari (conditional statements)</strong> ishlatiladi.</p>

          <h3>Oddiy <code>if</code> operatori</h3>
          <p><code>if</code> operatori mantiqiy shartni tekshiradi: agar shart <strong>True</strong>
          bo'lsa, unga tegishli kod bloki bajariladi; agar <strong>False</strong> bo'lsa, o'sha
          blok butunlay o'tkazib yuboriladi.</p>
          <pre><code>yosh = 20

if yosh >= 18:
    chop_et("Sizga ruxsat berildi")</code></pre>
          <p>Bu yerda <code>yosh >= 18</code> — shart. Agar u True bo'lsa (bizning holatda shunday,
          chunki 20 >= 18), ichkaridagi qator bajariladi. Diqqat qiling: shartga tegishli kod blokini
          ajratib ko'rsatish uchun ko'plab tillarda <strong>siljitish (indentation)</strong> yoki
          jingalak qavslar <code>{ }</code> ishlatiladi — bu qaysi qatorlar shart ostida ekanini
          bildiradi.</p>

          <h3><code>else</code>: shart yolg'on bo'lganda nima qilish kerak</h3>
          <p><code>else</code> bloki shart <strong>False</strong> bo'lganda bajariladigan
          muqobil yo'lni belgilaydi:</p>
          <pre><code>yosh = 15

if yosh >= 18:
    chop_et("Sizga ruxsat berildi")
else:
    chop_et("Kechirasiz, sizga hali ruxsat yo'q")</code></pre>
          <p>Bu ikki yo'ldan faqat bittasi bajariladi — hech qachon ikkalasi ham, hech qachon
          hech biri emas.</p>

          <h3><code>elif</code> / <code>else if</code>: bir nechta shartni ketma-ket tekshirish</h3>
          <p>Ba'zan ikki variantdan ko'proq bo'lishi mumkin. Bunday holatda <code>elif</code>
          (Python) yoki <code>else if</code> (JavaScript, Java, C++) ishlatiladi:</p>
          <pre><code>ball = 73

if ball >= 90:
    baho = "A"
elif ball >= 80:
    baho = "B"
elif ball >= 70:
    baho = "C"
else:
    baho = "F"

# ball = 73 bo'lgani uchun natija: baho = "C"</code></pre>
          <p>Muhim jihat: shartlar <strong>yuqoridan pastga qarab, ketma-ket</strong> tekshiriladi va
          birinchi True bo'lgan shart topilgan zahoti, qolgan barcha shartlar tekshirilmasdan
          o'tkazib yuboriladi. Shuning uchun tartib muhim: agar <code>ball >= 70</code> shartini
          birinchi qo'ysak, 73 ball uchun ham "C" bo'lib qoladi, lekin 95 ball uchun ham xato
          ravishda "C" chiqib qoladi (chunki 95 >= 70 ham True). Shu sababli shartlar odatda eng
          qattiq (tor) dan eng bo'sh (keng) ga qarab tartiblanadi.</p>

          <h3>Shartlarni ichma-ich joylashtirish va murakkab shartlar</h3>
          <p>Shart bloklari ichiga boshqa shart bloklarini joylashtirish mumkin (nested
          conditionals), va shartlarni <code>and</code>, <code>or</code>, <code>not</code>
          operatorlari bilan birlashtirib, murakkabroq mantiq yaratish mumkin:</p>
          <pre><code>yosh = 25
guvohnoma_bor = True

if yosh >= 18 and guvohnoma_bor:
    chop_et("Haydash mumkin")
else:
    chop_et("Haydash mumkin emas")</code></pre>

          <div class="callout">
            <strong>Analogiya:</strong> Shart operatorlarini yo'l ayirg'ichga o'xshatish mumkin.
            Har bir chorraha (shart) sizni ikki yo'ldan biriga yo'naltiradi. <code>elif</code>
            zanjiri esa bir nechta ketma-ket chorrahalarga o'xshaydi — birinchi to'g'ri yo'l
            topilgan zahoti, siz o'sha yo'ldan yurasiz va qolganlariga qaramaysiz ham.</p>
          </div>

          <h3>Keng tarqalgan xatolar</h3>
          <ul>
            <li>Shartni <code>=</code> bilan yozish (<code>if yosh = 18</code>) — bu xato, kerakli
            operator <code>==</code>.</li>
            <li><code>elif</code> zanjirida shartlarni noto'g'ri tartibda joylashtirish (yuqorida
            ko'rsatilganidek).</li>
            <li>Har bir holatni <code>if</code> bilan alohida tekshirish o'rniga <code>elif</code>
            dan foydalanmaslik — bu kodni sekinlashtirishi va noaniq qilishi mumkin.</li>
          </ul>
        `,
        en: `
          <p>Most programs don't just run line by line in a straight sequence — they need to
          <strong>make decisions</strong>: "if the user is over 18, allow access," "if the account
          balance is sufficient, process the payment." This is what <strong>conditional
          statements</strong> are for.</p>

          <h3>The basic <code>if</code> statement</h3>
          <p>An <code>if</code> statement checks a boolean condition: if the condition is
          <strong>True</strong>, the associated block of code runs; if it's <strong>False</strong>,
          the block is skipped entirely.</p>
          <pre><code>age = 20

if age >= 18:
    print("Access granted")</code></pre>
          <p>Here, <code>age >= 18</code> is the condition. Since it's True (20 is indeed >= 18), the
          line inside runs. Note that most languages mark which lines belong to a condition using
          <strong>indentation</strong> or curly braces <code>{ }</code> — this shows which lines are
          "inside" the condition.</p>

          <h3><code>else</code>: what to do when the condition is false</h3>
          <p>An <code>else</code> block defines the alternate path taken when the condition is
          <strong>False</strong>:</p>
          <pre><code>age = 15

if age >= 18:
    print("Access granted")
else:
    print("Sorry, you don't have access yet")</code></pre>
          <p>Exactly one of these two paths runs — never both, never neither.</p>

          <h3><code>elif</code> / <code>else if</code>: checking multiple conditions in sequence</h3>
          <p>Sometimes there are more than two possibilities. For that, use <code>elif</code>
          (Python) or <code>else if</code> (JavaScript, Java, C++):</p>
          <pre><code>score = 73

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"

# since score = 73, the result is: grade = "C"</code></pre>
          <p>An important detail: conditions are checked <strong>from top to bottom, in order</strong>,
          and as soon as the first True condition is found, all the remaining conditions are
          skipped without being checked. That's why order matters: if you put <code>score >= 70</code>
          first, a score of 73 would still give "C," but a score of 95 would also incorrectly get "C"
          (since 95 >= 70 is also True). This is why conditions are usually ordered from most strict
          (narrow) to least strict (broad).</p>

          <h3>Nesting conditionals and building complex conditions</h3>
          <p>Conditional blocks can be nested inside other conditional blocks, and conditions can be
          combined with <code>and</code>, <code>or</code>, and <code>not</code> to build more
          complex logic:</p>
          <pre><code>age = 25
has_license = True

if age >= 18 and has_license:
    print("Allowed to drive")
else:
    print("Not allowed to drive")</code></pre>

          <div class="callout">
            <strong>Analogy:</strong> Think of conditionals as a fork in the road. Each junction (a
            condition) sends you down one of two paths. An <code>elif</code> chain is like a series
            of consecutive junctions — the moment the right path is found, you take it and never
            even look at the remaining ones.</p>
          </div>

          <h3>Common mistakes</h3>
          <ul>
            <li>Writing a condition with <code>=</code> instead of <code>==</code> (e.g.,
            <code>if age = 18</code> is wrong).</li>
            <li>Ordering conditions incorrectly in an <code>elif</code> chain (as shown above).</li>
            <li>Using separate <code>if</code> statements for each case instead of <code>elif</code>,
            which can make code slower and less clear.</li>
          </ul>
        `,
      },
      quiz: [
        {
          q: { uz: "elif zanjirida shartlar qanday tartibda tekshiriladi?", en: "In an elif chain, in what order are conditions checked?" },
          options: [
            { uz: "Tasodifiy tartibda", en: "In random order" },
            { uz: "Yuqoridan pastga, birinchi True topilgan zahoti to'xtaydi", en: "Top to bottom, stopping as soon as the first True condition is found" },
            { uz: "Pastdan yuqoriga", en: "Bottom to top" },
            { uz: "Barcha shartlar har doim tekshiriladi", en: "All conditions are always checked, regardless" },
          ],
          correct: 1,
        },
        {
          q: { uz: "\"if yosh = 18\" yozuvida qanday xato bor?", en: "What is wrong with writing \"if age = 18\"?" },
          options: [
            { uz: "Hech qanday xato yo'q", en: "There is no mistake" },
            { uz: "Solishtirish uchun == emas, = ishlatilgan", en: "It uses = instead of == for comparison" },
            { uz: "yosh o'zgaruvchisi mavjud emas", en: "The variable age does not exist" },
            { uz: "18 soni noto'g'ri", en: "The number 18 is invalid" },
          ],
          correct: 1,
        },
        {
          q: { uz: "ball = 95 bo'lganda, avvalgi darsdagi kabi elif zanjirida (>=90 -> A, >=80 -> B, >=70 -> C, else F) baho nechaga teng bo'ladi?", en: "If score = 95, using the elif chain from the lesson (>=90 -> A, >=80 -> B, >=70 -> C, else F), what is the resulting grade?" },
          options: [ { uz: "A", en: "A" }, { uz: "B", en: "B" }, { uz: "C", en: "C" }, { uz: "F", en: "F" } ],
          correct: 0,
        },
      ],
    },

    {
      id: "programming-04-loops",
      title: { uz: "Tsikllar: for va while", en: "Loops: for and while" },
      content: {
        uz: `
          <p>Ko'p vaziyatlarda bir xil amalni bir necha marta takrorlash kerak bo'ladi — masalan,
          ro'yxatdagi har bir elementni chop etish yoki foydalanuvchidan to'g'ri parol kiritilguncha
          so'rash. Bu holatlarda kodni qo'lda o'n marta nusxalash o'rniga <strong>tsikllar
          (loops)</strong> ishlatiladi.</p>

          <h3><code>for</code> tsikli: ma'lum sonli takrorlash</h3>
          <p><code>for</code> tsikli odatda oldindan ma'lum bo'lgan ketma-ketlik (ro'yxat, diapazon)
          bo'ylab yurish uchun ishlatiladi:</p>
          <pre><code>for i in range(5):
    chop_et(i)

# Natija: 0, 1, 2, 3, 4 (5 marta takrorlanadi)</code></pre>
          <p><code>range(5)</code> — 0 dan 4 gacha (5 taga qadar, lekin 5 ni o'z ichiga olmagan)
          sonlar ketma-ketligini beradi. <code>for</code> tsikli ro'yxat elementlari bo'ylab ham
          yurishi mumkin:</p>
          <pre><code>mevalar = ["olma", "anor", "uzum"]
for meva in mevalar:
    chop_et(meva)

# Natija: olma, anor, uzum</code></pre>

          <h3><code>while</code> tsikli: shart True bo'lguncha takrorlash</h3>
          <p><code>while</code> tsikli oldindan takrorlar sonini bilmasak, lekin qandaydir shart
          rost bo'lgunicha davom etishimiz kerak bo'lganda ishlatiladi:</p>
          <pre><code>hisoblagich = 0
while hisoblagich < 5:
    chop_et(hisoblagich)
    hisoblagich = hisoblagich + 1

# Natija: 0, 1, 2, 3, 4</code></pre>
          <p>Har bir takrorlanishda shart (<code>hisoblagich < 5</code>) qayta tekshiriladi. Shart
          False bo'lgan zahoti, tsikl to'xtaydi.</p>

          <div class="callout">
            <strong>Diqqat, cheksiz tsikl xavfi:</strong> <code>while</code> tsiklida shart hech
            qachon False bo'lmasa, tsikl <strong>abadiy</strong> ishlaydi va dastur "osilib qoladi".
            Har doim tsikl ichida shart o'zgarishiga (masalan, <code>hisoblagich</code>ni oshirishga)
            ishonch hosil qiling. <code>for</code> tsiklida bu muammo kamroq uchraydi, chunki
            takrorlanish soni odatda oldindan aniq belgilangan bo'ladi.</p>
          </div>

          <h3><code>break</code> va <code>continue</code>: tsikl oqimini boshqarish</h3>
          <p><code>break</code> operatori tsiklni darhol, muddatidan oldin to'xtatadi:</p>
          <pre><code>for son in [2, 4, 7, 8, 10]:
    if son == 7:
        break
    chop_et(son)

# Natija: 2, 4 (7ga yetganda tsikl to'xtaydi)</code></pre>
          <p><code>continue</code> operatori esa faqat joriy takrorlanishni o'tkazib yuboradi va
          tsiklning keyingi qadamiga o'tadi (tsiklni butunlay to'xtatmaydi):</p>
          <pre><code>for son in [1, 2, 3, 4, 5]:
    if son % 2 == 0:
        continue
    chop_et(son)

# Natija: 1, 3, 5 (juft sonlar o'tkazib yuboriladi)</code></pre>

          <h3>Tsiklni tanlash: qachon <code>for</code>, qachon <code>while</code>?</h3>
          <p>Umumiy qoida: agar takrorlanishlar soni oldindan ma'lum bo'lsa yoki siz allaqachon
          mavjud bo'lgan to'plam (ro'yxat, satr) bo'ylab yurmoqchi bo'lsangiz — <code>for</code>
          ishlating. Agar takrorlanish qачon tugashi noma'lum bo'lib, faqat qandaydir shartga bog'liq
          bo'lsa (masalan, "foydalanuvchi to'g'ri javob berguncha so'rash") — <code>while</code>
          ishlating.</p>

          <h3>Ichma-ich tsikllar (nested loops)</h3>
          <p>Tsikl ichiga boshqa tsikl joylashtirish mumkin — bu, masalan, ikki o'lchovli
          jadval yoki katak (grid) bilan ishlashda foydali:</p>
          <pre><code>for qator in range(3):
    for ustun in range(3):
        chop_et(qator, ustun)

# Natija: (0,0) (0,1) (0,2) (1,0) (1,1) (1,2) (2,0) (2,1) (2,2)</code></pre>
          <p>Bunda ichki tsikl har bir tashqi tsikl qadami uchun <strong>to'liq</strong> qayta
          ishga tushadi — shuning uchun umumiy takrorlanishlar soni ikkala tsikl uzunliklarining
          ko'paytmasiga teng (bu yerda 3 × 3 = 9).</p>
        `,
        en: `
          <p>Many situations call for repeating the same action multiple times — printing every
          item in a list, or asking the user for input until they type a valid password. Instead of
          copying code by hand ten times, we use <strong>loops</strong>.</p>

          <h3>The <code>for</code> loop: repeating a known number of times</h3>
          <p>A <code>for</code> loop is typically used to walk through a sequence (a list, a range)
          you already know:</p>
          <pre><code>for i in range(5):
    print(i)

# Output: 0, 1, 2, 3, 4 (runs 5 times)</code></pre>
          <p><code>range(5)</code> produces the sequence of numbers from 0 to 4 (up to but not
          including 5). A <code>for</code> loop can also walk through the elements of a list:</p>
          <pre><code>fruits = ["apple", "pomegranate", "grape"]
for fruit in fruits:
    print(fruit)

# Output: apple, pomegranate, grape</code></pre>

          <h3>The <code>while</code> loop: repeating until a condition is true</h3>
          <p>A <code>while</code> loop is used when you don't know the number of repetitions in
          advance, but you need to keep going as long as some condition holds:</p>
          <pre><code>counter = 0
while counter < 5:
    print(counter)
    counter = counter + 1

# Output: 0, 1, 2, 3, 4</code></pre>
          <p>The condition (<code>counter < 5</code>) is re-checked on every iteration. As soon as it
          becomes False, the loop stops.</p>

          <div class="callout">
            <strong>Watch out — infinite loop risk:</strong> if the condition in a <code>while</code>
            loop never becomes False, the loop runs <strong>forever</strong> and the program hangs.
            Always make sure something inside the loop changes the condition (e.g., incrementing
            <code>counter</code>). This is less of a risk with <code>for</code> loops, since the
            number of iterations is usually determined up front.</p>
          </div>

          <h3><code>break</code> and <code>continue</code>: controlling loop flow</h3>
          <p><code>break</code> stops a loop immediately, before it would naturally finish:</p>
          <pre><code>for n in [2, 4, 7, 8, 10]:
    if n == 7:
        break
    print(n)

# Output: 2, 4 (the loop stops once it reaches 7)</code></pre>
          <p><code>continue</code> only skips the current iteration and moves on to the next step of
          the loop (it does not stop the loop entirely):</p>
          <pre><code>for n in [1, 2, 3, 4, 5]:
    if n % 2 == 0:
        continue
    print(n)

# Output: 1, 3, 5 (even numbers are skipped)</code></pre>

          <h3>Choosing a loop: when to use <code>for</code> vs <code>while</code></h3>
          <p>A general rule: if the number of iterations is known ahead of time, or you're walking
          through an existing collection (a list, a string), use <code>for</code>. If you don't know
          when the repetition should end and it only depends on some condition (e.g., "keep asking
          until the user gives a valid answer"), use <code>while</code>.</p>

          <h3>Nested loops</h3>
          <p>A loop can be placed inside another loop — useful, for example, when working with a
          two-dimensional table or grid:</p>
          <pre><code>for row in range(3):
    for col in range(3):
        print(row, col)

# Output: (0,0) (0,1) (0,2) (1,0) (1,1) (1,2) (2,0) (2,1) (2,2)</code></pre>
          <p>Here, the inner loop runs to <strong>completion</strong> for every single step of the
          outer loop — so the total number of iterations equals the product of both loop lengths
          (here, 3 x 3 = 9).</p>
        `,
      },
      quiz: [
        {
          q: { uz: "range(5) qaysi sonlar ketma-ketligini beradi?", en: "What sequence of numbers does range(5) produce?" },
          options: [ { uz: "1, 2, 3, 4, 5", en: "1, 2, 3, 4, 5" }, { uz: "0, 1, 2, 3, 4", en: "0, 1, 2, 3, 4" }, { uz: "0, 1, 2, 3, 4, 5", en: "0, 1, 2, 3, 4, 5" }, { uz: "5, 4, 3, 2, 1", en: "5, 4, 3, 2, 1" } ],
          correct: 1,
        },
        {
          q: { uz: "while tsiklida shart hech qachon False bo'lmasa nima yuz beradi?", en: "What happens if the condition in a while loop never becomes False?" },
          options: [
            { uz: "Tsikl darhol to'xtaydi", en: "The loop stops immediately" },
            { uz: "Dastur xato beradi va yopiladi", en: "The program errors and closes" },
            { uz: "Tsikl abadiy davom etadi (cheksiz tsikl)", en: "The loop runs forever (an infinite loop)" },
            { uz: "Tsikl avtomatik ravishda for tsikliga aylanadi", en: "The loop automatically becomes a for loop" },
          ],
          correct: 2,
        },
        {
          q: { uz: "break va continue operatorlari o'rtasidagi farq nima?", en: "What is the difference between break and continue?" },
          options: [
            { uz: "Ular bir xil ishni bajaradi", en: "They do the same thing" },
            { uz: "break tsiklni butunlay to'xtatadi, continue esa faqat joriy takrorlanishni o'tkazib yuboradi", en: "break stops the loop entirely, while continue only skips the current iteration" },
            { uz: "continue tsiklni to'xtatadi, break esa o'tkazib yuboradi", en: "continue stops the loop, while break only skips an iteration" },
            { uz: "Ikkalasi ham faqat while tsiklida ishlaydi", en: "Both only work inside while loops" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "programming-05-functions-scope",
      title: { uz: "Funksiyalar va o'zgaruvchilar sohasi (scope)", en: "Functions and Variable Scope" },
      content: {
        uz: `
          <p>Dastur kattalashgani sari, bir xil kod bloklarini qayta-qayta yozish noqulay va
          xatoga moyil bo'lib qoladi. <strong>Funksiya (function)</strong> — bu ma'lum bir vazifani
          bajaradigan, nom berilgan va qayta-qayta chaqirilishi mumkin bo'lgan kod bo'lagi.</p>

          <h3>Funksiya nima uchun kerak</h3>
          <p>Funksiyalar kodni uchta muhim afzallik bilan ta'minlaydi: <strong>qayta ishlatish
          (reuse)</strong> — bir marta yozib, istagancha chaqirish; <strong>tashkil qilish
          (organization)</strong> — katta muammoni kichik, tushunarli qismlarga bo'lish; va
          <strong>abstraksiya (abstraction)</strong> — funksiyadan foydalanuvchi uning ichida
          <em>qanday</em> ishlashini bilishi shart emas, faqat <em>nima</em> qilishini bilsa kifoya.</p>

          <h3>Funksiya yaratish: parametrlar va qaytariladigan qiymat</h3>
          <pre><code>funksiya kvadrat(son):
    natija = son * son
    qaytar natija

# Funksiyani chaqirish:
kvadrat(5)   # natija: 25
kvadrat(9)   # natija: 81</code></pre>
          <p>Bu yerda <code>son</code> — <strong>parametr (parameter)</strong>, ya'ni funksiya
          chaqirilganda unga beriladigan "kirish qiymati" uchun joy egallovchi nom. Funksiya
          chaqirilganda beriladigan haqiqiy qiymat (masalan, <code>5</code> yoki <code>9</code>)
          <strong>argument (argument)</strong> deb ataladi. <code>qaytar (return)</code> kalit so'zi
          esa funksiya hisoblagan natijani chaqiruvchi kodga "qaytaradi" va shu bilan funksiyaning
          bajarilishini tugatadi.</p>
          <p>Funksiya bir nechta parametr qabul qilishi mumkin:</p>
          <pre><code>funksiya yigindi(a, b):
    qaytar a + b

natija = yigindi(3, 4)   # natija = 7</code></pre>

          <h3>O'zgaruvchilar sohasi (scope): o'zgaruvchi qayerda "ko'rinadi"</h3>
          <p><strong>Scope</strong> — bu o'zgaruvchining kodning qaysi qismida murojaat qilinishi
          mumkinligini belgilaydi. Funksiya ichida yaratilgan o'zgaruvchi — <strong>lokal
          o'zgaruvchi (local variable)</strong> deb ataladi va faqat o'sha funksiya ichida
          "ko'rinadi", funksiya tugagach yo'qoladi:</p>
          <pre><code>funksiya hisobla():
    natija = 100   # lokal o'zgaruvchi
    qaytar natija

hisobla()
chop_et(natija)   # XATO! "natija" bu yerda mavjud emas</code></pre>
          <p>Funksiyadan tashqarida, butun dastur davomida yaratilgan o'zgaruvchi esa
          <strong>global o'zgaruvchi (global variable)</strong> deyiladi va (odatda) barcha
          funksiyalar ichidan o'qish uchun ko'rinadi:</p>
          <pre><code>maksimal_ball = 100   # global o'zgaruvchi

funksiya foizni_hisobla(ball):
    qaytar (ball / maksimal_ball) * 100</code></pre>

          <div class="callout">
            <strong>Nega global o'zgaruvchilardan ehtiyot bo'lish kerak:</strong> Global
            o'zgaruvchilarni ko'p ishlatish dasturni tushunish va nosozliklarni tuzatishni
            qiyinlashtiradi — chunki har qanday funksiya, dasturning istalgan joyidan, o'sha
            qiymatni o'zgartirishi mumkin, va bu qayerda o'zgarganini kuzatish qiyin bo'lib
            qoladi. Yaxshi amaliyot — imkon qadar ma'lumotni parametr sifatida uzatish va
            natijani <code>qaytar</code> orqali olish.</p>
          </div>

          <h3>Sof funksiyalar va yon ta'sirlar (side effects)</h3>
          <p><strong>Sof funksiya (pure function)</strong> — bu faqat o'ziga berilgan
          parametrlarga asoslanib natija qaytaradigan va dasturning boshqa hech qanday qismiga
          ta'sir qilmaydigan funksiya (masalan, global o'zgaruvchini o'zgartirmaydigan, faylga
          yozmaydigan). Sof funksiyalarni sinash (test qilish) va tushunish ancha oson, chunki
          ularning natijasi faqat kiritilgan argumentlarga bog'liq. Funksiya global o'zgaruvchini
          o'zgartirsa yoki ekranga biror narsa chiqarsa — bu <strong>yon ta'sir (side effect)</strong>
          deb ataladi.</p>

          <h3>Standart parametr qiymatlari</h3>
          <p>Ko'p tillarda parametrga standart (default) qiymat berish mumkin — agar argument
          berilmasa, o'sha standart qiymat ishlatiladi:</p>
          <pre><code>funksiya salomlash(ism="Mehmon"):
    chop_et("Salom, " + ism)

salomlash()          # Natija: Salom, Mehmon
salomlash("Laylo")   # Natija: Salom, Laylo</code></pre>
        `,
        en: `
          <p>As programs grow, writing the same block of code over and over becomes error-prone and
          unwieldy. A <strong>function</strong> is a named, reusable piece of code that performs a
          specific task and can be called repeatedly.</p>

          <h3>Why functions matter</h3>
          <p>Functions give code three important benefits: <strong>reuse</strong> — write once, call
          as many times as you like; <strong>organization</strong> — break a big problem into small,
          understandable pieces; and <strong>abstraction</strong> — a function's user doesn't need
          to know <em>how</em> it works internally, only <em>what</em> it does.</p>

          <h3>Defining a function: parameters and return values</h3>
          <pre><code>function square(number):
    result = number * number
    return result

# Calling the function:
square(5)   # result: 25
square(9)   # result: 81</code></pre>
          <p>Here, <code>number</code> is a <strong>parameter</strong> — a placeholder name for the
          "input value" the function will receive when called. The actual value passed in when
          calling (e.g., <code>5</code> or <code>9</code>) is called an <strong>argument</strong>.
          The <code>return</code> keyword sends the function's computed result back to the calling
          code and ends the function's execution.</p>
          <p>A function can accept multiple parameters:</p>
          <pre><code>function sum(a, b):
    return a + b

result = sum(3, 4)   # result = 7</code></pre>

          <h3>Variable scope: where a variable is "visible"</h3>
          <p><strong>Scope</strong> defines which parts of the code can refer to a given variable. A
          variable created inside a function is a <strong>local variable</strong> — it is only
          "visible" inside that function and disappears once the function finishes:</p>
          <pre><code>function calculate():
    result = 100   # local variable
    return result

calculate()
print(result)   # ERROR! "result" does not exist out here</code></pre>
          <p>A variable created outside any function, for the whole program, is called a
          <strong>global variable</strong> and is (usually) visible for reading inside every
          function:</p>
          <pre><code>max_score = 100   # global variable

function calculate_percent(score):
    return (score / max_score) * 100</code></pre>

          <div class="callout">
            <strong>Why be careful with global variables:</strong> Overusing global variables makes
            a program harder to understand and debug — because any function, anywhere in the
            program, might change that value, and tracking down where it changed becomes hard. Good
            practice is to pass data in as parameters wherever possible, and get results back out
            via <code>return</code>.</p>
          </div>

          <h3>Pure functions and side effects</h3>
          <p>A <strong>pure function</strong> produces a result based only on the parameters it
          receives, without affecting any other part of the program (it doesn't modify a global
          variable, write to a file, and so on). Pure functions are much easier to test and reason
          about, since their output depends only on the arguments passed in. When a function
          modifies a global variable or prints something to the screen, that's called a <strong>side
          effect</strong>.</p>

          <h3>Default parameter values</h3>
          <p>Many languages let you give a parameter a default value — used automatically if no
          argument is supplied for it:</p>
          <pre><code>function greet(name="Guest"):
    print("Hello, " + name)

greet()          # Output: Hello, Guest
greet("Layla")   # Output: Hello, Layla</code></pre>
        `,
      },
      quiz: [
        {
          q: { uz: "Parametr va argument o'rtasidagi farq nima?", en: "What is the difference between a parameter and an argument?" },
          options: [
            { uz: "Ular bir xil narsa", en: "They are the same thing" },
            { uz: "Parametr — funksiya ta'rifidagi joy egallovchi nom, argument — chaqirishda beriladigan haqiqiy qiymat", en: "A parameter is the placeholder name in the function definition; an argument is the actual value supplied when calling it" },
            { uz: "Argument faqat sonlar bo'lishi mumkin", en: "An argument can only be a number" },
            { uz: "Parametr faqat global o'zgaruvchi bo'ladi", en: "A parameter is always a global variable" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Lokal o'zgaruvchi haqida qaysi gap to'g'ri?", en: "Which statement about a local variable is correct?" },
          options: [
            { uz: "U dasturning istalgan joyidan ko'rinadi", en: "It is visible from anywhere in the program" },
            { uz: "U faqat yaratilgan funksiya ichida ko'rinadi va funksiya tugagach yo'qoladi", en: "It is only visible inside the function it was created in, and disappears once the function ends" },
            { uz: "U hech qachon o'zgartirilmaydi", en: "It can never be changed" },
            { uz: "U faqat butun sonlarni saqlaydi", en: "It can only store integers" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Sof funksiya (pure function) ning asosiy xususiyati nima?", en: "What is the key property of a pure function?" },
          options: [
            { uz: "U har doim ekranga chiqaradi", en: "It always prints to the screen" },
            { uz: "U global o'zgaruvchilarni o'zgartiradi", en: "It always modifies global variables" },
            { uz: "Uning natijasi faqat berilgan argumentlarga bog'liq va u boshqa hech narsaga ta'sir qilmaydi", en: "Its output depends only on the given arguments, and it doesn't affect anything else" },
            { uz: "U hech qachon qiymat qaytarmaydi", en: "It never returns a value" },
          ],
          correct: 2,
        },
      ],
    },

    {
      id: "programming-06-arrays-strings",
      title: { uz: "Massivlar/ro'yxatlar va satrlar bilan ishlash", en: "Working with Arrays/Lists and Strings" },
      content: {
        uz: `
          <p>Hozirgacha biz bitta qiymatni saqlaydigan o'zgaruvchilar bilan ishladik. Lekin ko'pincha
          bir nechta qiymatni birgalikda saqlash kerak bo'ladi — masalan, sinfdagi barcha
          o'quvchilarning ismlari. Buning uchun <strong>massiv (array)</strong> yoki <strong>ro'yxat
          (list)</strong> ishlatiladi.</p>

          <h3>Massiv/ro'yxat nima va u qanday indekslanadi</h3>
          <p>Massiv — bu ketma-ket joylashgan elementlar to'plami bo'lib, har bir elementga uning
          <strong>indeksi (index)</strong> orqali murojaat qilinadi. Deyarli barcha zamonaviy
          tillarda indekslash <strong>0 dan</strong> boshlanadi:</p>
          <pre><code>mevalar = ["olma", "anor", "uzum", "shaftoli"]
#           0        1        2        3

chop_et(mevalar[0])   # olma
chop_et(mevalar[2])   # uzum
uzunlik(mevalar)       # 4</code></pre>
          <p>Indeks 0 dan boshlanishining sababi shundaki, indeks aslida "boshidan qancha qadam
          uzoqlikda" degan ma'noni bildiradi — birinchi element boshidan 0 qadam uzoqlikda turadi.
          Bu boshlang'ich dasturchilar uchun keng tarqalgan chalkashlik manbai: <code>mevalar[3]</code>
          — bu 4-element emas, balki oxirgi (4-chi) elementdir, chunki hisoblash 0 dan boshlangan.</p>

          <h3>Massiv bilan asosiy amallar</h3>
          <pre><code>mevalar.qoshish("nok")        # oxiriga element qo'shish
mevalar.ochirish(1)            # 1-indeksdagi elementni o'chirish ("anor")
mevalar[0] = "behi"            # 0-indeksdagi elementni almashtirish

for meva in mevalar:
    chop_et(meva)               # har bir elementni chop etish</code></pre>
          <p>Ro'yxat elementlari bo'ylab yurish uchun <code>for</code> tsikli juda qulay, chunki u
          indeksni qo'lda boshqarishni talab qilmaydi. Lekin ba'zan indeksning o'ziga ham kerak
          bo'ladi — bunday holda ko'p tillarda <code>enumerate</code> kabi vosita yoki oddiy
          <code>for i in range(uzunlik(mevalar))</code> shakli ishlatiladi.</p>

          <h3>Chegaradan tashqariga chiqish xatosi (index out of bounds)</h3>
          <p>Agar mavjud bo'lmagan indeksga murojaat qilsak (masalan, 4 ta elementli ro'yxatda
          <code>mevalar[10]</code>ni so'rasak), dastur <strong>"index out of bounds"</strong> xatosi
          beradi. Bu — massivlar bilan ishlashdagi eng keng tarqalgan runtime xatolaridan biri,
          shuning uchun tsikl chegaralarini har doim ehtiyotkorlik bilan tekshirish kerak.</p>

          <h3>Satrlar (strings): belgilar ketma-ketligi</h3>
          <p>Satr — bu, aslida, belgilar (characters) massivi kabi ishlaydi va ko'p jihatdan
          ro'yxatga o'xshab ishlatiladi:</p>
          <pre><code>soz = "salom"
chop_et(soz[0])       # 's'
chop_et(uzunlik(soz)) # 5
chop_et(soz[1:4])     # 'alo' (kesish/slice: 1-indeksdan 4-indeksgacha, 4 kirmaydi)</code></pre>
          <p>Muhim jihat: ko'pgina tillarda satrlar <strong>o'zgarmas (immutable)</strong> —
          ya'ni <code>soz[0] = "S"</code> kabi to'g'ridan-to'g'ri o'zgartirish mumkin emas, buning
          o'rniga yangi satr yaratish kerak bo'ladi.</p>

          <h3>Foydali satr amallari</h3>
          <pre><code>soz = "Salom Dunyo"
soz.kichik_harf()       # "salom dunyo"
soz.katta_harf()        # "SALOM DUNYO"
soz.bolish(" ")         # ["Salom", "Dunyo"] — satrni bo'sh joy bo'yicha bo'lish
soz.almashtirish("Dunyo", "Dasturchi")  # "Salom Dasturchi"
"Salom" + " " + "Dunyo" # "Salom Dunyo" — satrlarni birlashtirish (concatenation)</code></pre>

          <div class="callout">
            <strong>Analogiya:</strong> Massivni raqamlangan qutilar qatoriga o'xshatish mumkin —
            har bir quti o'z tartib raqamiga ega, va siz to'g'ridan-to'g'ri istalgan qutini raqami
            orqali ochib qiymatini olishingiz mumkin (bu — massivning "tasodifiy kirish
            (random access)" xususiyati, ya'ni har qanday elementga bir xil tezlikda kirish mumkin).</p>
          </div>

          <h3>Ko'p o'lchovli massivlar</h3>
          <p>Massiv ichida boshqa massivlarni saqlash mumkin — bu jadval yoki matritsani
          ifodalash uchun ishlatiladi:</p>
          <pre><code>matritsa = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

chop_et(matritsa[1][2])   # 6 (2-qator, 3-ustun)</code></pre>
        `,
        en: `
          <p>So far we've worked with variables that hold a single value. But often we need to store
          several values together — for example, the names of every student in a class. That's what
          an <strong>array</strong> (or <strong>list</strong>) is for.</p>

          <h3>What an array/list is and how indexing works</h3>
          <p>An array is a collection of elements arranged in sequence, where each element is
          accessed via its <strong>index</strong>. In nearly every modern language, indexing starts
          at <strong>0</strong>:</p>
          <pre><code>fruits = ["apple", "pomegranate", "grape", "peach"]
#           0            1            2        3

print(fruits[0])   # apple
print(fruits[2])   # grape
len(fruits)         # 4</code></pre>
          <p>Indexing starts at 0 because an index really means "how many steps from the start" —
          the first element is 0 steps from the start. This is a common source of confusion for
          beginners: <code>fruits[3]</code> is not the "4th element by count," it's actually the
          4th (last) element here, precisely because counting starts at 0.</p>

          <h3>Basic operations on arrays</h3>
          <pre><code>fruits.append("pear")        # add an element at the end
fruits.remove_at(1)           # remove the element at index 1 ("pomegranate")
fruits[0] = "quince"          # replace the element at index 0

for fruit in fruits:
    print(fruit)                # print every element</code></pre>
          <p>A <code>for</code> loop is very convenient for walking through a list's elements, since
          it doesn't require manually managing an index. Sometimes you need the index itself too —
          in that case many languages offer something like <code>enumerate</code>, or the plain form
          <code>for i in range(len(fruits))</code>.</p>

          <h3>Index out of bounds errors</h3>
          <p>If you access an index that doesn't exist (say, <code>fruits[10]</code> on a 4-element
          list), the program raises an <strong>"index out of bounds"</strong> error. This is one of
          the most common runtime errors when working with arrays, so loop bounds should always be
          checked carefully.</p>

          <h3>Strings: sequences of characters</h3>
          <p>A string effectively behaves like an array of characters, and is used similarly to a
          list in many ways:</p>
          <pre><code>word = "hello"
print(word[0])        # 'h'
print(len(word))      # 5
print(word[1:4])      # 'ell' (a slice: from index 1 up to, not including, index 4)</code></pre>
          <p>Important detail: in many languages strings are <strong>immutable</strong> — you cannot
          modify one directly (e.g., <code>word[0] = "H"</code> is not allowed); instead you have to
          build a new string.</p>

          <h3>Useful string operations</h3>
          <pre><code>text = "Hello World"
text.lower()                 # "hello world"
text.upper()                 # "HELLO WORLD"
text.split(" ")               # ["Hello", "World"] — split on a space
text.replace("World", "Coder") # "Hello Coder"
"Hello" + " " + "World"        # "Hello World" — string concatenation</code></pre>

          <div class="callout">
            <strong>Analogy:</strong> Think of an array as a row of numbered boxes — each box has
            its own position number, and you can open any box directly by its number to get its
            value (this is the array's "random access" property: every element can be reached in
            the same amount of time, regardless of position).</p>
          </div>

          <h3>Multi-dimensional arrays</h3>
          <p>An array can hold other arrays inside it — used to represent a table or a matrix:</p>
          <pre><code>matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

print(matrix[1][2])   # 6 (row 1, column 2)</code></pre>
        `,
      },
      quiz: [
        {
          q: { uz: "4 elementli ro'yxatda birinchi elementning indeksi nechaga teng?", en: "In a list of 4 elements, what is the index of the first element?" },
          options: [ { uz: "1", en: "1" }, { uz: "0", en: "0" }, { uz: "4", en: "4" }, { uz: "-1", en: "-1" } ],
          correct: 1,
        },
        {
          q: { uz: "Ko'pgina tillarda satrlarning \"o'zgarmas (immutable)\" bo'lishi nimani anglatadi?", en: "What does it mean that strings are \"immutable\" in many languages?" },
          options: [
            { uz: "Satrlarni umuman yaratib bo'lmaydi", en: "Strings cannot be created at all" },
            { uz: "Mavjud satrni to'g'ridan-to'g'ri o'zgartirib bo'lmaydi, yangi satr yaratish kerak", en: "An existing string cannot be modified in place; a new string must be created instead" },
            { uz: "Satrlar faqat bitta belgidan iborat bo'lishi kerak", en: "Strings must contain only a single character" },
            { uz: "Satrlar ro'yxatga aylantirib bo'lmaydi", en: "Strings can never be converted to a list" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Mavjud bo'lmagan indeksga murojaat qilinganda qanday xato yuzaga keladi?", en: "What kind of error occurs when accessing a non-existent index?" },
          options: [
            { uz: "Sintaksis xatosi", en: "A syntax error" },
            { uz: "Index out of bounds (chegaradan tashqariga chiqish) xatosi", en: "An index out of bounds error" },
            { uz: "Hech qanday xato bo'lmaydi", en: "No error occurs" },
            { uz: "Dastur avtomatik tuzatib qo'yadi", en: "The program automatically fixes it" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "programming-07-recursion",
      title: { uz: "Rekursiya", en: "Recursion" },
      content: {
        uz: `
          <p><strong>Rekursiya (recursion)</strong> — bu funksiyaning o'zini o'zi chaqirish
          usuli. Bu birinchi qarashda g'alati va hatto cheksiz halqaga o'xshab tuyulishi mumkin, lekin
          to'g'ri qurilganda rekursiya ba'zi masalalarni ajoyib darajada oddiy va tushunarli tarzda
          yechish imkonini beradi — ayniqsa masalaning tabiati o'zi "kichikroq nusxasiga" bog'liq
          bo'lgan hollarda (masalan, daraxt tuzilmalari, faylllar tizimidagi papkalar).</p>

          <h3>Rekursiv funksiyaning ikkita majburiy qismi</h3>
          <p>Har qanday to'g'ri ishlaydigan rekursiv funksiyada ikkita muhim qism bo'lishi shart:</p>
          <ul>
            <li><strong>Bazaviy holat (base case)</strong> — masalaning eng oddiy, rekursiyasiz
            yechiladigan holati. Bu — rekursiyaning "to'xtash sharti".</li>
            <li><strong>Rekursiv holat (recursive case)</strong> — funksiyaning o'zini, lekin
            kichikroq yoki oddiyroq masala bilan chaqirishi.</li>
          </ul>
          <p>Agar bazaviy holat bo'lmasa yoki unga hech qachon yetib bo'lmasa, funksiya
          <strong>cheksiz chaqiriladi</strong> va oxir-oqibat dastur "stack overflow" (chaqiruvlar
          stekining to'lib toshishi) xatosi bilan yiqiladi.</p>

          <h3>Klassik misol: faktorial</h3>
          <p><em>n!</em> (n faktorial) — 1 dan n gacha bo'lgan barcha butun sonlarning
          ko'paytmasi (masalan, 5! = 5×4×3×2×1 = 120). Buni rekursiv tarzda quyidagicha
          ta'riflash mumkin: <code>n! = n × (n-1)!</code>, va bazaviy holat: <code>0! = 1</code>.</p>
          <pre><code>funksiya faktorial(n):
    agar n == 0:              # bazaviy holat
        qaytar 1
    qaytar n * faktorial(n - 1)  # rekursiv holat

faktorial(5)
# faktorial(5) = 5 * faktorial(4)
#              = 5 * (4 * faktorial(3))
#              = 5 * (4 * (3 * faktorial(2)))
#              = 5 * (4 * (3 * (2 * faktorial(1))))
#              = 5 * (4 * (3 * (2 * (1 * faktorial(0)))))
#              = 5 * (4 * (3 * (2 * (1 * 1))))
#              = 120</code></pre>

          <h3>Chaqiruvlar steki (call stack) qanday ishlaydi</h3>
          <p>Har safar funksiya chaqirilganda, kompyuter xotirada yangi "kadr (frame)" yaratadi va
          uni <strong>chaqiruvlar steki</strong>ga qo'yadi — bu kadrda o'sha chaqiruvning lokal
          o'zgaruvchilari va qaysi qatorga qaytish kerakligi haqidagi ma'lumot saqlanadi.
          <code>faktorial(5)</code> chaqirilganda, u <code>faktorial(4)</code>ni chaqiradi, u esa
          <code>faktorial(3)</code>ni, va hokazo — har bir chaqiruv stekka qo'shiladi. Bazaviy holatga
          yetib borgach, funksiyalar teskari tartibda, stekdan birma-bir "yechilib", natijalarini
          qaytara boshlaydi. Agar rekursiya juda chuqur bo'lsa (masalan, bazaviy holatga yetish uchun
          millionlab chaqiruv kerak bo'lsa), stek to'lib, <strong>"stack overflow"</strong> xatosi
          yuzaga keladi.</p>

          <h3>Rekursiya va tsikl (iteration): qaysi birini tanlash kerak?</h3>
          <p>Deyarli har qanday rekursiv yechimni tsikl (for/while) yordamida ham yozish mumkin, va
          aksincha. Rekursiya odatda quyidagi holatlarda afzalroq va tushunarliroq bo'ladi:</p>
          <ul>
            <li>Masala tabiiy ravishda "kichikroq nusxalarga" bo'linadigan bo'lsa (daraxtlar,
            grafiklar, "bo'l va hukmronlik qil" algoritmlari kabi).</li>
            <li>Yechim matematik ta'rif bilan tabiiy mos kelsa (faktorial, Fibonachchi kabi).</li>
          </ul>
          <p>Tsikl esa odatda quyidagi holatlarda afzalroq:</p>
          <ul>
            <li>Xotira va tezlik muhim bo'lganda — chunki har bir rekursiv chaqiruv qo'shimcha
            xotira (stek kadri) talab qiladi, tsikl esa buni talab qilmaydi.</li>
            <li>Masala oddiy, chiziqli takrorlanishdan iborat bo'lsa (masalan, ro'yxat elementlarini
            yig'ish).</li>
          </ul>

          <div class="callout">
            <strong>Analogiya:</strong> Rekursiyani rus matryoshka qo'g'irchoqlariga o'xshatish
            mumkin — har bir qo'g'irchoq o'z ichida kichikroq nusxasini saqlaydi, toki eng kichik,
            ichi bo'sh qo'g'irchoqqa (bazaviy holat) yetib bormaguncha. Shundan keyin siz orqaga
            qarab, har bir qo'g'irchoqni birma-bir yopib chiqasiz — bu xuddi rekursiv chaqiruvlar
            natijalarini qaytarib, "yig'ishtirib" chiqishga o'xshaydi.</p>
          </div>

          <h3>Yana bir misol: Fibonachchi ketma-ketligi</h3>
          <pre><code>funksiya fib(n):
    agar n <= 1:
        qaytar n            # bazaviy holat: fib(0)=0, fib(1)=1
    qaytar fib(n-1) + fib(n-2)   # rekursiv holat

fib(6)   # natija: 8</code></pre>
          <p>Diqqat qiling: bu yerda ikkita bazaviy holat bor (<code>n == 0</code> va
          <code>n == 1</code>), va rekursiv holat funksiyani <strong>ikki marta</strong> chaqiradi.
          Bu shuni ko'rsatadiki, rekursiya har doim ham eng samarali yechim bo'lavermaydi — bu misolda
          ko'p qiymatlar qayta-qayta hisoblanadi, shuning uchun katta <em>n</em> lar uchun bu usul
          juda sekin ishlaydi (bu muammo keyinroq "dinamik dasturlash" mavzusida yechiladi).</p>
        `,
        en: `
          <p><strong>Recursion</strong> is a technique where a function calls itself. At first this
          might sound strange, even like an infinite loop, but when built correctly, recursion lets
          you solve certain problems in a remarkably simple and clear way — especially problems
          whose nature is itself defined in terms of "a smaller version of itself" (tree structures,
          folders inside a file system, and so on).</p>

          <h3>The two required parts of a recursive function</h3>
          <p>Every correctly working recursive function needs two essential parts:</p>
          <ul>
            <li>A <strong>base case</strong> — the simplest form of the problem, solved without
            further recursion. This is the recursion's "stopping condition."</li>
            <li>A <strong>recursive case</strong> — where the function calls itself, but with a
            smaller or simpler version of the problem.</li>
          </ul>
          <p>If there's no base case, or it's never reached, the function calls itself
          <strong>infinitely</strong>, and the program eventually crashes with a <strong>"stack
          overflow"</strong> error (the call stack filling up).</p>

          <h3>The classic example: factorial</h3>
          <p><em>n!</em> (n factorial) is the product of all whole numbers from 1 to n (e.g.,
          5! = 5x4x3x2x1 = 120). This can be defined recursively as: <code>n! = n x (n-1)!</code>,
          with the base case <code>0! = 1</code>.</p>
          <pre><code>function factorial(n):
    if n == 0:                 # base case
        return 1
    return n * factorial(n - 1)  # recursive case

factorial(5)
# factorial(5) = 5 * factorial(4)
#              = 5 * (4 * factorial(3))
#              = 5 * (4 * (3 * factorial(2)))
#              = 5 * (4 * (3 * (2 * factorial(1))))
#              = 5 * (4 * (3 * (2 * (1 * factorial(0)))))
#              = 5 * (4 * (3 * (2 * (1 * 1))))
#              = 120</code></pre>

          <h3>How the call stack works</h3>
          <p>Every time a function is called, the computer creates a new "frame" in memory and
          pushes it onto the <strong>call stack</strong> — this frame holds that call's local
          variables and where execution should return to. When <code>factorial(5)</code> is called,
          it calls <code>factorial(4)</code>, which calls <code>factorial(3)</code>, and so on — each
          call adds a frame to the stack. Once the base case is reached, the functions start
          "unwinding" in reverse order, one by one, returning their results. If the recursion is too
          deep (say, millions of calls are needed to reach the base case), the stack fills up and a
          <strong>"stack overflow"</strong> error occurs.</p>

          <h3>Recursion vs. iteration: which to choose?</h3>
          <p>Almost any recursive solution can also be written using a loop (for/while), and vice
          versa. Recursion is usually preferable and clearer when:</p>
          <ul>
            <li>The problem naturally splits into "smaller copies of itself" (trees, graphs,
            divide-and-conquer algorithms).</li>
            <li>The solution matches a mathematical definition naturally (factorial, Fibonacci).</li>
          </ul>
          <p>A loop is usually preferable when:</p>
          <ul>
            <li>Memory and speed matter — every recursive call requires extra memory (a stack
            frame), while a loop does not.</li>
            <li>The problem is a simple, linear repetition (e.g., summing the elements of a list).</li>
          </ul>

          <div class="callout">
            <strong>Analogy:</strong> Think of recursion like Russian nesting dolls (matryoshka) —
            each doll holds a smaller copy of itself inside, until you reach the smallest, hollow
            doll (the base case). Then you work your way back, closing up each doll one by one —
            much like recursive calls returning their results and "collapsing" back up the chain.</p>
          </div>

          <h3>Another example: the Fibonacci sequence</h3>
          <pre><code>function fib(n):
    if n <= 1:
        return n              # base case: fib(0)=0, fib(1)=1
    return fib(n-1) + fib(n-2)  # recursive case

fib(6)   # result: 8</code></pre>
          <p>Notice there are two base cases here (<code>n == 0</code> and <code>n == 1</code>), and
          the recursive case calls the function <strong>twice</strong>. This shows recursion isn't
          always the most efficient solution — in this example many values get recomputed
          repeatedly, so this approach becomes very slow for large <em>n</em> (a problem addressed
          later under "dynamic programming").</p>
        `,
      },
      quiz: [
        {
          q: { uz: "Rekursiv funksiyaning majburiy ikkita qismi qaysilar?", en: "What are the two required parts of a recursive function?" },
          options: [
            { uz: "Kirish va chiqish", en: "Input and output" },
            { uz: "Bazaviy holat va rekursiv holat", en: "A base case and a recursive case" },
            { uz: "Tsikl va shart", en: "A loop and a condition" },
            { uz: "Parametr va argument", en: "A parameter and an argument" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Bazaviy holat bo'lmasa yoki unga yetib bo'lmasa, nima yuz beradi?", en: "What happens if there is no base case, or it is never reached?" },
          options: [
            { uz: "Funksiya darhol to'g'ri natija qaytaradi", en: "The function immediately returns the correct result" },
            { uz: "Funksiya cheksiz chaqiriladi va stack overflow xatosi yuzaga keladi", en: "The function calls itself infinitely and a stack overflow error occurs" },
            { uz: "Dastur avtomatik ravishda tsiklga aylanadi", en: "The program automatically converts to a loop" },
            { uz: "Hech narsa o'zgarmaydi", en: "Nothing changes" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Chaqiruvlar steki (call stack) nima uchun ishlatiladi?", en: "What is the call stack used for?" },
          options: [
            { uz: "Fayllarni doimiy saqlash uchun", en: "For permanently storing files" },
            { uz: "Har bir funksiya chaqiruvining lokal ma'lumotlari va qaytish nuqtasini saqlash uchun", en: "For holding each function call's local data and where it should return to" },
            { uz: "Faqat global o'zgaruvchilarni saqlash uchun", en: "Only for storing global variables" },
            { uz: "Internetdan ma'lumot yuklab olish uchun", en: "For downloading data from the internet" },
          ],
          correct: 1,
        },
      ],
    },
  ],
});
