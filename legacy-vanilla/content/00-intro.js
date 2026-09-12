/* Module: Introduction to Computer Science / Kompyuter fanlariga kirish */
window.CS_MODULES = window.CS_MODULES || [];
window.CS_MODULES.push({
  id: "intro",
  order: 0,
  icon: "🧭",
  title: { uz: "Kompyuter fanlariga kirish", en: "Introduction to Computer Science" },
  description: {
    uz: "Computer Science nima, kompyuterlar qanday ishlaydi, ma'lumotlar qanday kodlanadi va sohaning asosiy yo'nalishlari bilan tanishing.",
    en: "What computer science is, how computers work under the hood, how data is encoded, and an overview of the field's major branches.",
  },
  lessons: [
    {
      id: "intro-01-what-is-cs",
      title: { uz: "Computer Science nima?", en: "What is Computer Science?" },
      content: {
        uz: `
          <p>Computer Science (kompyuter fanlari, qisqacha <strong>CS</strong>) — bu kompyuterlar,
          hisoblash jarayonlari va ular yordamida muammolarni yechish haqidagi fandir. Ko'p odamlar
          CS ni "dasturlashni o'rganish" deb tushunishadi, lekin bu noto'g'ri — dasturlash CS ning
          faqat bitta vositasi, xolos. CS ning markazida <em>hisoblash</em> (computation) tushunchasi
          yotadi: qanday qilib ma'lumotni qabul qilib, uni qayta ishlab, foydali natija olish mumkin.</p>

          <h3>CS nimalarni o'rganadi?</h3>
          <p>Computer Science bir nechta katta savollarga javob izlaydi:</p>
          <ul>
            <li><strong>Nimani hisoblash mumkin?</strong> — hisoblash nazariyasi (theory of computation)
            qaysi masalalar umuman algoritm bilan yechilishi mumkinligini o'rganadi.</li>
            <li><strong>Qanday tezroq hisoblash mumkin?</strong> — algoritmlar va murakkablik nazariyasi
            resurslarni (vaqt, xotira) tejab masalani yechish yo'llarini qidiradi.</li>
            <li><strong>Ma'lumotni qanday saqlash va tashkil qilish kerak?</strong> — ma'lumotlar
            tuzilmalari va ma'lumotlar bazalari shu bilan shug'ullanadi.</li>
            <li><strong>Kompyuter fizik jihatdan qanday ishlaydi?</strong> — kompyuter arxitekturasi
            va operatsion tizimlar shu savolga javob beradi.</li>
            <li><strong>Odamlar va kompyuterlar bir-biri bilan qanday muloqot qiladi?</strong> —
            inson-kompyuter interfeysi (HCI), tarmoqlar va dasturiy injiniring.</li>
          </ul>

          <div class="callout">
            <strong>Muhim farq:</strong> Dasturlash (programming) — bu kompyuterga ko'rsatmalar yozish
            jarayoni. Computer Science esa — bu ko'rsatmalar ortidagi <em>g'oyalar, tuzilmalar va
            nazariyalar</em>ning fani. Yaxshi dasturchi bo'lish uchun CS ni bilish shart emas, lekin
            zo'r muhandis va tizim arxitektori bo'lish uchun CS fundamentallari juda kerak.</p>
          </div>

          <h3>Nima uchun CS o'rganish kerak?</h3>
          <p>Bugungi dunyoda deyarli har bir soha — tibbiyot, moliya, transport, ta'lim, san'at —
          hisoblash texnologiyalariga tayanadi. CS fundamentallarini bilish sizga quyidagilarni beradi:</p>
          <ol>
            <li>Murakkab muammolarni kichik, boshqariladigan qismlarga bo'lib yechish qobiliyati
            (<em>computational thinking</em>).</li>
            <li>Har qanday dasturlash tilini tezroq o'rganish imkonini beruvchi mustahkam fundament.</li>
            <li>Tizimlarning nima uchun sekin ishlashi yoki nosozlik berishini tushunish.</li>
            <li>Yangi texnologiyalar (AI, blokcheyn, bulutli hisoblash) ortidagi asosiy g'oyalarni
            tushunish qobiliyati.</li>
          </ol>

          <h3>Hisoblash tarixidan qisqacha</h3>
          <p>Zamonaviy CS ildizlari matematika va mantiqqa borib taqaladi. 1936-yilda <strong>Alan
          Turing</strong> "Turing mashinasi" deb ataluvchi mavhum hisoblash modelini taklif qildi —
          bu model bugungi kunda ham "algoritm bilan nima hisoblash mumkin" degan savolga javob
          berishning asosiy vositasi hisoblanadi. 1940-50-yillarda birinchi elektron kompyuterlar
          (ENIAC, EDVAC) yaratildi, 1970-yillarda esa shaxsiy kompyuterlar va yuqori darajali
          dasturlash tillari (C, Pascal) paydo bo'ldi. Bugungi kunda esa CS sun'iy intellekt,
          taqsimlangan tizimlar va kvant hisoblash kabi yo'nalishlarda rivojlanmoqda.</p>
        `,
        en: `
          <p>Computer Science (<strong>CS</strong>) is the study of computers, computational
          processes, and how they can be used to solve problems. Many people equate CS with
          "learning to program," but that's a misconception — programming is just one tool CS
          uses. At the heart of CS lies the idea of <em>computation</em>: how to take input data,
          transform it, and produce a useful result.</p>

          <h3>What does CS actually study?</h3>
          <p>Computer Science tries to answer a few big questions:</p>
          <ul>
            <li><strong>What can be computed at all?</strong> — the theory of computation studies
            which problems can be solved by an algorithm in principle.</li>
            <li><strong>How can we compute things faster?</strong> — algorithms and complexity
            theory look for ways to solve problems while saving time and memory.</li>
            <li><strong>How should we store and organize data?</strong> — this is the domain of
            data structures and databases.</li>
            <li><strong>How does a computer work physically?</strong> — answered by computer
            architecture and operating systems.</li>
            <li><strong>How do humans and computers interact?</strong> — human-computer
            interaction, networks, and software engineering.</li>
          </ul>

          <div class="callout">
            <strong>Key distinction:</strong> Programming is the act of writing instructions for a
            computer. Computer Science is the study of the <em>ideas, structures, and theories</em>
            behind those instructions. You don't need to know CS to be a decent programmer, but you
            do need solid CS fundamentals to become a great engineer or system architect.</p>
          </div>

          <h3>Why learn Computer Science?</h3>
          <p>Almost every field today — medicine, finance, transportation, education, art — relies
          on computing technology. Solid CS fundamentals give you:</p>
          <ol>
            <li>The ability to break complex problems into small, manageable pieces
            (<em>computational thinking</em>).</li>
            <li>A strong foundation that lets you pick up any new programming language faster.</li>
            <li>An understanding of why systems slow down or fail.</li>
            <li>The ability to grasp the core ideas behind new technologies (AI, blockchain, cloud
            computing).</li>
          </ol>

          <h3>A brief history of computation</h3>
          <p>Modern CS traces back to mathematics and logic. In 1936, <strong>Alan Turing</strong>
          proposed the abstract "Turing machine" model — a model still used today to reason about
          what can and cannot be computed by an algorithm. The 1940s-50s saw the first electronic
          computers (ENIAC, EDVAC), and the 1970s brought personal computers and high-level
          languages like C and Pascal. Today, CS keeps evolving through artificial intelligence,
          distributed systems, and quantum computing.</p>
        `,
      },
      quiz: [
        {
          q: { uz: "Dasturlash va Computer Science o'rtasidagi asosiy farq nimada?", en: "What is the key difference between programming and computer science?" },
          options: [
            { uz: "Ular bir xil narsa", en: "They are the same thing" },
            { uz: "Dasturlash — ko'rsatmalar yozish, CS — bu ko'rsatmalar ortidagi g'oya va nazariyalar fani", en: "Programming is writing instructions; CS is the study of the ideas and theories behind them" },
            { uz: "CS faqat matematikadan iborat", en: "CS consists only of mathematics" },
            { uz: "Dasturlash CS dan kengroq tushuncha", en: "Programming is a broader concept than CS" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Turing mashinasi qaysi savolga javob berishga yordam beradi?", en: "Which question does the Turing machine help answer?" },
          options: [
            { uz: "Kompyuter qancha elektr energiya sarflaydi?", en: "How much electricity does a computer use?" },
            { uz: "Algoritm bilan nimani hisoblash mumkin?", en: "What can be computed by an algorithm?" },
            { uz: "Dasturlash tilini qanday o'rganish kerak?", en: "How should one learn a programming language?" },
            { uz: "Internetni kim yaratgan?", en: "Who invented the internet?" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "intro-02-how-computers-work",
      title: { uz: "Kompyuter qanday ishlaydi", en: "How Computers Work" },
      content: {
        uz: `
          <p>Kompyuter — bu ma'lumotni qabul qiladigan, uni oldindan belgilangan ko'rsatmalar
          (dastur) asosida qayta ishlaydigan va natija chiqaradigan qurilma. Bu jarayonni tushunish
          uchun kompyuterni ikkita katta qismga bo'lib ko'rish qulay: <strong>apparat ta'minot
          (hardware)</strong> va <strong>dasturiy ta'minot (software)</strong>.</p>

          <h3>Asosiy apparat komponentlari</h3>
          <ul>
            <li><strong>CPU (Markaziy protsessor)</strong> — kompyuterning "miyasi". U ko'rsatmalarni
            birma-bir o'qiydi va bajaradi: qo'shish, taqqoslash, ma'lumotni ko'chirish kabi oddiy
            amallarni juda tez (sekundiga milliardlab marta) bajaradi.</li>
            <li><strong>Operativ xotira (RAM)</strong> — dastur ishlayotgan vaqtda kerakli
            ma'lumotlar va ko'rsatmalar vaqtincha saqlanadigan tez, lekin "uchuvchan" (o'chirilganda
            tozalanadigan) xotira.</li>
            <li><strong>Doimiy xotira (Disk/SSD)</strong> — fayllar, dasturlar va operatsion tizim
            doimiy saqlanadigan, o'chirilganda ham ma'lumot yo'qolmaydigan xotira.</li>
            <li><strong>Kiritish/chiqarish qurilmalari (I/O)</strong> — klaviatura, sichqoncha,
            monitor, tarmoq kartasi — kompyuterning tashqi dunyo bilan aloqa vositalari.</li>
          </ul>

          <h3>Fon Neyman arxitekturasi</h3>
          <p>Zamonaviy kompyuterlarning aksariyati <strong>Fon Neyman arxitekturasi</strong> deb
          ataluvchi modelga asoslanadi: dastur ham, ma'lumot ham bir xil xotirada saqlanadi, va CPU
          ularni ketma-ket quyidagi tsikl bo'yicha bajaradi:</p>
          <ol>
            <li><strong>Fetch (olish)</strong> — xotiradan navbatdagi ko'rsatma olinadi.</li>
            <li><strong>Decode (dekodlash)</strong> — ko'rsatma qanday amal ekanligi aniqlanadi.</li>
            <li><strong>Execute (bajarish)</strong> — amal bajariladi (masalan, ikki son qo'shiladi).</li>
          </ol>
          <p>Bu "fetch-decode-execute" tsikli sekundiga milliardlab marta takrorlanadi — bu esa
          CPU chastotasi (masalan, 3 GHz) bilan o'lchanadi.</p>

          <h3>Dasturiy ta'minot qatlamlari</h3>
          <p>Apparat ustida bir necha qatlamli dasturiy ta'minot ishlaydi:</p>
          <ul>
            <li><strong>Operatsion tizim (OS)</strong> — Windows, macOS, Linux kabi tizimlar apparat
            resurslarini boshqaradi va dasturlarga ulardan foydalanish imkonini beradi.</li>
            <li><strong>Dasturlash tili va kompilyator/interpretator</strong> — biz yozgan
            (Python, Java, C++ kabi) yuqori darajali kodni protsessor tushunadigan mashina kodiga
            aylantiradi.</li>
            <li><strong>Ilova dasturlari</strong> — brauzer, matn muharriri, o'yinlar — foydalanuvchi
            bevosita ishlatadigan dasturlar.</li>
          </ul>

          <div class="callout">
            <strong>Analogiya:</strong> CPU-ni oshxonadagi oshpaz deb tasavvur qiling. RAM — bu
            oshpazning ish stoli (tez, lekin cheklangan joy), disk esa — omborxona (katta, lekin
            unga borib-kelish sekinroq). Retsept (dastur) bosqichma-bosqich o'qiladi va bajariladi.</p>
          </div>
        `,
        en: `
          <p>A computer is a device that takes in data, processes it according to a predefined set
          of instructions (a program), and produces a result. To understand this, it helps to split
          a computer into two big parts: <strong>hardware</strong> and <strong>software</strong>.</p>

          <h3>Core hardware components</h3>
          <ul>
            <li><strong>CPU (Central Processing Unit)</strong> — the "brain" of the computer. It
            reads and executes instructions one at a time: simple operations like addition,
            comparison, and moving data, performed billions of times per second.</li>
            <li><strong>RAM (main memory)</strong> — fast but "volatile" memory that temporarily
            holds the data and instructions a running program needs; it clears when powered off.</li>
            <li><strong>Persistent storage (disk/SSD)</strong> — where files, programs, and the
            operating system are stored permanently, surviving power-off.</li>
            <li><strong>I/O devices</strong> — keyboard, mouse, monitor, network card — the
            computer's means of communicating with the outside world.</li>
          </ul>

          <h3>The von Neumann architecture</h3>
          <p>Most modern computers are based on the <strong>von Neumann architecture</strong>: both
          the program and the data live in the same memory, and the CPU executes them in a
          repeating cycle:</p>
          <ol>
            <li><strong>Fetch</strong> — the next instruction is read from memory.</li>
            <li><strong>Decode</strong> — the CPU figures out what operation the instruction represents.</li>
            <li><strong>Execute</strong> — the operation is performed (e.g., adding two numbers).</li>
          </ol>
          <p>This "fetch-decode-execute" cycle repeats billions of times per second — measured by
          the CPU's clock speed (e.g., 3 GHz).</p>

          <h3>Layers of software</h3>
          <p>On top of the hardware run several layers of software:</p>
          <ul>
            <li><strong>Operating system (OS)</strong> — systems like Windows, macOS, or Linux
            manage hardware resources and let programs use them.</li>
            <li><strong>Programming language + compiler/interpreter</strong> — translates
            high-level code we write (Python, Java, C++) into machine code the processor understands.</li>
            <li><strong>Applications</strong> — browsers, text editors, games — the programs users
            directly interact with.</li>
          </ul>

          <div class="callout">
            <strong>Analogy:</strong> Think of the CPU as a chef in a kitchen. RAM is the chef's
            countertop (fast, but limited space), while disk is the pantry (large, but slower to
            access). The recipe (program) is read and followed step by step.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Fetch-decode-execute tsiklida birinchi qadam nima?", en: "What is the first step in the fetch-decode-execute cycle?" },
          options: [
            { uz: "Amalni bajarish", en: "Executing the operation" },
            { uz: "Xotiradan ko'rsatmani olish", en: "Fetching the instruction from memory" },
            { uz: "Ko'rsatmani dekodlash", en: "Decoding the instruction" },
            { uz: "Diskka yozish", en: "Writing to disk" },
          ],
          correct: 1,
        },
        {
          q: { uz: "RAM va disk o'rtasidagi asosiy farq nima?", en: "What's the main difference between RAM and disk storage?" },
          options: [
            { uz: "RAM tezroq, lekin o'chirilganda ma'lumot yo'qoladi; disk sekinroq, lekin doimiy", en: "RAM is faster but loses data on power-off; disk is slower but persistent" },
            { uz: "Disk har doim RAM dan tezroq", en: "Disk is always faster than RAM" },
            { uz: "Ular bir xil vazifani bajaradi", en: "They serve the exact same purpose" },
            { uz: "RAM faqat rasm saqlash uchun ishlatiladi", en: "RAM is only used to store images" },
          ],
          correct: 0,
        },
      ],
    },

    {
      id: "intro-03-number-systems",
      title: { uz: "Sonlar sistemalari: ikkilik va o'n oltilik", en: "Number Systems: Binary and Hexadecimal" },
      content: {
        uz: `
          <p>Biz kundalik hayotda <strong>o'nlik (decimal, 10 asosli)</strong> sanoq sistemasidan
          foydalanamiz — 0 dan 9 gacha 10 ta raqam bor. Kompyuterlar esa ichida faqat ikkita
          holatni ("kuchlanish bor / yo'q") ajrata oladi, shuning uchun ular
          <strong>ikkilik (binary, 2 asosli)</strong> sanoq sistemasidan foydalanadi — faqat 0 va 1.</p>

          <h3>Ikkilik sanoq sistemasi (Binary)</h3>
          <p>Ikkilik sondagi har bir raqam <strong>bit</strong> (binary digit) deb ataladi. 8 ta bit
          — <strong>bayt (byte)</strong> deb ataladi. Har bir bit pozitsiyasi 2 ning darajasiga mos
          keladi (o'ngdan chapga: 2⁰, 2¹, 2², ...).</p>
          <pre><code>Ikkilik:  1  0  1  1
Darajasi: 2³ 2² 2¹ 2⁰  =  8  4  2  1

1011 (ikkilik) = 1×8 + 0×4 + 1×2 + 1×1 = 11 (o'nlik)</code></pre>

          <h3>O'nlikdan ikkilikka o'tkazish</h3>
          <p>Sonni ketma-ket 2 ga bo'lib, qoldiqlarni pastdan yuqoriga o'qish orqali o'nlik sonni
          ikkilikka o'tkazish mumkin:</p>
          <pre><code>13 ÷ 2 = 6, qoldiq 1
 6 ÷ 2 = 3, qoldiq 0
 3 ÷ 2 = 1, qoldiq 1
 1 ÷ 2 = 0, qoldiq 1

Qoldiqlarni pastdan yuqoriga o'qisak: 1101
Demak, 13 (o'nlik) = 1101 (ikkilik)</code></pre>

          <h3>O'n oltilik sanoq sistemasi (Hexadecimal)</h3>
          <p>Ikkilik sonlar uzun va o'qish qiyin bo'lgani uchun (masalan, bir bayt 8 ta raqamdan
          iborat), dasturchilar ko'pincha <strong>o'n oltilik (hex, 16 asosli)</strong> sistemasidan
          foydalanadilar. Bu sistemada 0-9 dan tashqari A, B, C, D, E, F harflari 10 dan 15 gacha
          qiymatlarni bildiradi. Har bir hex raqami aynan 4 bitga mos keladi, shuning uchun bir
          bayt aynan 2 ta hex raqam bilan ifodalanadi (masalan, <code>0xFF</code> = 255 = 11111111).</p>
          <table>
            <tr><th>O'nlik</th><th>Ikkilik</th><th>Hex</th></tr>
            <tr><td>0</td><td>0000</td><td>0</td></tr>
            <tr><td>9</td><td>1001</td><td>9</td></tr>
            <tr><td>10</td><td>1010</td><td>A</td></tr>
            <tr><td>15</td><td>1111</td><td>F</td></tr>
            <tr><td>255</td><td>11111111</td><td>FF</td></tr>
          </table>

          <h3>Matn qanday kodlanadi: ASCII va Unicode</h3>
          <p>Kompyuter faqat sonlarni tushunadi, shuning uchun harflar ham sonlar bilan
          kodlanadi. <strong>ASCII</strong> standartida har bir belgi 0-127 oralig'idagi songa mos
          keladi (masalan, <code>'A'</code> = 65, <code>'a'</code> = 97). Zamonaviy dunyoda barcha
          tillar (jumladan, o'zbek kirill, arab, xitoy belgilari) uchun <strong>Unicode</strong>
          standarti ishlatiladi — u minglab belgilarni raqamlarga mos qo'yadi va odatda
          <strong>UTF-8</strong> formatida saqlanadi.</p>

          <div class="callout">
            <strong>Eslab qoling:</strong> Rasmlar, video, ovoz — bularning barchasi, oxir-oqibat,
            faqat 0 va 1 lar ketma-ketligi sifatida saqlanadi. Farq shundaki, ularni <em>qanday
            talqin qilish</em> (interpretatsiya qilish) kerakligi formatga bog'liq.</p>
          </div>
        `,
        en: `
          <p>In everyday life we use the <strong>decimal (base-10)</strong> number system — ten
          digits, 0 through 9. Computers, however, can only distinguish two internal states
          ("voltage present / absent"), so they use the <strong>binary (base-2)</strong> system —
          only 0 and 1.</p>

          <h3>The binary number system</h3>
          <p>Each digit in a binary number is called a <strong>bit</strong> (binary digit). Eight
          bits make a <strong>byte</strong>. Each bit position corresponds to a power of 2 (from
          right to left: 2⁰, 2¹, 2², ...).</p>
          <pre><code>Binary:   1  0  1  1
Power:    2³ 2² 2¹ 2⁰  =  8  4  2  1

1011 (binary) = 1×8 + 0×4 + 1×2 + 1×1 = 11 (decimal)</code></pre>

          <h3>Converting decimal to binary</h3>
          <p>You can convert a decimal number to binary by repeatedly dividing by 2 and reading the
          remainders from bottom to top:</p>
          <pre><code>13 / 2 = 6, remainder 1
 6 / 2 = 3, remainder 0
 3 / 2 = 1, remainder 1
 1 / 2 = 0, remainder 1

Reading remainders bottom-to-top: 1101
So 13 (decimal) = 1101 (binary)</code></pre>

          <h3>The hexadecimal number system</h3>
          <p>Because binary numbers get long and hard to read (a single byte has 8 digits),
          programmers often use <strong>hexadecimal (base-16)</strong> instead. Besides 0-9, it uses
          the letters A-F to represent values 10 through 15. Each hex digit corresponds to exactly
          4 bits, so a byte is represented by exactly 2 hex digits (e.g., <code>0xFF</code> = 255 =
          11111111).</p>
          <table>
            <tr><th>Decimal</th><th>Binary</th><th>Hex</th></tr>
            <tr><td>0</td><td>0000</td><td>0</td></tr>
            <tr><td>9</td><td>1001</td><td>9</td></tr>
            <tr><td>10</td><td>1010</td><td>A</td></tr>
            <tr><td>15</td><td>1111</td><td>F</td></tr>
            <tr><td>255</td><td>11111111</td><td>FF</td></tr>
          </table>

          <h3>How text is encoded: ASCII and Unicode</h3>
          <p>Computers only understand numbers, so letters are encoded as numbers too. The
          <strong>ASCII</strong> standard maps each character to a number from 0-127 (e.g.,
          <code>'A'</code> = 65, <code>'a'</code> = 97). Today's world uses <strong>Unicode</strong>
          to represent every language's characters — thousands of symbols mapped to numbers,
          usually stored in the <strong>UTF-8</strong> format.</p>

          <div class="callout">
            <strong>Remember:</strong> Images, video, and audio are ultimately all stored as
            sequences of 0s and 1s too. What differs is <em>how they're interpreted</em>, which
            depends on the file format.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Ikkilik sondagi 1101 soni o'nlik sanoqda nechaga teng?", en: "What is the binary number 1101 in decimal?" },
          options: [ { uz: "11", en: "11" }, { uz: "13", en: "13" }, { uz: "15", en: "15" }, { uz: "9", en: "9" } ],
          correct: 1,
        },
        {
          q: { uz: "Bir bayt nechta bitdan iborat?", en: "How many bits are in one byte?" },
          options: [ { uz: "4", en: "4" }, { uz: "16", en: "16" }, { uz: "8", en: "8" }, { uz: "2", en: "2" } ],
          correct: 2,
        },
        {
          q: { uz: "0xFF hex soni o'nlik sanoqda nechaga teng?", en: "What is the hex number 0xFF in decimal?" },
          options: [ { uz: "16", en: "16" }, { uz: "255", en: "255" }, { uz: "100", en: "100" }, { uz: "128", en: "128" } ],
          correct: 1,
        },
      ],
    },

    {
      id: "intro-04-algorithms-intro",
      title: { uz: "Algoritm va murakkablikka kirish", en: "Introduction to Algorithms and Complexity" },
      content: {
        uz: `
          <p><strong>Algoritm</strong> — bu biror masalani yechish uchun aniq belgilangan,
          chekli sondagi qadamlar ketma-ketligi. Algoritm tushunchasi oshxona retseptiga o'xshaydi:
          aniq boshlanish nuqtasi, aniq qadamlar va aniq tugash sharti bor.</p>

          <h3>Yaxshi algoritmning xususiyatlari</h3>
          <ul>
            <li><strong>Aniqlik (definiteness)</strong> — har bir qadam aniq va tushunarli bo'lishi kerak.</li>
            <li><strong>Chekliligi (finiteness)</strong> — algoritm cheksiz ishlamasligi, chekli
            qadamdan so'ng tugashi kerak.</li>
            <li><strong>Kirish va chiqish (input/output)</strong> — algoritm nol yoki undan ortiq
            ma'lumotni qabul qiladi va kamida bitta natija qaytaradi.</li>
            <li><strong>Samaradorlik (effectiveness)</strong> — har bir qadam amalga oshirilishi
            mumkin bo'lgan, real bajarish mumkin bo'lgan amal bo'lishi kerak.</li>
          </ul>

          <h3>Misol: eng katta sonni topish algoritmi</h3>
          <pre><code>Kirish: sonlar ro'yxati [7, 2, 9, 4]
1. eng_katta ni ro'yxatning birinchi elementiga teng qil
2. ro'yxatdagi har bir keyingi son uchun:
     agar son > eng_katta bo'lsa, eng_katta ni shu songa teng qil
3. eng_katta ni natija sifatida qaytar

Natija: 9</code></pre>

          <h3>Nega bir necha algoritm bir xil masalani yechadi, lekin biri tezroq?</h3>
          <p>Bir xil masalani turli algoritmlar turlicha "tezlikda" yechishi mumkin. Buni
          o'lchash uchun CS da <strong>murakkablik (complexity)</strong> tushunchasi ishlatiladi —
          bu algoritm kirish hajmi (odatda <em>n</em> deb belgilanadi) o'sishi bilan qancha ko'proq
          "amal" bajarishini ko'rsatadi. Bu keyinroq "Algoritmlar" modulida <strong>Big-O
          notatsiyasi</strong> orqali batafsil o'rganiladi, lekin asosiy g'oyani hozir tushunib
          olish muhim:</p>
          <ul>
            <li>Agar ro'yxat 10 ta elementdan iborat bo'lsa, sekin algoritm ham tez ishlaydi.</li>
            <li>Agar ro'yxat 10 million elementdan iborat bo'lsa, algoritmning "o'sish tezligi"
            hal qiluvchi ahamiyat kasb etadi — sekin algoritm soatlab ishlashi mumkin, tez algoritm
            esa sekundlar ichida tugaydi.</li>
          </ul>

          <div class="callout">
            <strong>Computational thinking:</strong> Bu — istalgan muammoni (nafaqat dasturlash
            muammosini) algoritmik tarzda yechish qobiliyati: muammoni bo'laklarga bo'lish
            (decomposition), naqshlarni topish (pattern recognition), muhim bo'lmagan detallardan
            mavhumlashish (abstraction) va qadamlarni aniq belgilash (algorithm design). Bu ko'nikma
            CS ning eng qimmatli "yon mahsuli" hisoblanadi.</p>
          </div>
        `,
        en: `
          <p>An <strong>algorithm</strong> is a precise, finite sequence of steps for solving a
          problem. Think of it like a cooking recipe: a clear starting point, well-defined steps,
          and a clear stopping condition.</p>

          <h3>Properties of a good algorithm</h3>
          <ul>
            <li><strong>Definiteness</strong> — every step must be precise and unambiguous.</li>
            <li><strong>Finiteness</strong> — the algorithm must terminate after a finite number of
            steps, not run forever.</li>
            <li><strong>Input/output</strong> — an algorithm takes zero or more inputs and produces
            at least one output.</li>
            <li><strong>Effectiveness</strong> — each step must be something that can actually be
            carried out.</li>
          </ul>

          <h3>Example: finding the largest number</h3>
          <pre><code>Input: list of numbers [7, 2, 9, 4]
1. set largest = first element of the list
2. for each following number in the list:
     if number > largest, set largest = number
3. return largest

Output: 9</code></pre>

          <h3>Why can several algorithms solve the same problem at different speeds?</h3>
          <p>Different algorithms can solve the same problem at very different "speeds." CS
          measures this using <strong>complexity</strong> — how the number of operations an
          algorithm performs grows as the input size (usually called <em>n</em>) grows. You'll
          study this in depth later using <strong>Big-O notation</strong> in the Algorithms module,
          but the core idea matters now:</p>
          <ul>
            <li>If a list has 10 elements, even a slow algorithm runs quickly.</li>
            <li>If a list has 10 million elements, an algorithm's growth rate becomes decisive — a
            slow algorithm might take hours, while a fast one finishes in seconds.</li>
          </ul>

          <div class="callout">
            <strong>Computational thinking:</strong> This is the ability to solve any problem (not
            just a programming one) algorithmically: breaking it into pieces (decomposition),
            spotting patterns (pattern recognition), ignoring irrelevant details (abstraction), and
            precisely defining the steps (algorithm design). It's arguably CS's most valuable
            "side effect" as a skill.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Algoritmning \"chekliligi\" xususiyati nimani anglatadi?", en: "What does the \"finiteness\" property of an algorithm mean?" },
          options: [
            { uz: "Algoritm cheksiz ishlashi mumkin", en: "The algorithm can run forever" },
            { uz: "Algoritm chekli sondagi qadamdan so'ng tugashi kerak", en: "The algorithm must terminate after a finite number of steps" },
            { uz: "Algoritm faqat kichik sonlar bilan ishlaydi", en: "The algorithm only works with small numbers" },
            { uz: "Algoritm hech qanday kirish qabul qilmaydi", en: "The algorithm accepts no input" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Nima uchun kirish hajmi katta bo'lganda algoritmning murakkabligi muhim bo'ladi?", en: "Why does an algorithm's complexity matter more when input size is large?" },
          options: [
            { uz: "Chunki kichik ro'yxatlar bilan ishlashning iloji yo'q", en: "Because small lists cannot be processed" },
            { uz: "Chunki sekin va tez algoritmlar orasidagi farq katta hajmlarda sezilarli bo'ladi", en: "Because the gap between slow and fast algorithms becomes significant at large scale" },
            { uz: "Chunki kompyuterlar katta sonlarni tushunmaydi", en: "Because computers cannot understand large numbers" },
            { uz: "Murakkablik faqat kichik hajmlarda muhim", en: "Complexity only matters for small inputs" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "intro-05-fields-careers",
      title: { uz: "CS sohalari va kasblar", en: "Fields and Careers in CS" },
      content: {
        uz: `
          <p>Computer Science juda keng soha bo'lib, o'nlab tor yo'nalishlarga bo'linadi. Quyida
          eng mashhur yo'nalishlar va ular bilan bog'liq kasblar keltirilgan.</p>

          <h3>Asosiy yo'nalishlar</h3>
          <ul>
            <li><strong>Dasturiy ta'minot muhandisligi (Software Engineering)</strong> — katta va
            ishonchli dasturiy tizimlarni loyihalash, qurish va qo'llab-quvvatlash. Kasblar: backend
            muhandis, frontend muhandis, mobil ilova dasturchisi.</li>
            <li><strong>Ma'lumotlar fani va sun'iy intellekt (Data Science & AI)</strong> — katta
            hajmdagi ma'lumotlardan naqshlarni topish, mashina o'rganish modellari yaratish. Kasblar:
            data scientist, ML muhandis, AI tadqiqotchisi.</li>
            <li><strong>Tizimlar va tarmoqlar (Systems & Networks)</strong> — operatsion tizimlar,
            taqsimlangan tizimlar, bulutli infratuzilma. Kasblar: DevOps muhandis, sayt ishonchliligi
            muhandisi (SRE), tarmoq muhandisi.</li>
            <li><strong>Kiberxavfsizlik (Cybersecurity)</strong> — tizimlarni hujumlardan himoya
            qilish, zaifliklarni topish. Kasblar: xavfsizlik tahlilchisi, penetration tester.</li>
            <li><strong>Ma'lumotlar bazalari va katta ma'lumotlar (Databases & Big Data)</strong> —
            ma'lumotlarni samarali saqlash va so'rovlar berish. Kasblar: ma'lumotlar bazasi
            muhandisi, data engineer.</li>
            <li><strong>Hisoblash nazariyasi (Theoretical CS)</strong> — algoritmlar, murakkablik
            nazariyasi, kriptografiya asoslarini o'rganish. Ko'proq akademik tadqiqot bilan bog'liq.</li>
            <li><strong>Inson-kompyuter interaksiyasi (HCI/UX)</strong> — foydalanuvchilar uchun
            qulay va tushunarli interfeyslar yaratish. Kasblar: UX dizayner, mahsulot dizayneri.</li>
          </ul>

          <h3>Bu saytdagi o'quv yo'li</h3>
          <p>Ushbu platforma sizga CS ning <strong>fundamental poydevorini</strong> beradi — bu
          poydevor yuqorida sanab o'tilgan istalgan yo'nalishga o'tish uchun zarur bo'ladi:</p>
          <ol>
            <li>Dasturlash asoslari — har qanday tilni tushunish uchun mantiq.</li>
            <li>Diskret matematika — algoritmlar va mantiqning matematik tili.</li>
            <li>Ma'lumotlar tuzilmalari va algoritmlar — samarali yechimlar qurish san'ati.</li>
            <li>OOP — katta dasturlarni tashkil qilish usuli.</li>
            <li>Kompyuter arxitekturasi va OT — "quti ichida" nima bo'layotganini tushunish.</li>
            <li>Tarmoqlar va ma'lumotlar bazalari — zamonaviy ilovalarning tayanch texnologiyalari.</li>
            <li>Git — jamoaviy dasturiy ishlab chiqish vositasi.</li>
          </ol>

          <div class="callout">
            <strong>Maslahat:</strong> Modullarni tartib bilan, oldingi bilimga tayangan holda
            o'rganish tavsiya etiladi — ayniqsa Dasturlash → Diskret matematika → Ma'lumotlar
            tuzilmalari → Algoritmlar ketma-ketligi bir-biriga bog'liq.</p>
          </div>
        `,
        en: `
          <p>Computer Science is a very broad field, split into dozens of specialized areas. Below
          are the most well-known branches and the careers tied to them.</p>

          <h3>Major branches</h3>
          <ul>
            <li><strong>Software Engineering</strong> — designing, building, and maintaining large,
            reliable software systems. Careers: backend engineer, frontend engineer, mobile
            developer.</li>
            <li><strong>Data Science & AI</strong> — finding patterns in large datasets and
            building machine learning models. Careers: data scientist, ML engineer, AI researcher.</li>
            <li><strong>Systems & Networks</strong> — operating systems, distributed systems, cloud
            infrastructure. Careers: DevOps engineer, site reliability engineer (SRE), network
            engineer.</li>
            <li><strong>Cybersecurity</strong> — protecting systems from attacks, finding
            vulnerabilities. Careers: security analyst, penetration tester.</li>
            <li><strong>Databases & Big Data</strong> — storing data efficiently and querying it.
            Careers: database engineer, data engineer.</li>
            <li><strong>Theoretical CS</strong> — algorithms, complexity theory, foundations of
            cryptography. More tied to academic research.</li>
            <li><strong>Human-Computer Interaction (HCI/UX)</strong> — building interfaces that are
            usable and understandable. Careers: UX designer, product designer.</li>
          </ul>

          <h3>The learning path on this site</h3>
          <p>This platform gives you the <strong>fundamental foundation</strong> of CS — the base
          you need before moving into any of the branches above:</p>
          <ol>
            <li>Programming fundamentals — the logic needed to understand any language.</li>
            <li>Discrete mathematics — the mathematical language of algorithms and logic.</li>
            <li>Data structures and algorithms — the art of building efficient solutions.</li>
            <li>OOP — a way of organizing large programs.</li>
            <li>Computer architecture and OS — understanding what happens "inside the box."</li>
            <li>Networks and databases — the backbone technologies of modern applications.</li>
            <li>Git — the standard tool for collaborative software development.</li>
          </ol>

          <div class="callout">
            <strong>Tip:</strong> It's recommended to go through modules in order, since each
            builds on the previous — especially Programming → Discrete Math → Data Structures →
            Algorithms, which form a tightly connected chain.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Mashina o'rganish modellari yaratish qaysi CS yo'nalishiga tegishli?", en: "Building machine learning models belongs to which CS branch?" },
          options: [
            { uz: "Kiberxavfsizlik", en: "Cybersecurity" },
            { uz: "Ma'lumotlar fani va sun'iy intellekt", en: "Data Science & AI" },
            { uz: "HCI/UX", en: "HCI/UX" },
            { uz: "Tarmoqlar", en: "Networks" },
          ],
          correct: 1,
        },
      ],
    },
  ],
});
