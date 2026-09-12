/* Module: Data Structures / Ma'lumotlar tuzilmalari */
window.CS_MODULES = window.CS_MODULES || [];
window.CS_MODULES.push({
  id: "data-structures",
  order: 3,
  icon: "🧱",
  title: { uz: "Ma'lumotlar tuzilmalari", en: "Data Structures" },
  description: {
    uz: "Massivlar, bog'langan ro'yxatlar, steklar, navbatlar, xesh-jadvallar, daraxtlar va graflar — ma'lumotlarni xotirada tashkil qilishning asosiy usullari va ularning samaradorligi.",
    en: "Arrays, linked lists, stacks, queues, hash tables, trees, and graphs — the fundamental ways to organize data in memory and reason about their efficiency.",
  },
  lessons: [
    {
      id: "data-structures-01-arrays",
      title: { uz: "Massivlar (Arrays)", en: "Arrays" },
      content: {
        uz: `
          <p><strong>Massiv (array)</strong> — bir xil turdagi elementlarni xotiraning uzluksiz
          (ketma-ket) blokida saqlaydigan eng sodda ma'lumotlar tuzilmasi. Har bir element o'zining
          <strong>indeksi</strong> orqali murojaat qilinadi, va indekslash odatda 0 dan boshlanadi.
          Massiv shu qadar fundamentalki, deyarli barcha boshqa ma'lumotlar tuzilmalari (steklar,
          navbatlar, xesh-jadvallar) ichida massivdan foydalanadi yoki undan ilhomlanadi.</p>

          <h3>Xotirada qanday joylashadi?</h3>
          <p>Massivning kaliti — uning elementlari xotirada <em>ketma-ket, uzilishsiz</em>
          joylashishi. Agar massiv <code>arr</code> xotiraning <code>base_address</code> manzilidan
          boshlansa va har bir element <code>size</code> baytni egallasa, i-indeksdagi elementning
          manzili quyidagicha hisoblanadi:</p>
          <pre><code>manzil(arr[i]) = base_address + i * size

Massiv:   [ 10 ][ 20 ][ 30 ][ 40 ][ 50 ]
Indeks:     0     1     2     3     4
Manzil:   100   104   108   112   116   (har bir element 4 bayt bo'lsa)</code></pre>
          <p>Aynan shu formula tufayli istalgan indeksga bevosita, bir amalda o'tish mumkin — bu
          <strong>tasodifiy kirish (random access)</strong> deb ataladi va O(1) vaqt talab qiladi
          (ya'ni massiv hajmidan qat'i nazar doimiy vaqt).</p>

          <h3>Asosiy amallar va murakkabligi</h3>
          <table>
            <tr><th>Amal</th><th>Tavsif</th><th>Vaqt murakkabligi</th></tr>
            <tr><td>Kirish (access)</td><td>arr[i] orqali elementni o'qish</td><td>O(1) — doimiy vaqt</td></tr>
            <tr><td>Qidiruv (search)</td><td>Berilgan qiymatni topish</td><td>O(n) — chiziqli, elementlar tartiblanmagan bo'lsa</td></tr>
            <tr><td>Qo'shish oxiriga</td><td>Bo'sh joy bo'lsa qo'shish</td><td>O(1) amortizatsiyalangan (dinamik massivda)</td></tr>
            <tr><td>Qo'shish/o'chirish o'rtaga</td><td>Qolgan elementlarni siljitish kerak</td><td>O(n) — chiziqli</td></tr>
          </table>
          <p>Eslatma: O(1) — kirish hajmidan mustaqil, doimiy vaqt; O(n) — kirish hajmi <em>n</em>
          ga proporsional o'sadigan vaqt; O(log n) — kirish hajmi ikki barobar oshganda vaqt atigi
          bitta qadamga oshadi (masalan, tartiblangan massivda ikkilik qidiruv). Bu tushunchalar
          "Algoritmlar" modulida Big-O notatsiyasi orqali chuqurroq yoritiladi.</p>

          <h3>Nega o'rtaga qo'shish/o'chirish qimmat?</h3>
          <p>Massivda ketma-ketlikni saqlab qolish uchun, agar biz 2-indeksga yangi element
          qo'shmoqchi bo'lsak, undan keyingi barcha elementlarni bir pozitsiyaga o'ngga
          siljitishimiz kerak:</p>
          <pre><code>Boshlang'ich:  [ 10 ][ 20 ][ 30 ][ 40 ]
2-indeksga 99 ni qo'shish:
Qadam 1:       [ 10 ][ 20 ][  _ ][ 30 ][ 40 ]   <- joy ochildi, 30 va 40 o'ngga siljidi
Qadam 2:       [ 10 ][ 20 ][ 99 ][ 30 ][ 40 ]   <- 99 joylashtirildi</code></pre>
          <p>Eng yomon holatda (0-indeksga qo'shish) barcha <em>n</em> ta element siljishi kerak
          bo'ladi — shuning uchun bu amal O(n).</p>

          <h3>Statik va dinamik massivlar</h3>
          <p>Ba'zi tillarda (C, Java massivlari) massiv hajmi yaratilganda qat'iy belgilanadi —
          bunga <strong>statik massiv</strong> deyiladi. Python ro'yxatlari, Java
          <code>ArrayList</code>, JavaScript massivlari esa <strong>dinamik massiv</strong> —
          ular to'lganda avtomatik ravishda kattaroq (odatda 2 barobar) yangi massiv yaratib,
          eski elementlarni ko'chiradi. Bu ko'chirish amali qimmat (O(n)), lekin kamdan-kam sodir
          bo'lgani uchun o'rtacha hisobda (amortizatsiyalangan) qo'shish O(1) hisoblanadi.</p>

          <h3>Kod misoli (Python uslubida)</h3>
          <pre><code>def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1

def insert_at(arr, index, value):
    arr.append(None)               # oxiriga joy ochamiz
    for i in range(len(arr) - 1, index, -1):
        arr[i] = arr[i - 1]         # elementlarni o'ngga siljitamiz
    arr[index] = value
    return arr</code></pre>

          <h3>Real hayotdagi qo'llanilishi</h3>
          <ul>
            <li>Rasm piksellari, audio signal namunalari — barchasi massiv sifatida saqlanadi.</li>
            <li>Matritsalar (2D massivlar) — grafika, ilmiy hisoblash, neyron tarmoqlarda.</li>
            <li>Buferlar — fayl yoki tarmoq ma'lumotlarini vaqtincha saqlash uchun.</li>
            <li>Boshqa tuzilmalarning "poydevori" — xesh-jadval, stek, navbat ko'pincha massiv
            ustida quriladi.</li>
          </ul>

          <div class="callout">
            <strong>Analogiya:</strong> Massivni ko'cha bo'ylab qatorlashgan, raqamlangan
            pochta qutilaridek tasavvur qiling. Har bir qutining raqami (indeksi) orqali
            bevosita boryolasiz (O(1)), lekin agar ikkita quti orasiga yangi quti qo'ymoqchi
            bo'lsangiz, keyingi barcha qutilarni bir pozitsiyaga surishga to'g'ri keladi.</p>
          </div>
        `,
        en: `
          <p>An <strong>array</strong> is the simplest data structure: it stores elements of the
          same type in a contiguous (back-to-back) block of memory. Each element is accessed via
          its <strong>index</strong>, usually starting at 0. Arrays are so fundamental that almost
          every other data structure — stacks, queues, hash tables — either uses an array
          internally or takes inspiration from it.</p>

          <h3>How arrays sit in memory</h3>
          <p>The key property of an array is that its elements sit in memory <em>back-to-back,
          with no gaps</em>. If an array <code>arr</code> starts at memory address
          <code>base_address</code> and each element occupies <code>size</code> bytes, the address
          of the element at index i is computed as:</p>
          <pre><code>address(arr[i]) = base_address + i * size

Array:    [ 10 ][ 20 ][ 30 ][ 40 ][ 50 ]
Index:      0     1     2     3     4
Address:  100   104   108   112   116   (assuming each element is 4 bytes)</code></pre>
          <p>Because of this formula, any index can be reached directly, in a single step — this
          is called <strong>random access</strong> and takes O(1) time (constant time, regardless
          of array size).</p>

          <h3>Core operations and their complexity</h3>
          <table>
            <tr><th>Operation</th><th>Description</th><th>Time complexity</th></tr>
            <tr><td>Access</td><td>Reading arr[i]</td><td>O(1) — constant time</td></tr>
            <tr><td>Search</td><td>Finding a given value</td><td>O(n) — linear, if unsorted</td></tr>
            <tr><td>Insert at the end</td><td>Appending when there's free space</td><td>O(1) amortized (dynamic array)</td></tr>
            <tr><td>Insert/delete in the middle</td><td>Remaining elements must shift</td><td>O(n) — linear</td></tr>
          </table>
          <p>Quick reminder: O(1) means constant time, independent of input size; O(n) means the
          time grows proportionally with input size <em>n</em>; O(log n) means the time grows by
          only one extra step each time the input doubles (e.g., binary search on a sorted array).
          These ideas are covered in depth with Big-O notation in the Algorithms module.</p>

          <h3>Why is inserting/deleting in the middle expensive?</h3>
          <p>To keep the array contiguous, if we want to insert a new element at index 2, every
          element after it must shift one position to the right:</p>
          <pre><code>Start:          [ 10 ][ 20 ][ 30 ][ 40 ]
Insert 99 at index 2:
Step 1:         [ 10 ][ 20 ][  _ ][ 30 ][ 40 ]   <- space opened, 30 and 40 shift right
Step 2:         [ 10 ][ 20 ][ 99 ][ 30 ][ 40 ]   <- 99 placed</code></pre>
          <p>In the worst case (inserting at index 0), all <em>n</em> elements have to shift —
          that's why this operation is O(n).</p>

          <h3>Static vs. dynamic arrays</h3>
          <p>In some languages (C arrays, Java arrays), the array's size is fixed at creation time
          — this is a <strong>static array</strong>. Python lists, Java's <code>ArrayList</code>,
          and JavaScript arrays are <strong>dynamic arrays</strong> — when they fill up, they
          automatically allocate a bigger array (usually double the size) and copy the old
          elements over. That copy is expensive (O(n)), but because it happens rarely, appending
          is considered O(1) <em>amortized</em> (averaged over many operations).</p>

          <h3>Code example (Python-style)</h3>
          <pre><code>def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1

def insert_at(arr, index, value):
    arr.append(None)               # open a slot at the end
    for i in range(len(arr) - 1, index, -1):
        arr[i] = arr[i - 1]         # shift elements right
    arr[index] = value
    return arr</code></pre>

          <h3>Real-world uses</h3>
          <ul>
            <li>Image pixels, audio sample buffers — both stored as arrays.</li>
            <li>Matrices (2D arrays) — used in graphics, scientific computing, neural networks.</li>
            <li>Buffers — for temporarily holding file or network data.</li>
            <li>The "foundation" of other structures — hash tables, stacks, and queues are often
            built on top of an array.</li>
          </ul>

          <div class="callout">
            <strong>Analogy:</strong> Think of an array as a row of numbered mailboxes along a
            street. You can walk directly to any mailbox by its number (O(1)), but if you want to
            insert a new box between two existing ones, every box after it has to shift over by
            one position.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Massivda arr[i] orqali elementga kirish nima uchun O(1)?", en: "Why is accessing arr[i] in an array O(1)?" },
          options: [
            { uz: "Chunki massiv har doim kichik hajmda bo'ladi", en: "Because arrays are always small" },
            { uz: "Chunki elementning manzili bevosita formula orqali hisoblanadi, qidirish shart emas", en: "Because the element's address is computed directly with a formula, no search needed" },
            { uz: "Chunki kompyuter barcha elementlarni oldindan yodlab qo'yadi", en: "Because the computer memorizes all elements in advance" },
            { uz: "Chunki massivlar har doim tartiblangan bo'ladi", en: "Because arrays are always sorted" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Massivning boshiga (0-indeksga) yangi element qo'shish nega O(n) vaqt talab qiladi?", en: "Why does inserting a new element at the start (index 0) of an array take O(n) time?" },
          options: [
            { uz: "Chunki massiv indeksi manfiy bo'lib qoladi", en: "Because the array index becomes negative" },
            { uz: "Chunki barcha mavjud elementlarni bir pozitsiyaga siljitish kerak", en: "Because all existing elements must shift by one position" },
            { uz: "Chunki massiv avtomatik o'chib ketadi", en: "Because the array gets automatically deleted" },
            { uz: "Bu amal aslida O(1) da bajariladi", en: "This operation actually runs in O(1)" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Dinamik massiv (masalan, Python list) to'lib qolganda nima sodir bo'ladi?", en: "What happens when a dynamic array (like a Python list) becomes full?" },
          options: [
            { uz: "Dastur xatolik bilan to'xtaydi", en: "The program crashes with an error" },
            { uz: "Kattaroq yangi massiv ajratilib, elementlar ko'chiriladi", en: "A larger new array is allocated and elements are copied over" },
            { uz: "Eng oxirgi element avtomatik o'chiriladi", en: "The last element is automatically deleted" },
            { uz: "Massiv o'z-o'zidan tartiblanadi", en: "The array sorts itself automatically" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "data-structures-02-linked-lists",
      title: { uz: "Bog'langan ro'yxatlar (Linked Lists)", en: "Linked Lists" },
      content: {
        uz: `
          <p><strong>Bog'langan ro'yxat (linked list)</strong> — massivdan farqli o'laroq,
          elementlarni xotiraning uzluksiz blokida emas, balki alohida-alohida
          <strong>tugunlar (nodes)</strong> ko'rinishida saqlaydigan chiziqli tuzilma. Har bir
          tugun ikki qismdan iborat: <em>ma'lumot (data)</em> va <em>keyingi tugunga ko'rsatkich
          (pointer/reference)</em>. Tugunlar xotirada istalgan joyda joylashishi mumkin — ularni
          bog'lab turadigan narsa faqat ko'rsatkichlar.</p>

          <h3>Tuzilishi</h3>
          <pre><code>[ 10 | *]--&gt;[ 20 | *]--&gt;[ 30 | *]--&gt;[ 40 | NULL]
  head</code></pre>
          <p>Bu yerda <code>head</code> — ro'yxatning birinchi tuguniga ishora qiluvchi
          o'zgaruvchi. Oxirgi tugunning ko'rsatkichi <code>NULL</code> (yoki <code>None</code>)
          bo'ladi — bu ro'yxat tugaganini bildiradi.</p>

          <h3>Bir tomonlama va ikki tomonlama bog'langan ro'yxatlar</h3>
          <p><strong>Bir tomonlama (singly linked list)</strong>da har bir tugun faqat keyingi
          tugunga ishora qiladi — orqaga qaytish imkonsiz. <strong>Ikki tomonlama (doubly linked
          list)</strong>da esa har bir tugun ham keyingi, ham oldingi tugunga ishora qiladi:</p>
          <pre><code>NULL&lt;--[* | 10 | *]&lt;--&gt;[* | 20 | *]&lt;--&gt;[* | 30 | *]--&gt;NULL
         head                                   tail</code></pre>
          <p>Bu ikki yo'nalishda yurishga imkon beradi, lekin har bir tugun qo'shimcha
          ko'rsatkich saqlagani uchun ko'proq xotira talab qiladi.</p>

          <h3>Asosiy amallar va murakkabligi</h3>
          <table>
            <tr><th>Amal</th><th>Tavsif</th><th>Vaqt murakkabligi</th></tr>
            <tr><td>Boshiga qo'shish</td><td>Yangi tugunni head qilib qo'yish</td><td>O(1)</td></tr>
            <tr><td>Oxiriga qo'shish</td><td>tail ko'rsatkichi bo'lmasa, oxirigacha yurish kerak</td><td>O(n) (yoki O(1) agar tail saqlansa)</td></tr>
            <tr><td>O'chirish (tugun ma'lum bo'lsa)</td><td>Faqat ko'rsatkichlarni qayta bog'lash</td><td>O(1)</td></tr>
            <tr><td>Qidiruv / n-chi elementga kirish</td><td>Boshidan boshlab yurish kerak</td><td>O(n)</td></tr>
          </table>
          <p>Massivdan asosiy farq: bog'langan ro'yxatda <strong>tasodifiy kirish yo'q</strong> —
          5-elementga yetish uchun 0-, 1-, 2-, 3-, 4-elementlar orqali ketma-ket o'tish kerak,
          shuning uchun bu O(n). Ammo boshiga yoki o'rtaga (tugun ma'lum bo'lsa) qo'shish/o'chirish
          juda arzon — chunki elementlarni siljitish shart emas, faqat ko'rsatkichlarni
          o'zgartirish kifoya.</p>

          <h3>Qo'shish jarayoni vizual tarzda</h3>
          <pre><code>Oldin:   [10]--&gt;[30]--&gt;[40]--&gt;NULL
20 ni 10 bilan 30 orasiga qo'shish:
1) Yangi tugun yaratamiz: [20 | *]
2) [20].next = [30] ga ishora qildiramiz
3) [10].next = [20] ga ishora qildiramiz

Natija:  [10]--&gt;[20]--&gt;[30]--&gt;[40]--&gt;NULL</code></pre>
          <p>Diqqat qiling — bu yerda hech qanday element "siljimadi", faqat ikkita ko'rsatkich
          qayta yo'naltirildi. Shu sababli qo'shish O(1) (agar biz allaqachon tegishli tugunga
          ishora qilib turgan bo'lsak).</p>

          <h3>Kod misoli (Python uslubida)</h3>
          <pre><code>class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def push_front(self, data):
        new_node = Node(data)
        new_node.next = self.head
        self.head = new_node

    def traverse(self):
        current = self.head
        while current is not None:
            print(current.data)
            current = current.next</code></pre>

          <h3>Real hayotdagi qo'llanilishi</h3>
          <ul>
            <li>Musiqa pleyeridagi "keyingi qo'shiq" ro'yxati — har bir qo'shiqdan keyingisiga
            o'tish tabiiy ravishda bog'langan ro'yxatga mos keladi.</li>
            <li>"Undo" (bekor qilish) tarixi — har bir amal oldingi amalga bog'langan holda
            saqlanadi.</li>
            <li>Steklar va navbatlarni amalga oshirish uchun ichki tuzilma sifatida.</li>
            <li>Operatsion tizimlarda xotira bloklarini boshqarish (free list).</li>
          </ul>

          <div class="callout">
            <strong>Analogiya:</strong> Bog'langan ro'yxatni "xazina qidiruvi" o'yiniga
            o'xshating — har bir maktub sizga keyingi maktub qayerda yashiringanini aytadi, lekin
            uni topish uchun avvalgi barcha maktublarni birma-bir o'qib chiqishingiz kerak.
            Massivda esa siz to'g'ridan-to'g'ri "5-uy"ga borishingiz mumkin.</p>
          </div>
        `,
        en: `
          <p>Unlike an array, a <strong>linked list</strong> stores elements not in one contiguous
          block of memory, but as separate <strong>nodes</strong> scattered around memory. Each
          node has two parts: the <em>data</em> and a <em>pointer/reference</em> to the next node.
          Nodes can live anywhere in memory — what ties them together is purely the pointers.</p>

          <h3>Structure</h3>
          <pre><code>[ 10 | *]--&gt;[ 20 | *]--&gt;[ 30 | *]--&gt;[ 40 | NULL]
  head</code></pre>
          <p>Here <code>head</code> is a variable pointing to the first node of the list. The last
          node's pointer is <code>NULL</code> (or <code>None</code>), signaling the end of the
          list.</p>

          <h3>Singly vs. doubly linked lists</h3>
          <p>In a <strong>singly linked list</strong>, each node only points to the next node —
          you can't go backward. In a <strong>doubly linked list</strong>, each node points both
          forward and backward:</p>
          <pre><code>NULL&lt;--[* | 10 | *]&lt;--&gt;[* | 20 | *]&lt;--&gt;[* | 30 | *]--&gt;NULL
         head                                   tail</code></pre>
          <p>This lets you traverse in both directions, but each node needs an extra pointer,
          which costs more memory.</p>

          <h3>Core operations and their complexity</h3>
          <table>
            <tr><th>Operation</th><th>Description</th><th>Time complexity</th></tr>
            <tr><td>Insert at front</td><td>Make the new node the head</td><td>O(1)</td></tr>
            <tr><td>Insert at end</td><td>Requires walking to the end unless a tail pointer is kept</td><td>O(n) (or O(1) if tail is tracked)</td></tr>
            <tr><td>Delete (node already known)</td><td>Just re-link pointers</td><td>O(1)</td></tr>
            <tr><td>Search / access the n-th element</td><td>Must walk from the start</td><td>O(n)</td></tr>
          </table>
          <p>The key difference from arrays: a linked list has <strong>no random access</strong> —
          to reach the 5th element, you must walk through elements 0, 1, 2, 3, 4 in order, so this
          is O(n). But inserting/deleting at the front, or in the middle when the node is already
          known, is cheap — because no elements need to shift, only pointers change.</p>

          <h3>Insertion, visualized</h3>
          <pre><code>Before:   [10]--&gt;[30]--&gt;[40]--&gt;NULL
Inserting 20 between 10 and 30:
1) Create a new node: [20 | *]
2) Point [20].next to [30]
3) Point [10].next to [20]

