/* Module: Computer Architecture / Kompyuter arxitekturasi */
window.CS_MODULES = window.CS_MODULES || [];
window.CS_MODULES.push({
  id: "architecture",
  order: 6,
  icon: "🖥️",
  title: { uz: "Kompyuter arxitekturasi", en: "Computer Architecture" },
  description: {
    uz: "CPU ichki tuzilishi, xotira ierarxiyasi, mashina ko'rsatmalari, arxitektura turlari va zamonaviy protsessorlardagi parallellik mexanizmlarini chuqur o'rganing.",
    en: "A deep dive into CPU internals, memory hierarchy, machine instructions, architecture styles, and the parallelism mechanisms behind modern processors.",
  },
  lessons: [
    {
      id: "architecture-01-cpu-structure",
      title: { uz: "CPU tuzilishi: registrlar, ALU va boshqaruv bloki", en: "CPU Structure: Registers, ALU, and Control Unit" },
      content: {
        uz: `
          <p>Kirish modulida biz CPU ni "kompyuterning miyasi" sifatida tanishtirgan edik va
          fetch-decode-execute tsiklini umumiy ko'rinishda ko'rib chiqqan edik. Endi shu "miya"ning
          ichiga kirib, uni tashkil etuvchi asosiy qismlarni batafsil o'rganamiz: <strong>registrlar</strong>,
          <strong>ALU (Arifmetik-Mantiqiy Qurilma)</strong> va <strong>boshqaruv bloki (Control Unit)</strong>.</p>

          <h3>CPU ning umumiy sxemasi</h3>
          <p>CPU bir nechta o'zaro bog'langan komponentlardan iborat bo'lib, ular ichki
          <strong>shina (bus)</strong> orqali ma'lumot almashadi:</p>
          <pre><code>              +-------------------------------------+
              |               CPU                    |
              |                                       |
              |   +----------+       +------------+   |
Xotiraga <----+---| Boshqaruv|<----->|  Registrlar |   |
(RAM)    <--->|   |  bloki   |       | (PC, IR,    |   |
              |   | (Control |<----->|  AC, MDR..) |   |
              |   |  Unit)   |       +-----+------+   |
              |   +----+-----+             |          |
              |        |                   v          |
              |        v              +--------+      |
              |   boshqaruv          |  ALU   |<-----+
              |   signallari         +--------+      |
              +-------------------------------------+</code></pre>

          <h3>Registrlar (Registers)</h3>
          <p>Registr — CPU ichidagi eng tezkor, lekin eng kichik hajmli xotira katakchasi. Odatda
          bir registr 32 yoki 64 bitlik ma'lumot sig'diradi va unga murojaat qilish RAM ga
          murojaat qilishdan o'nlab-yuzlab marta tezroq, chunki registr protsessorning o'zi
          ichida joylashgan. Eng muhim registrlarni ko'rib chiqamiz:</p>
          <ul>
            <li><strong>Dastur hisoblagichi (Program Counter, PC)</strong> — navbatdagi bajarilishi
            kerak bo'lgan ko'rsatmaning xotiradagi manzilini saqlaydi. Har bir ko'rsatma
            bajarilgandan so'ng PC odatda avtomatik oshiriladi (keyingi ko'rsatmaga o'tish uchun),
            shoxlanish (branch) yoki sakrash (jump) buyrug'i bo'lsa esa PC yangi manzilga
            o'zgartiriladi.</li>
            <li><strong>Ko'rsatma registri (Instruction Register, IR)</strong> — xotiradan hozirgina
            olingan ko'rsatmani vaqtincha saqlaydi, boshqaruv bloki uni shu yerdan o'qib dekodlaydi.</li>
            <li><strong>Akkumulyator (Accumulator, AC)</strong> — ALU natijalari odatda shu yerga
            yoziladi; ko'plab oddiy arxitekturalarda barcha arifmetik amallar akkumulyator orqali
            o'tadi.</li>
            <li><strong>Xotira manzili registri (Memory Address Register, MAR)</strong> va
            <strong>xotira ma'lumot registri (Memory Data Register, MDR)</strong> — CPU RAM bilan
            aloqa qilayotganda, MAR o'qiladigan/yoziladigan manzilni, MDR esa o'sha manzildagi
            ma'lumotni vaqtincha ushlab turadi.</li>
            <li><strong>Umumiy maqsadli registrlar (General-Purpose Registers, GPR)</strong> —
            zamonaviy protsessorlarda (masalan, x86-64 da 16 ta, ARM da 31 ta) dasturchi yoki
            kompilyator vaqtinchalik qiymatlarni saqlash uchun erkin foydalanadigan registrlar.</li>
          </ul>

          <h3>ALU — Arifmetik-Mantiqiy Qurilma</h3>
          <p>ALU — CPU ning "hisoblash mashinasi". U ikkita kirish (odatda ikkita registrdan
          keladigan sonlar) va boshqaruv blokidan keladigan "qaysi amalni bajarish kerak" signalini
          qabul qiladi, so'ng natijani chiqaradi. ALU quyidagi turdagi amallarni bajaradi:</p>
          <ul>
            <li><strong>Arifmetik amallar</strong> — qo'shish, ayirish, ko'paytirish (ba'zi oddiy
            ALU larda bo'lish va ko'paytirish alohida blok orqali amalga oshiriladi).</li>
            <li><strong>Mantiqiy amallar</strong> — AND, OR, XOR, NOT — bitlar darajasidagi
            operatsiyalar.</li>
            <li><strong>Siljitish amallari (shift)</strong> — bitlarni chapga yoki o'ngga
            siljitish, bu ko'paytirish/bo'lishning 2 ga darajasi bilan tezkor varianti hisoblanadi.</li>
            <li><strong>Taqqoslash (comparison)</strong> — ikki son teng, kichik yoki katta ekanini
            aniqlash — bu shartli o'tishlar (if, while) uchun asos bo'ladi.</li>
          </ul>
          <p>ALU har bir amaldan so'ng <strong>bayroqlar (flags)</strong> deb ataluvchi maxsus bir
          bitli registrlarni yangilaydi: masalan, <code>Zero flag</code> (natija nolga tengmi),
          <code>Carry flag</code> (o'tkazish biti bor-yo'qligi), <code>Negative flag</code> (natija
          manfiymi). Boshqaruv bloki shu bayroqlarga qarab shartli sakrashlarni amalga oshiradi.</p>

          <h3>Boshqaruv bloki (Control Unit)</h3>
          <p>Boshqaruv bloki — CPU ning "dirijyori". U o'zi hech qanday hisoblash amalini
          bajarmaydi, lekin barcha boshqa qismlarga "qachon va nima qilish kerakligini" aytadigan
          signallar yuboradi. Uning asosiy vazifalari:</p>
          <ol>
            <li><strong>Fetch</strong> — PC da ko'rsatilgan manzildan ko'rsatmani xotiradan olib,
            IR ga joylashtiradi.</li>
            <li><strong>Decode</strong> — IR dagi bitlarni tahlil qilib, bu qaysi amal (qo'shish,
            yuklash, saqlash va h.k.) ekanini va qaysi registr/manzillar ishtirok etishini aniqlaydi.</li>
            <li><strong>Execute uchun signal generatsiyasi</strong> — ALU ga qaysi amalni
            bajarishni, registrlarga qachon yozish yoki o'qishni, xotiraga qachon murojaat
            qilishni bildiruvchi boshqaruv signallarini (control signals) ishlab chiqaradi.</li>
          </ol>
          <p>Ikki xil boshqaruv bloki dizayni mavjud: <strong>simli (hardwired)</strong> — mantiqiy
          elementlar (gates) yordamida qattiq "simlangan" tezkor, lekin o'zgartirish qiyin bo'lgan
          dizayn; va <strong>mikrodasturlashtirilgan (microprogrammed)</strong> — boshqaruv
          signallari alohida kichik "mikro-dastur" xotirasida saqlanadi, bu moslashuvchan, lekin
          biroz sekinroq. Zamonaviy murakkab protsessorlar (masalan, x86) ko'pincha ikkalasining
          gibridini ishlatadi.</p>

          <div class="callout">
            <strong>Analogiya:</strong> Boshqaruv blokini orkestr dirijyori, ALU ni esa
            musiqachilar deb tasavvur qiling. Dirijyor o'zi hech qanday cholg'u asbobida
            chalmaydi — u faqat kimga qachon kirishni ko'rsatadi. Registrlar esa musiqachining
            oldidagi notalar varag'i: eng tez kerak bo'ladigan ma'lumot shu yerda, qo'l uzatib
            olish masofasida turadi.</p>
          </div>
        `,
        en: `
          <p>In the intro module we introduced the CPU as the "brain" of the computer and looked
          at the fetch-decode-execute cycle at a high level. Now let's open up that "brain" and
          study its core components in depth: <strong>registers</strong>, the
          <strong>ALU (Arithmetic Logic Unit)</strong>, and the <strong>Control Unit</strong>.</p>

          <h3>The big picture of a CPU</h3>
          <p>A CPU consists of several interconnected components that exchange data over an
          internal <strong>bus</strong>:</p>
          <pre><code>              +-------------------------------------+
              |                CPU                   |
              |                                       |
              |   +----------+       +------------+   |
Memory   <----+---| Control  |<----->|  Registers |   |
(RAM)    <--->|   |  Unit    |       | (PC, IR,   |   |
              |   |          |<----->|  AC, MDR..)|   |
              |   +----+-----+       +-----+------+   |
              |        |                   |          |
              |        v                   v          |
              |   control            +--------+       |
              |   signals            |  ALU   |<------+
              |                      +--------+       |
              +-------------------------------------+</code></pre>

          <h3>Registers</h3>
          <p>A register is the fastest but smallest storage location inside the CPU. It typically
          holds 32 or 64 bits, and accessing it is tens to hundreds of times faster than accessing
          RAM, simply because it physically lives inside the processor. Let's look at the most
          important registers:</p>
          <ul>
            <li><strong>Program Counter (PC)</strong> — holds the memory address of the next
            instruction to execute. After each instruction, the PC is normally incremented
            automatically to point at the next one; a branch or jump instruction instead loads a
            new address into it.</li>
            <li><strong>Instruction Register (IR)</strong> — temporarily holds the instruction
            just fetched from memory, which the control unit then decodes.</li>
            <li><strong>Accumulator (AC)</strong> — the ALU typically writes its results here; in
            many simple architectures every arithmetic operation flows through the accumulator.</li>
            <li><strong>Memory Address Register (MAR)</strong> and <strong>Memory Data Register
            (MDR)</strong> — when the CPU talks to RAM, the MAR holds the address being read or
            written, and the MDR temporarily holds the data at that address.</li>
            <li><strong>General-Purpose Registers (GPRs)</strong> — in modern processors (e.g., 16
            in x86-64, 31 in ARM), these are freely usable registers the compiler or programmer
            uses to hold temporary values.</li>
          </ul>

          <h3>The ALU — Arithmetic Logic Unit</h3>
          <p>The ALU is the CPU's "calculating engine." It takes two inputs (usually values from
          registers) plus a signal from the control unit specifying which operation to perform, and
          produces a result. The ALU performs operations such as:</p>
          <ul>
            <li><strong>Arithmetic operations</strong> — addition, subtraction, multiplication
            (some simple ALUs handle division and multiplication with a separate dedicated unit).</li>
            <li><strong>Logical operations</strong> — AND, OR, XOR, NOT — bit-level operations.</li>
            <li><strong>Shift operations</strong> — shifting bits left or right, a fast way to
            multiply or divide by powers of two.</li>
            <li><strong>Comparisons</strong> — determining whether two numbers are equal, less
            than, or greater than each other — the foundation for conditional branches (if, while).</li>
          </ul>
          <p>After every operation, the ALU updates special single-bit registers called
          <strong>flags</strong>: for example, the <code>Zero flag</code> (was the result zero),
          the <code>Carry flag</code> (was there a carry-out), or the <code>Negative flag</code>
          (was the result negative). The control unit uses these flags to perform conditional
          jumps.</p>

          <h3>The Control Unit</h3>
          <p>The control unit is the CPU's "conductor." It performs no computation itself, but
          sends signals telling every other part of the CPU when and what to do. Its main
          responsibilities are:</p>
          <ol>
            <li><strong>Fetch</strong> — retrieve the instruction at the address held in the PC
            from memory and load it into the IR.</li>
            <li><strong>Decode</strong> — analyze the bits in the IR to determine which operation
            (add, load, store, etc.) is being requested and which registers or addresses are
            involved.</li>
            <li><strong>Generate execute signals</strong> — produce the control signals that tell
            the ALU which operation to perform, tell registers when to read or write, and tell
            memory when to be accessed.</li>
          </ol>
          <p>There are two classic control unit designs: <strong>hardwired</strong> — built from
          logic gates, physically "wired" for speed but hard to modify; and
          <strong>microprogrammed</strong> — control signals are stored as a small internal
          "microprogram," which is more flexible but slightly slower. Modern complex processors
          (e.g., x86) often use a hybrid of both approaches.</p>

          <div class="callout">
            <strong>Analogy:</strong> Picture the control unit as an orchestra conductor and the
            ALU as the musicians. The conductor doesn't play any instrument — they only signal who
            comes in and when. Registers are like the sheet music right in front of a musician: the
            data needed most urgently sits within arm's reach.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Dastur hisoblagichi (PC) nimani saqlaydi?", en: "What does the Program Counter (PC) hold?" },
          options: [
            { uz: "Navbatdagi bajarilishi kerak bo'lgan ko'rsatmaning xotiradagi manzilini", en: "The memory address of the next instruction to execute" },
            { uz: "ALU dan chiqqan oxirgi natijani", en: "The last result produced by the ALU" },
            { uz: "Dasturning umumiy ishlash vaqtini", en: "The total runtime of the program" },
            { uz: "Diskdagi fayllar sonini", en: "The number of files on disk" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Quyidagilardan qaysi biri ALU vazifasi emas?", en: "Which of the following is NOT a task performed by the ALU?" },
          options: [
            { uz: "Ikki sonni qo'shish", en: "Adding two numbers" },
            { uz: "Mantiqiy AND/OR amallarini bajarish", en: "Performing logical AND/OR operations" },
            { uz: "Xotiradan navbatdagi ko'rsatmani olish", en: "Fetching the next instruction from memory" },
            { uz: "Ikki sonni taqqoslash", en: "Comparing two numbers" },
          ],
          correct: 2,
        },
        {
          q: { uz: "Boshqaruv bloki (Control Unit) ning asosiy vazifasi nima?", en: "What is the main role of the Control Unit?" },
          options: [
            { uz: "Barcha arifmetik hisoblashlarni bajarish", en: "Performing all arithmetic calculations" },
            { uz: "Ma'lumotni doimiy saqlash", en: "Storing data permanently" },
            { uz: "Boshqa qismlarga qachon va nima qilishni ko'rsatuvchi signallar yuborish", en: "Sending signals that tell other components when and what to do" },
            { uz: "Tarmoq paketlarini yo'naltirish", en: "Routing network packets" },
          ],
          correct: 2,
        },
      ],
    },

    {
      id: "architecture-02-memory-hierarchy",
      title: { uz: "Xotira ierarxiyasi: registr, kesh, RAM, disk", en: "Memory Hierarchy: Registers, Cache, RAM, Disk" },
      content: {
        uz: `
          <p>Ideal holatda biz cheksiz hajmli, cheksiz tez va arzon xotiraga ega bo'lishni
          xohlaymiz. Afsuski, amalda bu uch xususiyat — <strong>tezlik</strong>,
          <strong>hajm</strong> va <strong>narx</strong> — bir-biriga zid: tezroq xotira odatda
          qimmatroq va kichikroq bo'ladi. Shu sababli zamonaviy kompyuterlar bitta xotira o'rniga
          bir nechta darajali <strong>xotira ierarxiyasi (memory hierarchy)</strong> dan
          foydalanadi.</p>

          <h3>Ierarxiya piramidasi</h3>
          <pre><code>                  /\\
                 /  \\        Registrlar   ~1 KB,   &lt;1 ns   (eng tez, eng qimmat)
                /----\\
               / L1   \\      L1 kesh      ~32-64 KB, ~1 ns
              /--------\\
             / L2 kesh  \\    L2 kesh      ~256KB-1MB, ~3-10 ns
            /------------\\
           /   L3 kesh     \\ L3 kesh      ~8-32 MB,  ~10-20 ns
          /------------------\\
         /        RAM          \\          ~8-64 GB,  ~50-100 ns
        /------------------------\\
       /      SSD / Disk           \\      ~256GB-4TB, ~0.01-10 ms (eng sekin, eng arzon)
      /--------------------------------\\</code></pre>
          <p>Piramidaning tepasiga yaqinlashgan sari xotira <strong>tezroq, kichikroq va bir
          baytga to'g'ri keladigan narxi qimmatroq</strong> bo'ladi. Pastga tushgan sari esa
          <strong>sekinroq, ammo katta hajmli va arzon</strong> bo'ladi. Bu piramidaning ishlashi
          keyingi darsda ko'rib chiqiladigan <em>lokallik prinsipi</em>ga asoslanadi: dastur odatda
          ma'lumotning kichik bir qismini tez-tez ishlatadi, shuning uchun o'sha qismni tepaga
          (tezkor xotiraga) joylashtirish samarali bo'ladi.</p>

          <h3>Har bir darajaning vazifasi</h3>
          <ul>
            <li><strong>Registrlar</strong> — CPU ichida, dasturchi/kompilyator to'g'ridan-to'g'ri
            nazorat qiladigan eng tezkor xotira. Hajmi juda kichik (bir nechta o'nlab qiymat).</li>
            <li><strong>L1, L2, L3 kesh (cache)</strong> — CPU chipi ichida yoki unga juda yaqin
            joylashgan, RAM dan olingan ma'lumotlarning nusxasini vaqtincha saqlovchi tezkor
            xotira. L1 eng kichik va tezkor (har bir yadroga alohida), L3 esa kattaroq va odatda
            barcha yadrolar o'rtasida umumiy bo'ladi.</li>
            <li><strong>RAM (asosiy xotira)</strong> — hozirda ishlayotgan barcha dasturlar va
            ularning ma'lumotlari saqlanadigan asosiy operativ xotira. Kesh ga qaraganda ancha
            katta (gigabaytlab), lekin sekinroq va quvvat o'chganda ma'lumot yo'qoladi (uchuvchan).</li>
            <li><strong>Ikkilamchi xotira (SSD/HDD)</strong> — quvvat o'chganda ham ma'lumot
            saqlanib qoladigan (nonvolatile) doimiy xotira. Eng katta hajmli, lekin RAM ga
            nisbatan minglab marta sekinroq.</li>
          </ul>

          <h3>Nima uchun bitta katta va tezkor xotira qilish mumkin emas?</h3>
          <p>Texnik jihatdan mumkin bo'lsa ham, iqtisodiy jihatdan mumkin emas. Registr yoki L1
          kesh kabi tezkor xotira SRAM (Static RAM) texnologiyasida quriladi — u har bir bit uchun
          6 ta tranzistor talab qiladi va juda qimmat. RAM esa DRAM (Dynamic RAM) texnologiyasida
          quriladi — bir bit uchun bitta tranzistor va bitta kondensator kifoya, shuning uchun
          arzon, lekin sekinroq (chunki kondensator vaqti-vaqti bilan "yangilanishi" — refresh —
          kerak). Agar butun 16 GB xotirani SRAM bilan qursak, u kompyuterning narxini yuzlab
          marta oshirar edi.</p>

          <h3>Xotiraga murojaat vaqti taqqoslash</h3>
          <table>
            <tr><th>Daraja</th><th>Taxminiy vaqt</th><th>Nisbiy tezlik (registrga nisbatan)</th></tr>
            <tr><td>Registr</td><td>&lt; 1 ns</td><td>1x</td></tr>
            <tr><td>L1 kesh</td><td>~1 ns</td><td>~2-4x sekinroq</td></tr>
            <tr><td>L2 kesh</td><td>~3-10 ns</td><td>~10x sekinroq</td></tr>
            <tr><td>RAM</td><td>~50-100 ns</td><td>~100x sekinroq</td></tr>
            <tr><td>SSD</td><td>~0.01-0.1 ms</td><td>~100,000x sekinroq</td></tr>
            <tr><td>HDD</td><td>~1-10 ms</td><td>~10,000,000x sekinroq</td></tr>
          </table>

          <div class="callout">
            <strong>Analogiya:</strong> Xotira ierarxiyasini kutubxona bilan solishtiring:
            registrlar — sizning qo'lingizdagi kitob (darhol ochib o'qiy olasiz), kesh — stol
            ustidagi bir necha kitob (turib borish kerak, lekin yaqin), RAM — xonadagi javon
            (borish kerak, biroz vaqt ketadi), disk esa — shahar chekkasidagi arxiv ombori (borish
            uchun mashinada sayohat qilish kerak, lekin millionlab kitob sig'adi).</p>
          </div>
        `,
        en: `
          <p>Ideally, we'd want memory that is infinitely large, infinitely fast, and free.
          Unfortunately, in practice these three properties — <strong>speed</strong>,
          <strong>capacity</strong>, and <strong>cost</strong> — trade off against each other:
          faster memory tends to be more expensive and smaller. That's why modern computers don't
          use a single kind of memory, but a multi-level <strong>memory hierarchy</strong>.</p>

          <h3>The hierarchy pyramid</h3>
          <pre><code>                  /\\
                 /  \\        Registers    ~1 KB,   &lt;1 ns   (fastest, most expensive)
                /----\\
               / L1   \\      L1 cache     ~32-64 KB, ~1 ns
              /--------\\
             / L2 cache \\    L2 cache     ~256KB-1MB, ~3-10 ns
            /------------\\
           /   L3 cache    \\ L3 cache     ~8-32 MB,  ~10-20 ns
          /------------------\\
         /        RAM          \\          ~8-64 GB,  ~50-100 ns
        /------------------------\\
       /      SSD / Disk           \\      ~256GB-4TB, ~0.01-10 ms (slowest, cheapest)
      /--------------------------------\\</code></pre>
          <p>The closer to the top, the <strong>faster, smaller, and more expensive per byte</strong>
          memory becomes. The further down, the <strong>slower but larger and cheaper</strong> it
          gets. This pyramid works because of the <em>principle of locality</em>, covered in a
          later lesson: a running program typically reuses a small subset of its data repeatedly,
          so it pays off to keep that subset near the top, in fast memory.</p>

          <h3>The role of each level</h3>
          <ul>
            <li><strong>Registers</strong> — the fastest memory, inside the CPU, directly
            controlled by the compiler/programmer. Very small (a few dozen values).</li>
            <li><strong>L1, L2, L3 cache</strong> — fast memory located inside or very close to
            the CPU chip that temporarily holds copies of data fetched from RAM. L1 is the
            smallest and fastest (private to each core); L3 is larger and usually shared across
            all cores.</li>
            <li><strong>RAM (main memory)</strong> — the primary working memory holding all
            currently running programs and their data. Much larger than cache (gigabytes), but
            slower, and volatile (data is lost on power-off).</li>
            <li><strong>Secondary storage (SSD/HDD)</strong> — non-volatile storage that keeps
            data even when powered off. Largest in capacity, but thousands of times slower than RAM.</li>
          </ul>

          <h3>Why can't we just build one big, fast memory?</h3>
          <p>Technically we could, but not economically. Fast memory like registers or L1 cache is
          built using SRAM (Static RAM) technology, which needs 6 transistors per bit and is very
          expensive. RAM is built using DRAM (Dynamic RAM) technology — one transistor and one
          capacitor per bit is enough, so it's cheap, but slower (because the capacitor needs to be
          periodically "refreshed"). If we built an entire 16 GB of memory out of SRAM, it would
          raise the cost of a computer by orders of magnitude.</p>

          <h3>Comparing access times</h3>
          <table>
            <tr><th>Level</th><th>Approx. latency</th><th>Relative slowdown vs. register</th></tr>
            <tr><td>Register</td><td>&lt; 1 ns</td><td>1x</td></tr>
            <tr><td>L1 cache</td><td>~1 ns</td><td>~2-4x slower</td></tr>
            <tr><td>L2 cache</td><td>~3-10 ns</td><td>~10x slower</td></tr>
            <tr><td>RAM</td><td>~50-100 ns</td><td>~100x slower</td></tr>
            <tr><td>SSD</td><td>~0.01-0.1 ms</td><td>~100,000x slower</td></tr>
            <tr><td>HDD</td><td>~1-10 ms</td><td>~10,000,000x slower</td></tr>
          </table>

          <div class="callout">
            <strong>Analogy:</strong> Compare the memory hierarchy to a library. Registers are the
            book already in your hands (instantly readable), cache is a stack of books on your
            desk (a short reach away), RAM is the bookshelf across the room (takes a moment to
            walk to), and disk is the archive warehouse across town (you need to drive there, but
            it holds millions of books).</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Xotira ierarxiyasida tepaga yaqinlashgan sari nima o'zgaradi?", en: "As you move up the memory hierarchy, what generally changes?" },
          options: [
            { uz: "Xotira sekinlashadi va kattalashadi", en: "Memory becomes slower and larger" },
            { uz: "Xotira tezlashadi, lekin hajmi kichrayadi", en: "Memory becomes faster but smaller in capacity" },
            { uz: "Hech narsa o'zgarmaydi", en: "Nothing changes" },
            { uz: "Faqat narx pasayadi", en: "Only the price decreases" },
          ],
          correct: 1,
        },
        {
          q: { uz: "SRAM DRAM ga qaraganda nima uchun qimmatroq?", en: "Why is SRAM more expensive than DRAM?" },
          options: [
            { uz: "SRAM har bir bit uchun ko'proq tranzistor talab qiladi", en: "SRAM requires more transistors per bit" },
            { uz: "SRAM faqat diskda ishlatiladi", en: "SRAM is only used on disks" },
            { uz: "DRAM umuman tranzistor ishlatmaydi", en: "DRAM uses no transistors at all" },
            { uz: "SRAM quvvatni saqlab qolmaydi", en: "SRAM cannot hold any charge" },
          ],
          correct: 0,
        },
        {
          q: { uz: "RAM \"uchuvchan (volatile)\" deyilishining sababi nima?", en: "Why is RAM called \"volatile\"?" },
          options: [
            { uz: "U juda tez ishlaydi", en: "It operates very quickly" },
            { uz: "Quvvat o'chirilganda undagi ma'lumot yo'qoladi", en: "Its contents are lost when power is turned off" },
            { uz: "U faqat matn saqlaydi", en: "It can only store text" },
            { uz: "U diskdan kattaroq", en: "It is larger than disk" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "architecture-03-machine-instructions",
      title: { uz: "Mashina ko'rsatmalari va assembler asoslari", en: "Machine Instructions and Assembly Basics" },
      content: {
        uz: `
          <p>Yuqori darajali tilda yozilgan (Python, Java, C++) kod oxir-oqibat protsessor
          tushunadigan <strong>mashina ko'rsatmalari (machine instructions)</strong> ga aylanadi —
          bular faqat 0 va 1 lardan iborat ikkilik kodlar. <strong>Assembler (assembly)</strong> —
          bu mashina ko'rsatmalarining inson o'qiy oladigan, deyarli bir-birga mos keladigan
          matnli ifodasi.</p>

          <h3>Mashina ko'rsatmasining tuzilishi</h3>
          <p>Har bir mashina ko'rsatmasi odatda ikki asosiy qismdan iborat: <strong>opkod
          (opcode)</strong> — qaysi amal bajarilishini bildiruvchi bit ketma-ketligi, va
          <strong>operandlar (operands)</strong> — amal qaysi registr, xotira manzili yoki doimiy
          qiymat ustida bajarilishini bildiruvchi qo'shimcha bitlar.</p>
          <pre><code>Oddiylashtirilgan 16 bitlik ko'rsatma formati:

  15        12 11        8 7                0
 +------------+------------+------------------+
 |   OPCODE   |   REG (Rd) |  OPERAND / ADDR   |
 +------------+------------+------------------+
    4 bit         4 bit           8 bit

Misol:  0001  0010  00000101
        |     |     |
        |     |     +-- manzil/qiymat: 5
        |     +-------- registr: R2
        +-------------- opkod: 0001 = LOAD

Talqin: "5-manzildagi qiymatni R2 registriga yukla" (LOAD R2, [5])</code></pre>

          <h3>Asosiy assembler buyruqlari (mnemonics)</h3>
          <p>Assembler tilida har bir opkodga o'qish oson bo'lgan <strong>mnemonika</strong>
          (masalan, <code>LOAD</code>, <code>ADD</code>) beriladi. Eng ko'p uchraydigan buyruq
          turlarini ko'rib chiqamiz:</p>
          <ul>
            <li><strong>Ma'lumot uzatish</strong>: <code>LOAD</code> (xotiradan registrga
            o'qish), <code>STORE</code> (registrdan xotiraga yozish), <code>MOV</code>
            (registrlar orasida ko'chirish).</li>
            <li><strong>Arifmetik amallar</strong>: <code>ADD</code>, <code>SUB</code>,
            <code>MUL</code>, <code>DIV</code>.</li>
            <li><strong>Mantiqiy amallar</strong>: <code>AND</code>, <code>OR</code>,
            <code>XOR</code>, <code>NOT</code>.</li>
            <li><strong>Boshqaruv oqimi</strong>: <code>JMP</code> (shartsiz sakrash),
            <code>JZ</code>/<code>JE</code> (agar Zero flag ko'tarilgan bo'lsa sakrash),
            <code>CALL</code>/<code>RET</code> (funksiya chaqirish va qaytish).</li>
            <li><strong>Taqqoslash</strong>: <code>CMP</code> — ikki qiymatni taqqoslab
            bayroqlarni yangilaydi, keyingi shartli sakrash shu bayroqlarga tayanadi.</li>
          </ul>

          <h3>Misol: ikki sonni qo'shish va natijani saqlash</h3>
          <p>Quyida "5 + 3 ni hisoblab, natijani xotiraga saqlash" masalasi soddalashtirilgan
          assembler-uslubida yozilgan:</p>
          <pre><code>LOAD  R1, [1000]     ; R1 = xotiraning 1000-manzilidagi qiymat (5)
LOAD  R2, [1001]     ; R2 = xotiraning 1001-manzilidagi qiymat (3)
ADD   R3, R1, R2     ; R3 = R1 + R2  =>  R3 = 8
STORE [1002], R3     ; natijani 1002-manzilga yoz</code></pre>

          <h3>Misol: sikl (loop) — ro'yxat elementlarini qo'shish</h3>
          <p>Yuqori darajali tildagi <code>for</code> sikli past darajada shartli sakrashlar
          yordamida qanday amalga oshirilishini ko'ramiz:</p>
          <pre><code>       LOAD  R1, =0        ; jami (sum) = 0
       LOAD  R2, =0        ; hisoblagich (i) = 0
       LOAD  R3, =5        ; chegara (n) = 5
LOOP:  CMP   R2, R3        ; i ni n bilan taqqosla
       JGE   END           ; agar i >= n bo'lsa, tsikldan chiq
       ADD   R1, R1, R2    ; jami = jami + i
       ADD   R2, R2, =1    ; i = i + 1
       JMP   LOOP          ; tsikl boshiga qaytish
END:   STORE [2000], R1    ; natijani xotiraga yoz</code></pre>
          <p>Diqqat qiling: yuqori darajali tilda bitta qator (<code>for i in range(5): sum += i</code>)
          past darajada bir nechta alohida ko'rsatma va shartli sakrashga aylanadi. Bu — nega
          kompilyatorlar shunchalik muhimligini, va nega ba'zi past darajali optimallashtirishlar
          dasturni sezilarli tezlashtirishi mumkinligini tushuntiradi.</p>

          <h3>CISC va RISC: ikki falsafa</h3>
          <p>Ko'rsatmalar to'plami arxitekturasi (ISA) bo'yicha ikki asosiy yondashuv mavjud:
          <strong>CISC (Complex Instruction Set Computer)</strong> — bitta ko'rsatma bir nechta
          past darajadagi amalni bajaradi (masalan, x86), va <strong>RISC (Reduced Instruction Set
          Computer)</strong> — ko'rsatmalar soni kam, lekin har biri sodda va bir taktda tez
          bajariladi (masalan, ARM, RISC-V). Zamonaviy smartfonlar asosan RISC (ARM) arxitekturasida
          ishlaydi, chunki bu kam quvvat sarflaydi.</p>

          <div class="callout">
            <strong>Muhim tushuncha:</strong> Assembler kod — mashina kodining faqat "o'qilishi
            oson" shakli. <strong>Assembler dastur (assembler)</strong> deb ataluvchi maxsus
            dastur bu matnni to'g'ridan-to'g'ri ikkilik mashina kodiga aylantiradi — bu jarayonda
            hech qanday murakkab tahlil (kompilyatsiya kabi) bo'lmaydi, chunki assembler kod va
            mashina kodi deyarli 1:1 mos keladi.</p>
          </div>
        `,
        en: `
          <p>Code written in a high-level language (Python, Java, C++) ultimately becomes
          <strong>machine instructions</strong> that the processor understands — pure binary
          codes of 0s and 1s. <strong>Assembly language</strong> is the human-readable, nearly
          one-to-one textual representation of those machine instructions.</p>

          <h3>The structure of a machine instruction</h3>
          <p>Each machine instruction usually has two main parts: the <strong>opcode</strong> —
          a bit sequence identifying which operation to perform — and the <strong>operands</strong>
          — additional bits specifying which registers, memory addresses, or constant values the
          operation acts on.</p>
          <pre><code>Simplified 16-bit instruction format:

  15        12 11        8 7                0
 +------------+------------+------------------+
 |   OPCODE   |   REG (Rd) |  OPERAND / ADDR   |
 +------------+------------+------------------+
    4 bits        4 bits          8 bits

Example: 0001  0010  00000101
         |     |     |
         |     |     +-- address/value: 5
         |     +-------- register: R2
         +-------------- opcode: 0001 = LOAD

Meaning: "load the value at address 5 into register R2" (LOAD R2, [5])</code></pre>

          <h3>Common assembly instructions (mnemonics)</h3>
          <p>In assembly, each opcode gets an easy-to-read <strong>mnemonic</strong> (e.g.,
          <code>LOAD</code>, <code>ADD</code>). Here are the most common instruction categories:</p>
          <ul>
            <li><strong>Data movement</strong>: <code>LOAD</code> (read from memory into a
            register), <code>STORE</code> (write a register to memory), <code>MOV</code> (move
            data between registers).</li>
            <li><strong>Arithmetic</strong>: <code>ADD</code>, <code>SUB</code>, <code>MUL</code>,
            <code>DIV</code>.</li>
            <li><strong>Logical</strong>: <code>AND</code>, <code>OR</code>, <code>XOR</code>,
            <code>NOT</code>.</li>
            <li><strong>Control flow</strong>: <code>JMP</code> (unconditional jump),
            <code>JZ</code>/<code>JE</code> (jump if the Zero flag is set), <code>CALL</code>/
            <code>RET</code> (call a function and return).</li>
            <li><strong>Comparison</strong>: <code>CMP</code> — compares two values and updates
            flags, which a subsequent conditional jump relies on.</li>
          </ul>

          <h3>Example: adding two numbers and storing the result</h3>
          <p>Here is "compute 5 + 3 and store the result to memory" written in simplified
          assembly style:</p>
          <pre><code>LOAD  R1, [1000]     ; R1 = value at memory address 1000 (5)
LOAD  R2, [1001]     ; R2 = value at memory address 1001 (3)
ADD   R3, R1, R2     ; R3 = R1 + R2  =>  R3 = 8
STORE [1002], R3     ; write the result to address 1002</code></pre>

          <h3>Example: a loop — summing values from 0 to n-1</h3>
          <p>Let's see how a high-level <code>for</code> loop is implemented at a lower level using
          conditional jumps:</p>
          <pre><code>       LOAD  R1, =0        ; sum = 0
       LOAD  R2, =0        ; counter i = 0
       LOAD  R3, =5        ; limit n = 5
LOOP:  CMP   R2, R3        ; compare i with n
       JGE   END           ; if i >= n, exit the loop
       ADD   R1, R1, R2    ; sum = sum + i
       ADD   R2, R2, =1    ; i = i + 1
       JMP   LOOP          ; jump back to the top of the loop
END:   STORE [2000], R1    ; write the result to memory</code></pre>
          <p>Notice that one line of high-level code (<code>for i in range(5): sum += i</code>)
          expands into several individual instructions and conditional jumps at the low level.
          This is exactly why compilers matter so much, and why certain low-level optimizations
          can meaningfully speed up a program.</p>

          <h3>CISC vs. RISC: two philosophies</h3>
          <p>There are two major approaches to instruction set architecture (ISA) design:
          <strong>CISC (Complex Instruction Set Computer)</strong> — a single instruction performs
          several low-level operations (e.g., x86), and <strong>RISC (Reduced Instruction Set
          Computer)</strong> — a small number of simple instructions, each executing quickly in a
          single cycle (e.g., ARM, RISC-V). Modern smartphones mostly run RISC (ARM) architectures
          because they consume less power.</p>

          <div class="callout">
            <strong>Key idea:</strong> Assembly code is simply the "readable" form of machine code.
            A special program called an <strong>assembler</strong> translates this text directly
            into binary machine code — with no complex analysis involved (unlike compilation),
            because assembly and machine code correspond almost 1:1.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Mashina ko'rsatmasidagi \"opkod\" nimani bildiradi?", en: "What does the \"opcode\" in a machine instruction represent?" },
          options: [
            { uz: "Bajariladigan amalning turini", en: "The type of operation to perform" },
            { uz: "Xotiraning umumiy hajmini", en: "The total size of memory" },
            { uz: "Dasturchining ismini", en: "The programmer's name" },
            { uz: "Ekrandagi piksel rangini", en: "The color of a pixel on screen" },
          ],
          correct: 0,
        },
        {
          q: { uz: "CMP buyrug'idan keyin odatda qaysi buyruq keladi?", en: "Which instruction typically follows a CMP instruction?" },
          options: [
            { uz: "STORE", en: "STORE" },
            { uz: "Shartli sakrash (masalan, JGE, JZ)", en: "A conditional jump (e.g., JGE, JZ)" },
            { uz: "LOAD", en: "LOAD" },
            { uz: "NOT", en: "NOT" },
          ],
          correct: 1,
        },
        {
          q: { uz: "RISC arxitekturasining asosiy g'oyasi nima?", en: "What is the core idea behind a RISC architecture?" },
          options: [
            { uz: "Har bir ko'rsatma bir nechta murakkab amalni bajaradi", en: "Each instruction performs several complex operations" },
            { uz: "Kam sonli, sodda va tez bajariladigan ko'rsatmalar to'plami", en: "A small set of simple, fast-executing instructions" },
            { uz: "Faqat mantiqiy amallardan iborat bo'lish", en: "Consisting only of logical operations" },
            { uz: "Ko'rsatmalar hech qachon registrlarni ishlatmaydi", en: "Instructions never use registers" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "architecture-04-von-neumann-harvard",
      title: { uz: "Fon Neyman va Garvard arxitekturalari", en: "Von Neumann vs. Harvard Architecture" },
      content: {
        uz: `
          <p>Kirish modulida biz Fon Neyman arxitekturasi bilan yuzaki tanishgan edik: dastur va
          ma'lumot bir xil xotirada saqlanadi. Endi buni <strong>Garvard arxitekturasi</strong>
          bilan solishtirib, ikkisining afzallik va kamchiliklarini chuqurroq tahlil qilamiz.</p>

          <h3>Fon Neyman arxitekturasi: bitta umumiy xotira</h3>
          <pre><code>   +-----+        +--------------------------+
   | CPU |<------>|      Yagona xotira        |
   +-----+  bitta |  (dastur + ma'lumotlar)   |
            shina +--------------------------+</code></pre>
          <p>Bu modelda CPU ham ko'rsatmalarni, ham ma'lumotlarni <strong>bitta shina (bus)</strong>
          orqali, bitta umumiy xotiradan oladi. Bu dizaynning eng katta afzalligi —
          <strong>soddalik va moslashuvchanlik</strong>: xotira dastur va ma'lumot orasida erkin
          taqsimlanadi, dastur o'zini o'zi ma'lumot sifatida o'zgartirishi ham mumkin (garchi bu
          amaliyotda kamdan-kam va xavfli hisoblansa ham).</p>

          <h3>Garvard arxitekturasi: ikkita alohida xotira</h3>
          <pre><code>   +---------------+        +------------------+
   | Ko'rsatmalar  |<------>|                  |
   | xotirasi      |        |                  |
   +---------------+        |       CPU        |
                             |                  |
   +---------------+        |                  |
   | Ma'lumotlar    |<------>|                  |
   | xotirasi       |        +------------------+
   +---------------+</code></pre>
          <p>Garvard arxitekturasida ko'rsatmalar va ma'lumotlar <strong>alohida xotira va
          alohida shinalar</strong> orqali saqlanadi va uzatiladi. Bu shuni anglatadiki, CPU bir
          vaqtning o'zida ham navbatdagi ko'rsatmani olishi, ham joriy ko'rsatma uchun ma'lumotni
          o'qishi mumkin — ikkalasi bir-biriga xalaqit bermaydi.</p>

          <h3>Ikkalasini taqqoslash</h3>
          <table>
            <tr><th>Xususiyat</th><th>Fon Neyman</th><th>Garvard</th></tr>
            <tr><td>Xotira</td><td>Bitta umumiy xotira</td><td>Ko'rsatma va ma'lumot uchun alohida</td></tr>
            <tr><td>Shina</td><td>Bitta umumiy shina</td><td>Ikkita mustaqil shina</td></tr>
            <tr><td>Parallel fetch/read</td><td>Yo'q — navbat bilan</td><td>Ha — bir vaqtda</td></tr>
            <tr><td>Moslashuvchanlik</td><td>Yuqori (xotira erkin taqsimlanadi)</td><td>Past (qattiq belgilangan hajmlar)</td></tr>
            <tr><td>Murakkablik/narx</td><td>Kamroq murakkab</td><td>Ko'proq murakkab (ikki xotira tizimi)</td></tr>
            <tr><td>Odatiy qo'llanilishi</td><td>Shaxsiy kompyuterlar, serverlar</td><td>Mikrokontrollerlar, DSP, protsessor ichidagi kesh</td></tr>
          </table>

          <h3>Fon Neyman "tirbandligi" (bottleneck)</h3>
          <p>Fon Neyman arxitekturasining eng ko'p tanqid qilinadigan kamchiligi — <strong>Fon
          Neyman tirbandligi</strong> deb ataladi: CPU tezligi yildan-yilga sezilarli oshib
          bormoqda, lekin CPU va xotira orasidagi <em>bitta</em> shina orqali o'tkazish qobiliyati
          (bandwidth) shunchalik tez o'smaydi. Natijada, CPU ko'pincha xotiradan ma'lumot yoki
          ko'rsatma "kutib" bo'sh turadi — chunki bir vaqtning o'zida ham ko'rsatma olib bo'lmaydi,
          ham ma'lumot o'qib bo'lmaydi, ular navbat bilan bitta shinadan foydalanishi kerak.</p>

          <h3>Amaliyotda qanday hal qilinadi?</h3>
          <p>Qiziqarli jihati shundaki, zamonaviy umumiy maqsadli protsessorlar (masalan, sizning
          noutbukingizdagi Intel yoki AMD protsessor) tashqi ko'rinishda Fon Neyman modeliga
          asoslangan (RAM bitta va umumiy), lekin protsessor <em>ichida</em>, ayniqsa L1 kesh
          darajasida, ko'pincha <strong>Garvard uslubidagi</strong> yechim qo'llaniladi: alohida
          <strong>ko'rsatmalar keshi (I-cache)</strong> va <strong>ma'lumotlar keshi (D-cache)</strong>
          mavjud bo'lib, bu CPU ga bir vaqtning o'zida ham ko'rsatma, ham ma'lumot olish imkonini
          beradi. Bunday yondashuv <strong>"modifikatsiyalangan Garvard arxitekturasi"</strong>
          deb ataladi — tashqarida Fon Neyman (bitta RAM), ichkarida Garvard (alohida keshlar).</p>
          <p>Sof Garvard arxitekturasi esa ko'proq <strong>mikrokontrollerlar</strong> (masalan,
          Arduino da ishlatiladigan AVR chiplar) va <strong>raqamli signal protsessorlari (DSP)</strong>
          da ishlatiladi, chunki bu qurilmalarda dastur va ma'lumot hajmlari oldindan aniq va
          bir-biriga aralashib ketishi kerak emas — bu esa yuqori bashoratlilik va tezlik beradi.</p>

          <div class="callout">
            <strong>Xulosa:</strong> Fon Neyman — moslashuvchan, lekin xotira tirbandligiga
            moyil; Garvard — tezroq va parallel, lekin qattiqroq va murakkabroq. Zamonaviy CPU lar
            ikkalasining eng yaxshi tomonlarini birlashtirgan gibrid yechimlardan foydalanadi.</p>
          </div>
        `,
        en: `
          <p>In the intro module we briefly met the von Neumann architecture: program and data
          share the same memory. Now let's compare it against the <strong>Harvard
          architecture</strong> and dig deeper into the trade-offs of each.</p>

          <h3>Von Neumann architecture: one shared memory</h3>
          <pre><code>   +-----+        +--------------------------+
   | CPU |<------>|      Unified memory       |
   +-----+  one   |  (program + data)         |
            bus   +--------------------------+</code></pre>
          <p>In this model, the CPU fetches both instructions and data through a
          <strong>single bus</strong>, from a single shared memory. The biggest advantage of this
          design is <strong>simplicity and flexibility</strong>: memory can be freely divided
          between program and data, and a program can even treat itself as data (though in
          practice this is rare and risky).</p>

          <h3>Harvard architecture: two separate memories</h3>
          <pre><code>   +---------------+        +------------------+
   | Instruction   |<------>|                  |
   | memory        |        |                  |
   +---------------+        |       CPU        |
                             |                  |
   +---------------+        |                  |
   | Data memory    |<------>|                  |
   +---------------+        +------------------+</code></pre>
          <p>In the Harvard architecture, instructions and data are stored and transferred through
          <strong>separate memories and separate buses</strong>. This means the CPU can fetch the
          next instruction and read data for the current instruction at the same time — neither
          one blocks the other.</p>

          <h3>Comparing the two</h3>
          <table>
            <tr><th>Property</th><th>Von Neumann</th><th>Harvard</th></tr>
            <tr><td>Memory</td><td>One shared memory</td><td>Separate for instructions and data</td></tr>
            <tr><td>Bus</td><td>One shared bus</td><td>Two independent buses</td></tr>
            <tr><td>Parallel fetch/read</td><td>No — one at a time</td><td>Yes — simultaneous</td></tr>
            <tr><td>Flexibility</td><td>High (memory allocated freely)</td><td>Lower (fixed sizes)</td></tr>
            <tr><td>Complexity/cost</td><td>Simpler</td><td>More complex (two memory systems)</td></tr>
            <tr><td>Typical use</td><td>PCs, servers</td><td>Microcontrollers, DSPs, on-chip cache</td></tr>
          </table>

          <h3>The von Neumann bottleneck</h3>
          <p>The most-criticized drawback of the von Neumann architecture is called the
          <strong>von Neumann bottleneck</strong>: CPU speed has increased dramatically year over
          year, but the bandwidth of the <em>single</em> bus between CPU and memory hasn't kept
          pace. As a result, the CPU often sits idle "waiting" for data or instructions from
          memory — because it cannot fetch an instruction and read data at the same moment; both
          must take turns on the same bus.</p>

          <h3>How is this solved in practice?</h3>
          <p>Interestingly, modern general-purpose processors (like the Intel or AMD chip in your
          laptop) appear von-Neumann on the outside (one shared RAM), but <em>inside</em> the
          processor, especially at the L1 cache level, they often use a <strong>Harvard-style</strong>
          solution: a separate <strong>instruction cache (I-cache)</strong> and <strong>data cache
          (D-cache)</strong> exist, letting the CPU fetch an instruction and read data at the same
          time. This approach is called a <strong>"modified Harvard architecture"</strong> —
          von Neumann on the outside (one RAM), Harvard on the inside (separate caches).</p>
          <p>Pure Harvard architecture is more commonly used in <strong>microcontrollers</strong>
          (e.g., the AVR chips used in Arduino boards) and <strong>digital signal processors
          (DSPs)</strong>, since in these devices program and data sizes are known ahead of time
          and don't need to mix — which gives higher predictability and speed.</p>

          <div class="callout">
            <strong>Takeaway:</strong> Von Neumann is flexible but prone to a memory bottleneck;
            Harvard is faster and parallel, but stricter and more complex. Modern CPUs use hybrid
            designs that combine the best of both.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Fon Neyman arxitekturasining asosiy xususiyati nima?", en: "What is the defining feature of the von Neumann architecture?" },
          options: [
            { uz: "Dastur va ma'lumot alohida xotirada saqlanadi", en: "Program and data are stored in separate memories" },
            { uz: "Dastur va ma'lumot bir xil xotirada saqlanadi", en: "Program and data share the same memory" },
            { uz: "CPU umuman xotiraga muhtoj emas", en: "The CPU needs no memory at all" },
            { uz: "Faqat mikrokontrollerlarda ishlatiladi", en: "It is only used in microcontrollers" },
          ],
          correct: 1,
        },
        {
          q: { uz: "\"Fon Neyman tirbandligi\" nimani anglatadi?", en: "What does the \"von Neumann bottleneck\" refer to?" },
          options: [
            { uz: "CPU va xotira orasidagi bitta shina orqali o'tkazish qobiliyati cheklovi", en: "The bandwidth limit of the single bus between CPU and memory" },
            { uz: "Diskning to'lib qolishi", en: "The disk becoming full" },
            { uz: "Dasturchining xatosi", en: "A programmer's mistake" },
            { uz: "Internetning sekinligi", en: "Slow internet speed" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Zamonaviy CPU lar ichida L1 kesh darajasida odatda qaysi yondashuv qo'llaniladi?", en: "What approach do modern CPUs typically use at the L1 cache level?" },
          options: [
            { uz: "Sof Fon Neyman — ko'rsatma va ma'lumot butunlay birlashtirilgan", en: "Pure von Neumann — instructions and data fully merged" },
            { uz: "Modifikatsiyalangan Garvard — alohida ko'rsatma va ma'lumot keshlari", en: "Modified Harvard — separate instruction and data caches" },
            { uz: "Faqat diskka asoslangan yondashuv", en: "A disk-based approach only" },
            { uz: "Hech qanday kesh ishlatilmaydi", en: "No cache is used at all" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "architecture-05-cache-locality",
      title: { uz: "Kesh xotira va lokallik prinsipi", en: "Cache Memory and the Principle of Locality" },
      content: {
        uz: `
          <p>Oldingi darslarda kesh xotirani xotira ierarxiyasining tezkor darajasi sifatida
          tilga oldik. Endi kesh <em>nima uchun</em> ishlashini va uning ishlashi asosida yotgan
          fundamental g'oyani — <strong>lokallik prinsipi (principle of locality)</strong> ni
          chuqur o'rganamiz.</p>

          <h3>Lokallik prinsipi</h3>
          <p>Kuzatishlar shuni ko'rsatadiki, dasturlar xotiraga <em>tasodifiy</em> emas, balki
          <em>naqshli (patterned)</em> tarzda murojaat qiladi. Bu naqsh ikki turga bo'linadi:</p>
          <ul>
            <li><strong>Vaqtinchalik lokallik (temporal locality)</strong> — agar dastur biror
            xotira manziliga murojaat qilgan bo'lsa, u yaqin kelajakda ham o'sha manzilga qayta
            murojaat qilish ehtimoli katta. Misol: sikl (loop) ichidagi o'zgaruvchi har bir
            iteratsiyada qayta-qayta ishlatiladi.</li>
            <li><strong>Fazoviy lokallik (spatial locality)</strong> — agar dastur biror xotira
            manziliga murojaat qilgan bo'lsa, u yaqin orada joylashgan manzillarga ham murojaat
            qilish ehtimoli katta. Misol: massiv (array) elementlari ketma-ket xotirada joylashgan
            va odatda ketma-ket o'qiladi.</li>
          </ul>
          <pre><code>for i in range(0, 1000):
    sum += array[i]

- array[i], array[i+1], array[i+2] ... ketma-ket xotirada -> FAZOVIY lokallik
- "sum" o'zgaruvchisi har bir iteratsiyada qayta ishlatiladi -> VAQTINCHALIK lokallik</code></pre>

          <h3>Kesh qanday ishlaydi</h3>
          <p>Kesh — bu RAM dagi ma'lumotlarning kichik, tezkor nusxasi. CPU biror manzildagi
          ma'lumotni so'raganida, avval kesh tekshiriladi:</p>
          <ul>
            <li><strong>Kesh hit (cache hit)</strong> — so'ralgan ma'lumot keshda mavjud bo'lsa,
            u darhol (juda tez) qaytariladi.</li>
            <li><strong>Kesh miss (cache miss)</strong> — ma'lumot keshda bo'lmasa, uni RAM dan
            olish kerak (sekinroq), va bu jarayonda odatda so'ralgan manzil atrofidagi butun bir
            <strong>kesh bloki (cache line, odatda 64 bayt)</strong> ham keshga ko'chiriladi — chunki
            fazoviy lokallikka ko'ra, yaqin orada shu atrofdagi ma'lumot ham kerak bo'lishi mumkin.</li>
          </ul>
          <pre><code>CPU so'rovi: manzil 1004 dagi qiymat kerak

  1. Kesh tekshiriladi:
     +----------------------------+
     |  L1 kesh (64 baytlik bloklar) |
     +----------------------------+
     | ... 1000-1063 -> BOR (HIT!) |
     +----------------------------+
  2. HIT -> qiymat darhol qaytariladi (~1 ns)

  Agar keshda bo'lmasa (MISS):
  1. RAM dan 1000-1063 oralig'idagi butun blok olinadi (~100 ns)
  2. Blok keshga joylashtiriladi
  3. Qiymat CPU ga qaytariladi</code></pre>

          <h3>Kesh samaradorligining o'lchovi: hit rate</h3>
          <p>Kesh samaradorligi <strong>hit rate (mos tushish darajasi)</strong> bilan o'lchanadi
          — so'rovlarning necha foizi keshda topilganini bildiradi. Yaxshi yozilgan dasturlarda
          (masalan, massivlarni ketma-ket qayta ishlovchi kod) hit rate 90-95% dan yuqori bo'lishi
          mumkin, bu esa dasturning umumiy tezligiga sezilarli ta'sir qiladi. O'rtacha xotiraga
          murojaat vaqtini quyidagi formula bilan hisoblash mumkin:</p>
          <pre><code>O'rtacha vaqt = (Hit rate x Kesh vaqti) + (Miss rate x (Kesh vaqti + RAM vaqti))

Misol: Hit rate = 95%, kesh vaqti = 1ns, RAM vaqti = 100ns
= 0.95 x 1 + 0.05 x (1 + 100)
= 0.95 + 5.05
= 6 ns  (RAM ning o'zidan ~16 marta tezroq!)</code></pre>

          <h3>Dasturchi lokallikni qanday hisobga oladi</h3>
          <p>Lokallik prinsipi shunchaki nazariy tushuncha emas — u real kod tezligiga bevosita
          ta'sir qiladi. Masalan, ikki o'lchovli massivni qatorlar bo'yicha (row-major) aylanish
          fazoviy lokallikni saqlaydi va tezroq ishlaydi, ustunlar bo'yicha aylanish esa har safar
          xotiraning uzoq qismiga "sakrab" kesh miss sonini oshiradi:</p>
          <pre><code># Tez (qator bo'yicha - lokallikni hurmat qiladi)
for i in range(n):
    for j in range(n):
        sum += matrix[i][j]

# Sekinroq (ustun bo'yicha - lokallikni buzadi, kesh miss ko'p)
for j in range(n):
    for i in range(n):
        sum += matrix[i][j]</code></pre>

          <div class="callout">
            <strong>Amaliy xulosa:</strong> Kesh xotira "sehr" emas — u faqat dasturlarning
            odatiy xulq-atvoriga (yaqin xotirani qayta-qayta ishlatish) tayanadi. Shu sababli
            zamonaviy dasturchilar ma'lumotlar tuzilmalarini tanlashda va tsikllarni yozishda
            xotira lokalligini hisobga olishga harakat qilishadi — bu "kesh-do'stona (cache-friendly)"
            kod deb ataladi.</p>
          </div>
        `,
        en: `
          <p>In earlier lessons we mentioned cache memory as the fast level of the memory
          hierarchy. Now let's dig into <em>why</em> caching works, based on the fundamental idea
          behind it: the <strong>principle of locality</strong>.</p>

          <h3>The principle of locality</h3>
          <p>Observation shows that programs access memory not <em>randomly</em>, but in
          <em>patterns</em>. This pattern falls into two categories:</p>
          <ul>
            <li><strong>Temporal locality</strong> — if a program accesses a memory location, it
            is likely to access that same location again in the near future. Example: a loop
            variable is reused on every iteration.</li>
            <li><strong>Spatial locality</strong> — if a program accesses a memory location, it is
            likely to access nearby locations soon after. Example: array elements sit
            contiguously in memory and are typically read in sequence.</li>
          </ul>
          <pre><code>for i in range(0, 1000):
    sum += array[i]

- array[i], array[i+1], array[i+2] ... are contiguous in memory -> SPATIAL locality
- the "sum" variable is reused on every iteration -> TEMPORAL locality</code></pre>

          <h3>How the cache works</h3>
          <p>A cache is a small, fast copy of data from RAM. When the CPU requests data at some
          address, the cache is checked first:</p>
          <ul>
            <li><strong>Cache hit</strong> — if the requested data is already in the cache, it's
            returned immediately (very fast).</li>
            <li><strong>Cache miss</strong> — if the data isn't in the cache, it must be fetched
            from RAM (slower), and in the process the entire <strong>cache line</strong>
            (typically 64 bytes) surrounding the requested address is copied into the cache too —
            because by spatial locality, nearby data is likely to be needed soon.</li>
          </ul>
          <pre><code>CPU request: need the value at address 1004

  1. Check the cache:
     +----------------------------+
     |  L1 cache (64-byte lines)  |
     +----------------------------+
     | ... 1000-1063 -> PRESENT (HIT!) |
     +----------------------------+
  2. HIT -> value returned immediately (~1 ns)

  If not in cache (MISS):
  1. Fetch the whole 1000-1063 block from RAM (~100 ns)
  2. Store the block in the cache
  3. Return the value to the CPU</code></pre>

          <h3>Measuring cache effectiveness: hit rate</h3>
          <p>Cache effectiveness is measured by the <strong>hit rate</strong> — the fraction of
          requests found in the cache. Well-written programs (e.g., code that sequentially
          processes arrays) can achieve hit rates above 90-95%, which has a significant impact on
          overall program speed. The average memory access time can be computed with this
          formula:</p>
          <pre><code>Average time = (Hit rate x Cache time) + (Miss rate x (Cache time + RAM time))

Example: Hit rate = 95%, cache time = 1ns, RAM time = 100ns
= 0.95 x 1 + 0.05 x (1 + 100)
= 0.95 + 5.05
= 6 ns  (roughly 16x faster than RAM alone!)</code></pre>

          <h3>How programmers account for locality</h3>
          <p>The principle of locality isn't just theoretical — it directly affects real code
          performance. For example, iterating over a 2D array row-major preserves spatial locality
          and runs faster, while iterating column-major "jumps" to a distant part of memory each
          time, increasing cache misses:</p>
          <pre><code># Fast (row-major - respects locality)
for i in range(n):
    for j in range(n):
        sum += matrix[i][j]

# Slower (column-major - breaks locality, many cache misses)
for j in range(n):
    for i in range(n):
        sum += matrix[i][j]</code></pre>

          <div class="callout">
            <strong>Practical takeaway:</strong> Caching isn't "magic" — it relies entirely on
            programs' typical behavior of reusing nearby memory repeatedly. That's why modern
            programmers try to account for memory locality when choosing data structures and
            writing loops — this is called writing "cache-friendly" code.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Vaqtinchalik lokallik (temporal locality) nimani anglatadi?", en: "What does temporal locality mean?" },
          options: [
            { uz: "Yaqin manzillarga tez-tez murojaat qilish", en: "Frequently accessing nearby addresses" },
            { uz: "Bir manzilga yaqin vaqt ichida qayta-qayta murojaat qilish", en: "Accessing the same address repeatedly within a short time" },
            { uz: "Faqat bir marta murojaat qilish", en: "Accessing something only once" },
            { uz: "Diskka murojaat qilish", en: "Accessing the disk" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Kesh miss (cache miss) yuz berganda odatda nima sodir bo'ladi?", en: "What typically happens on a cache miss?" },
          options: [
            { uz: "Dastur to'xtaydi va xato beradi", en: "The program crashes with an error" },
            { uz: "Butun kesh bloki (cache line) RAM dan olinib keshga joylashtiriladi", en: "The entire cache line is fetched from RAM and placed in the cache" },
            { uz: "CPU registrlarini tozalaydi", en: "The CPU clears its registers" },
            { uz: "Faqat bitta bit yangilanadi", en: "Only a single bit is updated" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Ikki o'lchovli massivni qator bo'yicha (row-major) aylanish nega tezroq ishlaydi?", en: "Why is iterating a 2D array row-major typically faster?" },
          options: [
            { uz: "Chunki u fazoviy lokallikni saqlaydi va kesh miss sonini kamaytiradi", en: "Because it preserves spatial locality and reduces cache misses" },
            { uz: "Chunki u kamroq amal talab qiladi", en: "Because it requires fewer operations" },
            { uz: "Chunki u faqat butun sonlar bilan ishlaydi", en: "Because it only works with integers" },
            { uz: "Bu ikkisi orasida farq yo'q", en: "There is no real difference between the two" },
          ],
          correct: 0,
        },
      ],
    },

    {
      id: "architecture-06-parallelism-pipelining",
      title: { uz: "Parallellik: pipelining va ko'p yadroli protsessorlar", en: "Parallelism: Pipelining and Multicore Processors" },
      content: {
        uz: `
          <p>2000-yillarning boshigacha protsessorlar tezligi asosan <strong>taktlar chastotasini
          oshirish (clock speed)</strong> orqali yaxshilanib borardi. Ammo issiqlik va quvvat
          iste'moli cheklovlariga duch kelgach, ishlab chiqaruvchilar boshqa yo'l — <strong>parallellik
          (parallelism)</strong> — orqali tezlikni oshirishga o'tishdi. Bu darsda ikkita asosiy
          parallellik mexanizmini ko'rib chiqamiz: <strong>pipelining</strong> va <strong>ko'p
          yadroli (multicore) protsessorlar</strong>.</p>

          <h3>Pipelining nima?</h3>
          <p>Oddiy holatda CPU bitta ko'rsatmani to'liq bajarib bo'lgach (fetch -> decode ->
          execute), keyingisiga o'tadi. <strong>Pipelining</strong> g'oyasi — bu bosqichlarni
          konveyer kabi bir-biriga ustma-ust qo'yish: bitta ko'rsatma "execute" bosqichida
          bo'lganida, keyingi ko'rsatma allaqachon "decode" bosqichida, undan keyingisi esa "fetch"
          bosqichida bo'lishi mumkin.</p>
          <pre><code>Pipeline'siz (ketma-ket bajarish), har bosqich 1 takt:

Vaqt:        1    2    3    4    5    6    7    8    9
Ko'rsatma1: F    D    E
Ko'rsatma2:           F    D    E
Ko'rsatma3:                     F    D    E
-> 3 ko'rsatma uchun 9 takt kerak

Pipeline bilan (3 bosqichli: Fetch, Decode, Execute):

Vaqt:        1    2    3    4    5
Ko'rsatma1: F    D    E
Ko'rsatma2:      F    D    E
Ko'rsatma3:           F    D    E
-> 3 ko'rsatma uchun atigi 5 takt kerak!</code></pre>
          <p>Zamonaviy protsessorlarda pipeline odatda 3 emas, balki 10-20 bosqichdan iborat
          bo'ladi (masalan, fetch, decode, register read, execute, memory access, write-back va
          boshqalar). Bu shuni anglatadiki, bir vaqtning o'zida bir nechta ko'rsatma turli
          bosqichlarda "parallel" ishlanmoqda — garchi har bir ko'rsatmaning o'zi hali ham
          ketma-ket bosqichlardan o'tsa ham.</p>

          <h3>Pipeline to'siqlari (hazards)</h3>
          <p>Pipelining har doim ham silliq ishlamaydi — uni buzadigan uchta asosiy muammo bor:</p>
          <ul>
            <li><strong>Struktura to'sig'i (structural hazard)</strong> — ikki bosqich bir xil
            apparat resursiga (masalan, xotiraga) bir vaqtda murojaat qilmoqchi bo'lganda.</li>
            <li><strong>Ma'lumot to'sig'i (data hazard)</strong> — keyingi ko'rsatma oldingi
            ko'rsatmaning hali tayyor bo'lmagan natijasiga muhtoj bo'lganda (masalan, R1 ni hisoblab
            bo'lmasdan, keyingi ko'rsatma R1 ni ishlatmoqchi bo'lsa).</li>
            <li><strong>Boshqaruv to'sig'i (control hazard)</strong> — shartli sakrash (branch)
            ko'rsatmasi tufayli, keyingi qaysi ko'rsatma bajarilishi noaniq bo'lib qolganda.
            Protsessorlar buni <strong>shoxlanishni bashorat qilish (branch prediction)</strong>
            orqali yechishga harakat qiladi — natija noto'g'ri chiqsa, pipeline "tozalanadi" va
            vaqt yo'qotiladi.</li>
          </ul>

          <h3>Ko'p yadroli (multicore) protsessorlar</h3>
          <p>Pipelining bitta ko'rsatma oqimini tezlashtirsa, <strong>multicore</strong> yondashuvi
          butunlay boshqacha yo'l tutadi: bitta chip ichiga <strong>bir nechta mustaqil CPU
          yadrosi</strong> joylashtiriladi, va ular bir vaqtning o'zida <em>butunlay boshqa-boshqa
          dastur oqimlarini (threads)</em> parallel bajarishi mumkin.</p>
          <pre><code>          +----------------------------------+
          |            CPU chipi              |
          |  +--------+  +--------+  +------+ |
          |  | Yadro 1|  | Yadro 2|  |Yadro 3| |
          |  |(L1cache)| |(L1cache)| |(L1c.)| |
          |  +--------+  +--------+  +------+ |
          |         umumiy L3 kesh            |
          +----------------------------------+</code></pre>
          <p>Har bir yadro o'z registrlari, ALU si va odatda o'z L1/L2 keshiga ega — bu esa har
          bir yadroning mustaqil ravishda o'z fetch-decode-execute tsiklini yuritishiga imkon
          beradi. L3 kesh odatda barcha yadrolar o'rtasida umumiy bo'ladi.</p>

          <h3>Nega multicore har doim ham 2x/4x tezlik bermaydi</h3>
          <p>4 yadroli protsessor nazariy jihatdan 4 barobar tezroq ishlashi mumkin — lekin faqat
          <strong>dastur parallellashtirilishi mumkin bo'lsa</strong>. Bu <strong>Amdal qonuni
          (Amdahl's Law)</strong> bilan izohlanadi: agar dasturning ma'lum qismi (masalan, 20%)
          tabiatan ketma-ket bajarilishi shart bo'lsa (masalan, natijalarni yig'ish), qolgan 80%
          ni cheksiz ko'p yadroga bo'lsak ham, umumiy tezlik ma'lum chegaradan oshmaydi. Shu
          sababli ko'plab dasturlar (masalan, oddiy matn muharriri) 8 yadroli protsessorda ham 1
          yadroli protsessordagidek tezlikda ishlashi mumkin — chunki ular parallellashtirilmagan.</p>

          <h3>Instruction-Level Parallelism (ILP) va superscalar</h3>
          <p>Pipeline dan tashqari, zamonaviy protsessorlar <strong>superscalar</strong> dizaynga
          ega — ya'ni bitta yadro bir taktda <em>bir nechta</em> ko'rsatmani bir vaqtda boshlashi
          mumkin (masalan, bitta ALU o'rniga ikkita ALU bo'lishi), agar ular bir-biriga bog'liq
          bo'lmasa. Bu <strong>ko'rsatma darajasidagi parallellik (ILP)</strong> deb ataladi va
          multicore dan farqli o'laroq, bitta oqim (thread) ichida ishlaydi.</p>

          <div class="callout">
            <strong>Xulosa:</strong> Zamonaviy tezlik uch xil parallellik darajasining
            kombinatsiyasidan kelib chiqadi: <strong>pipelining</strong> (bir ko'rsatma
            bosqichlarini ustma-ust qo'yish), <strong>superscalar/ILP</strong> (bir yadroda bir
            necha ko'rsatmani bir vaqtda boshlash) va <strong>multicore</strong> (bir necha
            mustaqil yadroda turli oqimlarni parallel bajarish). Dasturchi sifatida bu
            arxitekturani tushunish — nega ba'zi kodlar tezroq ishlashini, nega ba'zi vazifalarni
            "ko'p oqimli (multithreaded)" qilish kerakligini tushunishga yordam beradi.</p>
          </div>
        `,
        en: `
          <p>Until the early 2000s, processor speed mostly improved by
          <strong>raising the clock speed</strong>. Once heat and power-consumption limits were
          hit, manufacturers turned to a different path for speed: <strong>parallelism</strong>.
          In this lesson we'll look at two key parallelism mechanisms: <strong>pipelining</strong>
          and <strong>multicore processors</strong>.</p>

          <h3>What is pipelining?</h3>
          <p>Normally, a CPU fully finishes one instruction (fetch -> decode -> execute) before
          moving to the next. <strong>Pipelining</strong> overlaps these stages like an assembly
          line: while one instruction is in the "execute" stage, the next can already be in
          "decode," and the one after that in "fetch."</p>
          <pre><code>Without a pipeline (sequential execution), 1 cycle per stage:

Time:        1    2    3    4    5    6    7    8    9
Instr 1:    F    D    E
Instr 2:              F    D    E
Instr 3:                        F    D    E
-> 3 instructions need 9 cycles

With a pipeline (3 stages: Fetch, Decode, Execute):

Time:        1    2    3    4    5
Instr 1:    F    D    E
Instr 2:         F    D    E
Instr 3:              F    D    E
-> 3 instructions need only 5 cycles!</code></pre>
          <p>Modern processors typically have pipelines with not 3 but 10-20 stages (e.g., fetch,
          decode, register read, execute, memory access, write-back, and more). This means several
          instructions are being processed "in parallel" across different stages at any given
          moment, even though each individual instruction still moves through the stages in order.</p>

          <h3>Pipeline hazards</h3>
          <p>Pipelining doesn't always run smoothly — three main problems can disrupt it:</p>
          <ul>
            <li><strong>Structural hazard</strong> — two stages want to use the same hardware
            resource (e.g., memory) at the same time.</li>
            <li><strong>Data hazard</strong> — the next instruction needs a result from a previous
            instruction that isn't ready yet (e.g., an instruction needs R1 before it has finished
            being computed).</li>
            <li><strong>Control hazard</strong> — a conditional branch instruction makes it
            uncertain which instruction should execute next. Processors try to solve this with
            <strong>branch prediction</strong> — if the guess is wrong, the pipeline is "flushed"
            and time is lost.</li>
          </ul>

          <h3>Multicore processors</h3>
          <p>While pipelining speeds up a single instruction stream, the <strong>multicore</strong>
          approach takes a completely different path: multiple independent CPU cores are placed on
          a single chip, and they can run <em>entirely separate program threads</em> in parallel at
          the same time.</p>
          <pre><code>          +----------------------------------+
          |             CPU chip              |
          |  +--------+  +--------+  +------+ |
          |  | Core 1 |  | Core 2 |  |Core 3| |
          |  |(L1cache)| |(L1cache)| |(L1c.)| |
          |  +--------+  +--------+  +------+ |
          |            shared L3 cache        |
          +----------------------------------+</code></pre>
          <p>Each core has its own registers, ALU, and typically its own L1/L2 cache — letting
          each core run its own fetch-decode-execute cycle independently. L3 cache is usually
          shared across all cores.</p>

          <h3>Why multicore doesn't always give a 2x/4x speedup</h3>
          <p>A 4-core processor could theoretically run 4 times faster — but only
          <strong>if the program can actually be parallelized</strong>. This is explained by
          <strong>Amdahl's Law</strong>: if some portion of a program (say 20%) is inherently
          sequential (e.g., combining results at the end), then no matter how many cores you throw
          at the remaining 80%, the overall speedup is capped at a fixed limit. That's why many
          programs (e.g., a simple text editor) run about as fast on an 8-core processor as on a
          single-core one — because they were never parallelized.</p>

          <h3>Instruction-Level Parallelism (ILP) and superscalar design</h3>
          <p>Beyond pipelining, modern processors use a <strong>superscalar</strong> design —
          meaning a single core can start <em>multiple</em> instructions in the same cycle (e.g.,
          having two ALUs instead of one), as long as those instructions don't depend on each
          other. This is called <strong>Instruction-Level Parallelism (ILP)</strong>, and unlike
          multicore, it operates within a single thread.</p>

          <div class="callout">
            <strong>Takeaway:</strong> Modern speed comes from a combination of three levels of
            parallelism: <strong>pipelining</strong> (overlapping stages of a single instruction
            stream), <strong>superscalar/ILP</strong> (starting several instructions at once
            within one core), and <strong>multicore</strong> (running separate threads in parallel
            across independent cores). Understanding this as a programmer helps explain why some
            code runs faster than expected, and why certain tasks benefit from being made
            "multithreaded."</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Pipelining ning asosiy g'oyasi nima?", en: "What is the core idea behind pipelining?" },
          options: [
            { uz: "Bir nechta CPU yadrosini bir chipga joylashtirish", en: "Placing multiple CPU cores on one chip" },
            { uz: "Ko'rsatma bajarish bosqichlarini bir-biriga ustma-ust qo'yib, parallel ishlash", en: "Overlapping instruction execution stages so they run in parallel" },
            { uz: "Xotira hajmini kattalashtirish", en: "Increasing memory capacity" },
            { uz: "Diskni tezroq aylantirish", en: "Spinning the disk faster" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Keyingi ko'rsatma oldingi ko'rsatmaning hali tayyor bo'lmagan natijasiga muhtoj bo'lganda qanday to'siq yuzaga keladi?", en: "What kind of hazard occurs when a following instruction needs a not-yet-ready result from a previous one?" },
          options: [
            { uz: "Struktura to'sig'i", en: "Structural hazard" },
            { uz: "Ma'lumot to'sig'i", en: "Data hazard" },
            { uz: "Boshqaruv to'sig'i", en: "Control hazard" },
            { uz: "Xotira to'sig'i", en: "Memory hazard" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Amdal qonuni (Amdahl's Law) nimani tushuntiradi?", en: "What does Amdahl's Law explain?" },
          options: [
            { uz: "Kesh xotiraning ishlash tezligini", en: "How fast cache memory operates" },
            { uz: "Dasturning ketma-ket qismi mavjud bo'lganda, ko'p yadro qo'shish umumiy tezlashuvni cheklashini", en: "Why adding more cores has a limited effect on speedup when part of a program is inherently sequential" },
            { uz: "Diskning umr ko'rish davomiyligini", en: "The lifespan of a hard disk" },
            { uz: "Ikkilik sonlarni o'nlikka aylantirish qoidasini", en: "The rule for converting binary numbers to decimal" },
          ],
          correct: 1,
        },
      ],
    },
  ],
});
