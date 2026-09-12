/* Module: Computer Networks / Kompyuter tarmoqlari */
window.CS_MODULES = window.CS_MODULES || [];
window.CS_MODULES.push({
  id: "networks",
  order: 8,
  icon: "🌐",
  title: { uz: "Kompyuter tarmoqlari", en: "Computer Networks" },
  description: {
    uz: "Qurilmalar internet orqali qanday muloqot qilishi — OSI/TCP-IP modellaridan tortib IP manzillash, TCP/UDP, HTTP(S), DNS va tarmoq xavfsizligi asoslarigacha.",
    en: "How devices communicate across the internet — from the OSI/TCP-IP layering models to IP addressing, TCP/UDP, HTTP(S), DNS, and the fundamentals of network security.",
  },
  lessons: [
    {
      id: "networks-01-osi-tcp-ip",
      title: { uz: "Tarmoq asoslari: OSI va TCP/IP modeli", en: "Networking Basics: The OSI and TCP/IP Models" },
      content: {
        uz: `
          <p>Kompyuter tarmog'i — bir-biri bilan ma'lumot almashish uchun ulangan qurilmalar
          (kompyuterlar, serverlar, marshrutizatorlar, telefonlar, aqlli uskunalar) to'plamidir.
          Internet esa — millionlab kichik tarmoqlarni bir-biriga bog'lovchi ulkan
          "tarmoqlar tarmog'i". Ikki qurilma orasida oddiy bir xabar yuborish, tashqi ko'rinishidan
          farqli o'laroq, aslida juda murakkab jarayon: signal fizik muhit (kabel, radio to'lqin)
          orqali o'tishi, to'g'ri qurilmaga yetib borishi, o'sha qurilmadagi to'g'ri dasturga
          yetkazilishi va oxirida tushunarli formatda "qayta yig'ilishi" kerak. Bu murakkablikni
          boshqarish uchun tarmoq muhandislari <strong>qatlamli (layered) modellar</strong>dan
          foydalanadi: har bir qatlam faqat o'z vazifasiga javobgar bo'lib, qo'shni qatlamlar bilan
          qat'iy belgilangan "interfeys" orqali ishlaydi, va bir qatlamning ichki ishlashi
          o'zgarsa ham, boshqa qatlamlarga ta'sir qilmaydi.</p>

          <h3>OSI modeli: 7 ta qatlam</h3>
          <p><strong>OSI (Open Systems Interconnection)</strong> modeli — 1980-yillarda Xalqaro
          Standartlashtirish Tashkiloti (ISO) tomonidan ishlab chiqilgan, tarmoq aloqasini
          tushuntirish uchun nazariy asos bo'lib xizmat qiladigan 7 qatlamli modeldir. U amalda
          to'liq holda kamdan-kam qo'llaniladi, lekin tushunchalarni tushuntirish va muammolarni
          diagnostika qilish uchun juda foydali "til" hisoblanadi:</p>
          <ol>
            <li><strong>7 — Amaliy qatlam (Application)</strong> — foydalanuvchi bevosita ko'radigan
            protokollar: HTTP, FTP, SMTP.</li>
            <li><strong>6 — Taqdimot qatlami (Presentation)</strong> — ma'lumotni shifrlash,
            siqish va formatlash (masalan, TLS shifrlash, JSON/XML kodlash).</li>
            <li><strong>5 — Seans qatlami (Session)</strong> — ikki tomon orasidagi "suhbat"ni
            ochish, boshqarish va yopish.</li>
            <li><strong>4 — Transport qatlami (Transport)</strong> — ma'lumotni bo'laklarga bo'lib
            yetkazish, TCP va UDP shu yerda ishlaydi.</li>
            <li><strong>3 — Tarmoq qatlami (Network)</strong> — paketlarni bir tarmoqdan boshqasiga
            marshrutlash; IP protokoli shu qatlamda ishlaydi.</li>
            <li><strong>2 — Kanal qatlami (Data Link)</strong> — bitta jismoniy segment ichida
            ramkalarni (frame) uzatish; Ethernet, Wi-Fi (MAC manzillar) shu yerda.</li>
            <li><strong>1 — Jismoniy qatlam (Physical)</strong> — bitlarni elektr signal, yorug'lik
            impulsi yoki radio to'lqin sifatida jismonan uzatish.</li>
          </ol>

          <h3>TCP/IP modeli: amaliyotda ishlatiladigan 4 qatlam</h3>
          <p>Zamonaviy internet aslida <strong>TCP/IP modeli</strong>ga asoslanadi — bu OSI dan
          soddaroq, amaliy modeldir. U qatlamlarni quyidagicha guruhlaydi:</p>
          <ol>
            <li><strong>Amaliy qatlam</strong> — OSI ning 5, 6, 7-qatlamlarini birlashtiradi (HTTP,
            DNS, SMTP kabi protokollar).</li>
            <li><strong>Transport qatlam</strong> — OSI ning 4-qatlamiga mos keladi (TCP, UDP).</li>
            <li><strong>Internet qatlami</strong> — OSI ning 3-qatlamiga mos keladi (IP, marshrutlash).</li>
            <li><strong>Tarmoq kirish qatlami</strong> — OSI ning 1 va 2-qatlamlarini birlashtiradi
            (Ethernet, Wi-Fi, jismoniy uzatish).</li>
          </ol>

          <table>
            <tr><th>OSI qatlami</th><th>TCP/IP qatlami</th><th>Misol protokol/texnologiya</th></tr>
            <tr><td>7. Amaliy</td><td rowspan="3">Amaliy</td><td>HTTP, DNS, SMTP</td></tr>
            <tr><td>6. Taqdimot</td><td>TLS, JPEG, JSON</td></tr>
            <tr><td>5. Seans</td><td>Sessiya boshqaruvi</td></tr>
            <tr><td>4. Transport</td><td>Transport</td><td>TCP, UDP</td></tr>
            <tr><td>3. Tarmoq</td><td>Internet</td><td>IP, ICMP, marshrutizatorlar</td></tr>
            <tr><td>2. Kanal</td><td rowspan="2">Tarmoq kirish</td><td>Ethernet, Wi-Fi, MAC manzil</td></tr>
            <tr><td>1. Jismoniy</td><td>Kabel, optik tola, radio signal</td></tr>
          </table>

          <h3>Analogiya: xat yuborish tizimi</h3>
          <p>Qatlamli modelni tushunish uchun oddiy xat yuborishni tasavvur qiling. Siz xatni
          yozasiz (amaliy qatlam), uni konvertga solasiz va manzil yozasiz (transport/tarmoq
          qatlamlari — "kimga" va "qayerga" ma'lumoti), pochta bo'limi uni saralab, mos yo'lga
          yuboradi (marshrutlash), oxirida esa xat haqiqiy transport (yuk mashinasi, samolyot)
          orqali jismonan tashiladi (jismoniy qatlam). Har bir bosqichdagi ishchi faqat o'z
          vazifasini biladi — konvertni yozgan odam yuk mashinasi haydovchisi ishini bilishi
          shart emas.</p>

          <div class="callout">
            <strong>Muhim:</strong> Ma'lumot yuboruvchi tomonda yuqoridan pastga (7→1),
            qabul qiluvchi tomonda esa pastdan yuqoriga (1→7) qatlamlar orqali o'tadi. Har bir
            qatlam o'ziga xos "sarlavha" (header) qo'shadi — bu jarayon <strong>inkapsulyatsiya
            (encapsulation)</strong> deb ataladi.</p>
          </div>
        `,
        en: `
          <p>A computer network is a set of devices — computers, servers, routers, phones, smart
          devices — connected so they can exchange data. The internet is simply an enormous
          "network of networks" that links millions of smaller networks together. Sending even a
          simple message between two devices is, despite appearing effortless, actually a
          complicated process: a signal has to travel through a physical medium (cable, radio
          wave), reach the correct device, be delivered to the correct program on that device, and
          finally be reassembled into something meaningful. To manage this complexity, network
          engineers rely on <strong>layered models</strong>: each layer is responsible for exactly
          one job and communicates with neighboring layers through a strictly defined interface, so
          that changes inside one layer don't ripple into the others.</p>

          <h3>The OSI model: 7 layers</h3>
          <p>The <strong>OSI (Open Systems Interconnection)</strong> model, developed by the
          International Organization for Standardization (ISO) in the 1980s, is a 7-layer
          theoretical framework for describing network communication. It is rarely implemented in
          its complete form in practice, but it remains an extremely useful vocabulary for
          explaining concepts and diagnosing problems:</p>
          <ol>
            <li><strong>7 — Application</strong> — protocols users directly interact with: HTTP,
            FTP, SMTP.</li>
            <li><strong>6 — Presentation</strong> — encrypting, compressing, and formatting data
            (e.g., TLS encryption, JSON/XML encoding).</li>
            <li><strong>5 — Session</strong> — opening, managing, and closing a "conversation"
            between two parties.</li>
            <li><strong>4 — Transport</strong> — breaking data into chunks and delivering them;
            TCP and UDP live here.</li>
            <li><strong>3 — Network</strong> — routing packets from one network to another; the
            IP protocol operates at this layer.</li>
            <li><strong>2 — Data Link</strong> — delivering frames within a single physical
            segment; Ethernet and Wi-Fi (MAC addresses) live here.</li>
            <li><strong>1 — Physical</strong> — physically transmitting bits as electrical
            signals, light pulses, or radio waves.</li>
          </ol>

          <h3>The TCP/IP model: the 4 layers actually used in practice</h3>
          <p>The modern internet is really built on the <strong>TCP/IP model</strong> — a simpler,
          more practical model than OSI. It groups the layers as follows:</p>
          <ol>
            <li><strong>Application layer</strong> — combines OSI's layers 5, 6, and 7 (protocols
            like HTTP, DNS, SMTP).</li>
            <li><strong>Transport layer</strong> — corresponds to OSI layer 4 (TCP, UDP).</li>
            <li><strong>Internet layer</strong> — corresponds to OSI layer 3 (IP, routing).</li>
            <li><strong>Network access layer</strong> — combines OSI's layers 1 and 2 (Ethernet,
            Wi-Fi, physical transmission).</li>
          </ol>

          <table>
            <tr><th>OSI layer</th><th>TCP/IP layer</th><th>Example protocol/technology</th></tr>
            <tr><td>7. Application</td><td rowspan="3">Application</td><td>HTTP, DNS, SMTP</td></tr>
            <tr><td>6. Presentation</td><td>TLS, JPEG, JSON</td></tr>
            <tr><td>5. Session</td><td>Session management</td></tr>
            <tr><td>4. Transport</td><td>Transport</td><td>TCP, UDP</td></tr>
            <tr><td>3. Network</td><td>Internet</td><td>IP, ICMP, routers</td></tr>
            <tr><td>2. Data Link</td><td rowspan="2">Network access</td><td>Ethernet, Wi-Fi, MAC address</td></tr>
            <tr><td>1. Physical</td><td>Cable, fiber optics, radio signal</td></tr>
          </table>

          <h3>Analogy: the postal system</h3>
          <p>To picture the layered model, imagine mailing a letter. You write the letter
          (application layer), put it in an envelope and write the address (transport/network
          layers — "who" and "where"), the post office sorts it and routes it along the correct
          path (routing), and finally the letter is physically carried by a truck or plane
          (physical layer). Each worker at each stage only knows their own job — the person who
          wrote the envelope address doesn't need to know how the truck driver does theirs.</p>

          <div class="callout">
            <strong>Key point:</strong> On the sending side, data flows top to bottom (7→1); on
            the receiving side, it flows bottom to top (1→7). Each layer adds its own "header" of
            metadata as it goes — this process is called <strong>encapsulation</strong>.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "OSI modelida nechta qatlam bor?", en: "How many layers does the OSI model have?" },
          options: [ { uz: "4", en: "4" }, { uz: "5", en: "5" }, { uz: "7", en: "7" }, { uz: "9", en: "9" } ],
          correct: 2,
        },
        {
          q: { uz: "TCP va UDP qaysi qatlamda ishlaydi?", en: "At which layer do TCP and UDP operate?" },
          options: [
            { uz: "Amaliy qatlam", en: "Application layer" },
            { uz: "Transport qatlami", en: "Transport layer" },
            { uz: "Jismoniy qatlam", en: "Physical layer" },
            { uz: "Kanal qatlami", en: "Data Link layer" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Har bir qatlam ma'lumotga o'z sarlavhasini qo'shishi qanday jarayon deb ataladi?", en: "What is the process called where each layer adds its own header to the data?" },
          options: [
            { uz: "Marshrutlash (routing)", en: "Routing" },
            { uz: "Inkapsulyatsiya (encapsulation)", en: "Encapsulation" },
            { uz: "Shifrlash (encryption)", en: "Encryption" },
            { uz: "Subnetting", en: "Subnetting" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "networks-02-ip-addressing-subnetting",
      title: { uz: "IP manzillar va subnetting", en: "IP Addressing and Subnetting" },
      content: {
        uz: `
          <p>Tarmoqdagi har bir qurilma bir-biridan ajratib olinishi uchun noyob "manzil"ga ega
          bo'lishi kerak — xuddi har bir uy o'z pochta manzili bo'lgani kabi. Bu vazifani
          <strong>IP (Internet Protocol)</strong> manzillari bajaradi. Bugungi kunda eng ko'p
          ishlatiladigan versiya — <strong>IPv4</strong> bo'lib, u 32 bitli sondan iborat va
          odatda o'qish qulayligi uchun 4 ta o'nlik son ko'rinishida, nuqta bilan ajratib
          yoziladi: masalan, <code>192.168.1.10</code>. Har bir son (oktet) 0 dan 255 gacha
          qiymat oladi, chunki u 8 bitdan iborat (2⁸ = 256 ta holat).</p>

          <h3>Tarmoq va host qismi</h3>
          <p>Har bir IP manzil ikki qismga bo'linadi: <strong>tarmoq qismi</strong> (qaysi
          tarmoqqa tegishli ekanligini bildiradi) va <strong>host qismi</strong> (o'sha tarmoq
          ichidagi aniq qurilmani bildiradi). Qaysi bitlar tarmoqqa, qaysilari hostga tegishli
          ekanligini <strong>subnet mask</strong> yoki <strong>CIDR notatsiyasi</strong>
          (masalan, <code>/24</code>) ko'rsatadi. <code>/24</code> degani — birinchi 24 bit
          tarmoq qismi, qolgan 8 bit host qismi degani.</p>

          <h3>Klasslar haqida tarixiy ma'lumot</h3>
          <p>Ilgari IP manzillar "klass"larga bo'lingan edi (A, B, C klasslari) — bu klassik
          (classful) tizim edi:</p>
          <table>
            <tr><th>Klass</th><th>Birinchi oktet oralig'i</th><th>Standart mask</th><th>Qo'llanilishi</th></tr>
            <tr><td>A</td><td>1–126</td><td>/8</td><td>Juda katta tarmoqlar</td></tr>
            <tr><td>B</td><td>128–191</td><td>/16</td><td>O'rta hajmli tarmoqlar</td></tr>
            <tr><td>C</td><td>192–223</td><td>/24</td><td>Kichik tarmoqlar (uy/ofis)</td></tr>
          </table>
          <p>Bugungi kunda bu qattiq klasslar o'rniga moslashuvchan <strong>CIDR (Classless
          Inter-Domain Routing)</strong> tizimi ishlatiladi — bu tizim tarmoq hajmini istalgan
          o'lchamda belgilash imkonini beradi.</p>

          <h3>Subnetting: bitta tarmoqni bo'laklarga bo'lish</h3>
          <p>Faraz qilaylik, kompaniyada <code>192.168.1.0/24</code> tarmog'i bor — bu 256 ta
          manzil (2⁸) beradi, ulardan 254 tasi hostlar uchun ishlatilishi mumkin (bittasi tarmoq
          manzili, bittasi broadcast manzili uchun ajratiladi). Endi shu tarmoqni 4 ta kichik
          bo'limga (masalan, 4 ta bo'lim uchun) bo'lishni xohlaymiz. Buning uchun tarmoq qismiga
          2 ta qo'shimcha bit qo'shamiz (2² = 4 bo'lim), ya'ni <code>/24</code> dan <code>/26</code>
          ga o'tamiz:</p>
          <pre><code>192.168.1.0/24  ->  4 ta /26 subnetga bo'linadi:

Subnet 1: 192.168.1.0/26    (192.168.1.0   - 192.168.1.63)
Subnet 2: 192.168.1.64/26   (192.168.1.64  - 192.168.1.127)
Subnet 3: 192.168.1.128/26  (192.168.1.128 - 192.168.1.191)
Subnet 4: 192.168.1.192/26  (192.168.1.192 - 192.168.1.255)

Har bir /26 subnetda: 64 ta manzil, 62 tasi host uchun
(birinchisi tarmoq manzili, oxirgisi broadcast manzili)</code></pre>
          <p>Bu — <strong>subnetting</strong> deb ataladi: bitta katta tarmoqni kichikroq, mustaqil
          boshqariladigan segmentlarga bo'lish jarayoni. Bu tarmoq trafigini kamaytirishga,
          xavfsizlikni oshirishga (masalan, buxgalteriya bo'limi tarmog'ini IT bo'limidan
          ajratish) va manzillarni tejashga yordam beradi.</p>

          <h3>Ommaviy va xususiy manzillar</h3>
          <p>Ba'zi IP diapazonlari faqat lokal tarmoqlar uchun ajratilgan va internetga
          to'g'ridan-to'g'ri chiqmaydi — bular <strong>xususiy (private) manzillar</strong> deb
          ataladi: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>.
          Uy routeringiz sizga shu diapazondan manzil beradi, keyin esa <strong>NAT (Network
          Address Translation)</strong> orqali bir nechta uy qurilmalari bitta ommaviy IP orqali
          internetga chiqadi.</p>

          <div class="callout">
            <strong>IPv6 haqida:</strong> IPv4 manzillari (taxminan 4.3 milliard) tugab
            qolayotgani sababli, 128 bitli <strong>IPv6</strong> ishlab chiqildi — u shunchalik
            katta manzil fondiga egaki, amalda hech qachon tugamaydi. IPv6 manzillar
            <code>2001:0db8:85a3::8a2e:0370:7334</code> kabi o'n oltilik ko'rinishda yoziladi.</p>
          </div>
        `,
        en: `
          <p>Every device on a network needs a unique "address" so it can be told apart from
          others — just like every house needs a postal address. This job is done by
          <strong>IP (Internet Protocol)</strong> addresses. The most widely used version today is
          <strong>IPv4</strong>, a 32-bit number usually written as four decimal numbers separated
          by dots for readability, e.g. <code>192.168.1.10</code>. Each number (octet) ranges from
          0 to 255, since it represents 8 bits (2⁸ = 256 possible values).</p>

          <h3>Network portion and host portion</h3>
          <p>Every IP address is split into two parts: the <strong>network portion</strong>
          (identifies which network it belongs to) and the <strong>host portion</strong>
          (identifies the specific device within that network). Which bits belong to which part
          is indicated by a <strong>subnet mask</strong> or <strong>CIDR notation</strong> (e.g.
          <code>/24</code>). <code>/24</code> means the first 24 bits are the network portion and
          the remaining 8 bits are the host portion.</p>

          <h3>A historical note on classes</h3>
          <p>IP addresses used to be divided into "classes" (A, B, C) — the classful system:</p>
          <table>
            <tr><th>Class</th><th>First octet range</th><th>Default mask</th><th>Typical use</th></tr>
            <tr><td>A</td><td>1–126</td><td>/8</td><td>Very large networks</td></tr>
            <tr><td>B</td><td>128–191</td><td>/16</td><td>Medium-sized networks</td></tr>
            <tr><td>C</td><td>192–223</td><td>/24</td><td>Small networks (home/office)</td></tr>
          </table>
          <p>Today, this rigid class system has been replaced by the flexible <strong>CIDR
          (Classless Inter-Domain Routing)</strong> system, which lets network size be defined at
          any granularity.</p>

          <h3>Subnetting: splitting one network into pieces</h3>
          <p>Suppose a company has the network <code>192.168.1.0/24</code> — that gives 256
          addresses (2⁸), of which 254 are usable for hosts (one address is reserved for the
          network itself, one for broadcast). Now suppose we want to split this into 4 smaller
          segments (say, for 4 departments). We do this by borrowing 2 extra bits for the network
          portion (2² = 4 segments), moving from <code>/24</code> to <code>/26</code>:</p>
          <pre><code>192.168.1.0/24  ->  split into 4 subnets of /26:

Subnet 1: 192.168.1.0/26    (192.168.1.0   - 192.168.1.63)
Subnet 2: 192.168.1.64/26   (192.168.1.64  - 192.168.1.127)
Subnet 3: 192.168.1.128/26  (192.168.1.128 - 192.168.1.191)
Subnet 4: 192.168.1.192/26  (192.168.1.192 - 192.168.1.255)

Each /26 subnet: 64 addresses, 62 usable for hosts
(one is the network address, one is the broadcast address)</code></pre>
          <p>This process — called <strong>subnetting</strong> — splits one large network into
          smaller, independently manageable segments. It helps reduce network traffic, improve
          security (e.g., keeping the accounting department's network separate from IT), and
          conserve addresses.</p>

          <h3>Public vs. private addresses</h3>
          <p>Certain IP ranges are reserved for local networks only and never appear directly on
          the internet — these are called <strong>private addresses</strong>: <code>10.0.0.0/8</code>,
          <code>172.16.0.0/12</code>, and <code>192.168.0.0/16</code>. Your home router assigns
          you an address from this range, and then <strong>NAT (Network Address Translation)</strong>
          lets many home devices share a single public IP to reach the internet.</p>

          <div class="callout">
            <strong>On IPv6:</strong> Because IPv4 addresses (roughly 4.3 billion) are running
            out, the 128-bit <strong>IPv6</strong> standard was developed — its address space is
            so vast it will effectively never run out. IPv6 addresses are written in hexadecimal,
            like <code>2001:0db8:85a3::8a2e:0370:7334</code>.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "IPv4 manzili nechta bitdan iborat?", en: "How many bits does an IPv4 address consist of?" },
          options: [ { uz: "16", en: "16" }, { uz: "32", en: "32" }, { uz: "64", en: "64" }, { uz: "128", en: "128" } ],
          correct: 1,
        },
        {
          q: { uz: "192.168.1.0/24 tarmog'ini 4 ta teng subnetga bo'lish uchun mask qanday o'zgaradi?", en: "To split 192.168.1.0/24 into 4 equal subnets, how does the mask change?" },
          options: [
            { uz: "/24 dan /22 ga", en: "From /24 to /22" },
            { uz: "/24 dan /26 ga", en: "From /24 to /26" },
            { uz: "/24 dan /30 ga", en: "From /24 to /30" },
            { uz: "O'zgarmaydi", en: "It stays the same" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Quyidagilardan qaysi biri xususiy (private) IP diapazoni?", en: "Which of the following is a private IP address range?" },
          options: [
            { uz: "8.8.8.0/24", en: "8.8.8.0/24" },
            { uz: "192.168.0.0/16", en: "192.168.0.0/16" },
            { uz: "142.250.0.0/16", en: "142.250.0.0/16" },
            { uz: "93.184.0.0/16", en: "93.184.0.0/16" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "networks-03-tcp-udp",
      title: { uz: "TCP va UDP protokollari", en: "The TCP and UDP Protocols" },
      content: {
        uz: `
          <p>IP protokoli paketlarni bir tarmoqdan boshqasiga yetkazishga javobgar, lekin u
          paketlar to'g'ri tartibda yetib borishini yoki umuman yetib borishini kafolatlamaydi.
          Bu vazifani <strong>transport qatlami</strong> bajaradi, va bu yerda ikkita asosiy
          protokol ishlaydi: <strong>TCP (Transmission Control Protocol)</strong> va
          <strong>UDP (User Datagram Protocol)</strong>. Ikkalasi ham <strong>portlar</strong>
          yordamida bitta qurilmadagi qaysi dastur (masalan, brauzer yoki o'yin) ma'lumotni
          qabul qilishi kerakligini aniqlaydi (masalan, veb-server odatda 80/443-portda tinglaydi).</p>

          <h3>TCP: ishonchli, ammo sekinroq</h3>
          <p>TCP — <strong>ulanishga asoslangan (connection-oriented)</strong> protokol: ma'lumot
          yuborishdan oldin ikki tomon "aloqa o'rnatadi". Bu <strong>uch bosqichli qo'l
          siqishuv (three-way handshake)</strong> orqali amalga oshiriladi:</p>
          <pre><code>Klient                          Server
  |------ SYN --------------------->|   "Ulanish o'rnatmoqchiman"
  |<----- SYN-ACK -------------------|   "Roziman, men ham tayyorman"
  |------ ACK --------------------->|   "Tasdiqlayman, boshlaymiz"
  |                                  |
  |<===== ma'lumot almashinuvi =====>|</code></pre>
          <p>Ulanish o'rnatilgach, TCP quyidagi kafolatlarni beradi:</p>
          <ul>
            <li><strong>Yetkazib berish kafolati</strong> — har bir yuborilgan paket uchun
            tasdiqlash (ACK) kutiladi; agar paket yo'qolsa, u qayta yuboriladi.</li>
            <li><strong>Tartib saqlash</strong> — paketlar noto'g'ri tartibda kelsa ham, TCP
            ularni to'g'ri tartibda qayta yig'adi.</li>
            <li><strong>Oqim boshqaruvi (flow control)</strong> — qabul qiluvchi tomon "meni
            ma'lumot bilan bosib qo'yma" deb signal bera oladi.</li>
            <li><strong>Tirbandlikni boshqarish (congestion control)</strong> — tarmoq
            band bo'lganda yuborish tezligi avtomatik pasaytiriladi.</li>
          </ul>
          <p>Bu kafolatlar narxi bor: qo'shimcha sarlavhalar, qo'shimcha "aylanish vaqti"
          (round-trip time) va murakkabroq amalga oshirish tufayli TCP UDP ga qaraganda sekinroq.</p>

          <h3>UDP: tez, ammo kafolatsiz</h3>
          <p>UDP — <strong>ulanishsiz (connectionless)</strong> protokol: hech qanday qo'l
          siqishuv bo'lmaydi, ma'lumot shunchaki yuboriladi, va uning yetib borish-bormasligi
          nazorat qilinmaydi. Bu TCP ga nisbatan ancha soddaroq va tezroq, chunki ortiqcha
          "hisob-kitob" yo'q. UDP paketni yo'qotilsa, uni qayta yubormaydi va tartibini ham
          tekshirmaydi — bu vazifalar (kerak bo'lsa) ilova darajasida hal qilinadi.</p>

          <h3>TCP va UDP taqqoslanishi</h3>
          <table>
            <tr><th>Xususiyat</th><th>TCP</th><th>UDP</th></tr>
            <tr><td>Ulanish</td><td>Ulanishga asoslangan (handshake)</td><td>Ulanishsiz</td></tr>
            <tr><td>Ishonchlilik</td><td>Kafolatlangan yetkazib berish</td><td>Kafolat yo'q</td></tr>
            <tr><td>Tartib</td><td>Saqlanadi</td><td>Saqlanmaydi</td></tr>
            <tr><td>Tezlik</td><td>Sekinroq (qo'shimcha yuk)</td><td>Tezroq (kam yuk)</td></tr>
            <tr><td>Tipik qo'llanilishi</td><td>Veb-saytlar, elektron pochta, fayl uzatish</td><td>Video striming, VoIP, o'yinlar, DNS</td></tr>
          </table>

          <div class="callout">
            <strong>Qachon qaysi birini tanlash kerak?</strong> Agar har bir bayt muhim bo'lsa
            (masalan, bank tranzaksiyasi, fayl yuklab olish) — TCP. Agar tezlik va real vaqt
            muhimroq bo'lib, bir nechta yo'qolgan paket muammo tug'dirmasa (video qo'ng'iroq,
            jonli striming) — UDP. Qiziqarli fakt: DNS so'rovlari odatda UDP orqali yuboriladi,
            chunki so'rov juda kichik va tez javob talab qilinadi.</p>
          </div>
        `,
        en: `
          <p>The IP protocol is responsible for getting packets from one network to another, but
          it makes no guarantee that packets arrive in order, or arrive at all. That job belongs
          to the <strong>transport layer</strong>, where two main protocols operate:
          <strong>TCP (Transmission Control Protocol)</strong> and <strong>UDP (User Datagram
          Protocol)</strong>. Both use <strong>ports</strong> to identify which program on a given
          device should receive the data (e.g., a web server typically listens on port 80/443).</p>

          <h3>TCP: reliable, but slower</h3>
          <p>TCP is a <strong>connection-oriented</strong> protocol: before any data is sent, the
          two sides establish a connection. This happens through the
          <strong>three-way handshake</strong>:</p>
          <pre><code>Client                          Server
  |------ SYN --------------------->|   "I want to connect"
  |<----- SYN-ACK -------------------|   "Agreed, I'm ready too"
  |------ ACK --------------------->|   "Confirmed, let's begin"
  |                                  |
  |<===== data exchange =====>       |</code></pre>
          <p>Once the connection is established, TCP provides several guarantees:</p>
          <ul>
            <li><strong>Delivery guarantee</strong> — an acknowledgment (ACK) is expected for
            every packet sent; if a packet is lost, it gets retransmitted.</li>
            <li><strong>Ordering</strong> — even if packets arrive out of order, TCP
            reassembles them in the correct sequence.</li>
            <li><strong>Flow control</strong> — the receiver can signal "don't overwhelm me
            with data."</li>
            <li><strong>Congestion control</strong> — the sending rate is automatically reduced
            when the network is congested.</li>
          </ul>
          <p>These guarantees come at a cost: extra headers, extra round-trip time, and a more
          complex implementation make TCP slower than UDP.</p>

          <h3>UDP: fast, but no guarantees</h3>
          <p>UDP is a <strong>connectionless</strong> protocol: there's no handshake, data is
          simply sent, and whether it arrives is not tracked. This makes UDP much simpler and
          faster than TCP, since there's no extra bookkeeping. If a UDP packet is lost, it is
          not retransmitted, and ordering is not checked either — those concerns (if needed) are
          handled by the application itself.</p>

          <h3>TCP vs. UDP comparison</h3>
          <table>
            <tr><th>Feature</th><th>TCP</th><th>UDP</th></tr>
            <tr><td>Connection</td><td>Connection-oriented (handshake)</td><td>Connectionless</td></tr>
            <tr><td>Reliability</td><td>Guaranteed delivery</td><td>No guarantee</td></tr>
            <tr><td>Ordering</td><td>Preserved</td><td>Not preserved</td></tr>
            <tr><td>Speed</td><td>Slower (extra overhead)</td><td>Faster (less overhead)</td></tr>
            <tr><td>Typical use</td><td>Websites, email, file transfer</td><td>Video streaming, VoIP, gaming, DNS</td></tr>
          </table>

          <div class="callout">
            <strong>When to choose which?</strong> If every byte matters (a bank transaction, a
            file download) — use TCP. If speed and real-time delivery matter more, and a few
            lost packets aren't a problem (a video call, live streaming) — use UDP. Interesting
            fact: DNS queries are usually sent over UDP, because the request is tiny and a fast
            response is what matters most.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "TCP ulanishini o'rnatishda ishlatiladigan protsess qanday nomlanadi?", en: "What is the process of establishing a TCP connection called?" },
          options: [
            { uz: "Ikki bosqichli tasdiqlash", en: "Two-step verification" },
            { uz: "Uch bosqichli qo'l siqishuv (three-way handshake)", en: "Three-way handshake" },
            { uz: "DNS resolution", en: "DNS resolution" },
            { uz: "Subnetting", en: "Subnetting" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Video striming va onlayn o'yinlar uchun odatda qaysi protokol qulayroq?", en: "Which protocol is typically better suited for video streaming and online gaming?" },
          options: [ { uz: "TCP", en: "TCP" }, { uz: "UDP", en: "UDP" }, { uz: "HTTP", en: "HTTP" }, { uz: "DNS", en: "DNS" } ],
          correct: 1,
        },
        {
          q: { uz: "TCP ning UDP dan asosiy afzalligi nima?", en: "What is TCP's main advantage over UDP?" },
          options: [
            { uz: "TCP har doim tezroq ishlaydi", en: "TCP is always faster" },
            { uz: "TCP yetkazib berish, tartib va oqimni kafolatlaydi", en: "TCP guarantees delivery, ordering, and flow control" },
            { uz: "TCP hech qanday sarlavha ishlatmaydi", en: "TCP uses no headers at all" },
            { uz: "TCP faqat video uchun mo'ljallangan", en: "TCP is designed only for video" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "networks-04-http-https",
      title: { uz: "HTTP/HTTPS: veb qanday ishlaydi", en: "HTTP/HTTPS: How the Web Works" },
      content: {
        uz: `
          <p>Brauzeringizga sayt manzilini kiritganingizda, sahna ortida
          <strong>HTTP (HyperText Transfer Protocol)</strong> protokoli ishga tushadi. HTTP —
          klient (brauzer) va server o'rtasidagi <strong>so'rov-javob (request-response)</strong>
          modeliga asoslangan amaliy qatlam protokoli. Muhim xususiyati — HTTP
          <strong>holatsiz (stateless)</strong>: har bir so'rov mustaqil bo'lib, server oldingi
          so'rovlarni "eslab qolmaydi" (agar cookie yoki sessiya kabi qo'shimcha mexanizmlar
          ishlatilmasa).</p>

          <h3>HTTP so'rovining tuzilishi</h3>
          <p>Har bir HTTP so'rovi uch qismdan iborat: <strong>metod</strong> (qanday amal
          bajarilishi kerakligi), <strong>sarlavhalar (headers)</strong> (qo'shimcha ma'lumot) va
          ixtiyoriy <strong>tana (body)</strong> (yuboriladigan ma'lumot). Eng ko'p ishlatiladigan
          metodlar: <code>GET</code> (ma'lumot olish), <code>POST</code> (yangi ma'lumot yuborish),
          <code>PUT</code>/<code>PATCH</code> (mavjudini yangilash), <code>DELETE</code> (o'chirish).</p>
          <pre><code>GET /users/42 HTTP/1.1
Host: example.com
User-Agent: Mozilla/5.0
Accept: application/json
Authorization: Bearer eyJhbGciOi...

(GET so'rovida odatda tana bo'lmaydi)</code></pre>

          <h3>HTTP javobining tuzilishi</h3>
          <p>Server so'rovga javob berayotganda, u <strong>status kod</strong>, sarlavhalar va
          tana (odatda so'ralgan ma'lumot, masalan HTML yoki JSON) qaytaradi:</p>
          <pre><code>HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 58

{"id": 42, "name": "Aziza", "role": "developer"}</code></pre>

          <h3>Status kodlar</h3>
          <table>
            <tr><th>Kod</th><th>Toifa</th><th>Ma'nosi</th></tr>
            <tr><td>200</td><td>2xx — Muvaffaqiyatli</td><td>So'rov muvaffaqiyatli bajarildi</td></tr>
            <tr><td>301</td><td>3xx — Yo'naltirish</td><td>Resurs boshqa manzilga ko'chirilgan</td></tr>
            <tr><td>400</td><td>4xx — Klient xatosi</td><td>Noto'g'ri so'rov (masalan, noto'g'ri format)</td></tr>
            <tr><td>401</td><td>4xx — Klient xatosi</td><td>Autentifikatsiya talab qilinadi</td></tr>
            <tr><td>404</td><td>4xx — Klient xatosi</td><td>Resurs topilmadi</td></tr>
            <tr><td>500</td><td>5xx — Server xatosi</td><td>Serverda kutilmagan xatolik yuz berdi</td></tr>
          </table>

          <h3>HTTPS va TLS: xavfsiz aloqa</h3>
          <p>Oddiy HTTP ma'lumotni <strong>ochiq matn (plaintext)</strong> holida yuboradi — bu
          degani, agar kimdir tarmoq trafigini kuzatib tursa (masalan, umumiy Wi-Fi tarmog'ida),
          u parollar va shaxsiy ma'lumotlarni o'qiy oladi. <strong>HTTPS</strong> — bu HTTP ustiga
          <strong>TLS (Transport Layer Security)</strong> qatlamini qo'shgan xavfsiz versiya.
          TLS quyidagilarni ta'minlaydi:</p>
          <ul>
            <li><strong>Shifrlash (encryption)</strong> — trafik yo'lda o'qib bo'lmaydigan holga
            keltiriladi.</li>
            <li><strong>Yaxlitlik (integrity)</strong> — ma'lumot yo'lda o'zgartirilmaganligini
            kafolatlaydi.</li>
            <li><strong>Autentifikatsiya</strong> — server sertifikatlar orqali "haqiqatan ham u
            aytgan sayt ekanligini" isbotlaydi (masalan, ishonchli sertifikat organi — Certificate
            Authority — tomonidan tasdiqlangan raqamli sertifikat orqali).</li>
          </ul>
          <p>TLS handshake vaqtida klient va server umumiy shifrlash kalitini "ochiq kalit
          kriptografiyasi" yordamida xavfsiz tarzda kelishib oladilar, keyin esa butun seans shu
          kalit bilan shifrlanadi.</p>

          <div class="callout">
            <strong>Eslatma:</strong> Brauzeringizdagi qulf belgisi shunchaki "ulanish
            shifrlangan" degani — u saytning halol yoki xavfsiz ekanligini kafolatlamaydi. Hatto
            firibgar saytlar ham HTTPS ishlatishi mumkin.</p>
          </div>
        `,
        en: `
          <p>When you type a website address into your browser, the
          <strong>HTTP (HyperText Transfer Protocol)</strong> protocol springs into action behind
          the scenes. HTTP is an application-layer protocol built on a
          <strong>request-response</strong> model between a client (the browser) and a server. A
          key property of HTTP is that it is <strong>stateless</strong>: each request stands on
          its own, and the server doesn't "remember" previous requests unless extra mechanisms
          like cookies or sessions are used.</p>

          <h3>The structure of an HTTP request</h3>
          <p>Every HTTP request has three parts: a <strong>method</strong> (what action to
          perform), <strong>headers</strong> (metadata), and an optional <strong>body</strong>
          (data being sent). The most common methods are <code>GET</code> (retrieve data),
          <code>POST</code> (submit new data), <code>PUT</code>/<code>PATCH</code> (update
          existing data), and <code>DELETE</code> (remove data).</p>
          <pre><code>GET /users/42 HTTP/1.1
Host: example.com
User-Agent: Mozilla/5.0
Accept: application/json
Authorization: Bearer eyJhbGciOi...

(a GET request typically has no body)</code></pre>

          <h3>The structure of an HTTP response</h3>
          <p>When the server responds, it returns a <strong>status code</strong>, headers, and a
          body (usually the requested data, such as HTML or JSON):</p>
          <pre><code>HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 58

{"id": 42, "name": "Aziza", "role": "developer"}</code></pre>

          <h3>Status codes</h3>
          <table>
            <tr><th>Code</th><th>Category</th><th>Meaning</th></tr>
            <tr><td>200</td><td>2xx — Success</td><td>The request completed successfully</td></tr>
            <tr><td>301</td><td>3xx — Redirection</td><td>The resource has moved to a new location</td></tr>
            <tr><td>400</td><td>4xx — Client error</td><td>Malformed request (e.g., bad format)</td></tr>
            <tr><td>401</td><td>4xx — Client error</td><td>Authentication is required</td></tr>
            <tr><td>404</td><td>4xx — Client error</td><td>The resource was not found</td></tr>
            <tr><td>500</td><td>5xx — Server error</td><td>An unexpected error occurred on the server</td></tr>
          </table>

          <h3>HTTPS and TLS: secure communication</h3>
          <p>Plain HTTP sends data as <strong>plaintext</strong> — meaning that if someone is
          monitoring network traffic (say, on a shared public Wi-Fi network), they could read
          passwords and personal data. <strong>HTTPS</strong> is the secure version of HTTP, with
          a <strong>TLS (Transport Layer Security)</strong> layer added on top. TLS provides:</p>
          <ul>
            <li><strong>Encryption</strong> — traffic becomes unreadable to anyone intercepting
            it in transit.</li>
            <li><strong>Integrity</strong> — guarantees data wasn't tampered with along the way.</li>
            <li><strong>Authentication</strong> — the server proves it really is the site it
            claims to be, using certificates (a digital certificate validated by a trusted
            Certificate Authority).</li>
          </ul>
          <p>During the TLS handshake, the client and server securely agree on a shared
          encryption key using public-key cryptography, and the rest of the session is encrypted
          with that key.</p>

          <div class="callout">
            <strong>Note:</strong> The padlock icon in your browser just means "this connection
            is encrypted" — it does not guarantee that a site is honest or safe. Even
            fraudulent sites can use HTTPS.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "HTTP protokoli \"holatsiz (stateless)\" ekanligi nimani anglatadi?", en: "What does it mean that HTTP is \"stateless\"?" },
          options: [
            { uz: "Server hech qachon javob bermaydi", en: "The server never responds" },
            { uz: "Har bir so'rov mustaqil, server oldingi so'rovlarni eslab qolmaydi", en: "Each request is independent; the server doesn't remember previous ones" },
            { uz: "HTTP faqat GET so'rovlarini qo'llab-quvvatlaydi", en: "HTTP only supports GET requests" },
            { uz: "HTTP shifrlanmagan protokol", en: "HTTP is an unencrypted protocol" },
          ],
          correct: 1,
        },
        {
          q: { uz: "404 status kodi nimani bildiradi?", en: "What does a 404 status code mean?" },
          options: [
            { uz: "So'rov muvaffaqiyatli bajarildi", en: "The request succeeded" },
            { uz: "Server ichki xatoligi", en: "Internal server error" },
            { uz: "Resurs topilmadi", en: "The resource was not found" },
            { uz: "Ulanish vaqti tugadi", en: "The connection timed out" },
          ],
          correct: 2,
        },
        {
          q: { uz: "TLS HTTPS ga qaysi xususiyatlarni qo'shadi?", en: "Which properties does TLS add to HTTPS?" },
          options: [
            { uz: "Faqat tezlik", en: "Only speed" },
            { uz: "Shifrlash, yaxlitlik va autentifikatsiya", en: "Encryption, integrity, and authentication" },
            { uz: "Faqat sahifa dizaynini yaxshilash", en: "Only improved page design" },
            { uz: "Faqat qidiruv tizimlarida yuqori reyting", en: "Only better search engine ranking" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "networks-05-dns",
      title: { uz: "DNS tizimi", en: "The DNS System" },
      content: {
        uz: `
          <p>Kompyuterlar bir-biri bilan IP manzillar orqali muloqot qiladi, lekin odamlar uchun
          <code>142.250.74.14</code> kabi raqamlarni eslab qolish noqulay. Shu sababli
          <strong>DNS (Domain Name System)</strong> yaratilgan — u "internetning telefon
          kitobi" vazifasini bajaradi: <code>google.com</code> kabi tushunarli domen nomlarini
          tegishli IP manzillarga aylantiradi.</p>

          <h3>DNS ierarxiyasi</h3>
          <p>DNS markazlashmagan, ierarxik (daraxtsimon) tizim bo'lib, quyidagi darajalardan
          iborat:</p>
          <ul>
            <li><strong>Ildiz serverlari (root servers)</strong> — ierarxiyaning eng tepasida,
            butun dunyoda 13 ta asosiy "ildiz" IP manzil klasteri ishlaydi.</li>
            <li><strong>TLD serverlari (Top-Level Domain)</strong> — <code>.com</code>,
            <code>.uz</code>, <code>.org</code> kabi domen kengaytmalarini boshqaradi.</li>
            <li><strong>Vakolatli (authoritative) serverlar</strong> — muayyan domen
            (masalan, <code>example.com</code>) uchun aniq javoblarni saqlaydigan serverlar.</li>
          </ul>

          <h3>DNS so'rovi qanday ishlaydi: qadam-baqadam</h3>
          <p>Brauzerga <code>example.com</code> manzilini kiritganingizda, quyidagi jarayon
          sodir bo'ladi:</p>
          <ol>
            <li>Brauzer avval o'z <strong>keshi (cache)</strong>ni tekshiradi — agar oldin shu
            domen so'ralgan bo'lsa, natija darhol qaytariladi.</li>
            <li>Agar keshda bo'lmasa, so'rov operatsion tizim va odatda internet provayderi
            (yoki Google 8.8.8.8 kabi) taqdim etadigan <strong>rekursiv resolver</strong>ga
            yuboriladi.</li>
            <li>Resolver, agar o'zida ham natija bo'lmasa, <strong>ildiz serverga</strong>
            murojaat qiladi: "example.com" ni qayerdan topaman?</li>
            <li>Ildiz server javob beradi: ".com" TLD serveriga murojaat qil.</li>
            <li>TLD server javob beradi: "example.com" uchun vakolatli server manzili shu.</li>
            <li>Resolver vakolatli serverga murojaat qiladi va aniq IP manzilni oladi
            (masalan, <code>93.184.216.34</code>).</li>
            <li>Resolver bu javobni keshga saqlaydi va brauzerga qaytaradi; brauzer endi shu IP
            manzilga to'g'ridan-to'g'ri ulanadi.</li>
          </ol>
          <pre><code>Brauzer -> Lokal kesh -> Rekursiv resolver -> Ildiz server
   -> TLD server (.com) -> Vakolatli server (example.com)
   -> IP manzil qaytadi -> Brauzer serverga ulanadi</code></pre>

          <h3>DNS yozuv turlari</h3>
          <table>
            <tr><th>Yozuv turi</th><th>Vazifasi</th></tr>
            <tr><td>A</td><td>Domenni IPv4 manzilga bog'laydi</td></tr>
            <tr><td>AAAA</td><td>Domenni IPv6 manzilga bog'laydi</td></tr>
            <tr><td>CNAME</td><td>Bir domenni boshqa domen nomiga yo'naltiradi (taxallus)</td></tr>
            <tr><td>MX</td><td>Domenning elektron pochta serverini ko'rsatadi</td></tr>
            <tr><td>NS</td><td>Domen uchun vakolatli nom serverlarini ko'rsatadi</td></tr>
          </table>

          <h3>Keshlash va TTL</h3>
          <p>Har bir DNS yozuvida <strong>TTL (Time To Live)</strong> — soniyalarda ko'rsatilgan
          "yashash muddati" bo'ladi. Bu vaqt davomida resolverlar natijani qayta so'ramasdan
          keshdan foydalanadi. Bu butun tizimni tezlashtiradi va ildiz/TLD serverlarga bo'lgan
          yukni sezilarli kamaytiradi — aks holda har bir so'rov uchun butun ierarxiyani qayta
          aylanib chiqish kerak bo'lardi.</p>

          <div class="callout">
            <strong>Qiziq fakt:</strong> DNS so'rovlari odatda UDP orqali yuboriladi (53-portda),
            chunki so'rov-javob juda kichik va tezkorlik muhim. Faqat ba'zi maxsus holatlarda
            (masalan, javob juda katta bo'lganda) TCP ga o'tiladi.</p>
          </div>
        `,
        en: `
          <p>Computers talk to each other using IP addresses, but numbers like
          <code>142.250.74.14</code> are inconvenient for humans to remember. That's why the
          <strong>DNS (Domain Name System)</strong> was created — it acts as the "phone book of
          the internet," translating human-friendly domain names like <code>google.com</code>
          into the corresponding IP addresses.</p>

          <h3>The DNS hierarchy</h3>
          <p>DNS is a decentralized, hierarchical (tree-shaped) system made up of these levels:</p>
          <ul>
            <li><strong>Root servers</strong> — at the very top of the hierarchy; 13 primary
            "root" IP clusters operate worldwide.</li>
            <li><strong>TLD servers (Top-Level Domain)</strong> — manage domain extensions like
            <code>.com</code>, <code>.uz</code>, <code>.org</code>.</li>
            <li><strong>Authoritative servers</strong> — hold the actual answers for a specific
            domain (e.g., <code>example.com</code>).</li>
          </ul>

          <h3>How a DNS query works, step by step</h3>
          <p>When you type <code>example.com</code> into your browser, the following happens:</p>
          <ol>
            <li>The browser first checks its own <strong>cache</strong> — if this domain was
            looked up recently, the result is returned instantly.</li>
            <li>If not cached, the query goes to a <strong>recursive resolver</strong>, usually
            provided by your operating system or ISP (or a public one like Google's 8.8.8.8).</li>
            <li>If the resolver doesn't have it cached either, it asks a <strong>root server</strong>:
            "where do I find example.com?"</li>
            <li>The root server replies: "ask the .com TLD server."</li>
            <li>The TLD server replies: "here is the authoritative server for example.com."</li>
            <li>The resolver queries the authoritative server and gets the actual IP address
            (e.g., <code>93.184.216.34</code>).</li>
            <li>The resolver caches this answer and returns it to the browser; the browser then
            connects directly to that IP address.</li>
          </ol>
          <pre><code>Browser -> Local cache -> Recursive resolver -> Root server
   -> TLD server (.com) -> Authoritative server (example.com)
   -> IP address returned -> Browser connects to the server</code></pre>

          <h3>DNS record types</h3>
          <table>
            <tr><th>Record type</th><th>Purpose</th></tr>
            <tr><td>A</td><td>Maps a domain to an IPv4 address</td></tr>
            <tr><td>AAAA</td><td>Maps a domain to an IPv6 address</td></tr>
            <tr><td>CNAME</td><td>Points one domain to another domain name (an alias)</td></tr>
            <tr><td>MX</td><td>Specifies the domain's mail server</td></tr>
            <tr><td>NS</td><td>Specifies the authoritative name servers for a domain</td></tr>
          </table>

          <h3>Caching and TTL</h3>
          <p>Every DNS record has a <strong>TTL (Time To Live)</strong> — a lifespan measured in
          seconds. During this time, resolvers reuse the cached result instead of asking again.
          This speeds up the whole system and significantly reduces the load on root and TLD
          servers — otherwise, every single query would have to travel through the entire
          hierarchy each time.</p>

          <div class="callout">
            <strong>Fun fact:</strong> DNS queries are typically sent over UDP (on port 53),
            since the request and response are tiny and speed matters. Only in special cases
            (e.g., when the response is too large) does it fall back to TCP.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "DNS ning asosiy vazifasi nima?", en: "What is DNS's main job?" },
          options: [
            { uz: "IP manzillarni shifrlash", en: "Encrypting IP addresses" },
            { uz: "Domen nomlarini IP manzillarga aylantirish", en: "Translating domain names into IP addresses" },
            { uz: "Veb-sahifalarni siqish", en: "Compressing web pages" },
            { uz: "Fayllarni serverlar orasida uzatish", en: "Transferring files between servers" },
          ],
          correct: 1,
        },
        {
          q: { uz: "DNS resolution jarayonida qaysi server birinchi bo'lib so'raladi (kesh bo'sh bo'lsa)?", en: "In the DNS resolution process, which server is queried first (assuming an empty cache)?" },
          options: [
            { uz: "Vakolatli server", en: "The authoritative server" },
            { uz: "TLD server", en: "The TLD server" },
            { uz: "Ildiz server", en: "The root server" },
            { uz: "Mahalliy fayl serveri", en: "A local file server" },
          ],
          correct: 2,
        },
        {
          q: { uz: "A yozuvi qaysi ma'lumotni saqlaydi?", en: "What information does an A record store?" },
          options: [
            { uz: "Domenning IPv4 manzilini", en: "The domain's IPv4 address" },
            { uz: "Elektron pochta serverini", en: "The mail server" },
            { uz: "Domen egasining ismini", en: "The domain owner's name" },
            { uz: "TLS sertifikatini", en: "The TLS certificate" },
          ],
          correct: 0,
        },
      ],
    },

    {
      id: "networks-06-security-basics",
      title: { uz: "Tarmoq xavfsizligi asoslari", en: "Network Security Basics" },
      content: {
        uz: `
          <p>Tarmoqlar orqali ma'lumot uzatish qulaylik bilan birga xavf ham keltiradi:
          ma'lumot yo'lda kimdir tomonidan o'g'irlanishi, o'zgartirilishi yoki tizimga ruxsatsiz
          kirish urinishlari bo'lishi mumkin. Tarmoq xavfsizligi ko'pincha
          <strong>CIA triadasi</strong> deb ataluvchi uchta asosiy maqsadga asoslanadi:
          <strong>Confidentiality (maxfiylik)</strong> — faqat ruxsat etilgan shaxslar
          ma'lumotni ko'ra oladi; <strong>Integrity (yaxlitlik)</strong> — ma'lumot yo'lda
          o'zgartirilmaydi; <strong>Availability (mavjudlik)</strong> — tizim kerakli vaqtda
          ishlab turadi.</p>

          <h3>Firewall (o'tovqal)</h3>
          <p><strong>Firewall</strong> — tarmoq trafigini oldindan belgilangan qoidalar
          asosida kuzatib, ruxsat etilgan yoki taqiqlangan deb belgilaydigan tizim (dastur yoki
          qurilma). Masalan, firewall "faqat 80 va 443-portlardagi trafikka ruxsat ber, qolgan
          hamma narsani bloklang" kabi qoida bilan sozlanishi mumkin. Firewall — tarmoq bilan
          tashqi dunyo orasidagi birinchi himoya chizig'i hisoblanadi.</p>

          <h3>VPN (Virtual Private Network)</h3>
          <p><strong>VPN</strong> — foydalanuvchi qurilmasi va masofaviy server orasida
          shifrlangan "tunnel" yaratadigan texnologiya. VPN ishlatilganda, trafik avval
          shifrlanadi, keyin VPN serveriga yuboriladi va u yerdan internetga chiqadi. Bu:</p>
          <ul>
            <li>Umumiy (ochiq) Wi-Fi tarmoqlarida trafikni tinglovchilardan himoya qiladi.</li>
            <li>Kompaniya xodimlariga uzoqdan kompaniyaning ichki tarmog'iga xavfsiz ulanish
            imkonini beradi.</li>
            <li>Foydalanuvchining haqiqiy IP manzilini yashiradi (server nuqtai nazaridan
            VPN serverining IP manzili ko'rinadi).</li>
          </ul>

          <h3>Uzatishdagi shifrlash (encryption in transit)</h3>
          <p>Oldingi darsda ko'rganimiz <strong>TLS</strong> — bu "uzatishdagi shifrlash"ning
          eng keng tarqalgan misoli: ma'lumot bir nuqtadan ikkinchisiga yuborilayotganda
          shifrlanadi, shunda uni yo'lda kim tutib qolsa ham o'qiy olmaydi. Bunga qarama-qarshi
          tushuncha — <strong>"saqlashdagi shifrlash" (encryption at rest)</strong> — ma'lumot
          diskda saqlanayotganda shifrlangan bo'lishi. Ikkalasi ham to'liq xavfsizlik uchun
          zarur: biri ma'lumotni yo'lda, ikkinchisi esa turgan joyida himoya qiladi.</p>

          <h3>Keng tarqalgan hujum turlari (tushunish uchun, tavsifiy)</h3>
          <p>Quyidagi tushunchalar — nima ekanligini tushunish uchun berilgan, ular qanday
          amalga oshirilishi haqida emas:</p>
          <ul>
            <li><strong>DDoS (Distributed Denial of Service)</strong> — bir vaqtning o'zida
            juda ko'p qurilma (odatda zararlangan "botnet") maqsadli serverga ulkan miqdorda
            so'rov yuborib, uni haqiqiy foydalanuvchilarga xizmat ko'rsata olmaydigan holga
            keltiradi. Himoya: trafikni filtrlash, tarqatilgan yuk balanslash, maxsus DDoS
            himoya xizmatlari.</li>
            <li><strong>MITM (Man-in-the-Middle)</strong> — hujumchi ikki tomon o'rtasidagi
            aloqaga "yashirincha" kirib, ma'lumotni tinglaydi yoki o'zgartiradi, ikkala tomon
            ham bundan bexabar qoladi. Himoya: HTTPS/TLS kabi so'nggidan-so'nggigacha
            shifrlash.</li>
            <li><strong>Fishing (phishing)</strong> — foydalanuvchini ishonchli tashkilot
            (bank, kompaniya) nomidan soxta xabar yoki sayt orqali maxfiy ma'lumot (parol,
            karta raqami) berishga aldash. Himoya: xabar manbasini tekshirish, ikki
            faktorli autentifikatsiya.</li>
            <li><strong>Zararli dastur (malware)</strong> — tizimga ruxsatsiz kirish, ma'lumot
            o'g'irlash yoki zarar yetkazish uchun mo'ljallangan dastur. Himoya: antivirus,
            dasturlarni yangilab turish, ishonchsiz manbalardan yuklamaslik.</li>
          </ul>

          <h3>Chuqurlashgan himoya (defense in depth)</h3>
          <p>Xavfsizlikda hech qachon bitta himoya vositasiga tayanib bo'lmaydi. Amaliyotda
          <strong>ko'p qatlamli himoya</strong> yondashuvi qo'llaniladi: firewall + shifrlash +
          kuchli autentifikatsiya + muntazam yangilanishlar + xodimlarni o'qitish — har biri
          boshqa qatlamdagi zaiflikni qoplaydi.</p>

          <div class="callout">
            <strong>Muhim:</strong> Xavfsizlik — bu bir martalik sozlash emas, balki doimiy
            jarayon. Yangi zaifliklar doimiy topilib turadi, shuning uchun tizimlarni muntazam
            yangilab, monitoring qilib turish zarur.</p>
          </div>
        `,
        en: `
          <p>Sending data across networks brings convenience, but also risk: data could be
          intercepted, altered in transit, or a system could face unauthorized access attempts.
          Network security is often built around three core goals known as the
          <strong>CIA triad</strong>: <strong>Confidentiality</strong> — only authorized parties
          can view the data; <strong>Integrity</strong> — data isn't altered in transit;
          <strong>Availability</strong> — the system stays up and usable when needed.</p>

          <h3>Firewalls</h3>
          <p>A <strong>firewall</strong> is a system (software or hardware) that inspects network
          traffic against a set of predefined rules and decides what's allowed or blocked. For
          example, a firewall might be configured with a rule like "only allow traffic on ports
          80 and 443, block everything else." A firewall is the first line of defense between a
          network and the outside world.</p>

          <h3>VPN (Virtual Private Network)</h3>
          <p>A <strong>VPN</strong> creates an encrypted "tunnel" between a user's device and a
          remote server. When using a VPN, traffic is encrypted first, sent to the VPN server,
          and only then routed onward to the internet. This:</p>
          <ul>
            <li>Protects traffic from eavesdroppers on public Wi-Fi networks.</li>
            <li>Lets employees connect securely to a company's internal network from anywhere.</li>
            <li>Hides the user's real IP address (from the destination's perspective, the VPN
            server's IP is what's visible).</li>
          </ul>

          <h3>Encryption in transit</h3>
          <p>The <strong>TLS</strong> we saw in an earlier lesson is the most common example of
          "encryption in transit": data is encrypted while traveling from one point to another,
          so that anyone intercepting it along the way cannot read it. The contrasting idea is
          <strong>encryption at rest</strong> — data being encrypted while stored on disk. Both
          are needed for full security: one protects data while it moves, the other while it
          sits still.</p>

          <h3>Common attack types (descriptive, for understanding only)</h3>
          <p>The following concepts are described to build understanding of what they are —
          not how to carry them out:</p>
          <ul>
            <li><strong>DDoS (Distributed Denial of Service)</strong> — a huge number of
            devices (typically a compromised "botnet") flood a target server with requests at
            the same time, overwhelming it so it can no longer serve legitimate users. Defenses:
            traffic filtering, distributed load balancing, dedicated DDoS-protection services.</li>
            <li><strong>MITM (Man-in-the-Middle)</strong> — an attacker secretly inserts
            themselves into the communication between two parties, eavesdropping on or altering
            data while both sides remain unaware. Defense: end-to-end encryption such as
            HTTPS/TLS.</li>
            <li><strong>Phishing</strong> — tricking a user, via a fake message or site posing
            as a trusted organization (a bank, a company), into giving up secret information
            (a password, a card number). Defense: verifying the source of messages, two-factor
            authentication.</li>
            <li><strong>Malware</strong> — software designed to gain unauthorized access, steal
            data, or cause damage. Defense: antivirus software, keeping software updated,
            avoiding downloads from untrusted sources.</li>
          </ul>

          <h3>Defense in depth</h3>
          <p>Security should never rely on a single protective measure. In practice, a
          <strong>layered defense</strong> approach is used: firewalls + encryption + strong
          authentication + regular updates + staff training — each layer compensating for
          weaknesses in the others.</p>

          <div class="callout">
            <strong>Key point:</strong> Security is not a one-time setup but an ongoing process.
            New vulnerabilities are constantly discovered, so systems must be regularly updated
            and monitored.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "CIA triadasidagi \"I\" harfi nimani anglatadi?", en: "What does the \"I\" in the CIA triad stand for?" },
          options: [
            { uz: "Internet", en: "Internet" },
            { uz: "Yaxlitlik (Integrity)", en: "Integrity" },
            { uz: "Identifikatsiya", en: "Identification" },
            { uz: "Interfeys", en: "Interface" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Firewallning asosiy vazifasi nima?", en: "What is the main job of a firewall?" },
          options: [
            { uz: "Domen nomlarini IP manzillarga aylantirish", en: "Translating domain names to IP addresses" },
            { uz: "Belgilangan qoidalar asosida tarmoq trafigini ruxsat berish yoki bloklash", en: "Allowing or blocking network traffic based on defined rules" },
            { uz: "Fayllarni siqish", en: "Compressing files" },
            { uz: "Veb-sahifalarni render qilish", en: "Rendering web pages" },
          ],
          correct: 1,
        },
        {
          q: { uz: "MITM hujumidan himoyalanishning asosiy vositasi qaysi?", en: "What is the primary defense against a MITM attack?" },
          options: [
            { uz: "Tezroq internet ulanishi", en: "A faster internet connection" },
            { uz: "So'nggidan-so'nggigacha shifrlash (masalan, HTTPS/TLS)", en: "End-to-end encryption (e.g., HTTPS/TLS)" },
            { uz: "Ko'proq RAM o'rnatish", en: "Installing more RAM" },
            { uz: "IP manzilni o'zgartirish", en: "Changing the IP address" },
          ],
          correct: 1,
        },
      ],
    },
  ],
});