Result:   [10]--&gt;[20]--&gt;[30]--&gt;[40]--&gt;NULL</code></pre>
          <p>Notice that no element "moved" — only two pointers were redirected. That's why
          insertion is O(1) (given we already hold a reference to the right node).</p>

          <h3>Code example (Python-style)</h3>
          <pre><code>class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def push_front(self, data):
        new_node = Node(data)
        new_node.next = self.head
        self.head = new_node

    def traverse(self):
        current = self.head
        while current is not None:
            print(current.data)
            current = current.next</code></pre>

          <h3>Real-world uses</h3>
          <ul>
            <li>A "next song" queue in a music player — moving from one song to the next maps
            naturally onto a linked list.</li>
            <li>Undo history — each action is linked to the previous one.</li>
            <li>The underlying structure used to implement stacks and queues.</li>
            <li>Operating systems' management of free memory blocks (a "free list").</li>
          </ul>

          <div class="callout">
            <strong>Analogy:</strong> Think of a linked list as a treasure hunt — each clue tells
            you where the next clue is hidden, but to find it you have to read every prior clue in
            order. In an array, you can walk directly to "house number 5."</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Bog'langan ro'yxatda n-chi elementga kirish nega O(n) vaqt talab qiladi?", en: "Why does accessing the n-th element of a linked list take O(n) time?" },
          options: [
            { uz: "Chunki tugunlar tasodifiy kirishni qo'llab-quvvatlamaydi, boshidan yurish kerak", en: "Because nodes don't support random access; you must walk from the start" },
            { uz: "Chunki ro'yxat har doim juda uzun bo'ladi", en: "Because the list is always very long" },
            { uz: "Chunki har bir tugun massivga aylantiriladi", en: "Because each node gets converted into an array" },
            { uz: "Bu amal aslida O(1) da bajariladi", en: "This actually runs in O(1)" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Bir tomonlama va ikki tomonlama bog'langan ro'yxat o'rtasidagi asosiy farq nima?", en: "What is the main difference between a singly and a doubly linked list?" },
          options: [
            { uz: "Ikki tomonlamada har bir tugun keyingi va oldingi tugunga ham ishora qiladi", en: "In a doubly linked list, each node points to both the next and previous node" },
            { uz: "Bir tomonlama ro'yxat tezroq qidiradi", en: "A singly linked list searches faster" },
            { uz: "Ikki tomonlama ro'yxatda tugunlar bo'lmaydi", en: "A doubly linked list has no nodes" },
            { uz: "Ular farqsiz, faqat nomi boshqacha", en: "They are identical, just named differently" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Ro'yxatning boshiga (head) yangi tugun qo'shish nega tez (O(1))?", en: "Why is inserting a new node at the head fast (O(1))?" },
          options: [
            { uz: "Chunki faqat bir nechta ko'rsatkichni qayta yo'naltirish kifoya, elementlarni siljitish shart emas", en: "Because only a couple of pointers need to be redirected, no elements need to shift" },
            { uz: "Chunki head har doim bo'sh bo'ladi", en: "Because the head is always empty" },
            { uz: "Chunki ro'yxat avtomatik qisqaradi", en: "Because the list automatically shrinks" },
            { uz: "Bu amal aslida O(n)", en: "This operation is actually O(n)" },
          ],
          correct: 0,
        },
      ],
    },

    {
      id: "data-structures-03-stacks-queues",
      title: { uz: "Steklar va navbatlar (Stacks & Queues)", en: "Stacks and Queues" },
      content: {
        uz: `
          <p>Stek va navbat — ikkalasi ham elementlarni <em>ma'lum bir tartibda</em> qo'shish va
          olib tashlashni cheklovchi maxsus chiziqli tuzilmalar. Ular massiv yoki bog'langan
          ro'yxat ustida qurilishi mumkin, lekin ularning qiymati — qanday qilib emas, balki
          <em>qaysi tartibda</em> ishlashida.</p>

          <h3>Stek (Stack) — LIFO tamoyili</h3>
          <p><strong>Stek</strong> — "Last In, First Out" (LIFO) tamoyiliga asoslangan tuzilma:
          eng oxirgi qo'shilgan element birinchi bo'lib olib tashlanadi. Buni bir-birining ustiga
          qo'yilgan likopchalar to'plamiga o'xshatish mumkin — siz faqat eng yuqoridagi likopchani
          olishingiz yoki eng yuqoriga yangisini qo'yishingiz mumkin.</p>
          <pre><code>push(30)      push(40)       pop() -&gt; 40 qaytadi
  |40|          |40|            |  |
  |30|          |30|            |30|
  |20|   -&gt;     |20|     -&gt;     |20|
  |10|          |10|            |10|
  ----          ----            ----</code></pre>
          <p>Asosiy amallar:</p>
          <ul>
            <li><strong>push(x)</strong> — elementni stekning tepasiga qo'yish — O(1)</li>
            <li><strong>pop()</strong> — tepadagi elementni olib tashlash va qaytarish — O(1)</li>
            <li><strong>peek() / top()</strong> — tepadagi elementni olib tashlamasdan ko'rish — O(1)</li>
          </ul>
          <p>Stek odatda dinamik massiv yoki bog'langan ro'yxat (head orqali push/pop) yordamida
          amalga oshiriladi — ikkalasida ham barcha amallar O(1).</p>

          <h3>Stekning qo'llanilishi</h3>
          <ul>
            <li><strong>Funksiya chaqiruvlari stekI (call stack)</strong> — dastur bir funksiyani
            chaqirganda, uning "qaytish manzili" stekka qo'yiladi; funksiya tugagach, u stekdan
            olinadi.</li>
            <li><strong>"Undo" (bekor qilish) amali</strong> — har bir amal stekka qo'yiladi,
            "undo" bosilganda oxirgi amal olib tashlanadi.</li>
            <li><strong>Qavslarni tekshirish</strong> — masalan, <code>((a+b)*c)</code> ifodasida
            qavslar to'g'ri joylashganini tekshirish uchun stekdan foydalaniladi.</li>
            <li><strong>DFS (chuqurlik bo'yicha qidiruv)</strong> algoritmi — graf/daraxt
            tugunlarini stek yordamida tashrif buyuriladi.</li>
          </ul>

          <h3>Navbat (Queue) — FIFO tamoyili</h3>
          <p><strong>Navbat</strong> — "First In, First Out" (FIFO) tamoyiliga asoslanadi: birinchi
          qo'shilgan element birinchi bo'lib olib tashlanadi — xuddi do'kondagi navbat kabi.</p>
          <pre><code>enqueue(10)  enqueue(20)  enqueue(30)   dequeue() -&gt; 10 qaytadi
front-&gt;[10]      [10][20]      [10][20][30]        [20][30]&lt;-back
                                                      front-&gt;[20]</code></pre>
          <p>Asosiy amallar:</p>
          <ul>
            <li><strong>enqueue(x)</strong> — elementni navbat oxiriga (back) qo'shish — O(1)</li>
            <li><strong>dequeue()</strong> — navbat boshidagi (front) elementni olib tashlash — O(1)</li>
            <li><strong>peek() / front()</strong> — boshidagi elementni ko'rish — O(1)</li>
          </ul>
          <p>Muhim eslatma: agar navbat oddiy massiv ustida qurilsa va <code>dequeue()</code>
          har safar barcha elementlarni chapga siljitsa, bu O(n) bo'lib qoladi. Shuning uchun
          amaliyotda navbatlar <strong>doiraviy massiv (circular buffer)</strong> yoki bog'langan
          ro'yxat (ikkala uchiga ham ko'rsatkich bilan) yordamida amalga oshiriladi — bunda barcha
          amallar O(1) bo'ladi.</p>

          <h3>Navbatning qo'llanilishi</h3>
          <ul>
            <li><strong>Vazifalarni rejalashtirish</strong> — protsessor navbatga qo'yilgan
            vazifalarni ketma-ket bajaradi.</li>
            <li><strong>BFS (kenglik bo'yicha qidiruv)</strong> algoritmi — graf/daraxt
            tugunlarini navbat yordamida qatlam-qatlam tashrif buyuriladi.</li>
            <li><strong>Chop etish navbati (print queue)</strong>, xabarlar navbati (message
            queue) — hujjatlar/xabarlar kelgan tartibda qayta ishlanadi.</li>
          </ul>

          <h3>Kod misoli (Python uslubida)</h3>
          <pre><code>class Stack:
    def __init__(self):
        self.items = []

    def push(self, x):
        self.items.append(x)      # oxiriga qo'shish - O(1)

    def pop(self):
        return self.items.pop()   # oxiridan olish - O(1)

from collections import deque

class Queue:
    def __init__(self):
        self.items = deque()      # deque ikkala uchda ham O(1) beradi

    def enqueue(self, x):
        self.items.append(x)

    def dequeue(self):
        return self.items.popleft()</code></pre>

          <div class="callout">
            <strong>Eslab qoling:</strong> Stek — "oxirgi kirgan birinchi chiqadi" (LIFO),
            navbat — "birinchi kirgan birinchi chiqadi" (FIFO). Ikkalasi ham juda oddiy, lekin
            ular algoritmlar (DFS/BFS) va real tizimlar (call stack, task scheduler) ning
            yuragida yotadi.</p>
          </div>
        `,
        en: `
          <p>Stacks and queues are both restricted linear structures that constrain the
          <em>order</em> in which elements are added and removed. They can be built on top of an
          array or a linked list — their value lies not in <em>how</em> they work internally, but
          in <em>what order</em> they enforce.</p>

          <h3>The Stack — the LIFO principle</h3>
          <p>A <strong>stack</strong> follows "Last In, First Out" (LIFO): the most recently added
          element is the first one removed. Think of a stack of plates — you can only take the top
          plate off, or place a new one on top.</p>
          <pre><code>push(30)      push(40)       pop() -&gt; returns 40
  |40|          |40|            |  |
  |30|          |30|            |30|
  |20|   -&gt;     |20|     -&gt;     |20|
  |10|          |10|            |10|
  ----          ----            ----</code></pre>
          <p>Core operations:</p>
          <ul>
            <li><strong>push(x)</strong> — place an element on top of the stack — O(1)</li>
            <li><strong>pop()</strong> — remove and return the top element — O(1)</li>
            <li><strong>peek() / top()</strong> — look at the top element without removing it — O(1)</li>
          </ul>
          <p>A stack is typically implemented with a dynamic array or a linked list (push/pop at
          the head) — both give O(1) for every operation.</p>

          <h3>Uses of the stack</h3>
          <ul>
            <li><strong>The function call stack</strong> — when a program calls a function, its
            "return address" is pushed onto the stack; once the function finishes, it's popped
            off.</li>
            <li><strong>Undo functionality</strong> — each action is pushed onto a stack, and
            hitting "undo" pops the last action off.</li>
            <li><strong>Bracket matching</strong> — e.g., checking that parentheses are balanced
            in <code>((a+b)*c)</code> uses a stack.</li>
            <li><strong>DFS (depth-first search)</strong> — graph/tree nodes are visited using a
            stack.</li>
          </ul>

          <h3>The Queue — the FIFO principle</h3>
          <p>A <strong>queue</strong> follows "First In, First Out" (FIFO): the first element added
          is the first one removed — just like a line at a store.</p>
          <pre><code>enqueue(10)  enqueue(20)  enqueue(30)   dequeue() -&gt; returns 10
front-&gt;[10]      [10][20]      [10][20][30]        [20][30]&lt;-back
                                                      front-&gt;[20]</code></pre>
          <p>Core operations:</p>
          <ul>
            <li><strong>enqueue(x)</strong> — add an element to the back — O(1)</li>
            <li><strong>dequeue()</strong> — remove the element from the front — O(1)</li>
            <li><strong>peek() / front()</strong> — look at the front element — O(1)</li>
          </ul>
          <p>Important note: if a queue is built on a plain array and <code>dequeue()</code>
          shifts every remaining element left each time, it becomes O(n). In practice, queues are
          implemented with a <strong>circular buffer</strong> or a linked list (with pointers to
          both ends), keeping every operation O(1).</p>

          <h3>Uses of the queue</h3>
          <ul>
            <li><strong>Task scheduling</strong> — a processor works through queued tasks in
            order.</li>
            <li><strong>BFS (breadth-first search)</strong> — graph/tree nodes are visited
            layer-by-layer using a queue.</li>
            <li><strong>Print queues, message queues</strong> — documents/messages are processed
            in the order they arrive.</li>
          </ul>

          <h3>Code example (Python-style)</h3>
          <pre><code>class Stack:
    def __init__(self):
        self.items = []

    def push(self, x):
        self.items.append(x)      # append to end - O(1)

    def pop(self):
        return self.items.pop()   # remove from end - O(1)

from collections import deque

class Queue:
    def __init__(self):
        self.items = deque()      # deque gives O(1) at both ends

    def enqueue(self, x):
        self.items.append(x)

    def dequeue(self):
        return self.items.popleft()</code></pre>

          <div class="callout">
            <strong>Remember:</strong> A stack is "last in, first out" (LIFO); a queue is "first
            in, first out" (FIFO). Both are simple, yet they sit at the heart of core algorithms
            (DFS/BFS) and real systems (the call stack, task schedulers).</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Stekning asosiy tamoyili qanday nomlanadi?", en: "What is the stack's core principle called?" },
          options: [
            { uz: "FIFO — birinchi kirgan birinchi chiqadi", en: "FIFO — first in, first out" },
            { uz: "LIFO — oxirgi kirgan birinchi chiqadi", en: "LIFO — last in, first out" },
            { uz: "Tasodifiy tartibda chiqadi", en: "Random order" },
            { uz: "Har doim tartiblangan tartibda chiqadi", en: "Always sorted order" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Quyidagilardan qaysi biri navbat (queue) ning tabiiy qo'llanilishi hisoblanadi?", en: "Which of the following is a natural use case for a queue?" },
          options: [
            { uz: "Funksiya chaqiruvlarini boshqarish (call stack)", en: "Managing function calls (the call stack)" },
            { uz: "Vazifalarni kelgan tartibda bajarish (task scheduling)", en: "Processing tasks in the order they arrived (task scheduling)" },
            { uz: "Qavslarni muvofiqligini tekshirish", en: "Checking bracket matching" },
            { uz: "'Undo' funksiyasini amalga oshirish", en: "Implementing 'undo' functionality" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Navbatni oddiy massiv ustida amalga oshirib, dequeue() da barcha elementlarni chapga siljitsak, bu amal murakkabligi qanday bo'ladi?", en: "If a queue is built on a plain array and dequeue() shifts all elements left, what is that operation's complexity?" },
          options: [
            { uz: "O(1)", en: "O(1)" },
            { uz: "O(log n)", en: "O(log n)" },
            { uz: "O(n)", en: "O(n)" },
            { uz: "O(1) amortizatsiyalangan", en: "O(1) amortized" },
          ],
          correct: 2,
        },
      ],
    },

    {
      id: "data-structures-04-hash-tables",
      title: { uz: "Xesh-jadvallar (Hash Tables)", en: "Hash Tables" },
      content: {
        uz: `
          <p><strong>Xesh-jadval (hash table)</strong> — <em>kalit-qiymat (key-value)</em> juftlari
          ko'rinishidagi ma'lumotlarni saqlaydigan va ularga o'rtacha holatda O(1) vaqtda kirish
          imkonini beruvchi ma'lumotlar tuzilmasi. U Python'dagi <code>dict</code>, JavaScript'dagi
          obyekt/<code>Map</code>, Java'dagi <code>HashMap</code> kabi tuzilmalarning asosini
          tashkil qiladi.</p>

          <h3>Qanday ishlaydi: xesh-funksiya</h3>
          <p>Xesh-jadval ichida odatiy massiv yashiringan. Har bir kalit
          <strong>xesh-funksiya (hash function)</strong> orqali songa aylantiriladi, va shu son
          massivdagi "chelak (bucket)" indeksini bildiradi:</p>
          <pre><code>kalit "olma"  --&gt; hash("olma")  = 47  --&gt; 47 % 10 = 7  --&gt; 7-chelak
kalit "nok"   --&gt; hash("nok")   = 132 --&gt; 132 % 10 = 2 --&gt; 2-chelak

Massiv (10 ta chelak):
[0][1][ nok:5 ][3][4][5][6][ olma:12 ][8][9]
        chelak 2                chelak 7</code></pre>
          <p>Yaxshi xesh-funksiya bir xil kalit uchun har doim bir xil sonni qaytaradi, lekin turli
          kalitlar uchun natijalarni imkon qadar tekis (bir xilda) taqsimlaydi — bu
          <strong>to'qnashuvlar (collisions)</strong> sonini kamaytiradi.</p>

          <h3>To'qnashuvlar va ularni yechish</h3>
          <p>Ba'zan ikkita turli kalit bir xil chelakka tushib qolishi mumkin — bu
          <strong>to'qnashuv (collision)</strong> deyiladi. Buni yechishning ikki asosiy usuli bor:</p>
          <ul>
            <li><strong>Zanjirlash (chaining)</strong> — har bir chelak o'zi bog'langan ro'yxat
            (yoki kichik massiv) saqlaydi; to'qnashgan barcha kalitlar shu ro'yxatga qo'shiladi:</li>
          </ul>
          <pre><code>Chelak 7: [ "olma"-&gt;12 ] --&gt; [ "shaftoli"-&gt;8 ] --&gt; NULL</code></pre>
          <ul>
            <li><strong>Ochiq addreslash (open addressing)</strong> — to'qnashuv yuz berganda,
            jadvaldagi keyingi bo'sh joy (masalan, linear probing orqali) qidiriladi va element
            o'sha yerga joylashtiriladi.</li>
          </ul>

          <h3>Asosiy amallar va murakkabligi</h3>
          <table>
            <tr><th>Amal</th><th>O'rtacha holat</th><th>Eng yomon holat</th></tr>
            <tr><td>Qo'shish (insert)</td><td>O(1)</td><td>O(n) — barcha kalitlar bitta chelakka tushsa</td></tr>
            <tr><td>Qidiruv (search)</td><td>O(1)</td><td>O(n)</td></tr>
            <tr><td>O'chirish (delete)</td><td>O(1)</td><td>O(n)</td></tr>
          </table>
          <p>Eng yomon holat juda kamdan-kam uchraydi — yaxshi xesh-funksiya va yetarlicha jadval
          hajmi bilan, deyarli har doim O(1) ga yaqin ishlaydi. Shu sababli xesh-jadval ko'pincha
          "o'rtacha O(1)" tuzilma deb ataladi.</p>

          <h3>Yuklama koeffitsienti (load factor) va o'lchamni oshirish</h3>
          <p>Jadvaldagi elementlar sonining chelaklar soniga nisbati <strong>yuklama
          koeffitsienti</strong> deyiladi (masalan, 10 ta chelakda 7 ta element bo'lsa, load
          factor = 0.7). Bu ko'rsatkich muayyan chegaradan (odatda 0.7) oshsa, jadval o'zini
          avtomatik kattalashtiradi: yangi, kattaroq massiv yaratiladi va barcha elementlar qayta
          xeshlanib, ko'chiriladi. Bu — dinamik massivning "o'sish" mantig'iga juda o'xshash.</p>

          <h3>Kod misoli (soddalashtirilgan)</h3>
          <pre><code>class SimpleHashTable:
    def __init__(self, size=10):
        self.size = size
        self.buckets = [[] for _ in range(size)]

    def _hash(self, key):
        return sum(ord(c) for c in key) % self.size

    def put(self, key, value):
        index = self._hash(key)
        for pair in self.buckets[index]:
            if pair[0] == key:
                pair[1] = value   # kalit mavjud bo'lsa, yangilaymiz
                return
        self.buckets[index].append([key, value])

    def get(self, key):
        index = self._hash(key)
        for pair in self.buckets[index]:
            if pair[0] == key:
                return pair[1]
        return None</code></pre>

          <h3>Real hayotdagi qo'llanilishi</h3>
          <ul>
            <li>Lug'atlar/xaritalar (dictionary/map) — deyarli har bir dasturlash tilida.</li>
            <li>Keshlash (caching) — tez-tez so'raladigan natijalarni saqlash uchun.</li>
            <li>To'plamlar (sets) — takrorlanmas elementlarni tez tekshirish uchun.</li>
            <li>Ma'lumotlar bazasi indekslari — qatorlarni tez topish uchun.</li>
            <li>Parollarni xeshlash (xavfsizlik) — kriptografik xesh-funksiyalar orqali.</li>
          </ul>

          <div class="callout">
            <strong>Analogiya:</strong> Xesh-jadvalni katta kutubxonaga o'xshating, unda har bir
            kitob mualliflar familiyasining birinchi harfiga qarab ma'lum bir javonga
            joylashtiriladi. Kitobni topish uchun butun kutubxonani aylanib chiqish shart emas —
            to'g'ridan-to'g'ri kerakli javonga borasiz. Agar bitta javonga juda ko'p kitob to'planib
            qolsa (to'qnashuv), o'sha javon ichida qidirishga to'g'ri keladi.</p>
          </div>
        `,
        en: `
          <p>A <strong>hash table</strong> is a data structure that stores <em>key-value</em>
          pairs and provides average-case O(1) access to them. It's the foundation behind
          Python's <code>dict</code>, JavaScript objects/<code>Map</code>, and Java's
          <code>HashMap</code>.</p>

          <h3>How it works: the hash function</h3>
          <p>Under the hood, a hash table is just an array. Each key is turned into a number by a
          <strong>hash function</strong>, and that number determines which "bucket" index in the
          array the key-value pair belongs in:</p>
          <pre><code>key "apple" --&gt; hash("apple")  = 47  --&gt; 47 % 10 = 7  --&gt; bucket 7
key "pear"  --&gt; hash("pear")   = 132 --&gt; 132 % 10 = 2 --&gt; bucket 2

Array (10 buckets):
[0][1][ pear:5 ][3][4][5][6][ apple:12 ][8][9]
        bucket 2                bucket 7</code></pre>
          <p>A good hash function always returns the same number for the same key, but spreads
          different keys as evenly as possible across buckets — reducing the number of
          <strong>collisions</strong>.</p>

          <h3>Collisions and how to resolve them</h3>
          <p>Sometimes two different keys land in the same bucket — this is a
          <strong>collision</strong>. There are two main ways to resolve it:</p>
          <ul>
            <li><strong>Chaining</strong> — each bucket holds a linked list (or small array); all
            colliding keys are appended to that list:</li>
          </ul>
          <pre><code>Bucket 7: [ "apple"-&gt;12 ] --&gt; [ "peach"-&gt;8 ] --&gt; NULL</code></pre>
          <ul>
            <li><strong>Open addressing</strong> — when a collision occurs, the table looks for
            the next free slot (e.g., via linear probing) and places the element there.</li>
          </ul>

          <h3>Core operations and their complexity</h3>
          <table>
            <tr><th>Operation</th><th>Average case</th><th>Worst case</th></tr>
            <tr><td>Insert</td><td>O(1)</td><td>O(n) — if all keys land in one bucket</td></tr>
            <tr><td>Search</td><td>O(1)</td><td>O(n)</td></tr>
            <tr><td>Delete</td><td>O(1)</td><td>O(n)</td></tr>
          </table>
          <p>The worst case is rare in practice — with a good hash function and a reasonably sized
          table, operations run close to O(1) almost every time. That's why hash tables are often
          described as "average O(1)" structures.</p>

          <h3>Load factor and resizing</h3>
          <p>The ratio of stored elements to the number of buckets is called the <strong>load
          factor</strong> (e.g., 7 elements in 10 buckets gives a load factor of 0.7). When this
          exceeds a certain threshold (commonly 0.7), the table automatically grows: a new, bigger
          array is allocated, and every element is re-hashed and copied over. This is very similar
          to how a dynamic array grows.</p>

          <h3>Code example (simplified)</h3>
          <pre><code>class SimpleHashTable:
    def __init__(self, size=10):
        self.size = size
        self.buckets = [[] for _ in range(size)]

    def _hash(self, key):
        return sum(ord(c) for c in key) % self.size

    def put(self, key, value):
        index = self._hash(key)
        for pair in self.buckets[index]:
            if pair[0] == key:
                pair[1] = value   # update if key already exists
                return
        self.buckets[index].append([key, value])

    def get(self, key):
        index = self._hash(key)
        for pair in self.buckets[index]:
            if pair[0] == key:
                return pair[1]
        return None</code></pre>

          <h3>Real-world uses</h3>
          <ul>
            <li>Dictionaries/maps — in almost every programming language.</li>
            <li>Caching — storing frequently requested results.</li>
            <li>Sets — for fast membership checks on unique elements.</li>
            <li>Database indexes — for quickly locating rows.</li>
            <li>Password hashing (security) — via cryptographic hash functions.</li>
          </ul>

          <div class="callout">
            <strong>Analogy:</strong> Picture a large library where books are shelved based on the
            first letter of the author's last name. To find a book, you don't wander through the
            whole library — you go straight to the right shelf. If too many books pile up on one
            shelf (a collision), you have to search within that shelf.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Xesh-jadvalda kalit qaysi chelakka tushishini nima belgilaydi?", en: "In a hash table, what determines which bucket a key falls into?" },
          options: [
            { uz: "Kalitning alifbo tartibidagi o'rni", en: "The key's alphabetical position" },
            { uz: "Xesh-funksiya kalitni songa aylantiradi va shu son chelak indeksini beradi", en: "The hash function converts the key to a number, which gives the bucket index" },
            { uz: "Kalit har doim tasodifiy chelakka joylashtiriladi", en: "The key is always placed in a random bucket" },
            { uz: "Jadvalning birinchi bo'sh joyi", en: "The first free slot in the table" },
          ],
          correct: 1,
        },
        {
          q: { uz: "'To'qnashuv (collision)' nima?", en: "What is a 'collision'?" },
          options: [
            { uz: "Ikki xil kalit bir xil chelakka tushib qolishi", en: "Two different keys landing in the same bucket" },
            { uz: "Xesh-funksiya xato natija qaytarishi", en: "The hash function returning an incorrect result" },
            { uz: "Jadval hajmi manfiy bo'lib qolishi", en: "The table size becoming negative" },
            { uz: "Kalit va qiymat mos kelmasligi", en: "A key and value not matching" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Xesh-jadvalda qidiruv amalining o'rtacha vaqt murakkabligi qanday?", en: "What is the average-case time complexity of search in a hash table?" },
          options: [
            { uz: "O(n)", en: "O(n)" },
            { uz: "O(log n)", en: "O(log n)" },
            { uz: "O(1)", en: "O(1)" },
            { uz: "O(n^2)", en: "O(n^2)" },
          ],
          correct: 2,
        },
      ],
    },

    {
      id: "data-structures-05-trees-bst",
      title: { uz: "Daraxtlar va ikkilik qidiruv daraxti (Trees & BST)", en: "Trees and Binary Search Trees" },
      content: {
        uz: `
          <p><strong>Daraxt (tree)</strong> — ierarxik (bir-biriga bo'ysunuvchi darajali)
          tuzilmani ifodalovchi ma'lumotlar tuzilmasi. Massiv va bog'langan ro'yxat chiziqli
          bo'lsa (bir qatorda), daraxt — <em>tarmoqlanuvchi</em> tuzilma: har bir tugun bir nechta
          "farzand" tugunlarga ega bo'lishi mumkin.</p>

          <h3>Asosiy atamalar</h3>
          <pre><code>              (8)          &lt;- ildiz (root)
             /   \\
          (3)     (10)      &lt;- ichki tugunlar
         /   \\        \\
       (1)   (6)      (14)  &lt;- barglar (leaves) va boshqa tugunlar
             /  \\      /
           (4)  (7)  (13)   &lt;- barglar (bolasi yo'q tugunlar)</code></pre>
          <ul>
            <li><strong>Ildiz (root)</strong> — daraxtning eng yuqori tuguni (ota-onasi yo'q).</li>
            <li><strong>Ota-bola munosabati (parent/child)</strong> — har bir tugun boshqa
            tugunlarning "ota"si bo'lishi mumkin.</li>
            <li><strong>Barg (leaf)</strong> — farzandi yo'q tugun.</li>
            <li><strong>Balandlik (height)</strong> — ildizdan eng uzoq bargacha bo'lgan
            "qavatlar" soni.</li>
            <li><strong>Ikkilik daraxt (binary tree)</strong> — har bir tugun ko'pi bilan 2 ta
            farzandga (chap va o'ng) ega bo'lgan daraxt.</li>
          </ul>

          <h3>Ikkilik qidiruv daraxti (Binary Search Tree, BST)</h3>
          <p>BST — bu maxsus tartib xususiyatiga ega ikkilik daraxt: <strong>har bir tugun
          uchun, chap qism daraxtidagi barcha qiymatlar undan kichik, o'ng qism daraxtidagi
          barcha qiymatlar esa undan katta</strong> bo'lishi shart. Yuqoridagi diagramma aynan
          shu xususiyatga amal qiladi (masalan, 8 ning chap tomonida faqat 8 dan kichik sonlar —
          3, 1, 6, 4, 7; o'ng tomonida esa 8 dan katta sonlar — 10, 14, 13).</p>

          <h3>BST amallari</h3>
          <p>Bu tartib xususiyati tufayli qidiruv har bir qadamda daraxtning yarmini "kesib
          tashlash" imkonini beradi — xuddi ikkilik qidiruvga o'xshab:</p>
          <pre><code>7 ni qidirish (ildiz 8 dan boshlanadi):
8 &gt; 7   -&gt; chapga o'tamiz (3)
3 &lt; 7   -&gt; o'ngga o'tamiz (6)
6 &lt; 7   -&gt; o'ngga o'tamiz (7)
7 == 7  -&gt; topildi!</code></pre>
          <table>
            <tr><th>Amal</th><th>O'rtacha (muvozanatli daraxt)</th><th>Eng yomon holat</th></tr>
            <tr><td>Qidiruv</td><td>O(log n)</td><td>O(n)</td></tr>
            <tr><td>Qo'shish</td><td>O(log n)</td><td>O(n)</td></tr>
            <tr><td>O'chirish</td><td>O(log n)</td><td>O(n)</td></tr>
          </table>
          <p>O(log n) — kirish hajmi ikki barobar oshganda amallar soni atigi bir qadamga
          ko'payadi degani. Eng yomon holat esa daraxt "chiziqqa aylanib qolganda" yuzaga keladi
          (masalan, elementlar 1, 2, 3, 4, 5 tartibida ketma-ket qo'shilsa) — bunda daraxt
          aslida bog'langan ro'yxatga aylanadi va qidiruv O(n) bo'lib qoladi. Shu sababli amaliyotda
          <strong>o'z-o'zini muvozanatlaydigan daraxtlar</strong> (AVL, Red-Black tree) ishlatiladi
          — ular qo'shish/o'chirishdan so'ng avtomatik ravishda qayta tuzilib, balandlikni doim
          O(log n) darajasida ushlab turadi.</p>

          <h3>Daraxtni aylanib chiqish (traversal)</h3>
          <p>Daraxt tugunlarini tashrif buyurishning uchta klassik usuli bor:</p>
          <ul>
            <li><strong>Inorder (chap-o'zi-o'ng)</strong> — BST uchun bu tartiblangan ketma-ketlik
            beradi: 1, 3, 4, 6, 7, 8, 10, 13, 14.</li>
            <li><strong>Preorder (o'zi-chap-o'ng)</strong> — daraxtni nusxalash yoki qayta
            qurishda foydali.</li>
            <li><strong>Postorder (chap-o'ng-o'zi)</strong> — tugunlarni xotiradan o'chirishda
            foydali (avval farzandlar, keyin ota).</li>
          </ul>

          <h3>Kod misoli (Python uslubida)</h3>
          <pre><code>class TreeNode:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(node, value):
    if node is None:
        return TreeNode(value)
    if value < node.value:
        node.left = insert(node.left, value)
    else:
        node.right = insert(node.right, value)
    return node

def search(node, value):
    if node is None or node.value == value:
        return node
    if value < node.value:
        return search(node.left, value)
    return search(node.right, value)</code></pre>

          <h3>Real hayotdagi qo'llanilishi</h3>
          <ul>
            <li>Fayl tizimlari — papkalar va fayllar ierarxiyasi tabiiy ravishda daraxt.</li>
            <li>Ma'lumotlar bazasi indekslari (B-tree, B+ tree) — tez qidiruv uchun.</li>
            <li>Avtomatik to'ldirish (autocomplete) — prefiks daraxtlari (trie).</li>
            <li>HTML/DOM tuzilmasi — brauzerdagi har bir sahifa daraxt shaklida tashkil etiladi.</li>
          </ul>

          <div class="callout">
            <strong>Muhim:</strong> BST samaradorligi uning <em>muvozanatli</em> ekanligiga
            bog'liq. Agar elementlar tasodifiy tartibda qo'shilsa, daraxt taxminan muvozanatli
            bo'ladi va O(log n) ta'minlanadi; agar tartiblangan ketma-ketlikda qo'shilsa, daraxt
            "chiziqqa" aylanib, samaradorlik yo'qoladi.</p>
          </div>
        `,
        en: `
          <p>A <strong>tree</strong> is a data structure representing hierarchical (branching)
          relationships. While arrays and linked lists are linear (a single row), a tree is a
          <em>branching</em> structure: each node can have multiple "child" nodes.</p>

          <h3>Core terminology</h3>
          <pre><code>              (8)          &lt;- root
             /   \\
          (3)     (10)      &lt;- internal nodes
         /   \\        \\
       (1)   (6)      (14)  &lt;- leaves and other nodes
             /  \\      /
           (4)  (7)  (13)   &lt;- leaves (nodes with no children)</code></pre>
          <ul>
            <li><strong>Root</strong> — the topmost node of the tree (has no parent).</li>
            <li><strong>Parent/child relationship</strong> — every node can be the "parent" of
            other nodes.</li>
            <li><strong>Leaf</strong> — a node with no children.</li>
            <li><strong>Height</strong> — the number of "levels" from the root to the farthest
            leaf.</li>
            <li><strong>Binary tree</strong> — a tree where each node has at most 2 children
            (left and right).</li>
          </ul>

          <h3>Binary Search Tree (BST)</h3>
          <p>A BST is a binary tree with a special ordering property: <strong>for every node, all
          values in its left subtree are smaller, and all values in its right subtree are
          larger</strong>. The diagram above follows exactly this property (e.g., everything left
          of 8 is smaller than 8 — 3, 1, 6, 4, 7; everything right of 8 is larger — 10, 14, 13).</p>

          <h3>BST operations</h3>
          <p>This ordering property lets a search "cut away" half the tree at every step — much
          like binary search:</p>
          <pre><code>Searching for 7 (starting at root 8):
8 &gt; 7   -&gt; go left (3)
3 &lt; 7   -&gt; go right (6)
6 &lt; 7   -&gt; go right (7)
7 == 7  -&gt; found!</code></pre>
          <table>
            <tr><th>Operation</th><th>Average (balanced tree)</th><th>Worst case</th></tr>
            <tr><td>Search</td><td>O(log n)</td><td>O(n)</td></tr>
            <tr><td>Insert</td><td>O(log n)</td><td>O(n)</td></tr>
            <tr><td>Delete</td><td>O(log n)</td><td>O(n)</td></tr>
          </table>
          <p>O(log n) means that when the input size doubles, the number of operations grows by
          just one extra step. The worst case happens when the tree degenerates into a "line"
          (e.g., elements inserted in already-sorted order 1, 2, 3, 4, 5) — the tree effectively
          becomes a linked list and search drops to O(n). That's why practical systems use
          <strong>self-balancing trees</strong> (AVL trees, Red-Black trees) — they automatically
          restructure themselves after insertions/deletions to keep the height at O(log n).</p>

          <h3>Tree traversal</h3>
          <p>There are three classic ways to visit tree nodes:</p>
          <ul>
            <li><strong>Inorder (left-self-right)</strong> — for a BST, this produces a sorted
            sequence: 1, 3, 4, 6, 7, 8, 10, 13, 14.</li>
            <li><strong>Preorder (self-left-right)</strong> — useful for copying or rebuilding a
            tree.</li>
            <li><strong>Postorder (left-right-self)</strong> — useful for deleting nodes from
            memory (children first, then the parent).</li>
          </ul>

          <h3>Code example (Python-style)</h3>
          <pre><code>class TreeNode:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(node, value):
    if node is None:
        return TreeNode(value)
    if value < node.value:
        node.left = insert(node.left, value)
    else:
        node.right = insert(node.right, value)
    return node

def search(node, value):
    if node is None or node.value == value:
        return node
    if value < node.value:
        return search(node.left, value)
    return search(node.right, value)</code></pre>

          <h3>Real-world uses</h3>
          <ul>
            <li>File systems — folders and files naturally form a tree hierarchy.</li>
            <li>Database indexes (B-tree, B+ tree) — for fast lookups.</li>
            <li>Autocomplete — using prefix trees (tries).</li>
            <li>The HTML/DOM structure — every web page is organized as a tree in the browser.</li>
          </ul>

          <div class="callout">
            <strong>Important:</strong> A BST's efficiency depends on it being <em>balanced</em>.
            If elements are inserted in random order, the tree tends to stay roughly balanced and
            O(log n) holds; if elements are inserted in sorted order, the tree degenerates into a
            "line" and its efficiency is lost.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Ikkilik qidiruv daraxti (BST) ning asosiy xususiyati nima?", en: "What is the core property of a binary search tree (BST)?" },
          options: [
            { uz: "Har bir tugun aynan 2 ta farzandga ega bo'lishi shart", en: "Every node must have exactly 2 children" },
            { uz: "Har bir tugun uchun chap qism daraxt kichik, o'ng qism daraxt katta qiymatlardan iborat", en: "For every node, the left subtree holds smaller values and the right subtree holds larger values" },
            { uz: "Barcha tugunlar bir xil qiymatga ega bo'lishi kerak", en: "All nodes must have the same value" },
            { uz: "Daraxtning faqat bitta tuguni bo'lishi mumkin", en: "The tree can only have one node" },
          ],
          correct: 1,
        },
        {
          q: { uz: "BST muvozanatlanmagan (masalan, elementlar tartiblangan holda qo'shilgan) bo'lsa, qidiruv murakkabligi qanday bo'lib qoladi?", en: "If a BST is unbalanced (e.g., elements inserted in sorted order), what does search complexity degrade to?" },
          options: [
            { uz: "O(1)", en: "O(1)" },
            { uz: "O(log n)", en: "O(log n)" },
            { uz: "O(n)", en: "O(n)" },
            { uz: "Murakkablik o'zgarmaydi", en: "The complexity stays the same" },
          ],
          correct: 2,
        },
        {
          q: { uz: "BST da inorder aylanib chiqish (traversal) natijasi nima beradi?", en: "What does an inorder traversal of a BST produce?" },
          options: [
            { uz: "Tasodifiy tartibdagi qiymatlar", en: "Values in random order" },
            { uz: "Tartiblangan (o'sish tartibida) qiymatlar ketma-ketligi", en: "Values in sorted (ascending) order" },
            { uz: "Faqat barg tugunlar", en: "Only the leaf nodes" },
            { uz: "Faqat ildiz tugun", en: "Only the root node" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "data-structures-06-graphs",
      title: { uz: "Graflar va ularning tasvirlanishi", en: "Graphs and Their Representation" },
      content: {
        uz: `
          <p><strong>Graf (graph)</strong> — ob'ektlar (<strong>cho'qqilar / vertices</strong>) va
          ular orasidagi bog'lanishlar (<strong>qirralar / edges</strong>)dan iborat eng umumiy
          ma'lumotlar tuzilmasi. Daraxt aslida grafning maxsus holati (siklsiz, bitta ildizli
          graf), lekin graf undan ancha kengroq — cho'qqilar orasida istalgan sondagi va istalgan
          yo'nalishdagi bog'lanishlar bo'lishi mumkin.</p>

          <h3>Graf turlari</h3>
          <pre><code>Yo'naltirilmagan graf:        Yo'naltirilgan graf (digraph):
    A --- B                        A --&gt; B
    |     |                        ^     |
    |     |                        |     v
    C --- D                        C &lt;-- D</code></pre>
          <ul>
            <li><strong>Yo'naltirilmagan (undirected)</strong> — qirra ikki tomonlama bog'lanishni
            bildiradi (do'stlik: agar A B ning do'sti bo'lsa, B ham A ning do'sti).</li>
            <li><strong>Yo'naltirilgan (directed / digraph)</strong> — qirra faqat bir tomonga
            yo'naltirilgan (Instagram'da follow qilish: A B ni kuzatishi shart emas B ham A ni
            kuzatsin).</li>
            <li><strong>Vaznli (weighted)</strong> — har bir qirra qandaydir "narx" yoki
            "masofa"ga ega (masalan, shaharlar orasidagi masofa).</li>
            <li><strong>Vaznsiz (unweighted)</strong> — qirralar faqat bog'lanish borligini
            bildiradi, hech qanday qo'shimcha qiymatsiz.</li>
          </ul>

          <h3>Graflarni tasvirlash usullari</h3>
          <p>Grafni kompyuter xotirasida saqlashning ikki asosiy usuli mavjud.</p>

          <h4>1. Qo'shnilik matritsasi (Adjacency Matrix)</h4>
          <p>N ta cho'qqiga ega graf uchun N x N o'lchamli ikki o'lchamli massiv quriladi:
          <code>matrix[i][j] = 1</code> agar i va j orasida qirra bo'lsa, aks holda 0.</p>
          <pre><code>Graf:  A -- B
       |    |
       C -- D

     A  B  C  D
  A [0, 1, 1, 0]
  B [1, 0, 0, 1]
  C [1, 0, 0, 1]
  D [0, 1, 1, 0]</code></pre>
          <ul>
            <li>Ikki cho'qqi orasida qirra bor-yo'qligini tekshirish — O(1).</li>
            <li>Xotira sarfi — O(V²) (V — cho'qqilar soni), hatto qirralar kam bo'lsa ham.</li>
            <li>Barcha qo'shnilarni topish — O(V) (butun qatorni ko'rib chiqish kerak).</li>
          </ul>

          <h4>2. Qo'shnilik ro'yxati (Adjacency List)</h4>
          <p>Har bir cho'qqi uchun faqat uning haqiqiy qo'shnilari ro'yxati (odatda bog'langan
          ro'yxat yoki massiv) saqlanadi:</p>
          <pre><code>A: [B, C]
B: [A, D]
C: [A, D]
D: [B, C]</code></pre>
          <ul>
            <li>Xotira sarfi — O(V + E) (V — cho'qqilar, E — qirralar soni) — siyrak (kam
            qirrali) graflar uchun ancha tejamli.</li>
            <li>Barcha qo'shnilarni topish — o'sha cho'qqining ro'yxati uzunligiga teng, odatda
            ancha tez.</li>
            <li>Ikki cho'qqi orasida qirra borligini tekshirish — O(daraja) (o'sha cho'qqining
            qo'shnilar sonigacha) — matritsadan sekinroq, lekin real hayotdagi ko'p graflar
            (masalan, ijtimoiy tarmoqlar) siyrak bo'lgani uchun bu deyarli muammo emas.</li>
          </ul>

          <table>
            <tr><th>Xususiyat</th><th>Qo'shnilik matritsasi</th><th>Qo'shnilik ro'yxati</th></tr>
            <tr><td>Xotira</td><td>O(V²)</td><td>O(V + E)</td></tr>
            <tr><td>Qirra borligini tekshirish</td><td>O(1)</td><td>O(daraja)</td></tr>
            <tr><td>Barcha qo'shnilarni sanash</td><td>O(V)</td><td>O(daraja)</td></tr>
            <tr><td>Qachon yaxshi</td><td>Zich (dense) graflar uchun</td><td>Siyrak (sparse) graflar uchun</td></tr>
          </table>

          <h3>Kod misoli: qo'shnilik ro'yxati (Python uslubida)</h3>
          <pre><code>graph = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D"],
    "D": ["B", "C"],
}

def get_neighbors(graph, node):
    return graph.get(node, [])

print(get_neighbors(graph, "A"))   # ["B", "C"]</code></pre>

          <h3>Graflarni aylanib chiqish haqida qisqacha</h3>
          <p>Graf tugunlarini tashrif buyurishning ikki asosiy algoritmi bor —
          <strong>DFS (chuqurlik bo'yicha qidiruv)</strong>, u stek (yoki rekursiya) yordamida
          amalga oshiriladi, va <strong>BFS (kenglik bo'yicha qidiruv)</strong>, u navbat
          yordamida amalga oshiriladi. Bu algoritmlar "Algoritmlar" modulida batafsil
          o'rganiladi — hozircha shuni bilish kifoyaki, ularning ikkalasi ham yuqorida ko'rgan
          stek va navbat tuzilmalariga asoslanadi.</p>

          <h3>Real hayotdagi qo'llanilishi</h3>
          <ul>
            <li>Ijtimoiy tarmoqlar — foydalanuvchilar cho'qqilar, do'stlik/follow qirralar.</li>
            <li>Xaritalar va navigatsiya — shaharlar/chorrahalar cho'qqilar, yo'llar vaznli
            qirralar (Google Maps'dagi eng qisqa yo'lni topish).</li>
            <li>Internet va tarmoq marshrutlash — routerlar cho'qqilar, ulanishlar qirralar.</li>
            <li>Bog'liqliklar grafigi (dependency graph) — dasturiy paketlar orasidagi
            bog'liqliklar (masalan, npm, pip paketlari).</li>
            <li>Tavsiya tizimlari — foydalanuvchi va mahsulotlar orasidagi bog'lanishlar.</li>
          </ul>

          <div class="callout">
            <strong>Qachon qaysi tasvirlashni tanlash kerak?</strong> Agar grafingizda qirralar
            soni cho'qqilar soniga nisbatan kam bo'lsa (siyrak graf — masalan, ijtimoiy tarmoq),
            qo'shnilik ro'yxatini tanlang — xotira tejaladi. Agar deyarli har bir juft cho'qqi
            orasida qirra bo'lsa (zich graf) va tez-tez "bu ikkisi bog'langanmi?" savolini
            berish kerak bo'lsa, qo'shnilik matritsasi qulayroq.</p>
          </div>
        `,
        en: `
          <p>A <strong>graph</strong> is the most general data structure: it consists of
          <strong>vertices</strong> (objects) and <strong>edges</strong> (connections between
          them). A tree is actually a special case of a graph (acyclic, single-rooted), but a
          graph is far more general — vertices can have any number of connections in any
          direction.</p>

          <h3>Types of graphs</h3>
          <pre><code>Undirected graph:              Directed graph (digraph):
    A --- B                        A --&gt; B
    |     |                        ^     |
    |     |                        |     v
    C --- D                        C &lt;-- D</code></pre>
          <ul>
            <li><strong>Undirected</strong> — an edge represents a mutual connection (friendship:
            if A is B's friend, B is also A's friend).</li>
            <li><strong>Directed (digraph)</strong> — an edge points in only one direction
            (following on Instagram: A following B doesn't mean B follows A).</li>
            <li><strong>Weighted</strong> — each edge carries a "cost" or "distance" (e.g., the
            distance between cities).</li>
            <li><strong>Unweighted</strong> — edges simply indicate a connection exists, with no
            extra value attached.</li>
          </ul>

          <h3>Ways to represent a graph</h3>
          <p>There are two main ways to store a graph in memory.</p>

          <h4>1. Adjacency Matrix</h4>
          <p>For a graph with N vertices, build an N x N two-dimensional array:
          <code>matrix[i][j] = 1</code> if there is an edge between i and j, otherwise 0.</p>
          <pre><code>Graph: A -- B
       |    |
       C -- D

     A  B  C  D
  A [0, 1, 1, 0]
  B [1, 0, 0, 1]
  C [1, 0, 0, 1]
  D [0, 1, 1, 0]</code></pre>
          <ul>
            <li>Checking whether an edge exists between two vertices — O(1).</li>
            <li>Memory usage — O(V²) (V = number of vertices), even if edges are few.</li>
            <li>Finding all neighbors — O(V) (must scan an entire row).</li>
          </ul>

          <h4>2. Adjacency List</h4>
          <p>For each vertex, store only a list of its actual neighbors (typically a linked list
          or array):</p>
          <pre><code>A: [B, C]
B: [A, D]
C: [A, D]
D: [B, C]</code></pre>
          <ul>
            <li>Memory usage — O(V + E) (V = vertices, E = edges) — much more efficient for
            sparse (few-edge) graphs.</li>
            <li>Finding all neighbors — proportional to that vertex's list length, typically
            fast.</li>
            <li>Checking whether an edge exists between two vertices — O(degree) (up to that
            vertex's number of neighbors) — slower than the matrix, but most real-world graphs
            (e.g., social networks) are sparse, so this is rarely an issue.</li>
          </ul>

          <table>
            <tr><th>Property</th><th>Adjacency matrix</th><th>Adjacency list</th></tr>
            <tr><td>Memory</td><td>O(V²)</td><td>O(V + E)</td></tr>
            <tr><td>Check if edge exists</td><td>O(1)</td><td>O(degree)</td></tr>
            <tr><td>List all neighbors</td><td>O(V)</td><td>O(degree)</td></tr>
            <tr><td>Best for</td><td>Dense graphs</td><td>Sparse graphs</td></tr>
          </table>

          <h3>Code example: adjacency list (Python-style)</h3>
          <pre><code>graph = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D"],
    "D": ["B", "C"],
}

def get_neighbors(graph, node):
    return graph.get(node, [])

print(get_neighbors(graph, "A"))   # ["B", "C"]</code></pre>

          <h3>A quick note on traversal</h3>
          <p>There are two main algorithms for visiting graph nodes — <strong>DFS
          (depth-first search)</strong>, implemented using a stack (or recursion), and
          <strong>BFS (breadth-first search)</strong>, implemented using a queue. These
          algorithms are covered in depth in the Algorithms module — for now, it's enough to know
          that both build directly on the stack and queue structures covered earlier.</p>

          <h3>Real-world uses</h3>
          <ul>
            <li>Social networks — users are vertices, friendships/follows are edges.</li>
            <li>Maps and navigation — cities/intersections are vertices, roads are weighted edges
            (finding the shortest route on Google Maps).</li>
            <li>The internet and network routing — routers are vertices, connections are edges.</li>
            <li>Dependency graphs — dependencies between software packages (e.g., npm, pip
            packages).</li>
            <li>Recommendation systems — connections between users and products.</li>
          </ul>

          <div class="callout">
            <strong>Which representation to choose?</strong> If your graph has far fewer edges
            than the maximum possible (a sparse graph — e.g., a social network), choose an
            adjacency list — it saves memory. If nearly every pair of vertices is connected (a
            dense graph) and you frequently need to ask "are these two connected?", an adjacency
            matrix is more convenient.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Yo'naltirilgan (directed) va yo'naltirilmagan (undirected) graf o'rtasidagi farq nima?", en: "What is the difference between a directed and an undirected graph?" },
          options: [
            { uz: "Yo'naltirilgan grafda qirralar faqat bir tomonga ishora qiladi, yo'naltirilmaganda ikki tomonlama", en: "In a directed graph, edges point one way; in an undirected graph, edges are mutual" },
            { uz: "Yo'naltirilmagan graf faqat bitta cho'qqiga ega bo'ladi", en: "An undirected graph can only have one vertex" },
            { uz: "Ular bir xil narsa, faqat nomi boshqacha", en: "They are the same thing, just named differently" },
            { uz: "Yo'naltirilgan grafda qirralar bo'lmaydi", en: "A directed graph has no edges" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Siyrak (sparse) graf uchun qaysi tasvirlash usuli xotira jihatidan samaraliroq?", en: "For a sparse graph, which representation is more memory-efficient?" },
          options: [
            { uz: "Qo'shnilik matritsasi (adjacency matrix)", en: "Adjacency matrix" },
            { uz: "Qo'shnilik ro'yxati (adjacency list)", en: "Adjacency list" },
            { uz: "Ikkalasi ham bir xil xotira sarflaydi", en: "Both use exactly the same memory" },
            { uz: "Hech biri, graf umuman saqlanmaydi", en: "Neither — a graph can't be stored at all" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Qo'shnilik matritsasida ikki cho'qqi orasida qirra borligini tekshirish qanday murakkablikka ega?", en: "In an adjacency matrix, what is the complexity of checking whether an edge exists between two vertices?" },
          options: [
            { uz: "O(V)", en: "O(V)" },
            { uz: "O(1)", en: "O(1)" },
            { uz: "O(V²)", en: "O(V²)" },
            { uz: "O(log V)", en: "O(log V)" },
          ],
          correct: 1,
        },
      ],
    },
  ],
});
