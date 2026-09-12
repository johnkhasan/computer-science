/* Module: Algorithms / Algoritmlar */
window.CS_MODULES = window.CS_MODULES || [];
window.CS_MODULES.push({
  id: "algorithms",
  order: 4,
  icon: "⚙️",
  title: { uz: "Algoritmlar", en: "Algorithms" },
  description: {
    uz: "Algoritmik murakkablik, qidiruv va saralash algoritmlari, ochko'z strategiyalar, dinamik dasturlash va graf algoritmlarini chuqur o'rganing.",
    en: "A deep dive into algorithmic complexity, search and sort algorithms, greedy strategies, dynamic programming, and graph algorithms.",
  },
  lessons: [
    {
      id: "algorithms-01-big-o",
      title: { uz: "Algoritmik murakkablik va Big-O notatsiyasi", en: "Algorithmic Complexity and Big-O Notation" },
      content: {
        uz: `
          <p>Bir xil masalani turli usullar bilan yechish mumkin, va ular deyarli har doim
          "tezlik" jihatidan farq qiladi. Ammo "tezlik"ni sekundlarda o'lchash noto'g'ri — chunki
          bu protsessor turiga, dasturlash tiliga, hatto o'sha kuni kompyuter qancha band ekaniga
          bog'liq bo'lib qoladi. Shuning uchun CS da algoritmning tezligini <strong>kirish hajmi
          o'sishi bilan bajariladigan amallar sonining o'sishi</strong> orqali o'lchaymiz. Bu
          yondashuv <strong>Big-O notatsiyasi</strong> deb ataladi va u algoritmning "eng yomon
          holatdagi" o'sish sur'atini ifodalaydi.</p>

          <h3>Nega vaqtni sekundlarda emas, o'sish sur'ati bilan o'lchaymiz?</h3>
          <p>Faraz qiling, ikkita algoritm bor: biri superkompyuterda ishlaydi, ikkinchisi — oddiy
          noutbukda. Sekin algoritm kuchli mashinada tezroq ishlashi mumkin, lekin bu uning
          "algoritmik jihatdan yaxshi" ekanini bildirmaydi. Big-O apparatga bog'liq bo'lmagan,
          faqat algoritmning tuzilishiga bog'liq bo'lgan o'lchov beradi: kirish hajmi <em>n</em>
          ikki barobar ko'paysa, amallar soni qanday o'zgaradi?</p>

          <h3>Eng ko'p uchraydigan murakkablik darajalari</h3>
          <ul>
            <li><strong>O(1) — doimiy vaqt.</strong> Kirish hajmidan qat'i nazar, amallar soni
            o'zgarmaydi. Masalan, massivning ma'lum indeksidagi elementni olish — ro'yxat 10
            elementdan iborat bo'lsa ham, 10 million elementdan iborat bo'lsa ham, bitta amal.</li>
            <li><strong>O(log n) — logarifmik vaqt.</strong> Har bir qadamda masala hajmi ikki
            barobar kamayadi. Binar qidiruv shunga misol: 1 million elementli saralangan ro'yxatda
            ham atigi ~20 ta taqqoslash bilan elementni topish mumkin.</li>
            <li><strong>O(n) — chiziqli vaqt.</strong> Amallar soni kirish hajmiga to'g'ridan-to'g'ri
            proporsional. Masalan, ro'yxatdagi barcha elementlarni bittalab ko'rib chiqish
            (chiziqli qidiruv).</li>
            <li><strong>O(n log n) — chiziqli-logarifmik vaqt.</strong> Ko'pgina samarali saralash
            algoritmlari (merge sort, quick sort o'rtacha holatda) shu toifaga kiradi — ro'yxatni
            bo'lib-bo'lib qayta birlashtirish natijasi.</li>
            <li><strong>O(n²) — kvadratik vaqt.</strong> Odatda ikkita ichma-ich joylashgan sikl
            bo'lganda paydo bo'ladi — har bir element uchun boshqa barcha elementlar bilan
            taqqoslash (bubble sort shunga misol).</li>
            <li><strong>O(2ⁿ) — eksponensial vaqt.</strong> Kirish hajmi har bir qo'shimcha
            elementda amallar sonini ikki baravar oshiradi. Masalan, barcha kichik to'plamlarni
            sanab chiqish (brute-force yechimlar). Bunday algoritmlar hatto n=40 bo'lganda ham
            amalda ishlatib bo'lmas darajada sekin bo'lib qoladi.</li>
          </ul>

          <h3>O'sish sur'atlarini solishtirish</h3>
          <p>Quyidagi jadval kirish hajmi <em>n</em> o'sishi bilan har bir murakkablik
          darajasida taxminan nechta amal bajarilishini ko'rsatadi:</p>
          <table>
            <tr><th>n</th><th>O(log n)</th><th>O(n)</th><th>O(n log n)</th><th>O(n²)</th><th>O(2ⁿ)</th></tr>
            <tr><td>10</td><td>~3</td><td>10</td><td>~33</td><td>100</td><td>1,024</td></tr>
            <tr><td>100</td><td>~7</td><td>100</td><td>~664</td><td>10,000</td><td>~10³⁰</td></tr>
            <tr><td>1,000</td><td>~10</td><td>1,000</td><td>~9,966</td><td>1,000,000</td><td>hisoblab bo'lmaydi</td></tr>
            <tr><td>1,000,000</td><td>~20</td><td>1,000,000</td><td>~19,931,569</td><td>10¹²</td><td>hisoblab bo'lmaydi</td></tr>
          </table>
          <p>Diqqat qiling: n = 1,000,000 bo'lganda O(n²) algoritmi trillionlab amal talab qiladi
          — bu zamonaviy kompyuterda ham daqiqalab yoki soatlab vaqt olishi mumkin, O(log n) esa
          atigi 20 ta amal bilan cheklanadi.</p>

          <div class="callout">
            <strong>Vizual tasavvur:</strong> O'sish sur'atlarini "tezlik" bo'yicha tartiblasak:
            O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(2ⁿ) &lt; O(n!). Bu
            zanjirni yodda tutish — algoritm tanlashda birinchi qadam.</p>
          </div>

          <h3>Eng yomon, o'rtacha va eng yaxshi holat</h3>
          <p>Ko'pincha algoritmning murakkabligini uchta holatda tahlil qilamiz:</p>
          <ul>
            <li><strong>Eng yomon holat (worst case)</strong> — algoritm eng ko'p amal bajaradigan
            kirish. Big-O odatda shu holatni ifodalaydi, chunki u kafolatlangan yuqori chegarani
            beradi.</li>
            <li><strong>O'rtacha holat (average case)</strong> — barcha mumkin kirishlar bo'yicha
            o'rtacha ko'rsatkich.</li>
            <li><strong>Eng yaxshi holat (best case)</strong> — algoritm eng kam amal bajaradigan,
            "baxtli" kirish holati.</li>
          </ul>
          <p>Masalan, chiziqli qidiruvda qidirilayotgan element ro'yxatning birinchi elementi
          bo'lsa — bu eng yaxshi holat, O(1). Agar u ro'yxatda umuman bo'lmasa yoki oxirida bo'lsa
          — bu eng yomon holat, O(n).</p>

          <h3>Fazoviy murakkablik (Space Complexity)</h3>
          <p>Big-O nafaqat vaqtni, balki algoritm ishlatadigan <strong>qo'shimcha xotira</strong>
          hajmini ham o'lchash uchun ishlatiladi. Masalan, merge sort tezligi bo'yicha ajoyib
          (O(n log n)), lekin u qo'shimcha O(n) xotira talab qiladi, chunki elementlarni vaqtincha
          saqlash uchun yangi massiv yaratadi. Ba'zan dasturchi tezlik va xotira o'rtasida
          murosaga kelishi kerak bo'ladi — bu "time-space tradeoff" deb ataladi.</p>
        `,
        en: `
          <p>The same problem can be solved in many different ways, and the resulting solutions
          almost always differ in "speed." But measuring speed in seconds is misleading — it
          depends on the processor, the programming language, even how busy the machine happens to
          be that day. That's why in CS we measure an algorithm's speed by <strong>how the number
          of operations grows as the input size grows</strong>. This approach is called
          <strong>Big-O notation</strong>, and it describes an algorithm's growth rate in the
          worst case.</p>

          <h3>Why growth rate instead of seconds?</h3>
          <p>Imagine two algorithms: one runs on a supercomputer, the other on a cheap laptop. The
          slower algorithm might finish faster on the powerful machine, but that doesn't make it
          "algorithmically better." Big-O gives us a hardware-independent measure based purely on
          the algorithm's structure: if the input size <em>n</em> doubles, how does the number of
          operations change?</p>

          <h3>The most common complexity classes</h3>
          <ul>
            <li><strong>O(1) — constant time.</strong> The number of operations doesn't depend on
            input size at all. For example, accessing an array element by index — whether the
            list has 10 elements or 10 million, it's one operation.</li>
            <li><strong>O(log n) — logarithmic time.</strong> The problem size is cut in half at
            every step. Binary search is the classic example: even in a sorted list of 1 million
            items, you can find an element with only about 20 comparisons.</li>
            <li><strong>O(n) — linear time.</strong> The number of operations is directly
            proportional to the input size. Scanning every element in a list one by one (linear
            search) is an example.</li>
            <li><strong>O(n log n) — linearithmic time.</strong> Many efficient sorting algorithms
            (merge sort, quicksort on average) fall in this class — the result of repeatedly
            splitting and then recombining a list.</li>
            <li><strong>O(n²) — quadratic time.</strong> Usually arises from two nested loops —
            comparing every element against every other element (bubble sort is a classic
            example).</li>
            <li><strong>O(2ⁿ) — exponential time.</strong> The number of operations doubles with
            every additional input element. Enumerating all subsets of a set (brute-force
            solutions) is a typical example. Such algorithms become impractically slow even for
            n around 40.</li>
          </ul>

          <h3>Comparing growth rates</h3>
          <p>The table below shows roughly how many operations each complexity class requires as
          input size <em>n</em> grows:</p>
          <table>
            <tr><th>n</th><th>O(log n)</th><th>O(n)</th><th>O(n log n)</th><th>O(n²)</th><th>O(2ⁿ)</th></tr>
            <tr><td>10</td><td>~3</td><td>10</td><td>~33</td><td>100</td><td>1,024</td></tr>
            <tr><td>100</td><td>~7</td><td>100</td><td>~664</td><td>10,000</td><td>~10³⁰</td></tr>
            <tr><td>1,000</td><td>~10</td><td>1,000</td><td>~9,966</td><td>1,000,000</td><td>infeasible</td></tr>
            <tr><td>1,000,000</td><td>~20</td><td>1,000,000</td><td>~19,931,569</td><td>10¹²</td><td>infeasible</td></tr>
          </table>
          <p>Notice: at n = 1,000,000, an O(n²) algorithm requires trillions of operations — which
          could take minutes or even hours on a modern computer — while O(log n) needs just about
          20 operations.</p>

          <div class="callout">
            <strong>Visualize it:</strong> Ordering growth rates from fastest to slowest:
            O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(2ⁿ) &lt; O(n!). Keeping
            this chain in mind is the first step in choosing the right algorithm.</p>
          </div>

          <h3>Worst, average, and best case</h3>
          <p>We often analyze an algorithm's complexity across three scenarios:</p>
          <ul>
            <li><strong>Worst case</strong> — the input that makes the algorithm perform the most
            operations. Big-O typically describes this case, since it gives a guaranteed upper
            bound.</li>
            <li><strong>Average case</strong> — the expected performance across all possible
            inputs.</li>
            <li><strong>Best case</strong> — the "luckiest" input, where the algorithm performs the
            fewest operations.</li>
          </ul>
          <p>For example, in linear search, if the target is the very first element, that's the
          best case, O(1). If it's absent entirely or at the very end, that's the worst case,
          O(n).</p>

          <h3>Space complexity</h3>
          <p>Big-O is also used to measure the <strong>extra memory</strong> an algorithm uses, not
          just time. For instance, merge sort has excellent time complexity (O(n log n)), but it
          needs O(n) extra memory because it creates new arrays to temporarily hold elements.
          Sometimes a programmer must trade off speed against memory — this is known as the
          "time-space tradeoff."</p>
        `,
      },
      quiz: [
        {
          q: { uz: "Binar qidiruv qaysi murakkablik sinfiga tegishli?", en: "Which complexity class does binary search belong to?" },
          options: [
            { uz: "O(n)", en: "O(n)" },
            { uz: "O(log n)", en: "O(log n)" },
            { uz: "O(n²)", en: "O(n²)" },
            { uz: "O(2ⁿ)", en: "O(2ⁿ)" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Ikkita ichma-ich joylashgan sikl odatda qaysi murakkablikni beradi?", en: "Two nested loops typically produce which complexity?" },
          options: [
            { uz: "O(log n)", en: "O(log n)" },
            { uz: "O(n log n)", en: "O(n log n)" },
            { uz: "O(n²)", en: "O(n²)" },
            { uz: "O(1)", en: "O(1)" },
          ],
          correct: 2,
        },
        {
          q: { uz: "Big-O notatsiyasi asosan nimani ifodalaydi?", en: "What does Big-O notation primarily express?" },
          options: [
            { uz: "Algoritmning aniq bajarilish vaqtini sekundlarda", en: "The algorithm's exact runtime in seconds" },
            { uz: "Kirish hajmi o'sishi bilan amallar sonining o'sish sur'atini", en: "How the number of operations grows as input size grows" },
            { uz: "Dasturlash tilining tezligini", en: "The speed of the programming language" },
            { uz: "Kompyuterning protsessor chastotasini", en: "The computer's processor clock speed" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "algorithms-02-search",
      title: { uz: "Qidiruv algoritmlari: chiziqli va binar qidiruv", en: "Search Algorithms: Linear and Binary Search" },
      content: {
        uz: `
          <p>Qidiruv (searching) — berilgan ro'yxatda ma'lum bir qiymatni topish jarayoni. Bu CS
          dagi eng asosiy masalalardan biri, va uni yechishning ikkita klassik usuli bor: chiziqli
          qidiruv va binar qidiruv. Ular orasidagi farq — Big-O tushunchasining amaliyotda qanday
          katta ahamiyat kasb etishini yaqqol ko'rsatadi.</p>

          <h3>Chiziqli qidiruv (Linear Search)</h3>
          <p>Eng oddiy usul: ro'yxatning boshidan boshlab har bir elementni birma-bir tekshirib
          chiqamiz, toki kerakli element topilmaguncha yoki ro'yxat tugamaguncha. Bu usul
          <strong>saralanmagan</strong> ro'yxatlarda ham ishlaydi.</p>
          <pre><code>funksiya chiziqli_qidiruv(royxat, maqsad):
    har bir i indeks uchun 0 dan royxat_uzunligi-1 gacha:
        agar royxat[i] == maqsad bo'lsa:
            qaytar i
    qaytar -1  // topilmadi</code></pre>

          <h4>Misol bilan tahlil</h4>
          <p>Ro'yxat: <code>[5, 3, 8, 1, 9, 2]</code>, maqsad: <code>9</code>.</p>
          <pre><code>i=0: royxat[0]=5, 5 != 9, davom et
i=1: royxat[1]=3, 3 != 9, davom et
i=2: royxat[2]=8, 8 != 9, davom et
i=3: royxat[3]=1, 1 != 9, davom et
i=4: royxat[4]=9, 9 == 9, topildi! qaytar 4</code></pre>
          <p>Murakkabligi: eng yomon holatda (element oxirida yoki umuman yo'q) — <strong>O(n)</strong>.
          Eng yaxshi holatda (birinchi element) — O(1).</p>

          <h3>Binar qidiruv (Binary Search)</h3>
          <p>Agar ro'yxat <strong>saralangan</strong> bo'lsa, ancha samaraliroq usuldan
          foydalanish mumkin: har safar ro'yxatning o'rtasidagi elementni tekshirib, qidirilayotgan
          qiymat undan katta yoki kichikligiga qarab, qidiruv doirasini yarmiga qisqartiramiz.</p>
          <pre><code>funksiya binar_qidiruv(royxat, maqsad):
    chap = 0
    ong = royxat_uzunligi - 1
    mobaynida chap <= ong:
        orta = (chap + ong) / 2  // butun qism
        agar royxat[orta] == maqsad bo'lsa:
            qaytar orta
        agar royxat[orta] < maqsad bo'lsa:
            chap = orta + 1   // o'ng yarmida qidir
        aks holda:
            ong = orta - 1    // chap yarmida qidir
    qaytar -1  // topilmadi</code></pre>

          <h4>Misol bilan tahlil</h4>
          <p>Saralangan ro'yxat: <code>[1, 3, 5, 7, 9, 11, 13, 15]</code> (8 ta element, indeks
          0-7), maqsad: <code>13</code>.</p>
          <pre><code>Qadam 1: chap=0, ong=7, orta=3, royxat[3]=7. 7 < 13, demak chap = 4
Qadam 2: chap=4, ong=7, orta=5, royxat[5]=11. 11 < 13, demak chap = 6
Qadam 3: chap=6, ong=7, orta=6, royxat[6]=13. Topildi! qaytar 6</code></pre>
          <p>Faqat 3 ta taqqoslash bilan 8 elementli ro'yxatda javob topildi. 1 million elementli
          saralangan ro'yxatda ham binar qidiruv atigi ~20 ta taqqoslash talab qiladi, chunki har
          qadamda qidiruv doirasi ikki barobar kamayadi: log₂(1,000,000) ≈ 20.</p>

          <h3>Chiziqli va binar qidiruvni solishtirish</h3>
          <table>
            <tr><th>Xususiyat</th><th>Chiziqli qidiruv</th><th>Binar qidiruv</th></tr>
            <tr><td>Murakkablik (eng yomon)</td><td>O(n)</td><td>O(log n)</td></tr>
            <tr><td>Ro'yxat saralangan bo'lishi shart</td><td>Yo'q</td><td>Ha</td></tr>
            <tr><td>Implementatsiya</td><td>Juda oddiy</td><td>Biroz murakkabroq</td></tr>
            <tr><td>1M elementda taqqoslashlar</td><td>~1,000,000</td><td>~20</td></tr>
          </table>

          <div class="callout">
            <strong>Muhim eslatma:</strong> Binar qidiruv tezroq, lekin bepul emas — ro'yxatni
            avval saralash kerak (bu odatda O(n log n) vaqt talab qiladi). Agar ro'yxat faqat bir
            marta qidiriladigan bo'lsa, saralash xarajati foydadan oshib ketishi mumkin. Lekin
            agar bir xil ro'yxatda ko'p marta qidiruv qilinsa, saralab olish keyinchalik katta
            yutuq beradi.</p>
          </div>
        `,
        en: `
          <p>Searching means finding whether — and where — a given value exists in a list. It's one
          of the most fundamental problems in CS, and there are two classic ways to solve it:
          linear search and binary search. The difference between them is a perfect illustration of
          why Big-O matters in practice.</p>

          <h3>Linear Search</h3>
          <p>The simplest approach: start from the beginning of the list and check each element one
          by one until we find the target or run out of elements. This works even on
          <strong>unsorted</strong> lists.</p>
          <pre><code>function linear_search(list, target):
    for each index i from 0 to length(list)-1:
        if list[i] == target:
            return i
    return -1  // not found</code></pre>

          <h4>Worked example</h4>
          <p>List: <code>[5, 3, 8, 1, 9, 2]</code>, target: <code>9</code>.</p>
          <pre><code>i=0: list[0]=5, 5 != 9, continue
i=1: list[1]=3, 3 != 9, continue
i=2: list[2]=8, 8 != 9, continue
i=3: list[3]=1, 1 != 9, continue
i=4: list[4]=9, 9 == 9, found! return 4</code></pre>
          <p>Complexity: in the worst case (target is last or missing entirely) — <strong>O(n)</strong>.
          In the best case (target is first) — O(1).</p>

          <h3>Binary Search</h3>
          <p>If the list is <strong>sorted</strong>, a much more efficient approach is possible:
          check the middle element each time, and depending on whether the target is greater or
          smaller, cut the search range in half.</p>
          <pre><code>function binary_search(list, target):
    left = 0
    right = length(list) - 1
    while left <= right:
        mid = (left + right) / 2  // integer division
        if list[mid] == target:
            return mid
        if list[mid] < target:
            left = mid + 1   // search right half
        else:
            right = mid - 1  // search left half
    return -1  // not found</code></pre>

          <h4>Worked example</h4>
          <p>Sorted list: <code>[1, 3, 5, 7, 9, 11, 13, 15]</code> (8 elements, indices 0-7),
          target: <code>13</code>.</p>
          <pre><code>Step 1: left=0, right=7, mid=3, list[3]=7. 7 < 13, so left = 4
Step 2: left=4, right=7, mid=5, list[5]=11. 11 < 13, so left = 6
Step 3: left=6, right=7, mid=6, list[6]=13. Found! return 6</code></pre>
          <p>Only 3 comparisons were needed for an 8-element list. Even in a sorted list of 1
          million elements, binary search needs only about 20 comparisons, since the search range
          is cut in half at every step: log₂(1,000,000) ≈ 20.</p>

          <h3>Comparing linear and binary search</h3>
          <table>
            <tr><th>Property</th><th>Linear search</th><th>Binary search</th></tr>
            <tr><td>Worst-case complexity</td><td>O(n)</td><td>O(log n)</td></tr>
            <tr><td>Requires sorted list</td><td>No</td><td>Yes</td></tr>
            <tr><td>Implementation</td><td>Very simple</td><td>Slightly more complex</td></tr>
            <tr><td>Comparisons for 1M items</td><td>~1,000,000</td><td>~20</td></tr>
          </table>

          <div class="callout">
            <strong>Important caveat:</strong> Binary search is faster, but not free — the list
            must first be sorted (usually O(n log n) time). If a list is searched only once, the
            cost of sorting might outweigh the benefit. But if the same list is searched many
            times, sorting it upfront pays off enormously.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Binar qidiruvni ishlatish uchun ro'yxat qanday bo'lishi kerak?", en: "What must be true of a list to use binary search?" },
          options: [
            { uz: "Ro'yxat saralangan bo'lishi kerak", en: "The list must be sorted" },
            { uz: "Ro'yxat juft sonli elementlardan iborat bo'lishi kerak", en: "The list must have an even number of elements" },
            { uz: "Ro'yxat faqat musbat sonlardan iborat bo'lishi kerak", en: "The list must contain only positive numbers" },
            { uz: "Hech qanday shart yo'q", en: "There is no requirement" },
          ],
          correct: 0,
        },
        {
          q: { uz: "1,024 elementli saralangan ro'yxatda binar qidiruv taxminan nechta taqqoslash talab qiladi?", en: "Roughly how many comparisons does binary search need for a sorted list of 1,024 elements?" },
          options: [
            { uz: "~1024", en: "~1024" },
            { uz: "~512", en: "~512" },
            { uz: "~10", en: "~10" },
            { uz: "~2", en: "~2" },
          ],
          correct: 2,
        },
        {
          q: { uz: "Chiziqli qidiruvning eng yomon holatdagi murakkabligi qanday?", en: "What is the worst-case complexity of linear search?" },
          options: [
            { uz: "O(1)", en: "O(1)" },
            { uz: "O(log n)", en: "O(log n)" },
            { uz: "O(n)", en: "O(n)" },
            { uz: "O(n²)", en: "O(n²)" },
          ],
          correct: 2,
        },
      ],
    },

    {
      id: "algorithms-03-sorting",
      title: { uz: "Saralash algoritmlari: bubble, merge va quick sort", en: "Sorting Algorithms: Bubble, Merge, and Quick Sort" },
      content: {
        uz: `
          <p>Saralash (sorting) — ro'yxat elementlarini ma'lum tartibda (odatda o'sish tartibida)
          joylashtirish jarayoni. Bu ko'plab boshqa algoritmlar (masalan, binar qidiruv) uchun
          zaruriy oldindan shart bo'lgani sababli, CS da eng ko'p tadqiq qilingan masalalardan
          biri hisoblanadi. Keling, uchta klassik saralash algoritmini ko'rib chiqamiz —
          sodda, lekin sekin (bubble sort) dan boshlab, samarali (merge sort, quick sort) gacha.</p>

          <h3>Bubble Sort (Pufakcha saralash)</h3>
          <p>Eng oddiy g'oya: qo'shni elementlarni juftma-juft taqqoslab, agar noto'g'ri tartibda
          bo'lsa, ularni almashtiramiz (swap). Bu jarayonni butun ro'yxat bo'ylab bir necha marta
          takrorlaymiz, toki hech qanday almashtirish kerak bo'lmay qolguncha. Katta elementlar
          asta-sekin ro'yxat oxiriga "ko'tarilib" boradi — xuddi suvdagi pufakchalar kabi.</p>
          <pre><code>funksiya bubble_sort(royxat):
    n = royxat_uzunligi
    takrorla (n-1) marta:
        almashtirish_boldi = yolg'on
        har bir i uchun 0 dan n-2 gacha:
            agar royxat[i] > royxat[i+1] bo'lsa:
                almashtir(royxat[i], royxat[i+1])
                almashtirish_boldi = rost
        agar almashtirish_boldi == yolg'on bo'lsa:
            tsikldan chiq  // ro'yxat allaqachon saralangan</code></pre>

          <h4>Misol bilan tahlil: [5, 2, 4, 1]</h4>
          <pre><code>1-o'tish: [5,2,4,1] -> taqqoslash (5,2): almashtir -> [2,5,4,1]
          taqqoslash (5,4): almashtir -> [2,4,5,1]
          taqqoslash (5,1): almashtir -> [2,4,1,5]
2-o'tish: [2,4,1,5] -> taqqoslash (2,4): joyida qoladi
          taqqoslash (4,1): almashtir -> [2,1,4,5]
          taqqoslash (4,5): joyida qoladi
3-o'tish: [2,1,4,5] -> taqqoslash (2,1): almashtir -> [1,2,4,5]
          qolganlari joyida -> almashtirish bo'lmadi, tugadi

Natija: [1, 2, 4, 5]</code></pre>
          <p>Murakkabligi: eng yomon va o'rtacha holatda <strong>O(n²)</strong>, chunki ikkita
          ichma-ich sikl bor. Fazoviy murakkabligi O(1) — qo'shimcha xotira deyarli kerak emas
          (joyida saralash / in-place).</p>

          <h3>Merge Sort (Birlashtirib saralash)</h3>
          <p>Merge sort "böl va hukmronlik qil" (divide and conquer) strategiyasiga asoslanadi:
          ro'yxatni ikkiga bo'lamiz, har bir yarmini rekursiv tarzda saralaymiz, so'ngra ikkita
          saralangan yarmni birlashtiramiz (merge).</p>
          <pre><code>funksiya merge_sort(royxat):
    agar royxat_uzunligi <= 1 bo'lsa:
        qaytar royxat  // allaqachon saralangan
    orta = royxat_uzunligi / 2
    chap = merge_sort(royxat[0:orta])
    ong = merge_sort(royxat[orta:oxiri])
    qaytar birlashtir(chap, ong)

funksiya birlashtir(chap, ong):
    natija = bo'sh royxat
    mobaynida chap va ong bo'sh emas:
        agar chap[0] <= ong[0] bo'lsa:
            natija.qoshish(chap[0]); chapdan olib tashla
        aks holda:
            natija.qoshish(ong[0]); ongdan olib tashla
    qolgan elementlarni natijaga qo'shish
    qaytar natija</code></pre>

          <h4>Misol bilan tahlil: [5, 2, 4, 1]</h4>
          <pre><code>Bo'lish:   [5,2,4,1] -> [5,2] va [4,1]
           [5,2] -> [5] va [2]
           [4,1] -> [4] va [1]

Birlashtirish: [5] va [2] -> [2,5]
               [4] va [1] -> [1,4]
               [2,5] va [1,4] -> taqqoslash: 1<2 -> [1]
                                  2<4 -> [1,2]
                                  4<5 -> [1,2,4]
                                  5 qoldi -> [1,2,4,5]

Natija: [1, 2, 4, 5]</code></pre>
          <p>Murakkabligi: har doim <strong>O(n log n)</strong> — bo'lish log n bosqich, har
          bosqichda barcha elementlarni birlashtirish O(n) vaqt oladi. Fazoviy murakkabligi
          O(n), chunki birlashtirish uchun qo'shimcha massivlar yaratiladi.</p>

          <h3>Quick Sort (Tez saralash)</h3>
          <p>Quick sort ham "böl va hukmronlik qil" strategiyasidan foydalanadi, lekin boshqacha
          yondashuv bilan: ro'yxatdan bitta <strong>pivot</strong> (tayanch element) tanlanadi,
          so'ng barcha elementlar pivotdan kichiklari chapga, kattalari o'ngga taqsimlanadi
          (partitioning). Keyin har ikkala qism rekursiv tarzda saralanadi.</p>
          <pre><code>funksiya quick_sort(royxat):
    agar royxat_uzunligi <= 1 bo'lsa:
        qaytar royxat
    pivot = royxat[oxirgi element]
    kichiklar = pivotdan kichik barcha elementlar
    kattalar = pivotdan katta yoki teng barcha elementlar
    qaytar quick_sort(kichiklar) + [pivot] + quick_sort(kattalar)</code></pre>

          <h4>Misol bilan tahlil: [5, 2, 4, 1], pivot = oxirgi element</h4>
          <pre><code>[5,2,4,1], pivot=1
  kichiklar (1 dan kichik): []
  kattalar (1 dan katta yoki teng): [5,2,4]
  -> [] + [1] + quick_sort([5,2,4])

quick_sort([5,2,4]), pivot=4
  kichiklar: [2]
  kattalar: [5]
  -> quick_sort([2]) + [4] + quick_sort([5]) = [2] + [4] + [5] = [2,4,5]

Yakuniy natija: [1] + [2,4,5] = [1, 2, 4, 5]</code></pre>
          <p>Murakkabligi: o'rtacha holatda <strong>O(n log n)</strong>, lekin eng yomon holatda
          (masalan, pivot doim eng kichik yoki eng katta element bo'lib chiqsa, saralangan
          ro'yxatda) — <strong>O(n²)</strong>. Amalda pivotni tasodifiy tanlash bu yomon holatni
          kamdan-kam uchraydigan qiladi, shuning uchun quick sort amaliyotda odatda merge sortdan
          ham tezroq ishlaydi (kam xotira ishlatgani va yaxshi keshlanishi tufayli).</p>

          <h3>Uchta algoritmni solishtirish</h3>
          <table>
            <tr><th>Algoritm</th><th>O'rtacha holat</th><th>Eng yomon holat</th><th>Xotira</th><th>Barqarorlik*</th></tr>
            <tr><td>Bubble Sort</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>Ha</td></tr>
            <tr><td>Merge Sort</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n)</td><td>Ha</td></tr>
            <tr><td>Quick Sort</td><td>O(n log n)</td><td>O(n²)</td><td>O(log n)</td><td>Yo'q</td></tr>
          </table>
          <p>*Barqarorlik (stability) — bir xil qiymatga ega elementlarning nisbiy tartibi
          saralashdan keyin ham saqlanib qolishini bildiradi.</p>

          <div class="callout">
            <strong>Qachon qaysi birini ishlatish kerak?</strong> Bubble sort faqat o'quv
            maqsadida yoki juda kichik ro'yxatlar uchun mos. Katta hajmdagi real loyihalarda
            odatda quick sort (tezligi uchun) yoki merge sort (barqarorligi va kafolatlangan
            O(n log n) uchun) ishlatiladi. Ko'p dasturlash tillarining standart kutubxonalari
            (masalan, Python, Java) bu ikkalasining gibrid variantlaridan foydalanadi.</p>
          </div>
        `,
        en: `
          <p>Sorting means arranging list elements in a particular order (usually ascending).
          Because it's a prerequisite for many other algorithms (such as binary search), it's one
          of the most studied problems in CS. Let's look at three classic sorting algorithms —
          starting with the simple but slow bubble sort, then moving to the efficient merge sort
          and quick sort.</p>

          <h3>Bubble Sort</h3>
          <p>The simplest idea: compare adjacent elements pairwise, and swap them if they're out of
          order. Repeat this pass over the whole list until no swaps are needed. Large elements
          gradually "bubble up" to the end of the list — like bubbles rising in water.</p>
          <pre><code>function bubble_sort(list):
    n = length(list)
    repeat (n-1) times:
        swapped = false
        for each i from 0 to n-2:
            if list[i] > list[i+1]:
                swap(list[i], list[i+1])
                swapped = true
        if swapped == false:
            break  // list is already sorted</code></pre>

          <h4>Worked example: [5, 2, 4, 1]</h4>
          <pre><code>Pass 1: [5,2,4,1] -> compare (5,2): swap -> [2,5,4,1]
        compare (5,4): swap -> [2,4,5,1]
        compare (5,1): swap -> [2,4,1,5]
Pass 2: [2,4,1,5] -> compare (2,4): stays
        compare (4,1): swap -> [2,1,4,5]
        compare (4,5): stays
Pass 3: [2,1,4,5] -> compare (2,1): swap -> [1,2,4,5]
        rest stay -> no swaps, done

Result: [1, 2, 4, 5]</code></pre>
          <p>Complexity: <strong>O(n²)</strong> in the worst and average case, due to two nested
          loops. Space complexity is O(1) — barely any extra memory is needed (it sorts
          in-place).</p>

          <h3>Merge Sort</h3>
          <p>Merge sort follows the "divide and conquer" strategy: split the list in half,
          recursively sort each half, then merge the two sorted halves back together.</p>
          <pre><code>function merge_sort(list):
    if length(list) <= 1:
        return list  // already sorted
    mid = length(list) / 2
    left = merge_sort(list[0:mid])
    right = merge_sort(list[mid:end])
    return merge(left, right)

function merge(left, right):
    result = empty list
    while left and right are both non-empty:
        if left[0] <= right[0]:
            result.append(left[0]); remove from left
        else:
            result.append(right[0]); remove from right
    append any remaining elements to result
    return result</code></pre>

          <h4>Worked example: [5, 2, 4, 1]</h4>
          <pre><code>Split:  [5,2,4,1] -> [5,2] and [4,1]
        [5,2] -> [5] and [2]
        [4,1] -> [4] and [1]

Merge:  [5] and [2] -> [2,5]
        [4] and [1] -> [1,4]
        [2,5] and [1,4] -> compare: 1<2 -> [1]
                            2<4 -> [1,2]
                            4<5 -> [1,2,4]
                            5 remains -> [1,2,4,5]

Result: [1, 2, 4, 5]</code></pre>
          <p>Complexity: always <strong>O(n log n)</strong> — splitting takes log n levels, and
          merging at each level takes O(n) time. Space complexity is O(n), since merging creates
          new temporary arrays.</p>

          <h3>Quick Sort</h3>
          <p>Quick sort also uses "divide and conquer," but with a different approach: pick one
          <strong>pivot</strong> element from the list, then partition all elements smaller than
          the pivot to the left and larger ones to the right. Then recursively sort both parts.</p>
          <pre><code>function quick_sort(list):
    if length(list) <= 1:
        return list
    pivot = list[last element]
    smaller = all elements less than pivot
    larger = all elements greater than or equal to pivot
    return quick_sort(smaller) + [pivot] + quick_sort(larger)</code></pre>

          <h4>Worked example: [5, 2, 4, 1], pivot = last element</h4>
          <pre><code>[5,2,4,1], pivot=1
  smaller (< 1): []
  larger (>= 1): [5,2,4]
  -> [] + [1] + quick_sort([5,2,4])

quick_sort([5,2,4]), pivot=4
  smaller: [2]
  larger: [5]
  -> quick_sort([2]) + [4] + quick_sort([5]) = [2] + [4] + [5] = [2,4,5]

Final result: [1] + [2,4,5] = [1, 2, 4, 5]</code></pre>
          <p>Complexity: <strong>O(n log n)</strong> on average, but <strong>O(n²)</strong> in the
          worst case (e.g., when the pivot is always the smallest or largest element, as with an
          already-sorted list). In practice, choosing the pivot randomly makes this bad case rare,
          so quick sort often outperforms even merge sort in practice (due to lower memory use and
          better cache behavior).</p>

          <h3>Comparing the three algorithms</h3>
          <table>
            <tr><th>Algorithm</th><th>Average case</th><th>Worst case</th><th>Memory</th><th>Stable*</th></tr>
            <tr><td>Bubble Sort</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>Yes</td></tr>
            <tr><td>Merge Sort</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n)</td><td>Yes</td></tr>
            <tr><td>Quick Sort</td><td>O(n log n)</td><td>O(n²)</td><td>O(log n)</td><td>No</td></tr>
          </table>
          <p>*Stability means elements with equal values keep their relative order after sorting.</p>

          <div class="callout">
            <strong>When to use which?</strong> Bubble sort is really only suitable for teaching or
            very small lists. Real-world projects at scale typically use quick sort (for speed) or
            merge sort (for stability and a guaranteed O(n log n)). Standard libraries in many
            languages (e.g., Python, Java) actually use hybrid variants of these two.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Bubble sortning o'rtacha va eng yomon holatdagi murakkabligi qanday?", en: "What is bubble sort's average and worst-case complexity?" },
          options: [
            { uz: "O(n log n)", en: "O(n log n)" },
            { uz: "O(n)", en: "O(n)" },
            { uz: "O(n²)", en: "O(n²)" },
            { uz: "O(log n)", en: "O(log n)" },
          ],
          correct: 2,
        },
        {
          q: { uz: "Merge sort qaysi strategiyaga asoslangan?", en: "Which strategy is merge sort based on?" },
          options: [
            { uz: "Greedy (ochko'z) strategiya", en: "Greedy strategy" },
            { uz: "Böl va hukmronlik qil (divide and conquer)", en: "Divide and conquer" },
            { uz: "Dinamik dasturlash", en: "Dynamic programming" },
            { uz: "Brute force", en: "Brute force" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Quick sortning eng yomon holatdagi murakkabligi nechaga teng va qachon yuzaga keladi?", en: "What is quick sort's worst-case complexity, and when does it occur?" },
          options: [
            { uz: "O(log n), pivot tasodifiy tanlanganda", en: "O(log n), when the pivot is chosen randomly" },
            { uz: "O(n²), pivot doim eng kichik yoki eng katta element bo'lganda", en: "O(n²), when the pivot is always the smallest or largest element" },
            { uz: "O(n log n), har doim", en: "O(n log n), always" },
            { uz: "O(1), ro'yxat bo'sh bo'lganda", en: "O(1), when the list is empty" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "algorithms-04-greedy",
      title: { uz: "Ochko'z algoritmlar (Greedy)", en: "Greedy Algorithms" },
      content: {
        uz: `
          <p><strong>Ochko'z (greedy) algoritm</strong> — bu har bir qadamda, kelajakni
          o'ylamasdan, o'sha lahzada eng yaxshi ko'ringan tanlovni qiladigan strategiya. G'oya
          shuki: agar biz har bir qadamda "mahalliy optimal" (locally optimal) qarorni qabul
          qilsak, ba'zi masalalarda bu bizni "global optimal" (butun masala uchun eng yaxshi)
          yechimga olib keladi. Muhim ogohlantirish: bu <em>har doim</em> ishlamaydi — ba'zi
          masalalar uchun greedy yondashuv noto'g'ri (optimal bo'lmagan) natija beradi.</p>

          <h3>Greedy algoritmning asosiy g'oyasi</h3>
          <p>Greedy algoritm quyidagi tuzilishga ega bo'ladi:</p>
          <ol>
            <li>Mumkin bo'lgan tanlovlar orasidan hozircha eng yaxshi ko'ringanini tanla.</li>
            <li>Bu tanlovni qat'iy qabul qil — orqaga qaytib qayta ko'rib chiqma (backtracking
            yo'q).</li>
            <li>Masala kichraygan hodisada qadamni takrorla, toki masala to'liq yechilguncha.</li>
          </ol>
          <p>Bu yondashuvning afzalligi — u odatda juda tez (ko'pincha O(n log n) yoki O(n))
          va oson tushuniladi. Kamchiligi — u har doim to'g'ri (optimal) javob berishini isbotlash
          kerak, aks holda noto'g'ri natijaga olib kelishi mumkin.</p>

          <h3>Klassik misol: tanga qaytarish masalasi (Coin Change)</h3>
          <p>Faraz qilaylik, sizda 1, 5, 10, 25 tiyinlik tangalar bor va 41 tiyin qaytarishingiz
          kerak, buning uchun eng kam sondagi tanga ishlatib. Greedy strategiya: har doim eng
          katta mumkin bo'lgan tangani tanlaymiz.</p>
          <pre><code>Qaytarish kerak: 41
1. Eng katta tanga <= 41: 25. Tanla. Qoldi: 41-25=16. Tangalar: [25]
2. Eng katta tanga <= 16: 10. Tanla. Qoldi: 16-10=6. Tangalar: [25,10]
3. Eng katta tanga <= 6: 5. Tanla. Qoldi: 6-5=1. Tangalar: [25,10,5]
4. Eng katta tanga <= 1: 1. Tanla. Qoldi: 1-1=0. Tangalar: [25,10,5,1]

Natija: 4 ta tanga (25+10+5+1=41)</code></pre>
          <p>Bu misolda greedy strategiya haqiqatan ham eng optimal (eng kam sondagi tanga)
          yechimni beradi. Ammo bu tanga nominallariga bog'liq! Agar tangalar to'plami
          <code>{1, 3, 4}</code> bo'lsa va 6 ni qaytarish kerak bo'lsa, greedy 4+1+1 = 3 ta tanga
          tanlaydi, holbuki optimal yechim 3+3 = 2 ta tanga edi. Demak, greedy coin change faqat
          ma'lum "yaxshi" tanga tizimlarida (masalan, AQSh yoki O'zbekiston tanga nominallarida)
          to'g'ri ishlaydi, umumiy holatda esa bu masala dinamik dasturlash bilan yechiladi.</p>

          <h3>Klassik misol: faoliyatni tanlash masalasi (Activity Selection)</h3>
          <p>Bir xonada bir nechta tadbir o'tkazish so'raladi, har birining boshlanish va tugash
          vaqti bor. Maqsad — bir vaqtda faqat bitta tadbir bo'lishini ta'minlagan holda,
          <strong>maksimal sondagi</strong> tadbirni tanlash. Greedy strategiya: har doim
          <strong>eng erta tugaydigan</strong> tadbirni tanlaymiz (chunki u xonani tezroq bo'shatadi,
          qolgan tadbirlar uchun ko'proq joy qoldiradi).</p>
          <pre><code>Tadbirlar (boshlanish, tugash): (1,4), (3,5), (0,6), (5,7), (8,9), (5,9)
Tugash vaqti bo'yicha saralaymiz: (1,4), (3,5), (0,6), (5,7), (8,9), (5,9)

1. (1,4) ni tanla. Oxirgi tugash = 4
2. (3,5): boshlanishi 3 < 4, mos kelmaydi, o'tkazib yubor
3. (0,6): boshlanishi 0 < 4, mos kelmaydi, o'tkazib yubor
4. (5,7): boshlanishi 5 >= 4, tanla. Oxirgi tugash = 7
5. (8,9): boshlanishi 8 >= 7, tanla. Oxirgi tugash = 9
6. (5,9): boshlanishi 5 < 9, mos kelmaydi

Natija: (1,4), (5,7), (8,9) — jami 3 ta tadbir</code></pre>
          <p>Bu masalada greedy strategiya <strong>har doim</strong> optimal yechim beradi — buni
          matematik isbotlash mumkin (almashtirish argumenti / exchange argument orqali).</p>

          <h3>Greedy qachon ishlaydi?</h3>
          <p>Greedy algoritm faqat masala ikkita xususiyatga ega bo'lganda kafolatlangan optimal
          natija beradi:</p>
          <ul>
            <li><strong>Greedy tanlov xususiyati (greedy choice property)</strong> — mahalliy
            optimal tanlov global optimal yechimning bir qismi bo'lishi mumkin.</li>
            <li><strong>Optimal kichik tuzilma (optimal substructure)</strong> — masalaning optimal
            yechimi uning kichik masalalarining optimal yechimlaridan tuzilishi mumkin.</li>
          </ul>

          <div class="callout">
            <strong>Ogohlantirish:</strong> Greedy algoritmlar tez va sodda, lekin ular "ko'r"
            strategiya — orqaga qaytib qarorni qayta ko'rib chiqmaydi. Shuning uchun har doim
            yangi masalaga greedy yondashuvni qo'llashdan oldin, u haqiqatan ham optimal natija
            berishini isbotlash yoki tekshirish kerak. Aks holda dinamik dasturlash kabi to'liqroq
            usullarga murojaat qilish lozim.</p>
          </div>
        `,
        en: `
          <p>A <strong>greedy algorithm</strong> is a strategy that, at every step, makes whatever
          choice looks best right now, without considering the future. The idea is: if we make the
          "locally optimal" decision at each step, for some problems this leads us to the
          "globally optimal" solution for the whole problem. Important warning: this does
          <em>not</em> always work — for some problems, the greedy approach produces an incorrect
          (suboptimal) result.</p>

          <h3>The core idea of greedy algorithms</h3>
          <p>A greedy algorithm follows this structure:</p>
          <ol>
            <li>Among the available choices, pick whichever looks best right now.</li>
            <li>Commit to that choice permanently — never go back and reconsider it (no
            backtracking).</li>
            <li>Repeat the step on the shrunken problem, until the whole problem is solved.</li>
          </ol>
          <p>The advantage of this approach is that it's usually very fast (often O(n log n) or
          O(n)) and easy to understand. The drawback is that you must prove it always gives the
          correct (optimal) answer, otherwise it can lead to a wrong result.</p>

          <h3>Classic example: the coin change problem</h3>
          <p>Suppose you have coins worth 1, 5, 10, and 25 cents, and need to give 41 cents in
          change using the fewest coins possible. The greedy strategy: always pick the largest
          possible coin.</p>
          <pre><code>Amount to give: 41
1. Largest coin <= 41: 25. Pick it. Remaining: 41-25=16. Coins: [25]
2. Largest coin <= 16: 10. Pick it. Remaining: 16-10=6. Coins: [25,10]
3. Largest coin <= 6: 5. Pick it. Remaining: 6-5=1. Coins: [25,10,5]
4. Largest coin <= 1: 1. Pick it. Remaining: 1-1=0. Coins: [25,10,5,1]

Result: 4 coins (25+10+5+1=41)</code></pre>
          <p>In this case, the greedy strategy genuinely gives the optimal (fewest-coin) solution.
          But this depends on the coin denominations! If the coin set is <code>{1, 3, 4}</code>
          and we need to make 6, greedy picks 4+1+1 = 3 coins, whereas the optimal solution is
          3+3 = 2 coins. So greedy coin change only works correctly for certain "well-behaved" coin
          systems (like US or Uzbek denominations); in the general case this problem is solved with
          dynamic programming.</p>

          <h3>Classic example: the activity selection problem</h3>
          <p>Several events request the use of a single room, each with a start and end time. The
          goal is to select the <strong>maximum number</strong> of events while ensuring only one
          event happens at a time. The greedy strategy: always pick the event that
          <strong>finishes earliest</strong> (since it frees the room soonest, leaving more room
          for the remaining events).</p>
          <pre><code>Events (start, end): (1,4), (3,5), (0,6), (5,7), (8,9), (5,9)
Sort by finish time: (1,4), (3,5), (0,6), (5,7), (8,9), (5,9)

1. Pick (1,4). Last finish = 4
2. (3,5): starts at 3 < 4, conflicts, skip
3. (0,6): starts at 0 < 4, conflicts, skip
4. (5,7): starts at 5 >= 4, pick. Last finish = 7
5. (8,9): starts at 8 >= 7, pick. Last finish = 9
6. (5,9): starts at 5 < 9, conflicts, skip

Result: (1,4), (5,7), (8,9) — 3 events total</code></pre>
          <p>For this problem, the greedy strategy <strong>always</strong> gives the optimal
          solution — this can be proven mathematically (via an exchange argument).</p>

          <h3>When does greedy work?</h3>
          <p>A greedy algorithm is guaranteed to produce an optimal result only when the problem
          has two properties:</p>
          <ul>
            <li><strong>Greedy choice property</strong> — a locally optimal choice can be part of a
            globally optimal solution.</li>
            <li><strong>Optimal substructure</strong> — an optimal solution to the problem can be
            built from optimal solutions to its subproblems.</li>
          </ul>

          <div class="callout">
            <strong>Warning:</strong> Greedy algorithms are fast and simple, but they're a "blind"
            strategy — they never go back and reconsider a decision. So before applying a greedy
            approach to a new problem, you must always prove or verify that it truly yields an
            optimal result. Otherwise, you should turn to more thorough methods like dynamic
            programming.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Greedy algoritm har bir qadamda nima qiladi?", en: "What does a greedy algorithm do at each step?" },
          options: [
            { uz: "Barcha mumkin yechimlarni sanab chiqadi", en: "Enumerates all possible solutions" },
            { uz: "Kelajakni hisobga olmasdan, hozirgi eng yaxshi ko'ringan tanlovni qiladi", en: "Makes whatever choice looks best right now, without considering the future" },
            { uz: "Qarorlarni orqaga qaytib qayta ko'rib chiqadi", en: "Goes back and reconsiders its decisions" },
            { uz: "Har doim eng kichik elementni tanlaydi", en: "Always picks the smallest element" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Tanga qaytarish masalasida greedy strategiya qachon noto'g'ri natija berishi mumkin?", en: "When can the greedy strategy give a wrong result in the coin change problem?" },
          options: [
            { uz: "Tanga nominallari 'yaxshi' tizim (masalan 1,5,10,25) bo'lmaganda, masalan {1,3,4}", en: "When the coin denominations aren't a 'well-behaved' system, e.g. {1,3,4}" },
            { uz: "Faqat qaytariladigan summa juft son bo'lganda", en: "Only when the amount to give is an even number" },
            { uz: "Greedy hech qachon noto'g'ri natija bermaydi", en: "Greedy never gives a wrong result" },
            { uz: "Faqat summa 0 bo'lganda", en: "Only when the amount is 0" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Faoliyatni tanlash masalasida greedy strategiya qaysi tanlovni ustuvor qiladi?", en: "In the activity selection problem, which choice does the greedy strategy prioritize?" },
          options: [
            { uz: "Eng uzoq davom etadigan tadbirni", en: "The event that lasts longest" },
            { uz: "Eng erta boshlanadigan tadbirni", en: "The event that starts earliest" },
            { uz: "Eng erta tugaydigan tadbirni", en: "The event that finishes earliest" },
            { uz: "Eng ko'p ishtirokchisi bo'lgan tadbirni", en: "The event with the most participants" },
          ],
          correct: 2,
        },
      ],
    },

    {
      id: "algorithms-05-dynamic-programming",
      title: { uz: "Dinamik dasturlash (Dynamic Programming)", en: "Dynamic Programming" },
      content: {
        uz: `
          <p><strong>Dinamik dasturlash (Dynamic Programming, DP)</strong> — murakkab masalani
          kichikroq kichik masalalarga (subproblems) bo'lib, ularning yechimlarini
          <strong>saqlab qo'yish</strong> (kesh, memoization) orqali takroriy hisoblashlardan qochish
          strategiyasi. DP nomi biroz chalkash tuyulishi mumkin — bu odatdagi "dastur yozish" bilan
          bog'liq emas, balki matematik optimallashtirish usuli hisoblanadi.</p>

          <h3>DP qachon qo'llaniladi?</h3>
          <p>Dinamik dasturlash quyidagi ikkita xususiyatga ega masalalar uchun mos keladi:</p>
          <ul>
            <li><strong>Bir-biriga ustma-ust tushadigan kichik masalalar (overlapping
            subproblems)</strong> — masalani rekursiv yechishda bir xil kichik masala bir necha
            marta qayta-qayta hisoblanadi.</li>
            <li><strong>Optimal kichik tuzilma (optimal substructure)</strong> — katta masalaning
            optimal yechimi uning kichik masalalarining optimal yechimlaridan tuzilishi mumkin
            (greedy bilan umumiy xususiyat, lekin DP kichik masalalarni <em>hammasini</em> ko'rib
            chiqadi, greedy esa faqat bittasini tanlaydi).</li>
          </ul>

          <h3>Klassik misol: Fibonachchi sonlari</h3>
          <p>Fibonachchi ketma-ketligi: F(0)=0, F(1)=1, F(n) = F(n-1) + F(n-2). Agar buni sodda
          rekursiya bilan hisoblasak:</p>
          <pre><code>funksiya fib(n):
    agar n <= 1 bo'lsa: qaytar n
    qaytar fib(n-1) + fib(n-2)</code></pre>
          <p>Bu yechim to'g'ri, lekin juda sekin — F(5) ni hisoblash uchun F(3) ikki marta,
          F(2) uch marta qayta hisoblanadi:</p>
          <pre><code>                    fib(5)
                 /          \\
             fib(4)          fib(3)
            /      \\        /      \\
        fib(3)    fib(2)  fib(2)   fib(1)
        /    \\
    fib(2)  fib(1)   <- fib(2) va fib(3) bir necha marta qayta hisoblanmoqda!</code></pre>
          <p>Bu rekursiyaning murakkabligi O(2ⁿ) — eksponensial, chunki har chaqiruv ikkita
          yangi chaqiruv yaratadi. <strong>Memoization</strong> (natijalarni keshda saqlash)
          yordamida buni tuzatamiz:</p>
          <pre><code>kesh = bo'sh xarita (map)
funksiya fib_memo(n):
    agar n <= 1 bo'lsa: qaytar n
    agar n keshda mavjud bo'lsa: qaytar kesh[n]
    natija = fib_memo(n-1) + fib_memo(n-2)
    kesh[n] = natija
    qaytar natija</code></pre>
          <p>Endi har bir F(k) faqat bir marta hisoblanadi, murakkablik O(n) ga tushadi —
          eksponensialdan chiziqligacha! Buni "yuqoridan pastga" (top-down) DP deb ataymiz.
          Alternativ variant — "pastdan yuqoriga" (bottom-up), ya'ni kichik qiymatlardan
          boshlab jadval to'ldirib borish:</p>
          <pre><code>funksiya fib_bottom_up(n):
    jadval = massiv uzunligi n+1
    jadval[0] = 0
    jadval[1] = 1
    har bir i uchun 2 dan n gacha:
        jadval[i] = jadval[i-1] + jadval[i-2]
    qaytar jadval[n]</code></pre>

          <h3>Klassik misol: ryukzak masalasiga kirish (Knapsack)</h3>
          <p>0/1 ryukzak masalasi: sizda sig'imi <code>W</code> bo'lgan ryukzak bor, va har biri
          o'z og'irligi (weight) va qiymati (value) bo'lgan buyumlar to'plami bor. Maqsad — umumiy
          og'irlik W dan oshmagan holda, umumiy qiymatni maksimallashtiradigan buyumlar
          to'plamini tanlash (har bir buyum yo butunlay olinadi, yo umuman olinmaydi).</p>
          <p>Bu masalani greedy bilan yechish umuman ishlamaydi (masalan, "eng qimmatli buyumni
          olish" strategiyasi ko'p hollarda noto'g'ri natija beradi), chunki bu yerda "mahalliy
          eng yaxshi tanlov" umumiy optimal yechimga olib kelmaydi. Buning o'rniga DP jadval
          quramiz: <code>dp[i][w]</code> — dastlabki <code>i</code> ta buyum orasidan, sig'im
          <code>w</code> bo'lganda erishish mumkin bo'lgan maksimal qiymat.</p>
          <pre><code>har bir buyum i va sig'im w uchun:
    agar i-buyumning og'irligi > w bo'lsa:
        dp[i][w] = dp[i-1][w]  // buyumni ololmaymiz, o'tkazib yuboramiz
    aks holda:
        dp[i][w] = max(
            dp[i-1][w],                                  // buyumni olmaymiz
            dp[i-1][w - og'irlik(i)] + qiymat(i)          // buyumni olamiz
        )</code></pre>
          <p>Bu yerdagi asosiy g'oya: har bir buyum uchun ikkita variantni ("olamiz" yoki
          "olmaymiz") ko'rib chiqib, ulardan yaxshirog'ini tanlaymiz, va bu qarorlarni jadvalda
          saqlab, qayta hisoblamaymiz. Bu masalaning murakkabligi O(n × W) ga teng — bu
          "pseudo-polynomial" murakkablik deb ataladi.</p>

          <h3>DP ning ikki asosiy usuli</h3>
          <table>
            <tr><th>Usul</th><th>Ta'rifi</th><th>Afzalligi</th></tr>
            <tr><td>Top-down (memoization)</td><td>Rekursiya + kesh</td><td>Yozish oson, faqat kerakli kichik masalalar hisoblanadi</td></tr>
            <tr><td>Bottom-up (tabulation)</td><td>Kichikdan kattaga jadval to'ldirish</td><td>Rekursiya xarajatisiz, ko'pincha tezroq va xotira jihatidan optimallashtirsa bo'ladi</td></tr>
          </table>

          <div class="callout">
            <strong>Greedy va DP orasidagi farq:</strong> Greedy har bir qadamda faqat bitta
            (ko'rinishda eng yaxshi) tanlovni qiladi va orqaga qaytmaydi. DP esa barcha mumkin
            variantlarni (kichik masalalar orqali) ko'rib chiqadi va ular orasidan haqiqatan ham
            eng yaxshisini tanlaydi — shuning uchun DP sekinroq, lekin har doim to'g'ri (optimal)
            natija kafolatlaydi, agar masala optimal kichik tuzilmaga ega bo'lsa.</p>
          </div>
        `,
        en: `
          <p><strong>Dynamic Programming (DP)</strong> is a strategy for breaking a complex problem
          into smaller subproblems and avoiding redundant recomputation by <strong>storing</strong>
          their solutions (caching, memoization). The name can be a bit misleading — it has nothing
          to do with "programming" in the everyday sense; it's a mathematical optimization
          technique.</p>

          <h3>When does DP apply?</h3>
          <p>Dynamic programming is well suited to problems with two properties:</p>
          <ul>
            <li><strong>Overlapping subproblems</strong> — when solving the problem recursively,
            the same smaller subproblem gets recomputed over and over.</li>
            <li><strong>Optimal substructure</strong> — the optimal solution to the big problem can
            be built from optimal solutions to its subproblems (a property shared with greedy, but
            DP considers <em>all</em> subproblems while greedy commits to just one choice).</li>
          </ul>

          <h3>Classic example: Fibonacci numbers</h3>
          <p>The Fibonacci sequence: F(0)=0, F(1)=1, F(n) = F(n-1) + F(n-2). If we compute this
          with plain recursion:</p>
          <pre><code>function fib(n):
    if n <= 1: return n
    return fib(n-1) + fib(n-2)</code></pre>
          <p>This is correct, but very slow — computing F(5) recomputes F(3) twice, F(2) three
          times:</p>
          <pre><code>                    fib(5)
                 /          \\
             fib(4)          fib(3)
            /      \\        /      \\
        fib(3)    fib(2)  fib(2)   fib(1)
        /    \\
    fib(2)  fib(1)   <- fib(2) and fib(3) are recomputed multiple times!</code></pre>
          <p>This recursion's complexity is O(2ⁿ) — exponential, since each call spawns two more
          calls. We fix this with <strong>memoization</strong> (caching results):</p>
          <pre><code>cache = empty map
function fib_memo(n):
    if n <= 1: return n
    if n exists in cache: return cache[n]
    result = fib_memo(n-1) + fib_memo(n-2)
    cache[n] = result
    return result</code></pre>
          <p>Now each F(k) is computed only once, dropping complexity from exponential to O(n) —
          linear! This is called "top-down" DP. An alternative is "bottom-up," building a table
          starting from the smallest values:</p>
          <pre><code>function fib_bottom_up(n):
    table = array of length n+1
    table[0] = 0
    table[1] = 1
    for each i from 2 to n:
        table[i] = table[i-1] + table[i-2]
    return table[n]</code></pre>

          <h3>Classic example: introduction to the knapsack problem</h3>
          <p>The 0/1 knapsack problem: you have a knapsack with capacity <code>W</code>, and a set
          of items, each with a weight and a value. The goal is to choose a subset of items — each
          either fully taken or not taken at all — whose total weight does not exceed W while
          maximizing total value.</p>
          <p>Greedy simply doesn't work for this problem (e.g., "always take the most valuable
          item" often gives a wrong answer), because here a "locally best choice" doesn't lead to
          the globally optimal solution. Instead, DP builds a table: <code>dp[i][w]</code> — the
          maximum value achievable using the first <code>i</code> items with capacity
          <code>w</code>.</p>
          <pre><code>for each item i and capacity w:
    if weight(item i) > w:
        dp[i][w] = dp[i-1][w]  // can't take it, skip
    else:
        dp[i][w] = max(
            dp[i-1][w],                              // don't take item i
            dp[i-1][w - weight(i)] + value(i)         // take item i
        )</code></pre>
          <p>The core idea here: for each item, consider both options ("take it" or "don't take
          it"), pick the better one, and store these decisions in a table so they're never
          recomputed. This problem's complexity is O(n × W) — known as "pseudo-polynomial"
          complexity.</p>

          <h3>The two main DP techniques</h3>
          <table>
            <tr><th>Technique</th><th>Description</th><th>Advantage</th></tr>
            <tr><td>Top-down (memoization)</td><td>Recursion + cache</td><td>Easier to write, only computes needed subproblems</td></tr>
            <tr><td>Bottom-up (tabulation)</td><td>Filling a table from small to large</td><td>No recursion overhead, often faster and easier to optimize for memory</td></tr>
          </table>

          <div class="callout">
            <strong>Greedy vs. DP:</strong> Greedy makes only one (seemingly best) choice at each
            step and never looks back. DP considers all possible options (via subproblems) and
            picks the genuinely best one among them — so DP is slower, but always guarantees a
            correct (optimal) result, provided the problem has optimal substructure.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Dinamik dasturlash qaysi ikkita xususiyatga ega masalalar uchun mos keladi?", en: "Dynamic programming suits problems with which two properties?" },
          options: [
            { uz: "Chiziqli tartib va kichik hajm", en: "Linear ordering and small size" },
            { uz: "Ustma-ust tushadigan kichik masalalar va optimal kichik tuzilma", en: "Overlapping subproblems and optimal substructure" },
            { uz: "Faqat butun sonlar bilan ishlash", en: "Working only with integers" },
            { uz: "Faqat rekursiv chaqiruvlar", en: "Only recursive calls" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Memoization Fibonachchi hisoblashning murakkabligini qanday o'zgartiradi?", en: "How does memoization change the complexity of computing Fibonacci numbers?" },
          options: [
            { uz: "O(n)dan O(2ⁿ) ga oshiradi", en: "Increases it from O(n) to O(2ⁿ)" },
            { uz: "O(2ⁿ)dan O(n) ga kamaytiradi", en: "Reduces it from O(2ⁿ) to O(n)" },
            { uz: "Hech qanday o'zgarish bo'lmaydi", en: "No change occurs" },
            { uz: "O(n)dan O(log n) ga kamaytiradi", en: "Reduces it from O(n) to O(log n)" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Nega ryukzak (knapsack) masalasi odatda greedy bilan emas, DP bilan yechiladi?", en: "Why is the knapsack problem typically solved with DP rather than greedy?" },
          options: [
            { uz: "Chunki greedy juda sekin ishlaydi", en: "Because greedy is too slow" },
            { uz: "Chunki mahalliy eng yaxshi tanlov umumiy optimal yechimga olib kelmaydi", en: "Because a locally best choice doesn't lead to the globally optimal solution" },
            { uz: "Chunki knapsack masalasida faqat bitta buyum bo'ladi", en: "Because the knapsack problem only ever has one item" },
            { uz: "Chunki DP har doim tezroq ishlaydi", en: "Because DP always runs faster" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "algorithms-06-graph-bfs-dfs",
      title: { uz: "Graf algoritmlari: BFS va DFS", en: "Graph Algorithms: BFS and DFS" },
      content: {
        uz: `
          <p><strong>Graf (graph)</strong> — bir-biri bilan bog'langan obyektlarni modellashtirish
          uchun ishlatiladigan tuzilma: <strong>tugunlar (vertices/nodes)</strong> va ularni
          bog'lovchi <strong>qirralar (edges)</strong>dan iborat. Graflar ijtimoiy tarmoqlar,
          xaritalar, veb-sahifalar orasidagi havolalar, kompyuter tarmoqlari kabi ko'plab real
          dunyo tizimlarini modellashtirish uchun ishlatiladi. Graflarni "kezib chiqish"
          (traversal) uchun ikkita asosiy algoritm mavjud: <strong>BFS</strong> va <strong>DFS</strong>.</p>

          <h3>Graf asoslari</h3>
          <p>Graf ikki turga bo'linadi: <strong>yo'naltirilgan (directed)</strong> — qirralar faqat
          bir tomonga yo'nalgan (masalan, Twitter'da "follow qilish"), va
          <strong>yo'naltirilmagan (undirected)</strong> — qirralar ikki tomonlama (masalan,
          Facebook'da "do'stlik"). Graf odatda ikki xil formatda ifodalanadi: <strong>qo'shni
          ro'yxati (adjacency list)</strong> — har bir tugun uchun uning qo'shnilari ro'yxati, va
          <strong>qo'shnilik matritsasi (adjacency matrix)</strong> — n×n o'lchamli jadval.</p>

          <h3>BFS — Kenglik bo'yicha qidiruv (Breadth-First Search)</h3>
          <p>BFS boshlang'ich tugundan boshlab, uning <strong>barcha to'g'ridan-to'g'ri
          qo'shnilarini</strong> avval ko'rib chiqadi, keyingina keyingi "qatlam"ga o'tadi. Bu
          "suvga tosh tashlaganda hosil bo'lgan to'lqinlar" kabi — markazdan tashqariga qatlama-qatlam
          tarqaladi. BFS <strong>navbat (queue)</strong> ma'lumotlar tuzilmasidan foydalanadi.</p>
          <pre><code>funksiya BFS(graf, boshlangich):
    navbat = [boshlangich]
    tashrif_buyurilgan = {boshlangich}
    natija = []
    mobaynida navbat bo'sh emas:
        tugun = navbatdan chiqar (birinchi element)
        natija.qoshish(tugun)
        har bir qoshni uchun graf[tugun]:
            agar qoshni tashrif_buyurilganda bo'lmasa:
                tashrif_buyurilgan.qoshish(qoshni)
                navbatga_qoshish(qoshni)
    qaytar natija</code></pre>

          <h4>Misol bilan tahlil</h4>
          <p>Graf (qo'shni ro'yxati): A-B, A-C, B-D, C-D, D-E. Boshlang'ich tugun: A.</p>
          <pre><code>Navbat: [A], Tashrif: {A}
1. A ni chiqar. Natija: [A]. A ning qo'shnilari: B, C — ikkalasi ham yangi
   Navbat: [B, C], Tashrif: {A,B,C}
2. B ni chiqar. Natija: [A,B]. B ning qo'shnilari: A(bor), D(yangi)
   Navbat: [C, D], Tashrif: {A,B,C,D}
3. C ni chiqar. Natija: [A,B,C]. C ning qo'shnilari: A(bor), D(bor)
   Navbat: [D]
4. D ni chiqar. Natija: [A,B,C,D]. D ning qo'shnilari: B(bor), C(bor), E(yangi)
   Navbat: [E], Tashrif: {A,B,C,D,E}
5. E ni chiqar. Natija: [A,B,C,D,E]. Qo'shnilari yo'q/bor

BFS tartibi: A, B, C, D, E</code></pre>
          <p>BFS ning eng muhim xususiyati: <strong>yo'naltirilmagan va vaznsiz</strong> grafda u
          boshlang'ich tugundan har bir boshqa tugungacha bo'lgan <strong>eng qisqa yo'lni</strong>
          (eng kam qirra soni bo'yicha) topadi. Shuning uchun BFS GPS xaritalar, ijtimoiy
          tarmoqlardagi "N-darajali aloqalar" kabi masalalarda ishlatiladi.</p>

          <h3>DFS — Chuqurlik bo'yicha qidiruv (Depth-First Search)</h3>
          <p>DFS boshlang'ich tugundan boshlab, imkon qadar <strong>chuqurroq</strong> boradi —
          bitta yo'nalishda oxirigacha yurib, faqat tupikka kelganda orqaga qaytadi (backtrack).
          DFS <strong>stek (stack)</strong> tuzilmasidan (yoki rekursiyadan, chunki rekursiya
          o'zi ham stekdan foydalanadi) foydalanadi.</p>
          <pre><code>funksiya DFS(graf, tugun, tashrif_buyurilgan):
    agar tugun tashrif_buyurilganda bo'lsa:
        qaytar
    tashrif_buyurilgan.qoshish(tugun)
    natijaga_chiqar(tugun)
    har bir qoshni uchun graf[tugun]:
        DFS(graf, qoshni, tashrif_buyurilgan)</code></pre>

          <h4>Misol bilan tahlil</h4>
          <p>Xuddi shu graf: A-B, A-C, B-D, C-D, D-E. Boshlang'ich tugun: A.</p>
          <pre><code>DFS(A): tashrif={A}, chiqar A
  DFS(B): tashrif={A,B}, chiqar B
    DFS(A): allaqachon tashrif qilingan, qaytar
    DFS(D): tashrif={A,B,D}, chiqar D
      DFS(B): allaqachon tashrif qilingan, qaytar
      DFS(C): tashrif={A,B,D,C}, chiqar C
        DFS(A): allaqachon tashrif qilingan, qaytar
        DFS(D): allaqachon tashrif qilingan, qaytar
      DFS(E): tashrif={A,B,D,C,E}, chiqar E
        (E ning qo'shnilari yo'q yoki hammasi tashrif qilingan)

DFS tartibi: A, B, D, C, E</code></pre>
          <p>Diqqat qiling: DFS tartibi BFS tartibidan farq qiladi, chunki DFS avval B orqali eng
          chuqurga (D, so'ng C, so'ng E gacha) "sho'ng'iydi", faqat keyin orqaga qaytadi.</p>

          <h3>BFS va DFS ni solishtirish</h3>
          <table>
            <tr><th>Xususiyat</th><th>BFS</th><th>DFS</th></tr>
            <tr><td>Ma'lumotlar tuzilmasi</td><td>Navbat (queue)</td><td>Stek (stack) / rekursiya</td></tr>
            <tr><td>Xotira</td><td>Ko'proq (butun qatlamni saqlaydi)</td><td>Kamroq (faqat joriy yo'lni saqlaydi)</td></tr>
            <tr><td>Eng qisqa yo'lni topadi (vaznsiz grafda)</td><td>Ha</td><td>Yo'q</td></tr>
            <tr><td>Murakkablik</td><td>O(V + E)</td><td>O(V + E)</td></tr>
            <tr><td>Odatiy qo'llanilishi</td><td>Eng qisqa yo'l, qatlama-qatlam qidiruv</td><td>Tsikl aniqlash, topologik saralash, labirint yechish</td></tr>
          </table>
          <p>Ikkalasining murakkabligi ham <strong>O(V + E)</strong> ga teng, bu yerda V —
          tugunlar soni, E — qirralar soni: chunki algoritm har bir tugunni bir marta va har bir
          qirrani bir marta ko'rib chiqadi.</p>

          <div class="callout">
            <strong>Qachon qaysi birini tanlash kerak?</strong> Agar sizga eng qisqa yo'l kerak
            bo'lsa (masalan, "ikki foydalanuvchi orasidagi eng qisqa aloqa zanjiri") — BFS dan
            foydalaning. Agar sizga faqat "bog'lanish mavjudmi" yoki chuqur qidiruv (masalan,
            labirintdan chiqish yo'lini topish, yoki barcha mumkin yechimlarni sanab chiqish)
            kerak bo'lsa — DFS ko'pincha soddaroq va kam xotira talab qiladi.</p>
          </div>
        `,
        en: `
          <p>A <strong>graph</strong> is a structure used to model connected objects:
          <strong>vertices (nodes)</strong> connected by <strong>edges</strong>. Graphs model many
          real-world systems — social networks, maps, links between web pages, computer networks.
          There are two fundamental algorithms for "traversing" a graph: <strong>BFS</strong> and
          <strong>DFS</strong>.</p>

          <h3>Graph basics</h3>
          <p>Graphs come in two flavors: <strong>directed</strong> — edges point in only one
          direction (e.g., "following" on Twitter), and <strong>undirected</strong> — edges go both
          ways (e.g., "friendship" on Facebook). A graph is usually represented in one of two
          formats: an <strong>adjacency list</strong> — for each node, a list of its neighbors — or
          an <strong>adjacency matrix</strong> — an n×n table.</p>

          <h3>BFS — Breadth-First Search</h3>
          <p>BFS starts at a source node and first visits <strong>all of its direct neighbors</strong>
          before moving on to the next "layer." It's like ripples spreading outward from a stone
          dropped in water — layer by layer, outward from the center. BFS uses a
          <strong>queue</strong> data structure.</p>
          <pre><code>function BFS(graph, start):
    queue = [start]
    visited = {start}
    result = []
    while queue is not empty:
        node = dequeue (remove first element)
        result.append(node)
        for each neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                enqueue(neighbor)
    return result</code></pre>

          <h4>Worked example</h4>
          <p>Graph (adjacency list): A-B, A-C, B-D, C-D, D-E. Start node: A.</p>
          <pre><code>Queue: [A], Visited: {A}
1. Dequeue A. Result: [A]. A's neighbors: B, C — both new
   Queue: [B, C], Visited: {A,B,C}
2. Dequeue B. Result: [A,B]. B's neighbors: A(visited), D(new)
   Queue: [C, D], Visited: {A,B,C,D}
3. Dequeue C. Result: [A,B,C]. C's neighbors: A(visited), D(visited)
   Queue: [D]
4. Dequeue D. Result: [A,B,C,D]. D's neighbors: B(visited), C(visited), E(new)
   Queue: [E], Visited: {A,B,C,D,E}
5. Dequeue E. Result: [A,B,C,D,E]. Neighbors already visited or none

BFS order: A, B, C, D, E</code></pre>
          <p>BFS's key property: in an <strong>undirected and unweighted</strong> graph, it finds
          the <strong>shortest path</strong> (by number of edges) from the start node to every
          other node. This is why BFS is used for things like GPS-style shortest routes and finding
          "N-degree connections" in social networks.</p>

          <h3>DFS — Depth-First Search</h3>
          <p>DFS starts at a source node and goes as <strong>deep</strong> as possible along one
          direction before backtracking, only turning back when it hits a dead end. DFS uses a
          <strong>stack</strong> (or recursion, since recursion itself uses a call stack).</p>
          <pre><code>function DFS(graph, node, visited):
    if node in visited:
        return
    visited.add(node)
    output(node)
    for each neighbor in graph[node]:
        DFS(graph, neighbor, visited)</code></pre>

          <h4>Worked example</h4>
          <p>Same graph: A-B, A-C, B-D, C-D, D-E. Start node: A.</p>
          <pre><code>DFS(A): visited={A}, output A
  DFS(B): visited={A,B}, output B
    DFS(A): already visited, return
    DFS(D): visited={A,B,D}, output D
      DFS(B): already visited, return
      DFS(C): visited={A,B,D,C}, output C
        DFS(A): already visited, return
        DFS(D): already visited, return
      DFS(E): visited={A,B,D,C,E}, output E
        (E has no unvisited neighbors)

DFS order: A, B, D, C, E</code></pre>
          <p>Notice: the DFS order differs from BFS, since DFS "dives" as deep as possible through
          B first (down to D, then C, then E) before backtracking.</p>

          <h3>Comparing BFS and DFS</h3>
          <table>
            <tr><th>Property</th><th>BFS</th><th>DFS</th></tr>
            <tr><td>Data structure</td><td>Queue</td><td>Stack / recursion</td></tr>
            <tr><td>Memory</td><td>More (holds a whole layer)</td><td>Less (holds only the current path)</td></tr>
            <tr><td>Finds shortest path (unweighted graph)</td><td>Yes</td><td>No</td></tr>
            <tr><td>Complexity</td><td>O(V + E)</td><td>O(V + E)</td></tr>
            <tr><td>Typical uses</td><td>Shortest path, layer-by-layer search</td><td>Cycle detection, topological sort, maze solving</td></tr>
          </table>
          <p>Both have complexity <strong>O(V + E)</strong>, where V is the number of vertices and
          E the number of edges, since the algorithm visits every node once and every edge once.</p>

          <div class="callout">
            <strong>Which one should you choose?</strong> If you need the shortest path (e.g., "the
            shortest connection chain between two users") — use BFS. If you just need to know
            "is a connection possible" or need a deep search (e.g., finding a way out of a maze,
            or enumerating all possible solutions) — DFS is often simpler and uses less memory.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "BFS qaysi ma'lumotlar tuzilmasidan foydalanadi?", en: "Which data structure does BFS use?" },
          options: [
            { uz: "Stek (stack)", en: "Stack" },
            { uz: "Navbat (queue)", en: "Queue" },
            { uz: "Bog'langan ro'yxat (linked list) faqat", en: "Only a linked list" },
            { uz: "Ikkilik daraxt (binary tree)", en: "Binary tree" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Yo'naltirilmagan, vaznsiz grafda qaysi algoritm eng qisqa yo'lni kafolatlaydi?", en: "In an undirected, unweighted graph, which algorithm guarantees the shortest path?" },
          options: [
            { uz: "DFS", en: "DFS" },
            { uz: "BFS", en: "BFS" },
            { uz: "Ikkalasi ham kafolatlamaydi", en: "Neither guarantees it" },
            { uz: "Faqat bubble sort", en: "Only bubble sort" },
          ],
          correct: 1,
        },
        {
          q: { uz: "BFS va DFS ning ikkalasining ham murakkabligi qanday ifodalanadi?", en: "How is the complexity of both BFS and DFS expressed?" },
          options: [
            { uz: "O(V²)", en: "O(V²)" },
            { uz: "O(V + E)", en: "O(V + E)" },
            { uz: "O(log V)", en: "O(log V)" },
            { uz: "O(E²)", en: "O(E²)" },
          ],
          correct: 1,
        },
      ],
    },
  ],
});
