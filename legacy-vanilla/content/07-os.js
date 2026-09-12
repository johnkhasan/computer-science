/* Module: Operating Systems / Operatsion tizimlar */
window.CS_MODULES = window.CS_MODULES || [];
window.CS_MODULES.push({
  id: "os",
  order: 7,
  icon: "🗂️",
  title: { uz: "Operatsion tizimlar", en: "Operating Systems" },
  description: {
    uz: "Operatsion tizimning vazifalari, jarayonlar va iplar, CPU rejalashtirish, xotirani boshqarish, fayl tizimlari hamda deadlock va sinxronizatsiya masalalari bilan tanishing.",
    en: "Learn what an operating system does under the hood: process and thread management, CPU scheduling, memory management, file systems, and deadlock and synchronization.",
  },
  lessons: [
    {
      id: "os-01-roles-and-types",
      title: { uz: "Operatsion tizim vazifalari va turlari", en: "Roles and Types of Operating Systems" },
      content: {
        uz: `
          <p>Operatsion tizim (OT, ingl. <strong>Operating System, OS</strong>) — bu kompyuter
          apparat qismlari (CPU, xotira, disk, tarmoq kartasi va boshqalar) bilan foydalanuvchi
          dasturlari o'rtasida turuvchi dasturiy qatlam. U apparat resurslarini boshqaradi,
          dasturlarga ulardan xavfsiz va qulay tarzda foydalanish imkonini beradi. OT bo'lmasa,
          har bir dasturchi o'z dasturida diskka bevosita bit yozish yoki klaviaturadan signal
          o'qish kabi past darajadagi ishlarni qo'lda bajarishga majbur bo'lar edi.</p>

          <h3>Operatsion tizimning uchta asosiy vazifasi</h3>
          <ul>
            <li><strong>Resurslarni boshqarish (resource management)</strong> — CPU vaqti, RAM,
            disk fazosi va I/O qurilmalari cheklangan resurslardir. OT ularni bir nechta dastur
            o'rtasida adolatli va samarali taqsimlaydi.</li>
            <li><strong>Mavhumlashtirish (abstraction)</strong> — OT murakkab apparat detallarini
            yashirib, dasturchiga sodda interfeys (masalan, "faylga yoz" buyrug'i) taqdim etadi.
            Dasturchi disk qanday tuzilganini bilishi shart emas.</li>
            <li><strong>Himoya va izolyatsiya (protection & isolation)</strong> — OT bir dastur
            ikkinchisining xotirasiga aralashib ketishining oldini oladi va foydalanuvchilar
            o'rtasida ruxsatlarni boshqaradi.</li>
          </ul>

          <h3>OT arxitekturasi: yadro va foydalanuvchi rejimi</h3>
          <p>Zamonaviy protsessorlar ikkita ishlash rejimini qo'llab-quvvatlaydi: <strong>yadro
          rejimi (kernel mode)</strong> va <strong>foydalanuvchi rejimi (user mode)</strong>.
          Oddiy dasturlar foydalanuvchi rejimida ishlaydi va apparatga bevosita murojaat qila
          olmaydi. Diskka yozish yoki tarmoqqa ma'lumot yuborish kabi amallar uchun dastur
          <strong>tizim chaqiruvi (system call)</strong> orqali yadroga murojaat qiladi. OT ning
          markaziy qismi — <strong>yadro (kernel)</strong> — yadro rejimida ishlab, apparatga
          to'liq huquq bilan kira oladi.</p>
          <pre><code>Foydalanuvchi dasturi (user mode)
      |
      |  system call (masalan, read(), write())
      v
Operatsion tizim yadrosi (kernel mode)
      |
      v
Apparat (CPU, disk, xotira, tarmoq)</code></pre>

          <h3>Operatsion tizim turlari</h3>
          <ul>
            <li><strong>Ketma-ket (batch) OT</strong> — eski tizimlar; vazifalar navbat bilan,
            foydalanuvchi ishtirokisiz bajariladi.</li>
            <li><strong>Ko'p dasturli (multiprogramming) OT</strong> — bir nechta dastur xotirada
            saqlanadi, CPU biri kutayotganda ikkinchisiga o'tadi — resurslardan foydalanish
            samaradorligini oshiradi.</li>
            <li><strong>Vaqt bo'lish (time-sharing) OT</strong> — CPU vaqti juda kichik
            bo'laklarga (time slice) bo'linib, bir nechta foydalanuvchi/dastur o'rtasida tez
            almashtiriladi — bu foydalanuvchiga "hamma narsa bir vaqtda ishlayapti" degan taassurot
            beradi. Windows, macOS, Linux — shu turga misol.</li>
            <li><strong>Real vaqtli (real-time) OT</strong> — amallar qat'iy vaqt chegarasida
            bajarilishi shart bo'lgan tizimlar uchun (masalan, avtomobil dvigatelini boshqarish,
            tibbiy asboblar). Kechikish halokatga olib kelishi mumkin.</li>
            <li><strong>Taqsimlangan (distributed) OT</strong> — bir nechta jismoniy mashinani
            yagona tizim sifatida boshqaradi (masalan, katta server klasterlari).</li>
            <li><strong>Mobil OT</strong> — Android, iOS kabi tizimlar, energiya tejash va
            ilovalar izolyatsiyasiga alohida e'tibor beradi.</li>
          </ul>

          <div class="callout">
            <strong>Analogiya:</strong> Operatsion tizimni aeroportning dispetcherlik xizmatiga
            o'xshatish mumkin. Samolyotlar (dasturlar) parvozga chiqishni, qo'nishni va
            ma'lum yo'lakni (resurslarni) so'raydi. Dispetcher (OT) hech qaysi samolyot
            to'qnashmasligini, hamma navbat bilan xizmat olishini va resurslar oqilona
            taqsimlanishini ta'minlaydi — samolyotlar bir-biri bilan bevosita "kelishib olishga"
            urinmaydi.</p>
          </div>

          <h3>Zamonaviy OT ning qo'shimcha vazifalari</h3>
          <p>Yuqoridagilardan tashqari, zamonaviy OT quyidagilarni ham bajaradi: fayl tizimini
          boshqarish, tarmoq bilan ishlash, drayverlar orqali turli qurilmalarni qo'llab-quvvatlash,
          foydalanuvchi autentifikatsiyasi va xavfsizlik siyosatlarini ta'minlash, hamda
          dasturlarning ishga tushishi va tugashini nazorat qilish. Bu vazifalarning har biri
          keyingi darslarda batafsil ko'rib chiqiladi.</p>
        `,
        en: `
          <p>An <strong>operating system (OS)</strong> is the software layer that sits between a
          computer's hardware (CPU, memory, disk, network card, etc.) and the applications users
          run. It manages hardware resources and lets programs use them safely and conveniently.
          Without an OS, every programmer would have to manually handle low-level tasks like
          writing raw bits to disk or reading signals from a keyboard.</p>

          <h3>Three core responsibilities of an OS</h3>
          <ul>
            <li><strong>Resource management</strong> — CPU time, RAM, disk space, and I/O devices
            are all limited resources. The OS distributes them fairly and efficiently among
            multiple running programs.</li>
            <li><strong>Abstraction</strong> — the OS hides messy hardware details and presents
            programmers with a simple interface (e.g., a "write to file" call). A programmer
            doesn't need to know how the disk is physically organized.</li>
            <li><strong>Protection and isolation</strong> — the OS prevents one program from
            corrupting another program's memory and manages permissions between users.</li>
          </ul>

          <h3>OS architecture: kernel mode and user mode</h3>
          <p>Modern processors support two execution modes: <strong>kernel mode</strong> and
          <strong>user mode</strong>. Ordinary applications run in user mode and cannot access
          hardware directly. To perform actions like writing to disk or sending network data, a
          program issues a <strong>system call</strong> that hands control to the kernel. The
          <strong>kernel</strong> — the core of the OS — runs in kernel mode with full hardware
          privileges.</p>
          <pre><code>User application (user mode)
      |
      |  system call (e.g. read(), write())
      v
Operating system kernel (kernel mode)
      |
      v
Hardware (CPU, disk, memory, network)</code></pre>

          <h3>Types of operating systems</h3>
          <ul>
            <li><strong>Batch OS</strong> — older systems where jobs run one after another without
            user interaction.</li>
            <li><strong>Multiprogramming OS</strong> — several programs reside in memory at once;
            when one is waiting, the CPU switches to another, improving resource use.</li>
            <li><strong>Time-sharing OS</strong> — CPU time is split into tiny slices and rapidly
            switched between multiple users/programs, giving the illusion that everything runs
            simultaneously. Windows, macOS, and Linux are examples of this type.</li>
            <li><strong>Real-time OS</strong> — used where operations must complete within strict
            time bounds (e.g., car engine control, medical devices). A delay could be catastrophic.</li>
            <li><strong>Distributed OS</strong> — manages several physical machines as a single
            system (e.g., large server clusters).</li>
            <li><strong>Mobile OS</strong> — systems like Android and iOS, which place special
            emphasis on power saving and app isolation.</li>
          </ul>

          <div class="callout">
            <strong>Analogy:</strong> Think of an OS as an airport's air traffic control. Planes
            (programs) request takeoff, landing, and a specific runway (resources). The controller
            (the OS) ensures no planes collide, everyone is served in turn, and resources are
            allocated sensibly — planes never negotiate directly with each other.</p>
          </div>

          <h3>Additional responsibilities of a modern OS</h3>
          <p>Beyond the above, a modern OS also manages the file system, handles networking,
          supports various devices through drivers, enforces user authentication and security
          policies, and controls how programs start and terminate. Each of these is explored in
          depth in later lessons.</p>
        `,
      },
      quiz: [
        {
          q: { uz: "Operatsion tizimning uchta asosiy vazifasidan biri emasligini toping.", en: "Which of the following is NOT one of the OS's three core responsibilities?" },
          options: [
            { uz: "Resurslarni boshqarish", en: "Resource management" },
            { uz: "Mavhumlashtirish", en: "Abstraction" },
            { uz: "Veb-sahifa dizaynini yaratish", en: "Designing web page layouts" },
            { uz: "Himoya va izolyatsiya", en: "Protection and isolation" },
          ],
          correct: 2,
        },
        {
          q: { uz: "Dastur diskka yozish uchun yadroga qanday murojaat qiladi?", en: "How does a program ask the kernel to write to disk?" },
          options: [
            { uz: "Bevosita apparatga signal yuborish orqali", en: "By sending a signal directly to the hardware" },
            { uz: "Tizim chaqiruvi (system call) orqali", en: "Through a system call" },
            { uz: "Foydalanuvchi rejimida yadro kodini qayta yozish orqali", en: "By rewriting kernel code in user mode" },
            { uz: "Faqat administrator paroli orqali", en: "Only via an administrator password" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Qat'iy vaqt chegaralariga rioya qilishi shart bo'lgan OT turi qanday nomlanadi?", en: "What type of OS must meet strict timing deadlines?" },
          options: [
            { uz: "Batch OS", en: "Batch OS" },
            { uz: "Real-time OS", en: "Real-time OS" },
            { uz: "Mobil OT", en: "Mobile OS" },
            { uz: "Taqsimlangan OT", en: "Distributed OS" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "os-02-processes-and-threads",
      title: { uz: "Jarayonlar va iplar (Processes & Threads)", en: "Processes and Threads" },
      content: {
        uz: `
          <p><strong>Jarayon (process)</strong> — bu bajarilayotgan dasturning bir nusxasi. Diskda
          saqlangan dastur fayli (masalan, <code>python.exe</code>) statik bo'lib, u ishga
          tushirilganda operatsion tizim unga xotira, CPU vaqti va boshqa resurslar ajratib,
          jarayonga aylantiradi. Bitta dastur fayli bir vaqtning o'zida bir nechta marta ishga
          tushirilishi mumkin — masalan, brauzerni ikki marta ochsangiz, ikkita alohida jarayon
          hosil bo'ladi.</p>

          <h3>Jarayonning tarkibi</h3>
          <p>Har bir jarayon o'ziga tegishli quyidagi resurslarga ega:</p>
          <ul>
            <li><strong>Kod segmenti</strong> — bajariladigan mashina ko'rsatmalari.</li>
            <li><strong>Ma'lumotlar segmenti</strong> — global o'zgaruvchilar va statik ma'lumotlar.</li>
            <li><strong>Heap</strong> — dinamik ravishda ajratiladigan xotira (masalan, <code>malloc</code>
            yoki <code>new</code> orqali).</li>
            <li><strong>Stek (stack)</strong> — funksiya chaqiruvlari, lokal o'zgaruvchilar va
            qaytish manzillari saqlanadigan joy.</li>
            <li><strong>Jarayon boshqaruv bloki (Process Control Block, PCB)</strong> — OT tomonidan
            saqlanadigan, jarayon haqidagi metama'lumot: jarayon ID (PID), holati, registr
            qiymatlari, xotira xaritasi va h.k.</li>
          </ul>

          <h3>Ip (thread) nima va u jarayondan nimasi bilan farq qiladi?</h3>
          <p><strong>Ip (thread)</strong> — bu jarayon ichidagi bajarish yo'nalishi (execution
          path). Bitta jarayon bir nechta ipga ega bo'lishi mumkin, va bu iplar <em>xuddi shu
          jarayonning kod, ma'lumot va heap xotirasini birgalikda ishlatadi</em> — faqat har bir
          ipning o'z steki va registrlari bo'ladi. Shu sababli iplar orasida ma'lumot almashish
          jarayonlar orasidagidan ancha tezroq va osonroq, lekin bu xuddi shu sababdan
          sinxronizatsiya muammolarini ham keltirib chiqaradi (buni keyingi darsda ko'ramiz).</p>
          <pre><code>Jarayon (Process)
+--------------------------------------------------+
| Kod | Ma'lumot | Heap  (barcha iplar uchun umumiy) |
|                                                    |
|  Ip 1: [stek 1] [registrlar 1]                    |
|  Ip 2: [stek 2] [registrlar 2]                    |
|  Ip 3: [stek 3] [registrlar 3]                    |
+--------------------------------------------------+</code></pre>
          <table>
            <tr><th>Xususiyat</th><th>Jarayon (Process)</th><th>Ip (Thread)</th></tr>
            <tr><td>Xotira</td><td>Har biri o'z alohida xotira maydoniga ega</td><td>Bir jarayon ichidagi barcha iplar xotirani baham ko'radi</td></tr>
            <tr><td>Yaratish narxi</td><td>Qimmat (yangi xotira maydoni kerak)</td><td>Arzon (faqat stek va registr kerak)</td></tr>
            <tr><td>Aloqa</td><td>Murakkab (IPC — inter-process communication kerak)</td><td>Oddiy (umumiy xotira orqali)</td></tr>
            <tr><td>Bir-biriga ta'sir</td><td>Bir jarayon qulasa, boshqasiga ta'sir qilmaydi</td><td>Bitta ip qulasa, butun jarayon qulashi mumkin</td></tr>
          </table>

          <h3>Jarayon holatlari (Process states)</h3>
          <p>Jarayon o'z hayoti davomida bir nechta holatdan o'tadi. OT bu holatlarni PCB orqali
          kuzatib boradi:</p>
          <pre><code>            yaratildi
                |
                v
             [NEW] -----------> [READY] <-----------+
                                    |                |
                          rejalashtiruvchi tanladi    | I/O yoki hodisa
                                    |                | tugadi
                                    v                |
                               [RUNNING] --------> [WAITING]
                                    |
                    vaqt tugadi <--+--> ish tugadi
                     (READY ga)        |
                                       v
                                 [TERMINATED]</code></pre>
          <ul>
            <li><strong>New</strong> — jarayon yaratilmoqda, lekin hali OT tomonidan qabul
            qilinmagan.</li>
            <li><strong>Ready</strong> — jarayon bajarilishga tayyor, lekin CPU navbatini kutmoqda.</li>
            <li><strong>Running</strong> — jarayon aynan hozir CPU da bajarilmoqda.</li>
            <li><strong>Waiting (Blocked)</strong> — jarayon biror hodisani (masalan, disk o'qish
            tugashini yoki foydalanuvchi kiritishini) kutmoqda, shu payt CPU dan foydalana olmaydi.</li>
            <li><strong>Terminated</strong> — jarayon ishini tugatgan, resurslar OT tomonidan
            qaytarib olinadi.</li>
          </ul>

          <div class="callout">
            <strong>Muhim farq:</strong> "Ready" va "Waiting" holatlari ko'pincha adashtiriladi.
            Ready — jarayon CPU ni <em>olishga tayyor</em>, faqat navbat kutyapti. Waiting —
            jarayon CPU olsa ham hozircha ishlay olmaydi, chunki u boshqa bir narsani (masalan,
            disk javobini) kutmoqda.</p>
          </div>

          <h3>Ko'p ipli dasturlashning amaliy foydasi</h3>
          <p>Zamonaviy veb-brauzerlar har bir ochiq tabni alohida jarayon yoki ipda ishga
          tushiradi — shunda bitta tab qulasa, boshqalari ishlashda davom etadi. Server dasturlar
          esa har bir mijoz so'roviga alohida ip ajratadi, shunda yuzlab so'rov bir vaqtda,
          bir-biriga xalaqit bermay xizmat ko'rsatiladi.</p>
        `,
        en: `
          <p>A <strong>process</strong> is a running instance of a program. A program file stored
          on disk (say, <code>python.exe</code>) is static; when it's launched, the operating
          system allocates memory, CPU time, and other resources to it, turning it into a process.
          The same program file can be launched multiple times simultaneously — open a browser
          twice, and you get two separate processes.</p>

          <h3>What makes up a process</h3>
          <p>Every process owns the following resources:</p>
          <ul>
            <li><strong>Code segment</strong> — the executable machine instructions.</li>
            <li><strong>Data segment</strong> — global variables and static data.</li>
            <li><strong>Heap</strong> — dynamically allocated memory (e.g., via <code>malloc</code>
            or <code>new</code>).</li>
            <li><strong>Stack</strong> — holds function calls, local variables, and return
            addresses.</li>
            <li><strong>Process Control Block (PCB)</strong> — metadata the OS keeps about the
            process: its process ID (PID), state, register values, memory map, and so on.</li>
          </ul>

          <h3>What is a thread, and how does it differ from a process?</h3>
          <p>A <strong>thread</strong> is an execution path within a process. A single process can
          have multiple threads, and those threads <em>share the same code, data, and heap memory
          of that process</em> — each thread only gets its own stack and registers. Because of
          this, sharing data between threads is much faster and easier than between processes, but
          for the same reason it introduces synchronization problems (covered in the next lesson).</p>
          <pre><code>Process
+--------------------------------------------------+
| Code | Data | Heap  (shared across all threads)   |
|                                                    |
|  Thread 1: [stack 1] [registers 1]                |
|  Thread 2: [stack 2] [registers 2]                |
|  Thread 3: [stack 3] [registers 3]                |
+--------------------------------------------------+</code></pre>
          <table>
            <tr><th>Property</th><th>Process</th><th>Thread</th></tr>
            <tr><td>Memory</td><td>Each has its own separate memory space</td><td>All threads in a process share memory</td></tr>
            <tr><td>Creation cost</td><td>Expensive (needs a new memory space)</td><td>Cheap (only needs a stack and registers)</td></tr>
            <tr><td>Communication</td><td>Complex (needs IPC — inter-process communication)</td><td>Simple (via shared memory)</td></tr>
            <tr><td>Fault isolation</td><td>One process crashing doesn't affect another</td><td>One thread crashing can crash the whole process</td></tr>
          </table>

          <h3>Process states</h3>
          <p>A process moves through several states over its lifetime, tracked by the OS via the
          PCB:</p>
          <pre><code>            created
                |
                v
             [NEW] -----------> [READY] <-----------+
                                    |                |
                          scheduler picks it          | I/O or event
                                    |                | completes
                                    v                |
                               [RUNNING] --------> [WAITING]
                                    |
                 time slice expires <--+--> work finished
                     (back to READY)       |
                                           v
                                     [TERMINATED]</code></pre>
          <ul>
            <li><strong>New</strong> — the process is being created but not yet accepted by the OS.</li>
            <li><strong>Ready</strong> — the process is ready to run but is waiting for its turn on
            the CPU.</li>
            <li><strong>Running</strong> — the process is currently executing on the CPU.</li>
            <li><strong>Waiting (Blocked)</strong> — the process is waiting for some event (e.g.,
            a disk read to finish or user input) and cannot use the CPU meanwhile.</li>
            <li><strong>Terminated</strong> — the process has finished, and the OS reclaims its
            resources.</li>
          </ul>

          <div class="callout">
            <strong>A common confusion:</strong> "Ready" and "Waiting" are often mixed up. Ready
            means the process is <em>ready to use</em> the CPU — it's just waiting for its turn.
            Waiting means that even if given the CPU, the process couldn't do anything useful yet,
            because it's blocked on something else (like a disk response).</p>
          </div>

          <h3>Practical benefits of multithreading</h3>
          <p>Modern web browsers run each open tab in a separate process or thread, so that if one
          tab crashes, the others keep running. Server applications assign a separate thread to
          each client request, so hundreds of requests can be served concurrently without blocking
          each other.</p>
        `,
      },
      quiz: [
        {
          q: { uz: "Bir jarayon ichidagi iplar odatda nimani birgalikda ishlatadi?", en: "What do threads within the same process typically share?" },
          options: [
            { uz: "Faqat steklarini", en: "Only their stacks" },
            { uz: "Kod, ma'lumot va heap xotirasini", en: "Code, data, and heap memory" },
            { uz: "Faqat registrlarini", en: "Only their registers" },
            { uz: "Hech narsani, har biri to'liq alohida", en: "Nothing — each is fully separate" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Jarayon disk javobini kutayotganda qaysi holatda bo'ladi?", en: "Which state is a process in while waiting for a disk response?" },
          options: [
            { uz: "Running", en: "Running" },
            { uz: "Ready", en: "Ready" },
            { uz: "Waiting", en: "Waiting" },
            { uz: "New", en: "New" },
          ],
          correct: 2,
        },
        {
          q: { uz: "Nima uchun ip yaratish jarayon yaratishdan arzonroq?", en: "Why is creating a thread cheaper than creating a process?" },
          options: [
            { uz: "Chunki ip alohida xotira maydoniga muhtoj emas, faqat stek va registr kerak", en: "Because a thread doesn't need its own memory space — only a stack and registers" },
            { uz: "Chunki iplar diskka yozmaydi", en: "Because threads don't write to disk" },
            { uz: "Chunki ip CPU dan foydalanmaydi", en: "Because threads don't use the CPU" },
            { uz: "Ular aslida bir xil narxga ega", en: "They actually cost the same" },
          ],
          correct: 0,
        },
      ],
    },

    {
      id: "os-03-cpu-scheduling",
      title: { uz: "CPU rejalashtirish algoritmlari", en: "CPU Scheduling Algorithms" },
      content: {
        uz: `
          <p>Bir vaqtning o'zida ko'plab jarayonlar CPU dan foydalanishga navbat kutadi, lekin
          har bir CPU yadrosi bir vaqtda faqat bitta ko'rsatmani bajara oladi. <strong>CPU
          rejalashtiruvchisi (scheduler)</strong> — bu OT ning "Ready" navbatidagi jarayonlar
          orasidan navbatdagisini tanlab, unga CPU vaqtini beruvchi qismi. Rejalashtirish
          algoritmi tanlovi tizim tezligi, adolatliligi va javob berish vaqtiga bevosita ta'sir
          qiladi.</p>

          <h3>Rejalashtirish mezonlari</h3>
          <ul>
            <li><strong>CPU foydalanuvchanligi</strong> — CPU imkon qadar band bo'lishi kerak.</li>
            <li><strong>O'tkazish qobiliyati (throughput)</strong> — birlik vaqt ichida
            tugatilgan jarayonlar soni.</li>
            <li><strong>Aylanish vaqti (turnaround time)</strong> — jarayon kelib tushgandan
            tugagunga qadar o'tgan vaqt.</li>
            <li><strong>Kutish vaqti (waiting time)</strong> — jarayon "Ready" navbatida
            sarflagan jami vaqt.</li>
            <li><strong>Javob vaqti (response time)</strong> — jarayon birinchi marta CPU
            olguncha kutgan vaqt (interaktiv tizimlar uchun muhim).</li>
          </ul>

          <h3>1. FCFS (First-Come, First-Served)</h3>
          <p>Eng oddiy algoritm: jarayonlar kelish tartibida navbat bilan xizmat ko'radi, hech
          qanday uzib qo'yish (preemption) bo'lmaydi. Kamchiligi — <strong>"convoy effekti"</strong>:
          agar birinchi jarayon uzoq ishlasa, qisqa jarayonlar ham uzoq kutib turadi.</p>
          <pre><code>Jarayon   Kelish vaqti   Bajarish vaqti (burst)
  P1           0               24
  P2           0                3
  P3           0                3

FCFS tartibi (P1, P2, P3):
Gantt: | P1 (0-24) | P2 (24-27) | P3 (27-30) |

Kutish vaqti: P1=0, P2=24, P3=27
O'rtacha kutish vaqti = (0+24+27)/3 = 17</code></pre>

          <h3>2. SJF (Shortest Job First)</h3>
          <p>Bajarish vaqti eng qisqa bo'lgan jarayon birinchi tanlanadi. Bu o'rtacha kutish
          vaqtini matematik jihatdan minimallashtiradi (barcha jarayonlar bir vaqtda kelgan holda),
          lekin uzoq jarayonlar doimo kechiktirilishi mumkin — bu <strong>"ochlik" (starvation)</strong>
          deb ataladi.</p>
          <pre><code>Xuddi shu jarayonlar, lekin SJF tartibida (P2, P3, P1):
Gantt: | P2 (0-3) | P3 (3-6) | P1 (6-30) |

Kutish vaqti: P2=0, P3=3, P1=6
O'rtacha kutish vaqti = (0+3+6)/3 = 3   (FCFS dagi 17 dan ancha kam!)</code></pre>

          <h3>3. Round Robin (RR)</h3>
          <p>Har bir jarayonga kichik, teng vaqt bo'lagi — <strong>time quantum</strong> (masalan,
          4ms) beriladi. Vaqt tugasa, jarayon "Ready" navbatining oxiriga qaytariladi va
          navbatdagi jarayon ishga tushadi. Bu <em>preemptive</em> (uzib qo'yiluvchi) algoritm bo'lib,
          barcha jarayonlarga adolatli tarzda CPU vaqtini taqsimlaydi va interaktiv tizimlar uchun
          juda mos keladi (javob vaqti past bo'ladi).</p>
          <pre><code>Time quantum = 4
Jarayon   Bajarish vaqti
  P1           5
  P2           3
  P3           4

Gantt: | P1(0-4) | P2(4-7) | P3(7-11) | P1(11-12) |
P2 va P3, 4dan kam bo'lgani uchun bir martada tugaydi;
P1 ga 5 kerak, shu sababli 4ms dan keyin qolgan 1ms uchun yana navbatga qaytadi.</code></pre>
          <div class="callout">
            <strong>Muhim savol:</strong> Time quantum qancha bo'lishi kerak? Juda kichik bo'lsa,
            jarayonlar orasida almashish (context switch) uchun sarflanadigan vaqt ulushi ortib,
            samaradorlik pasayadi. Juda katta bo'lsa, RR aslida FCFS ga aylanib qoladi. Amalda
            10-100 millisekund oralig'i keng qo'llaniladi.</p>
          </div>

          <h3>4. Priority Scheduling (ustuvorlik bo'yicha)</h3>
          <p>Har bir jarayonga ustuvorlik (priority) raqami beriladi, eng yuqori ustuvorlikka
          ega jarayon birinchi bajariladi. Bu ham "ochlik" muammosiga olib kelishi mumkin: past
          ustuvorlikdagi jarayon doim orqaga surilib, umuman ishga tushmasligi mumkin. Bu muammo
          <strong>"aging" (qarish)</strong> texnikasi bilan yechiladi — jarayon qancha uzoq
          kutsa, uning ustuvorligi shuncha oshib boradi, oxir-oqibat u ham navbatga yetadi.</p>

          <h3>Algoritmlarni taqqoslash</h3>
          <table>
            <tr><th>Algoritm</th><th>Preemptive?</th><th>Asosiy afzallik</th><th>Asosiy kamchilik</th></tr>
            <tr><td>FCFS</td><td>Yo'q</td><td>Oddiy, tushunarli</td><td>Convoy effekti</td></tr>
            <tr><td>SJF</td><td>Ixtiyoriy</td><td>Minimal o'rtacha kutish vaqti</td><td>Uzoq jarayonlar uchun ochlik</td></tr>
            <tr><td>Round Robin</td><td>Ha</td><td>Adolatli, javob vaqti past</td><td>Kontekst almashish xarajati</td></tr>
            <tr><td>Priority</td><td>Ixtiyoriy</td><td>Muhim vazifalarga tezroq xizmat</td><td>Ochlik (aging bilan yechiladi)</td></tr>
          </table>
        `,
        en: `
          <p>Many processes compete for CPU time at once, but each CPU core can execute only one
          instruction at a time. The <strong>CPU scheduler</strong> is the part of the OS that
          picks the next process from the "Ready" queue and hands it the CPU. The choice of
          scheduling algorithm directly affects system speed, fairness, and responsiveness.</p>

          <h3>Scheduling criteria</h3>
          <ul>
            <li><strong>CPU utilization</strong> — the CPU should be kept as busy as possible.</li>
            <li><strong>Throughput</strong> — the number of processes completed per unit time.</li>
            <li><strong>Turnaround time</strong> — the total time from a process's arrival to its
            completion.</li>
            <li><strong>Waiting time</strong> — the total time a process spends in the Ready queue.</li>
            <li><strong>Response time</strong> — how long a process waits before getting the CPU
            for the first time (crucial for interactive systems).</li>
          </ul>

          <h3>1. FCFS (First-Come, First-Served)</h3>
          <p>The simplest algorithm: processes are served in the order they arrive, with no
          preemption. Its downside is the <strong>"convoy effect"</strong>: if the first process
          runs a long time, even short processes must wait behind it.</p>
          <pre><code>Process   Arrival   Burst time
  P1          0          24
  P2          0           3
  P3          0           3

FCFS order (P1, P2, P3):
Gantt: | P1 (0-24) | P2 (24-27) | P3 (27-30) |

Waiting time: P1=0, P2=24, P3=27
Average waiting time = (0+24+27)/3 = 17</code></pre>

          <h3>2. SJF (Shortest Job First)</h3>
          <p>The process with the shortest burst time is picked next. This mathematically
          minimizes average waiting time (when all processes arrive at the same time), but long
          processes may be delayed indefinitely — a problem called <strong>starvation</strong>.</p>
          <pre><code>Same processes, but in SJF order (P2, P3, P1):
Gantt: | P2 (0-3) | P3 (3-6) | P1 (6-30) |

Waiting time: P2=0, P3=3, P1=6
Average waiting time = (0+3+6)/3 = 3   (much less than FCFS's 17!)</code></pre>

          <h3>3. Round Robin (RR)</h3>
          <p>Every process gets a small, equal slice of time — a <strong>time quantum</strong>
          (e.g., 4ms). When it expires, the process goes to the back of the Ready queue, and the
          next process runs. This is a <em>preemptive</em> algorithm that distributes CPU time
          fairly across processes and works well for interactive systems (low response time).</p>
          <pre><code>Time quantum = 4
Process   Burst time
  P1          5
  P2          3
  P3          4

Gantt: | P1(0-4) | P2(4-7) | P3(7-11) | P1(11-12) |
P2 and P3 finish in one turn since they need less than 4ms;
P1 needs 5, so after its first 4ms it goes back in the queue for the remaining 1ms.</code></pre>
          <div class="callout">
            <strong>Key question:</strong> How big should the time quantum be? Too small, and the
            fraction of time spent on context switches grows, hurting efficiency. Too large, and
            RR effectively degenerates into FCFS. In practice, 10-100 milliseconds is a common
            range.</p>
          </div>

          <h3>4. Priority Scheduling</h3>
          <p>Each process is assigned a priority number, and the highest-priority process runs
          first. This can also cause starvation: a low-priority process could be pushed back
          indefinitely and never run. This is solved with <strong>aging</strong> — the longer a
          process waits, the more its priority increases, so it eventually gets its turn.</p>

          <h3>Comparing the algorithms</h3>
          <table>
            <tr><th>Algorithm</th><th>Preemptive?</th><th>Main advantage</th><th>Main drawback</th></tr>
            <tr><td>FCFS</td><td>No</td><td>Simple, easy to understand</td><td>Convoy effect</td></tr>
            <tr><td>SJF</td><td>Optional</td><td>Minimal average waiting time</td><td>Starvation for long jobs</td></tr>
            <tr><td>Round Robin</td><td>Yes</td><td>Fair, low response time</td><td>Context-switch overhead</td></tr>
            <tr><td>Priority</td><td>Optional</td><td>Faster service for important tasks</td><td>Starvation (fixed with aging)</td></tr>
          </table>
        `,
      },
      quiz: [
        {
          q: { uz: "FCFS algoritmining asosiy kamchiligi nima deb ataladi?", en: "What is the main drawback of FCFS scheduling called?" },
          options: [
            { uz: "Ochlik (starvation)", en: "Starvation" },
            { uz: "Convoy effekti", en: "The convoy effect" },
            { uz: "Aging", en: "Aging" },
            { uz: "Deadlock", en: "Deadlock" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Round Robin algoritmida jarayonga beriladigan kichik vaqt bo'lagi qanday nomlanadi?", en: "What is the small fixed slice of time given to each process in Round Robin called?" },
          options: [
            { uz: "Burst time", en: "Burst time" },
            { uz: "Time quantum", en: "Time quantum" },
            { uz: "Turnaround time", en: "Turnaround time" },
            { uz: "Priority level", en: "Priority level" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Priority scheduling'dagi ochlik muammosi qaysi texnika bilan yechiladi?", en: "Which technique fixes the starvation problem in priority scheduling?" },
          options: [
            { uz: "Aging (vaqt o'tishi bilan ustuvorlikni oshirish)", en: "Aging (increasing priority over time)" },
            { uz: "Time quantumni kamaytirish", en: "Reducing the time quantum" },
            { uz: "FCFS ga o'tish", en: "Switching to FCFS" },
            { uz: "Jarayonni to'xtatib qo'yish", en: "Terminating the process" },
          ],
          correct: 0,
        },
      ],
    },

    {
      id: "os-04-memory-management",
      title: { uz: "Xotirani boshqarish va virtual xotira", en: "Memory Management and Virtual Memory" },
      content: {
        uz: `
          <p>Kompyuterdagi fizik RAM cheklangan, lekin bir vaqtning o'zida o'nlab, hatto yuzlab
          jarayon ishlab turadi. Operatsion tizim xotirani jarayonlar orasida taqsimlashi,
          ularni bir-biridan izolyatsiya qilishi va cheklangan fizik xotiradan iloji boricha
          samarali foydalanishi kerak. Buning yechimi — <strong>virtual xotira (virtual
          memory)</strong> tushunchasidir.</p>

          <h3>Virtual xotira nima uchun kerak?</h3>
          <p>Virtual xotirasiz har bir jarayon bevosita fizik manzillar bilan ishlashi kerak edi —
          bu esa ikkita katta muammoni keltirib chiqaradi: (1) bir jarayon boshqasining
          xotirasiga tasodifan yoki qasddan kirib qolishi mumkin, (2) barcha jarayonlar
          birgalikda fizik RAM hajmidan ko'p xotira talab qilsa, ular ishga tushmay qoladi.
          Virtual xotira har bir jarayonga <em>o'zining alohida, uzluksiz manzil maydoni bor</em>
          degan illyuziyani beradi, holbuki haqiqatda bu manzillar fizik RAM ning turli
          joylariga (yoki hatto diskka) xaritalanadi.</p>

          <h3>Sahifalash (Paging)</h3>
          <p>Eng keng tarqalgan virtual xotira usuli — <strong>sahifalash (paging)</strong>. Bunda
          virtual xotira teng o'lchamdagi bloklarga — <strong>sahifalar (pages)</strong> — bo'linadi
          (odatda 4KB), fizik xotira esa xuddi shunday o'lchamdagi <strong>freymlar
          (frames)</strong> ga bo'linadi. OT har bir jarayon uchun <strong>sahifalar
          jadvali (page table)</strong> yuritadi — bu jadval qaysi virtual sahifa qaysi fizik
          freymga mos kelishini ko'rsatadi.</p>
          <pre><code>Jarayon A ning virtual xotirasi        Fizik RAM
+------------------+                   +------------------+
| Sahifa 0         | ---- xaritalash -> | Freym 5          |
| Sahifa 1         | ---- xaritalash -> | Freym 2          |
| Sahifa 2         | ---- xaritalash -> | Freym 9          |
+------------------+                   +------------------+

Sahifalar jadvali (Page Table) A uchun:
  Sahifa 0 -> Freym 5
  Sahifa 1 -> Freym 2
  Sahifa 2 -> Freym 9</code></pre>
          <p>Sahifalarning fizik xotirada ketma-ket turishi shart emas — bu esa
          <strong>fragmentatsiya (fragmentation)</strong> muammosini katta darajada
          kamaytiradi, chunki OT bo'sh joyni katta uzluksiz blok sifatida emas, kichik
          bo'laklar sifatida topsa ham yetarli.</p>

          <h3>Sahifa xatosi (Page fault) va diskka almashtirish</h3>
          <p>Ba'zan jarayonga kerakli sahifa fizik RAM da mavjud bo'lmaydi — chunki u diskning
          <strong>almashtirish maydoni (swap space)</strong> ga chiqarib yuborilgan bo'ladi. Bunday
          holatda <strong>sahifa xatosi (page fault)</strong> yuzaga keladi: OT jarayonni
          to'xtatadi, kerakli sahifani diskdan RAM ga yuklaydi (kerak bo'lsa, boshqa kam
          ishlatiladigan sahifani diskka chiqarib yuborib joy bo'shatadi) va keyin jarayonni davom
          ettiradi. Bu jarayon dastur uchun butunlay ko'rinmas — dastur o'zi ishlayotgan xotira
          fizik RAM da ekanligini ham, diskdaligini ham bilmaydi.</p>

          <div class="callout">
            <strong>Analogiya:</strong> Virtual xotirani katta kutubxonaga o'xshatish mumkin.
            Sizning stolingiz (fizik RAM) faqat bir necha kitobni sig'diradi, lekin kutubxona
            katalogi (page table) sizga millionlab kitobga "kirish huquqi bor" degan taassurot
            beradi. Kerakli kitob stolingizda bo'lmasa, kutubxonachi (OT) uni omborxonadan
            (disk) olib kelib beradi — bu esa "page fault" ga o'xshaydi, biroz vaqt talab qiladi,
            lekin siz uchun shaffof tarzda amalga oshadi.</p>
          </div>

          <h3>Segmentatsiya (qisqacha)</h3>
          <p>Paging dan tashqari, <strong>segmentatsiya (segmentation)</strong> usuli ham mavjud —
          bunda xotira mantiqiy qismlarga (kod, stek, heap kabi) bo'linadi, har bir segment turli
          o'lchamda bo'lishi mumkin. Zamonaviy tizimlarda ko'pincha paging va segmentatsiya
          birgalikda ishlatiladi.</p>

          <h3>Xotira ajratish siyosatlari</h3>
          <p>Sahifa xatosi yuz berganda va RAM to'liq bo'lsa, qaysi sahifani diskka chiqarib
          yuborish kerakligini tanlash uchun algoritmlar ishlatiladi — masalan, <strong>LRU
          (Least Recently Used)</strong>, ya'ni eng uzoq vaqt ishlatilmagan sahifani chiqarib
          yuborish. Bu ma'lumotlar tuzilmalaridagi keshlash strategiyalariga juda o'xshash.</p>
        `,
        en: `
          <p>Physical RAM on a computer is limited, yet dozens or even hundreds of processes may
          run at once. The operating system must divide memory among processes, isolate them from
          one another, and make the best use of limited physical memory. The solution to this is
          the concept of <strong>virtual memory</strong>.</p>

          <h3>Why do we need virtual memory?</h3>
          <p>Without virtual memory, each process would work directly with physical addresses,
          creating two big problems: (1) one process could accidentally or maliciously access
          another's memory, and (2) if all processes together need more memory than physical RAM
          provides, they simply couldn't run. Virtual memory gives each process the illusion that
          it has <em>its own separate, continuous address space</em>, even though in reality those
          addresses are mapped to scattered locations in physical RAM (or even to disk).</p>

          <h3>Paging</h3>
          <p>The most common virtual memory technique is <strong>paging</strong>. Virtual memory
          is divided into equal-sized blocks called <strong>pages</strong> (typically 4KB), and
          physical memory is divided into equal-sized <strong>frames</strong>. The OS maintains a
          <strong>page table</strong> for each process, mapping which virtual page corresponds to
          which physical frame.</p>
          <pre><code>Process A's virtual memory              Physical RAM
+------------------+                   +------------------+
| Page 0           | ---- mapped to -> | Frame 5          |
| Page 1           | ---- mapped to -> | Frame 2          |
| Page 2           | ---- mapped to -> | Frame 9          |
+------------------+                   +------------------+

Page table for A:
  Page 0 -> Frame 5
  Page 1 -> Frame 2
  Page 2 -> Frame 9</code></pre>
          <p>Pages don't have to sit contiguously in physical memory, which greatly reduces the
          problem of <strong>fragmentation</strong> — the OS only needs to find free space in
          small chunks, not one large contiguous block.</p>

          <h3>Page faults and disk swapping</h3>
          <p>Sometimes a page a process needs is not in physical RAM, because it has been moved
          out to the disk's <strong>swap space</strong>. In this case, a <strong>page fault</strong>
          occurs: the OS pauses the process, loads the needed page from disk into RAM (evicting
          some other, less-used page to disk if there's no free frame), and then resumes the
          process. This is completely invisible to the program itself — it has no idea whether
          the memory it's using is physically in RAM or was just fetched from disk.</p>

          <div class="callout">
            <strong>Analogy:</strong> Think of virtual memory as a huge library. Your desk
            (physical RAM) can only hold a few books at once, but the library catalog (page table)
            gives you the impression that you have "access" to millions of books. If a book isn't
            on your desk, the librarian (the OS) fetches it from the stacks (disk) — that's like a
            page fault: it takes a bit of time, but happens transparently to you.</p>
          </div>

          <h3>Segmentation (briefly)</h3>
          <p>Besides paging, there's also <strong>segmentation</strong>, which divides memory into
          logical parts (code, stack, heap, etc.), each of which can be a different size. Modern
          systems often combine paging and segmentation.</p>

          <h3>Page replacement policies</h3>
          <p>When a page fault occurs and RAM is full, an algorithm decides which page to evict to
          disk — for instance, <strong>LRU (Least Recently Used)</strong>, which evicts the page
          that hasn't been used for the longest time. This is very similar to caching strategies
          used in data structures.</p>
        `,
      },
      quiz: [
        {
          q: { uz: "Virtual xotiraning asosiy vazifasi nima?", en: "What is the main purpose of virtual memory?" },
          options: [
            { uz: "CPU tezligini oshirish", en: "To increase CPU speed" },
            { uz: "Har bir jarayonga alohida, izolyatsiyalangan manzil maydoni illyuziyasini berish", en: "To give each process the illusion of its own isolated address space" },
            { uz: "Diskni butunlay bekor qilish", en: "To eliminate the need for disks entirely" },
            { uz: "Faqat grafik dasturlar uchun xotira ajratish", en: "To allocate memory only for graphics programs" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Sahifa xatosi (page fault) qachon yuz beradi?", en: "When does a page fault occur?" },
          options: [
            { uz: "Jarayon tugaganda", en: "When a process terminates" },
            { uz: "Kerakli sahifa fizik RAM da bo'lmay, diskda bo'lganda", en: "When a needed page is not in physical RAM but on disk" },
            { uz: "CPU rejalashtiruvchisi ishlaganda", en: "Whenever the CPU scheduler runs" },
            { uz: "Har safar dastur ishga tushganda", en: "Every time a program launches" },
          ],
          correct: 1,
        },
        {
          q: { uz: "LRU algoritmi nimani anglatadi?", en: "What does the LRU algorithm stand for and do?" },
          options: [
            { uz: "Eng ko'p ishlatilgan sahifani birinchi chiqarib yuborish", en: "Evict the most-used page first" },
            { uz: "Eng uzoq vaqt ishlatilmagan sahifani chiqarib yuborish", en: "Evict the page that hasn't been used for the longest time" },
            { uz: "Tasodifiy sahifani tanlab chiqarib yuborish", en: "Evict a randomly chosen page" },
            { uz: "Hech qanday sahifani chiqarib yubormaslik", en: "Never evict any page" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "os-05-file-systems",
      title: { uz: "Fayl tizimlari", en: "File Systems" },
      content: {
        uz: `
          <p>Disk yoki SSD fizik jihatdan faqat xom baytlar ketma-ketligini saqlaydi — u
          "papka" yoki "fayl" degan tushunchani o'zi bilmaydi. <strong>Fayl tizimi (file
          system)</strong> — bu operatsion tizimning shu xom baytlarni tuzilgan, nomlangan
          fayllar va papkalar sifatida taqdim etuvchi qatlami. Fayl tizimi bo'lmasa,
          foydalanuvchi ma'lumotni faqat "1024-baytdan boshlab 500 bayt" kabi manzillar orqali
          topishga majbur bo'lardi.</p>

          <h3>Fayl tizimining asosiy vazifalari</h3>
          <ul>
            <li>Fayllarni nomlash va ierarxik (papka ichida papka) tarzda tashkil qilish.</li>
            <li>Fayl qayerda joylashganini (qaysi disk bloklarida) kuzatib borish.</li>
            <li>Bo'sh va band disk maydonini boshqarish.</li>
            <li>Ruxsatlar (kim o'qiy oladi, kim yoza oladi) va metama'lumotlarni saqlash.</li>
            <li>Bir nechta jarayon bir faylga bir vaqtda kirishini muvofiqlashtirish.</li>
          </ul>

          <h3>Inode tushunchasi</h3>
          <p>Ko'plab fayl tizimlarida (masalan, Linux'dagi ext4) har bir fayl <strong>inode
          (index node)</strong> deb ataluvchi metama'lumot yozuvi bilan bog'lanadi. Inode faylning
          <em>o'zi</em> emas, balki fayl haqidagi ma'lumotni saqlaydi:</p>
          <ul>
            <li>Fayl hajmi</li>
            <li>Egasi va ruxsatlar (permissions)</li>
            <li>Yaratilgan/o'zgartirilgan vaqt</li>
            <li>Fayl ma'lumotlari joylashgan disk bloklariga ko'rsatkichlar</li>
          </ul>
          <p>Muhim jihati shundaki — <strong>fayl nomi inode ichida saqlanmaydi</strong>. Fayl
          nomi va inode raqami orasidagi bog'lanish <em>papka (directory)</em> ichida saqlanadi.
          Papka — bu aslida "fayl nomi -> inode raqami" juftliklarini saqlovchi maxsus fayl,
          xolos.</p>
          <pre><code>Papka "/home/user/hujjatlar" mazmuni:
  "hisobot.txt"  -> inode 4521
  "rasm.png"     -> inode 7788
  "kod.py"       -> inode 1029

Inode 4521:
  hajmi: 2048 bayt
  egasi: user
  ruxsatlar: rw-r--r--
  disk bloklari: [88, 89, 140]</code></pre>
          <p>Shu tuzilma tufayli bir faylga bir nechta nom berish mumkin (<strong>hard
          link</strong> deb ataladi) — chunki bir necha papka yozuvi bitta inode ga ishora
          qilishi mumkin.</p>

          <h3>Katalog (Directory) tuzilmasi</h3>
          <p>Fayl tizimlari odatda <strong>daraxtsimon (ierarxik)</strong> tuzilishga ega: ildiz
          papka (masalan, <code>/</code> yoki <code>C:\\</code>) ichida papkalar, ular ichida yana
          papkalar va fayllar joylashadi. Har bir faylga <strong>to'liq yo'l (path)</strong>
          orqali murojaat qilinadi, masalan <code>/home/user/hujjatlar/hisobot.txt</code>.</p>

          <h3>Disk maydonini ajratish usullari</h3>
          <ul>
            <li><strong>Uzluksiz ajratish (contiguous allocation)</strong> — fayl ketma-ket
            bloklarda saqlanadi; o'qish tez, lekin fragmentatsiya muammosi bor.</li>
            <li><strong>Bog'langan ro'yxat (linked allocation)</strong> — har bir blok
            keyingisiga ko'rsatkich saqlaydi; fragmentatsiya yo'q, lekin tasodifiy kirish
            (random access) sekin.</li>
            <li><strong>Indekslangan ajratish (indexed allocation)</strong> — inode kabi, barcha
            bloklarga ko'rsatkichlar bitta joyda (indeks blokida) saqlanadi — bugungi fayl
            tizimlarining aksariyati shu yondashuvga tayanadi.</li>
          </ul>

          <div class="callout">
            <strong>Analogiya:</strong> Inode'ni kitobxona katalog kartochkasiga o'xshatish
            mumkin — u kitobning o'zi emas, balki "kitob qaysi javonda, nechinchi qatorda"
            degan ma'lumotni beradi. Papka esa — bu "kitob nomi -> kartochka raqami" ro'yxatini
            saqlovchi jild. Bir xil kartochkaga ikkita turli nom (masalan, ikki tilda) bilan
            murojaat qilish mumkin — bu xuddi hard link'ga o'xshaydi.</p>
          </div>

          <h3>Jurnal yuritish (Journaling)</h3>
          <p>Zamonaviy fayl tizimlari (ext4, NTFS) <strong>jurnal (journal)</strong> yuritadi —
          fayl tizimiga har qanday o'zgartirish kiritishdan oldin, bu o'zgarish alohida
          "jurnal" qismiga yoziladi. Agar tizim to'satdan o'chib qolsa (masalan, elektr
          uzilishi), OT qayta yoqilganda jurnalni tekshirib, yarim qolgan amallarni tugatadi
          yoki bekor qiladi — bu fayl tizimining buzilishining oldini oladi.</p>
        `,
        en: `
          <p>A disk or SSD physically stores only a sequence of raw bytes — it has no built-in
          notion of a "folder" or a "file." A <strong>file system</strong> is the OS layer that
          presents those raw bytes as structured, named files and folders. Without a file system,
          users would have to locate data by raw addresses like "500 bytes starting at offset
          1024."</p>

          <h3>Core responsibilities of a file system</h3>
          <ul>
            <li>Naming files and organizing them hierarchically (folders within folders).</li>
            <li>Tracking where a file physically lives (which disk blocks).</li>
            <li>Managing free and used disk space.</li>
            <li>Storing permissions (who can read, who can write) and metadata.</li>
            <li>Coordinating access when multiple processes touch the same file at once.</li>
          </ul>

          <h3>The inode concept</h3>
          <p>In many file systems (e.g., Linux's ext4), every file is linked to a metadata record
          called an <strong>inode (index node)</strong>. An inode doesn't hold the file's content
          itself — it holds information about the file:</p>
          <ul>
            <li>File size</li>
            <li>Owner and permissions</li>
            <li>Creation/modification timestamps</li>
            <li>Pointers to the disk blocks where the file's data actually lives</li>
          </ul>
          <p>Importantly — <strong>the file's name is not stored in the inode</strong>. The
          mapping between a file's name and its inode number lives in the <em>directory</em>
          instead. A directory is really just a special file storing "filename -> inode number"
          pairs.</p>
          <pre><code>Contents of directory "/home/user/documents":
  "report.txt"  -> inode 4521
  "image.png"   -> inode 7788
  "code.py"     -> inode 1029

Inode 4521:
  size: 2048 bytes
  owner: user
  permissions: rw-r--r--
  disk blocks: [88, 89, 140]</code></pre>
          <p>This structure is why a single file can have multiple names (called a <strong>hard
          link</strong>) — because several directory entries can point to the same inode.</p>

          <h3>Directory structure</h3>
          <p>File systems typically use a <strong>tree-shaped (hierarchical)</strong> structure: a
          root folder (e.g., <code>/</code> or <code>C:\\</code>) contains folders, which contain
          more folders and files. Every file is referenced by its <strong>full path</strong>, e.g.,
          <code>/home/user/documents/report.txt</code>.</p>

          <h3>Disk allocation methods</h3>
          <ul>
            <li><strong>Contiguous allocation</strong> — a file is stored in consecutive blocks;
            reading is fast, but fragmentation is a problem.</li>
            <li><strong>Linked allocation</strong> — each block stores a pointer to the next one;
            no fragmentation, but random access is slow.</li>
            <li><strong>Indexed allocation</strong> — like inodes, pointers to all blocks are
            gathered in one place (an index block) — most modern file systems rely on this
            approach.</li>
          </ul>

          <div class="callout">
            <strong>Analogy:</strong> Think of an inode as a library catalog card — it's not the
            book itself, but tells you "which shelf, which row" the book is on. A directory is the
            binder holding a list of "book title -> card number" entries. The same card can be
            referenced by two different titles (say, in two languages) — that's just like a hard
            link.</p>
          </div>

          <h3>Journaling</h3>
          <p>Modern file systems (ext4, NTFS) maintain a <strong>journal</strong> — before making
          any change to the file system, that change is first written to a separate "journal"
          area. If the system suddenly powers off (e.g., a power outage), the OS checks the
          journal on restart and either finishes or rolls back any half-completed operation — this
          prevents file system corruption.</p>
        `,
      },
      quiz: [
        {
          q: { uz: "Inode nimani saqlaydi?", en: "What does an inode store?" },
          options: [
            { uz: "Faqat fayl nomini", en: "Only the file's name" },
            { uz: "Fayl haqidagi metama'lumot: hajmi, egasi, ruxsatlar va disk bloklariga ko'rsatkichlar", en: "Metadata about the file: size, owner, permissions, and pointers to disk blocks" },
            { uz: "Faqat papka ierarxiyasini", en: "Only the folder hierarchy" },
            { uz: "Foydalanuvchi parolini", en: "The user's password" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Fayl nomi va inode o'rtasidagi bog'lanish qayerda saqlanadi?", en: "Where is the mapping between a file's name and its inode stored?" },
          options: [
            { uz: "Papka (directory) ichida", en: "Inside the directory" },
            { uz: "Inode ning o'zida", en: "Inside the inode itself" },
            { uz: "CPU registrlarida", en: "In CPU registers" },
            { uz: "RAM da vaqtincha", en: "Temporarily in RAM only" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Jurnal yuritish (journaling) fayl tizimiga qanday foyda beradi?", en: "What benefit does journaling provide a file system?" },
          options: [
            { uz: "Diskni tezlashtiradi, lekin xavfsizlikka ta'siri yo'q", en: "It speeds up the disk but has no effect on safety" },
            { uz: "To'satdan o'chib qolganda yarim qolgan amallarni tiklab, buzilishning oldini oladi", en: "It prevents corruption by recovering half-finished operations after a sudden shutdown" },
            { uz: "Fayllarni siqib, joy tejaydi", en: "It compresses files to save space" },
            { uz: "Foydalanuvchi parollarini shifrlaydi", en: "It encrypts user passwords" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "os-06-deadlock-and-synchronization",
      title: { uz: "Deadlock va sinxronizatsiya", en: "Deadlock and Synchronization" },
      content: {
        uz: `
          <p>Bir nechta jarayon yoki ip birgalikda umumiy resurslardan (xotira, fayl, printer va
          h.k.) foydalanganda, ular orasidagi harakatlarni to'g'ri muvofiqlashtirish talab
          etiladi. Bu muvofiqlashtirish yetarli bo'lmasa, ikkita jiddiy muammo yuzaga kelishi
          mumkin: <strong>poyga sharoiti (race condition)</strong> va <strong>o'lik qulf
          (deadlock)</strong>.</p>

          <h3>Poyga sharoiti va sinxronizatsiya zarurati</h3>
          <p>Agar ikkita ip bir umumiy o'zgaruvchini bir vaqtda o'zgartirsa, natija ularning
          bajarilish tartibiga bog'liq bo'lib qolishi mumkin — bu <strong>poyga sharoiti (race
          condition)</strong> deb ataladi. Bunday holatlarni oldini olish uchun kodning umumiy
          resursga tegadigan qismi — <strong>kritik seksiya (critical section)</strong> — bir
          vaqtning o'zida faqat bitta ip tomonidan bajarilishi ta'minlanishi kerak. Buning uchun
          <strong>mutex (o'zaro istisno qulfi)</strong> yoki <strong>semafor</strong> kabi
          sinxronizatsiya vositalari ishlatiladi: ip kritik seksiyaga kirishdan oldin qulfni oladi,
          ishni tugatgach qulfni qo'yib yuboradi, boshqa iplar esa shu vaqt ichida kutib turadi.</p>

          <h3>Deadlock nima?</h3>
          <p><strong>Deadlock (o'lik qulf)</strong> — bu ikki yoki undan ortiq jarayon bir-birining
          egallab turgan resursini kutib, hech biri oldinga siljiy olmaydigan holat. Har bir
          jarayon nimadir kutadi, lekin hech kim kutayotgan narsani hech qachon olmaydi —
          natijada tizim "muzlab qoladi".</p>

          <h3>Deadlock uchun zarur bo'lgan to'rtta shart</h3>
          <p>1971-yilda Edward Coffman tomonidan ta'riflangan bu shartlarning barchasi
          <em>bir vaqtda</em> bajarilishi deadlock yuzaga kelishi uchun zarur:</p>
          <ol>
            <li><strong>O'zaro istisno (Mutual exclusion)</strong> — resurs bir vaqtning o'zida
            faqat bitta jarayon tomonidan ishlatilishi mumkin.</li>
            <li><strong>Ushlab turish va kutish (Hold and wait)</strong> — jarayon kamida bitta
            resursni egallab turgan holda, boshqa resursni kutmoqda.</li>
            <li><strong>Uzib olib bo'lmaslik (No preemption)</strong> — resurs uni egallagan
            jarayondan majburan tortib olinmaydi, faqat o'zi ixtiyoriy ravishda qo'yib yuborganda
            bo'shaydi.</li>
            <li><strong>Aylana kutish (Circular wait)</strong> — jarayonlar zanjiri mavjud bo'lib,
            P1 P2 ning resursini kutadi, P2 P3 nikini, ... va oxirgi jarayon P1 nikini kutadi —
            aylana hosil bo'ladi.</li>
          </ol>

          <h3>Klassik misol: Ovqatlanayotgan faylasuflar (Dining Philosophers)</h3>
          <p>Beshta faylasuf davra shaklidagi stol atrofida o'tiribdi, har birining oldida bittadan
          taom bor, lekin ular orasida jami beshta vilka bor (har bir faylasuf o'ng va chap
          qo'shnisi bilan bitta vilkani baham ko'radi). Ovqatlanish uchun har bir faylasufga ikkita
          vilka kerak — chap va o'ng. Agar barcha faylasuflar bir vaqtda faqat chap tomondagi
          vilkani olsa va o'ng tomondagi vilka bo'shashini kuta boshlasa — hech kim hech qachon
          ovqatlana olmaydi, chunki har bir vilka allaqachon kimdir tomonidan band qilingan.</p>
          <pre><code>Faylasuf 1 -- vilka A -- Faylasuf 2 -- vilka B -- Faylasuf 3
    |                                                  |
  vilka E                                           vilka C
    |                                                  |
Faylasuf 5 ------------- vilka D ------------ Faylasuf 4

Agar HAR BIR faylasuf avval o'z chap vilkasini olsa:
F1 -> A ni oladi (band), F2 -> B ni oladi (band), ...
Endi hech kim o'ng vilkani ololmaydi -> DEADLOCK</code></pre>
          <p>Bu misol yuqoridagi to'rtta shartning barchasini aks ettiradi: vilka bir vaqtda
          bitta faylasuf tomonidan ishlatiladi (mutual exclusion), har bir faylasuf bitta
          vilkani ushlab, ikkinchisini kutadi (hold and wait), vilkani majburan tortib olib
          bo'lmaydi (no preemption), va aylana shaklida kutish hosil bo'ladi (circular wait).</p>

          <h3>Deadlockning oldini olish, undan qochish va uni aniqlash</h3>
          <ul>
            <li><strong>Oldini olish (prevention)</strong> — yuqoridagi to'rtta shartdan
            kamida bittasini butunlay yo'q qilish. Masalan, "aylana kutish"ni yo'q qilish uchun
            barcha resurslarga global tartib raqami berib, har bir jarayon resurslarni faqat shu
            tartib bo'yicha (masalan, avval kichik raqamli vilkani) so'rashini talab qilish mumkin
            — bu faylasuflar masalasini butunlay hal qiladi.</li>
            <li><strong>Qochish (avoidance)</strong> — Bankir algoritmi (Banker's Algorithm) kabi
            usullar, jarayon resurs so'raganda, agar bu tizimni "xavfsiz bo'lmagan holat"ga olib
            kelsa, so'rovni rad etadi.</li>
            <li><strong>Aniqlash va tiklash (detection & recovery)</strong> — tizim vaqti-vaqti
            bilan resurs taqsimoti grafigini tekshirib, aylana borligini aniqlaydi, aniqlansa
            biror jarayonni to'xtatib yoki uning resursini majburan tortib olib deadlock'ni
            buzadi.</li>
            <li><strong>E'tiborsiz qoldirish (ostrich algorithm)</strong> — ba'zi tizimlarda
            deadlock juda kam uchraydi, shuning uchun uni oldini olish xarajati foydadan
            qimmatga tushadi — bunday holda tizim shunchaki uni e'tiborsiz qoldiradi (masalan,
            ko'plab umumiy operatsion tizimlar shunday qiladi).</li>
          </ul>

          <div class="callout">
            <strong>Eslab qoling:</strong> Race condition va deadlock — ikki xil muammo.
            Race condition — natijaning tasodifiy tartibga bog'liq bo'lib qolishi (noto'g'ri
            natija xavfi), deadlock esa — tizimning butunlay to'xtab qolishi (ilgarilash
            yo'qligi). Ikkalasi ham to'g'ri sinxronizatsiya orqali boshqariladi, lekin yechimlari
            har xil.</p>
          </div>
        `,
        en: `
          <p>When multiple processes or threads share common resources (memory, a file, a printer,
          etc.), their actions must be properly coordinated. Without enough coordination, two
          serious problems can arise: a <strong>race condition</strong> and a <strong>deadlock</strong>.</p>

          <h3>Race conditions and the need for synchronization</h3>
          <p>If two threads modify a shared variable at the same time, the outcome can depend on
          the exact order in which their operations happen to interleave — this is called a
          <strong>race condition</strong>. To prevent this, the part of the code that touches a
          shared resource — the <strong>critical section</strong> — must be guaranteed to run in
          only one thread at a time. Synchronization tools like a <strong>mutex (mutual exclusion
          lock)</strong> or a <strong>semaphore</strong> are used for this: a thread acquires the
          lock before entering the critical section and releases it afterward, while other threads
          wait during that time.</p>

          <h3>What is a deadlock?</h3>
          <p>A <strong>deadlock</strong> is a state where two or more processes are each waiting
          for a resource held by another, and none of them can make progress. Every process is
          waiting for something, but nobody ever gets what they're waiting for — the system
          effectively "freezes."</p>

          <h3>The four necessary conditions for deadlock</h3>
          <p>Described by Edward Coffman in 1971, all four of these conditions must hold
          <em>simultaneously</em> for a deadlock to occur:</p>
          <ol>
            <li><strong>Mutual exclusion</strong> — a resource can be used by only one process at
            a time.</li>
            <li><strong>Hold and wait</strong> — a process is holding at least one resource while
            waiting to acquire another.</li>
            <li><strong>No preemption</strong> — a resource cannot be forcibly taken away from the
            process holding it; it's only released voluntarily.</li>
            <li><strong>Circular wait</strong> — a chain of processes exists where P1 waits for a
            resource held by P2, P2 waits for one held by P3, ..., and the last process waits for
            one held by P1 — forming a cycle.</li>
          </ol>

          <h3>A classic example: The Dining Philosophers</h3>
          <p>Five philosophers sit around a circular table, each with a plate of food in front of
          them, but there are only five forks shared between them (each philosopher shares one
          fork with their left neighbor and one with their right). To eat, each philosopher needs
          two forks — the left and right ones. If every philosopher picks up their left fork at
          the same time and then waits for their right fork to become free, nobody can ever eat,
          because every fork is already held by someone.</p>
          <pre><code>Philosopher 1 -- fork A -- Philosopher 2 -- fork B -- Philosopher 3
      |                                                     |
   fork E                                                fork C
      |                                                     |
Philosopher 5 ------------ fork D ------------- Philosopher 4

If EVERY philosopher grabs their left fork first:
P1 takes A (taken), P2 takes B (taken), ...
Now nobody can get a right-hand fork -> DEADLOCK</code></pre>
          <p>This example illustrates all four conditions: a fork is used by only one philosopher
          at a time (mutual exclusion), each philosopher holds one fork while waiting for another
          (hold and wait), a fork can't be forcibly taken away (no preemption), and a circular
          waiting chain forms (circular wait).</p>

          <h3>Preventing, avoiding, and detecting deadlock</h3>
          <ul>
            <li><strong>Prevention</strong> — completely eliminate at least one of the four
            conditions above. For instance, to break "circular wait," assign a global order number
            to all resources and require every process to request resources only in that order
            (e.g., always pick up the lower-numbered fork first) — this fully solves the dining
            philosophers problem.</li>
            <li><strong>Avoidance</strong> — techniques like the Banker's Algorithm reject a
            resource request if granting it would push the system into an "unsafe state."</li>
            <li><strong>Detection and recovery</strong> — the system periodically checks a resource
            allocation graph for cycles; if one is found, it breaks the deadlock by terminating a
            process or forcibly taking away one of its resources.</li>
            <li><strong>The "ostrich algorithm"</strong> — in some systems deadlocks are so rare
            that the cost of preventing them outweighs the benefit, so the system simply ignores
            the problem (this is what many general-purpose OSes actually do).</li>
          </ul>

          <div class="callout">
            <strong>Remember:</strong> Race conditions and deadlocks are different problems. A
            race condition means the outcome depends on unpredictable ordering (risk of wrong
            results); a deadlock means the system stops making progress at all (no results, ever).
            Both are managed through proper synchronization, but the fixes differ.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Deadlock yuzaga kelishi uchun necha shart bir vaqtda bajarilishi kerak?", en: "How many conditions must hold simultaneously for a deadlock to occur?" },
          options: [
            { uz: "Ikkita", en: "Two" },
            { uz: "Uchta", en: "Three" },
            { uz: "To'rtta", en: "Four" },
            { uz: "Beshta", en: "Five" },
          ],
          correct: 2,
        },
        {
          q: { uz: "Faylasuflar masalasida qaysi shart 'har bir faylasuf o'ng vilkani kutayotgani' bilan ifodalanadi?", en: "In the dining philosophers problem, which condition is illustrated by 'each philosopher waits for the right fork'?" },
          options: [
            { uz: "Mutual exclusion", en: "Mutual exclusion" },
            { uz: "Hold and wait", en: "Hold and wait" },
            { uz: "No preemption", en: "No preemption" },
            { uz: "Barchasi to'g'ri, chunki bu holat barcha to'rtta shartni birgalikda ifodalaydi", en: "All of them, since the scenario together illustrates all four conditions" },
          ],
          correct: 3,
        },
        {
          q: { uz: "Race condition va deadlock o'rtasidagi asosiy farq nima?", en: "What's the key difference between a race condition and a deadlock?" },
          options: [
            { uz: "Ular bir xil muammo", en: "They are the same problem" },
            { uz: "Race condition — noto'g'ri natija xavfi, deadlock — tizimning butunlay to'xtab qolishi", en: "A race condition risks a wrong result; a deadlock means the system stops making progress entirely" },
            { uz: "Deadlock faqat bitta ipli dasturlarda yuz beradi", en: "Deadlock only happens in single-threaded programs" },
            { uz: "Race condition faqat disklarda yuz beradi", en: "Race conditions only happen on disks" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Resurslarga global tartib raqami berish qaysi deadlock strategiyasiga misol bo'ladi?", en: "Assigning a global order to resources is an example of which deadlock strategy?" },
          options: [
            { uz: "Aniqlash (detection)", en: "Detection" },
            { uz: "Oldini olish (prevention)", en: "Prevention" },
            { uz: "E'tiborsiz qoldirish (ostrich algorithm)", en: "The ostrich algorithm" },
            { uz: "Tiklash (recovery)", en: "Recovery" },
          ],
          correct: 1,
        },
      ],
    },
  ],
});
