/* Module: Discrete Mathematics / Diskret matematika */
window.CS_MODULES = window.CS_MODULES || [];
window.CS_MODULES.push({
  id: "discrete-math",
  order: 2,
  icon: "🔢",
  title: { uz: "Diskret matematika", en: "Discrete Mathematics" },
  description: {
    uz: "Mantiq, to'plamlar, funksiyalar, kombinatorika, graflar va matematik induksiya — algoritmlar va dasturlashning matematik tili bilan tanishing.",
    en: "Logic, sets, functions, combinatorics, graphs, and mathematical induction — the mathematical language behind algorithms and programming.",
  },
  lessons: [
    {
      id: "discrete-math-01-propositional-logic",
      title: { uz: "Mantiq va mulohazalar algebrasi", en: "Propositional Logic" },
      content: {
        uz: `
          <p>Mantiq (logic) — bu fikrlash qoidalarini aniq va rasmiy tarzda ifodalash usuli. Diskret
          matematikaning bu bo'limi <strong>mulohazalar algebrasi (propositional logic)</strong> deb
          ataladi va u dasturlashning eng chuqur qatlamida — har bir if shart, har bir bulean
          o'zgaruvchi, har bir protsessor sxemasida — yashiringan.</p>

          <h3>Mulohaza nima?</h3>
          <p>Mulohaza (proposition) — bu yoki rost (true), yoki yolg'on (false) bo'lgan, lekin
          ikkalasi bir vaqtda bo'la olmaydigan gap. Masalan, "7 — tub son" mulohaza (rost),
          "Toshkent — Fransiya poytaxti" ham mulohaza (yolg'on). Lekin "Bugun ob-havo qanday?"
          mulohaza emas, chunki u rost yoki yolg'on bo'la olmaydi — bu savol.</p>
          <p>Mulohazalarni odatda p, q, r kabi harflar bilan belgilaymiz.</p>

          <h3>Asosiy mantiqiy amallar</h3>
          <p>Oddiy mulohazalardan murakkabroq mulohazalar tuzish uchun mantiqiy bog'lovchilar
          (logical connectives) ishlatiladi:</p>
          <ul>
            <li><strong>Inkor (NOT, ¬p)</strong> — p ning teskarisi. Agar p rost bo'lsa, ¬p yolg'on.</li>
            <li><strong>Konyunksiya (AND, p ∧ q)</strong> — faqat ikkalasi ham rost bo'lganda rost.</li>
            <li><strong>Dizyunksiya (OR, p ∨ q)</strong> — kamida bittasi rost bo'lganda rost.</li>
            <li><strong>Implikatsiya (IF...THEN, p → q)</strong> — "agar p bo'lsa, u holda q" degani.
            Faqat p rost va q yolg'on bo'lgandagina yolg'on bo'ladi.</li>
            <li><strong>Ekvivalentlik (IFF, p ↔ q)</strong> — p va q bir xil qiymatga ega bo'lganda
            rost.</li>
          </ul>

          <h3>Chinlik jadvali (truth table)</h3>
          <p>Har bir amalning barcha mumkin bo'lgan holatlarini ko'rsatuvchi jadval — chinlik jadvali
          deyiladi:</p>
          <table>
            <tr><th>p</th><th>q</th><th>¬p</th><th>p ∧ q</th><th>p ∨ q</th><th>p → q</th><th>p ↔ q</th></tr>
            <tr><td>R</td><td>R</td><td>Y</td><td>R</td><td>R</td><td>R</td><td>R</td></tr>
            <tr><td>R</td><td>Y</td><td>Y</td><td>Y</td><td>R</td><td>Y</td><td>Y</td></tr>
            <tr><td>Y</td><td>R</td><td>R</td><td>Y</td><td>R</td><td>R</td><td>Y</td></tr>
            <tr><td>Y</td><td>Y</td><td>R</td><td>Y</td><td>Y</td><td>R</td><td>R</td></tr>
          </table>
          <p>(R = rost, Y = yolg'on). Implikatsiya qatoriga alohida e'tibor bering: p yolg'on bo'lsa,
          p → q har doim rost hisoblanadi — bu ko'plab boshlovchilarni ajablantiradi, lekin mantiqan
          to'g'ri: "Agar men parvoz qilsam, Yer yassi" gapi rost hisoblanadi, chunki shart (men
          parvoz qilaman) bajarilmagan.</p>

          <h3>Tavtologiya va ziddiyat</h3>
          <p>Agar mulohaza barcha kiritilgan qiymatlarda doim rost bo'lsa — bu
          <strong>tavtologiya</strong> (masalan, p ∨ ¬p). Agar u doim yolg'on bo'lsa —
          <strong>ziddiyat (contradiction)</strong> (masalan, p ∧ ¬p). Bu tushunchalar dasturlarda
          "har doim true qaytaruvchi shart" yoki "hech qachon bajarilmaydigan kod bo'lagi" (dead
          code) ni aniqlashda muhim.</p>

          <h3>De Morgan qonunlari</h3>
          <p>Ikkita muhim tenglik dasturlashda tez-tez ishlatiladi:</p>
          <pre><code>¬(p ∧ q) ≡ ¬p ∨ ¬q
¬(p ∨ q) ≡ ¬p ∧ ¬q</code></pre>
          <p>Masalan, "agar (x &gt; 0 va y &gt; 0) bo'lmasa" sharti "x ≤ 0 yoki y ≤ 0" shartiga teng.
          Bu qonun murakkab if shartlarini soddalashtirish yoki teskarisini yozishda juda foydali.</p>

          <div class="callout">
            <strong>CS bilan bog'liqlik:</strong> Har qanday if, while, yoki bulean o'zgaruvchi — bu
            mulohazalar algebrasining amaliy ko'rinishi. Protsessorning o'zi ham AND, OR, NOT
            mantiqiy elementlaridan (logic gates) tuzilgan — ya'ni bu mavzu nafaqat nazariy, balki
            apparat darajasida ham asosiy hisoblanadi.</p>
          </div>
        `,
        en: `
          <p>Logic is the formal, precise way of expressing the rules of reasoning. This branch of
          discrete mathematics is called <strong>propositional logic</strong>, and it hides in the
          deepest layer of programming — inside every if statement, every boolean variable, every
          processor circuit.</p>

          <h3>What is a proposition?</h3>
          <p>A proposition is a statement that is either true or false, but never both at once. For
          example, "7 is a prime number" is a proposition (true), and "Tashkent is the capital of
          France" is also a proposition (false). But "What's the weather like today?" is not a
          proposition, since it cannot be true or false — it's a question.</p>
          <p>We usually denote propositions with letters like p, q, r.</p>

          <h3>Basic logical connectives</h3>
          <p>Logical connectives combine simple propositions into more complex ones:</p>
          <ul>
            <li><strong>Negation (NOT, ¬p)</strong> — the opposite of p. If p is true, ¬p is false.</li>
            <li><strong>Conjunction (AND, p ∧ q)</strong> — true only when both are true.</li>
            <li><strong>Disjunction (OR, p ∨ q)</strong> — true when at least one is true.</li>
            <li><strong>Implication (IF...THEN, p → q)</strong> — means "if p, then q." It is false
            only when p is true and q is false.</li>
            <li><strong>Biconditional (IFF, p ↔ q)</strong> — true when p and q share the same
            value.</li>
          </ul>

          <h3>Truth tables</h3>
          <p>A table listing every possible combination of values for an operation is called a
          truth table:</p>
          <table>
            <tr><th>p</th><th>q</th><th>¬p</th><th>p ∧ q</th><th>p ∨ q</th><th>p → q</th><th>p ↔ q</th></tr>
            <tr><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td><td>T</td><td>T</td></tr>
            <tr><td>T</td><td>F</td><td>F</td><td>F</td><td>T</td><td>F</td><td>F</td></tr>
            <tr><td>F</td><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td><td>F</td></tr>
            <tr><td>F</td><td>F</td><td>T</td><td>F</td><td>F</td><td>T</td><td>T</td></tr>
          </table>
          <p>(T = true, F = false). Pay special attention to the implication row: when p is false,
          p → q is always considered true — this surprises many beginners, but it makes logical
          sense: "If I can fly, then the Earth is flat" is considered true, because the condition
          (I can fly) is never satisfied.</p>

          <h3>Tautologies and contradictions</h3>
          <p>If a proposition is always true no matter the input values, it's called a
          <strong>tautology</strong> (e.g., p ∨ ¬p). If it's always false, it's a
          <strong>contradiction</strong> (e.g., p ∧ ¬p). These ideas matter in programming for
          spotting a condition that "always returns true" or a block of code that can "never
          execute" (dead code).</p>

          <h3>De Morgan's laws</h3>
          <p>Two important identities are used constantly in programming:</p>
          <pre><code>¬(p ∧ q) ≡ ¬p ∨ ¬q
¬(p ∨ q) ≡ ¬p ∧ ¬q</code></pre>
          <p>For instance, "not (x &gt; 0 and y &gt; 0)" is equivalent to "x ≤ 0 or y ≤ 0". This law
          is extremely useful for simplifying complex if-conditions or writing their negation.</p>

          <div class="callout">
            <strong>Connection to CS:</strong> Every if, while, or boolean variable is a practical
            instance of propositional logic. The processor itself is built out of AND, OR, and NOT
            logic gates — so this topic is foundational not just in theory, but at the hardware
            level too.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Agar p yolg'on bo'lsa, p → q mulohazasining qiymati qanday bo'ladi?", en: "When p is false, what is the value of p → q?" },
          options: [
            { uz: "Har doim rost", en: "Always true" },
            { uz: "Har doim yolg'on", en: "Always false" },
            { uz: "q ning qiymatiga bog'liq bo'lib qoladi", en: "It still depends on q" },
            { uz: "Aniqlanmagan", en: "Undefined" },
          ],
          correct: 0,
        },
        {
          q: { uz: "De Morgan qonuniga ko'ra ¬(p ∧ q) nimaga teng?", en: "According to De Morgan's law, what does ¬(p ∧ q) equal?" },
          options: [
            { uz: "¬p ∧ ¬q", en: "¬p ∧ ¬q" },
            { uz: "¬p ∨ ¬q", en: "¬p ∨ ¬q" },
            { uz: "p ∨ q", en: "p ∨ q" },
            { uz: "p ∧ q", en: "p ∧ q" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Quyidagilardan qaysi biri tavtologiyaga misol bo'ladi?", en: "Which of these is an example of a tautology?" },
          options: [
            { uz: "p ∧ ¬p (har doim yolg'on)", en: "p ∧ ¬p (always false)" },
            { uz: "p ∨ ¬p (har doim rost)", en: "p ∨ ¬p (always true)" },
            { uz: "p ∧ q", en: "p ∧ q" },
            { uz: "p → q", en: "p → q" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "discrete-math-02-set-theory",
      title: { uz: "To'plamlar nazariyasi", en: "Set Theory" },
      content: {
        uz: `
          <p>To'plamlar nazariyasi (set theory) — matematikaning eng asosiy tillaridan biri bo'lib,
          deyarli barcha zamonaviy dasturlash tillari va ma'lumotlar tuzilmalari uning tushunchalariga
          tayanadi: massivlar, bazalar, hatto tip tizimlari ham to'plam mantig'idan foydalanadi.</p>

          <h3>To'plam nima?</h3>
          <p>To'plam (set) — bu aniq belgilangan, takrorlanmaydigan obyektlar (elementlar) yig'indisi.
          To'plamni odatda katta harflar bilan (A, B, S) belgilaymiz, elementlarni esa jingalak qavs
          ichida sanab chiqamiz: A = {1, 2, 3, 4}. Element to'plamga tegishli bo'lsa "∈" belgisi,
          tegishli bo'lmasa "∉" belgisi ishlatiladi: 2 ∈ A, lekin 5 ∉ A.</p>
          <p>Ba'zi maxsus to'plamlar: ∅ (bo'sh to'plam — hech qanday element yo'q), ℕ (natural
          sonlar), ℤ (butun sonlar), ℝ (haqiqiy sonlar).</p>

          <h3>To'plamlarni ifodalash usullari</h3>
          <ul>
            <li><strong>Ro'yxat orqali (roster method):</strong> A = {2, 4, 6, 8}</li>
            <li><strong>Shart orqali (set-builder notation):</strong> A = {x | x juft son va
            0 &lt; x &lt; 10} — "x shunday-ki, x juft son va 0 dan 10 gacha" deb o'qiladi</li>
          </ul>

          <h3>To'plamlar ustidagi amallar</h3>
          <table>
            <tr><th>Amal</th><th>Belgi</th><th>Ta'rif</th></tr>
            <tr><td>Birlashma (Union)</td><td>A ∪ B</td><td>A yoki B ga tegishli barcha elementlar</td></tr>
            <tr><td>Kesishma (Intersection)</td><td>A ∩ B</td><td>Ham A, ham B ga tegishli elementlar</td></tr>
            <tr><td>Ayirma (Difference)</td><td>A − B</td><td>A da bor, lekin B da yo'q elementlar</td></tr>
            <tr><td>To'ldiruvchi (Complement)</td><td>A'</td><td>Universal to'plamda bor, A da yo'q elementlar</td></tr>
          </table>
          <p>Misol: A = {1, 2, 3, 4}, B = {3, 4, 5, 6} bo'lsa:</p>
          <pre><code>A ∪ B = {1, 2, 3, 4, 5, 6}
A ∩ B = {3, 4}
A − B = {1, 2}
B − A = {5, 6}</code></pre>

          <h3>Qism to'plam va bo'sh to'plam</h3>
          <p>Agar A ning har bir elementi B ga ham tegishli bo'lsa, A — B ning <strong>qism to'plami
          (subset)</strong> deyiladi: A ⊆ B. Har qanday to'plam o'zining qism to'plami hisoblanadi,
          shuningdek bo'sh to'plam har qanday to'plamning qism to'plamidir.</p>
          <p>n ta elementdan iborat to'plamning barcha qism to'plamlari to'plami —
          <strong>bulmalar to'plami (power set)</strong> deyiladi va u 2ⁿ ta element (jumladan bo'sh
          to'plam va to'plamning o'zi) ga ega bo'ladi. Masalan, {1, 2} to'plamining bulmalar to'plami:
          {∅, {1}, {2}, {1,2}} — jami 2² = 4 ta element.</p>

          <h3>Dekart ko'paytmasi (Cartesian product)</h3>
          <p>Ikki to'plamning Dekart ko'paytmasi A × B — A dan olingan birinchi va B dan olingan
          ikkinchi elementlardan tashkil topgan barcha tartiblangan juftliklar to'plamidir:
          A × B = {(a, b) | a ∈ A, b ∈ B}. Bu tushuncha keyingi darsda funksiyalar va munosabatlarni
          ta'riflashda asosiy vosita bo'ladi.</p>

          <div class="callout">
            <strong>CS bilan bog'liqlik:</strong> Python'dagi set tipi, SQL'dagi DISTINCT, JOIN
            (kesishmaga o'xshash) va UNION operatorlari, hatto ma'lumotlar bazasidagi "unique"
            cheklovlari — barchasi to'plamlar nazariyasining bevosita amaliy qo'llanilishidir.
            Qidiruv mexanizmlari (masalan, Google) ham indekslarni to'plam kesishmasi sifatida qayta
            ishlaydi.</p>
          </div>
        `,
        en: `
          <p>Set theory is one of the most fundamental languages of mathematics, and nearly every
          modern programming language and data structure leans on its concepts: arrays, databases,
          even type systems use set logic under the hood.</p>

          <h3>What is a set?</h3>
          <p>A set is a well-defined collection of distinct objects (elements). We usually denote
          sets with capital letters (A, B, S) and list their elements inside curly braces:
          A = {1, 2, 3, 4}. When an element belongs to a set we write "∈", and when it doesn't,
          "∉": 2 ∈ A, but 5 ∉ A.</p>
          <p>Some special sets: ∅ (the empty set — no elements), ℕ (natural numbers), ℤ (integers),
          ℝ (real numbers).</p>

          <h3>Ways to describe a set</h3>
          <ul>
            <li><strong>Roster method:</strong> A = {2, 4, 6, 8}</li>
            <li><strong>Set-builder notation:</strong> A = {x | x is even and 0 &lt; x &lt; 10} —
            read as "the set of all x such that x is even and between 0 and 10"</li>
          </ul>

          <h3>Operations on sets</h3>
          <table>
            <tr><th>Operation</th><th>Notation</th><th>Definition</th></tr>
            <tr><td>Union</td><td>A ∪ B</td><td>All elements in A or B</td></tr>
            <tr><td>Intersection</td><td>A ∩ B</td><td>Elements in both A and B</td></tr>
            <tr><td>Difference</td><td>A − B</td><td>Elements in A but not in B</td></tr>
            <tr><td>Complement</td><td>A'</td><td>Elements in the universal set but not in A</td></tr>
          </table>
          <p>Example: if A = {1, 2, 3, 4} and B = {3, 4, 5, 6}:</p>
          <pre><code>A ∪ B = {1, 2, 3, 4, 5, 6}
A ∩ B = {3, 4}
A − B = {1, 2}
B − A = {5, 6}</code></pre>

          <h3>Subsets and the empty set</h3>
          <p>If every element of A also belongs to B, A is a <strong>subset</strong> of B: A ⊆ B.
          Every set is a subset of itself, and the empty set is a subset of every set.</p>
          <p>The set of all subsets of an n-element set is called its <strong>power set</strong>, and
          it has 2ⁿ elements (including the empty set and the set itself). For example, the power
          set of {1, 2} is {∅, {1}, {2}, {1,2}} — 2² = 4 elements total.</p>

          <h3>The Cartesian product</h3>
          <p>The Cartesian product of two sets, A × B, is the set of all ordered pairs whose first
          element comes from A and second from B: A × B = {(a, b) | a ∈ A, b ∈ B}. This concept
          becomes the main tool for defining functions and relations in the next lesson.</p>

          <div class="callout">
            <strong>Connection to CS:</strong> Python's set type, SQL's DISTINCT keyword, JOIN
            (similar to intersection), and UNION operators, even "unique" constraints in a database
            — are all direct practical applications of set theory. Search engines (like Google) also
            process indexes as intersections of sets.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "A = {1,2,3}, B = {2,3,4} bo'lsa, A ∩ B nechaga teng?", en: "If A = {1,2,3} and B = {2,3,4}, what is A ∩ B?" },
          options: [
            { uz: "{1,2,3,4}", en: "{1,2,3,4}" },
            { uz: "{2,3}", en: "{2,3}" },
            { uz: "{1}", en: "{1}" },
            { uz: "{4}", en: "{4}" },
          ],
          correct: 1,
        },
        {
          q: { uz: "n ta elementli to'plamning bulmalar to'plami (power set) nechta elementga ega?", en: "How many elements does the power set of an n-element set have?" },
          options: [
            { uz: "n", en: "n" },
            { uz: "n²", en: "n²" },
            { uz: "2ⁿ", en: "2ⁿ" },
            { uz: "n!", en: "n!" },
          ],
          correct: 2,
        },
        {
          q: { uz: "Agar A ning har bir elementi B ga ham tegishli bo'lsa, bu qanday munosabatni bildiradi?", en: "If every element of A also belongs to B, what does this indicate?" },
          options: [
            { uz: "A — B ning to'ldiruvchisi", en: "A is the complement of B" },
            { uz: "A ⊆ B (A — B ning qism to'plami)", en: "A ⊆ B (A is a subset of B)" },
            { uz: "A ∩ B = ∅", en: "A ∩ B = ∅" },
            { uz: "A va B kesishmaydi", en: "A and B are disjoint" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "discrete-math-03-functions-relations",
      title: { uz: "Funksiyalar va munosabatlar", en: "Functions and Relations" },
      content: {
        uz: `
          <p>Munosabatlar (relations) va funksiyalar (functions) — obyektlar orasidagi bog'liqlikni
          tasvirlashning matematik usuli. Bu tushunchalar dasturlashdagi funksiyalar, ma'lumotlar
          bazasidagi jadval bog'lanishlari va hash-funksiyalarning nazariy asosini tashkil qiladi.</p>

          <h3>Munosabat nima?</h3>
          <p>A va B to'plamlari orasidagi <strong>munosabat (relation)</strong> R — bu A × B ning
          istalgan qism to'plami: R ⊆ A × B. Agar (a, b) ∈ R bo'lsa, "a R b" deb yoziladi va "a b
          bilan bog'liq" deb o'qiladi.</p>
          <p>Misol: A = {1, 2, 3} to'plamida "kichikroq" munosabatini R = {(1,2), (1,3), (2,3)} deb
          aniqlash mumkin — bu yerda (1,2) ∈ R chunki 1 &lt; 2.</p>

          <h3>Munosabatning xossalari</h3>
          <ul>
            <li><strong>Refleksivlik (reflexive)</strong> — har bir a uchun (a, a) ∈ R (masalan,
            "teng" munosabati).</li>
            <li><strong>Simmetriklik (symmetric)</strong> — agar (a, b) ∈ R bo'lsa, (b, a) ham R ga
            tegishli (masalan, "birodar bo'lish").</li>
            <li><strong>Tranzitivlik (transitive)</strong> — agar (a, b) ∈ R va (b, c) ∈ R bo'lsa,
            (a, c) ham R ga tegishli (masalan, "kichikroq" munosabati).</li>
          </ul>
          <p>Agar munosabat bir vaqtda refleksiv, simmetrik va tranzitiv bo'lsa, u
          <strong>ekvivalentlik munosabati (equivalence relation)</strong> deb ataladi. Bunday
          munosabat to'plamni bir-biriga kesishmaydigan "ekvivalentlik sinflari"ga bo'ladi — masalan,
          "bir xil qoldiq bilan 3 ga bo'linish" munosabati butun sonlarni 3 ta sinfga ajratadi.</p>

          <h3>Funksiya nima?</h3>
          <p><strong>Funksiya (function)</strong> f: A → B — bu maxsus munosabat bo'lib, unda A ning
          har bir elementi B ning aynan bitta elementiga mos keladi. A — <strong>aniqlanish sohasi
          (domain)</strong>, B — <strong>qiymatlar sohasi (codomain)</strong>, f(A) esa haqiqatda
          erishiladigan qiymatlar to'plami — <strong>diapazon (range)</strong> deb ataladi.</p>
          <p>Muhim farq: har bir munosabat funksiya emas! Funksiya bo'lishi uchun A ning har bir
          elementidan aniq bitta o'q chiqishi kerak (ikkitaga bo'linib ketishi mumkin emas), lekin B
          ning bir elementiga bir nechta A elementi mos kelishi mumkin.</p>

          <h3>Funksiya turlari</h3>
          <ul>
            <li><strong>In'ektiv (injective / one-to-one)</strong> — har xil kirishlar har doim har
            xil chiqish beradi: agar f(x1) = f(x2) bo'lsa, x1 = x2.</li>
            <li><strong>Syur'ektiv (surjective / onto)</strong> — B ning har bir elementi kamida
            bitta A elementidan olinadi, ya'ni range = codomain.</li>
            <li><strong>Biyektiv (bijective)</strong> — ham in'ektiv, ham syur'ektiv; bunday funksiya
            A va B orasida "bir-birga to'g'ri kelish" (one-to-one correspondence) hosil qiladi va
            teskari funksiyaga ega bo'ladi.</li>
          </ul>
          <pre><code>f(x) = x^2   (A=R, B=R):  in'ektiv emas (f(2)=f(-2)=4), syur'ektiv emas (manfiy son chiqmaydi)
f(x) = x + 1 (A=R, B=R):  ham in'ektiv, ham syur'ektiv -> biyektiv</code></pre>

          <div class="callout">
            <strong>CS bilan bog'liqlik:</strong> Dasturlashdagi har bir "sof funksiya" (pure
            function) — matematik funksiya g'oyasining amaliy ko'rinishi. Hash-funksiyalar odatda
            in'ektiv bo'lishga harakat qiladi (kolliziyalarni kamaytirish uchun), ma'lumotlar
            bazasidagi "primary key → row" bog'lanishi esa biyektiv munosabatga misol. Ekvivalentlik
            munosabatlari esa keshlash (caching) va guruhlashda (masalan, GROUP BY) qo'llaniladi.</p>
          </div>
        `,
        en: `
          <p>Relations and functions are the mathematical way of describing connections between
          objects. These concepts form the theoretical backbone of functions in programming, table
          relationships in databases, and hash functions.</p>

          <h3>What is a relation?</h3>
          <p>A <strong>relation</strong> R between sets A and B is any subset of A × B: R ⊆ A × B.
          If (a, b) ∈ R, we write "a R b," read as "a is related to b."</p>
          <p>Example: on the set A = {1, 2, 3}, we can define the "less than" relation as
          R = {(1,2), (1,3), (2,3)} — here (1,2) ∈ R because 1 &lt; 2.</p>

          <h3>Properties of relations</h3>
          <ul>
            <li><strong>Reflexive</strong> — for every a, (a, a) ∈ R (e.g., the "equal to"
            relation).</li>
            <li><strong>Symmetric</strong> — if (a, b) ∈ R, then (b, a) ∈ R too (e.g., "is a sibling
            of").</li>
            <li><strong>Transitive</strong> — if (a, b) ∈ R and (b, c) ∈ R, then (a, c) ∈ R too
            (e.g., "less than").</li>
          </ul>
          <p>A relation that is reflexive, symmetric, and transitive at the same time is called an
          <strong>equivalence relation</strong>. Such a relation partitions a set into disjoint
          "equivalence classes" — for example, "has the same remainder mod 3" splits the integers
          into 3 classes.</p>

          <h3>What is a function?</h3>
          <p>A <strong>function</strong> f: A → B is a special kind of relation where every element
          of A maps to exactly one element of B. A is the <strong>domain</strong>, B is the
          <strong>codomain</strong>, and the set of values actually produced, f(A), is called the
          <strong>range</strong>.</p>
          <p>Important distinction: not every relation is a function! To be a function, every
          element of A must have exactly one arrow leaving it (it cannot branch into two), though
          multiple elements of A can map to the same element of B.</p>

          <h3>Types of functions</h3>
          <ul>
            <li><strong>Injective (one-to-one)</strong> — different inputs always give different
            outputs: if f(x1) = f(x2), then x1 = x2.</li>
            <li><strong>Surjective (onto)</strong> — every element of B is hit by at least one
            element of A, i.e. range = codomain.</li>
            <li><strong>Bijective</strong> — both injective and surjective; such a function creates a
            perfect "one-to-one correspondence" between A and B and has an inverse function.</li>
          </ul>
          <pre><code>f(x) = x^2   (A=R, B=R):  not injective (f(2)=f(-2)=4), not surjective (never negative)
f(x) = x + 1 (A=R, B=R):  both injective and surjective -> bijective</code></pre>

          <div class="callout">
            <strong>Connection to CS:</strong> Every "pure function" in programming is a practical
            instance of the mathematical idea of a function. Hash functions generally aim to be as
            close to injective as possible (to minimize collisions), and a "primary key → row"
            mapping in a database is an example of a bijective relation. Equivalence relations show
            up in caching and grouping operations (like GROUP BY).</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Qaysi uchta xossa birgalikda ekvivalentlik munosabatini tashkil qiladi?", en: "Which three properties together form an equivalence relation?" },
          options: [
            { uz: "Refleksiv, simmetrik, tranzitiv", en: "Reflexive, symmetric, transitive" },
            { uz: "Faqat simmetrik", en: "Symmetric only" },
            { uz: "In'ektiv va syur'ektiv", en: "Injective and surjective" },
            { uz: "Faqat tranzitiv", en: "Transitive only" },
          ],
          correct: 0,
        },
        {
          q: { uz: "f(x) = x² funksiyasi haqida (A=B=ℝ bo'lganda) qaysi gap to'g'ri?", en: "For f(x) = x² with A=B=R, which statement is correct?" },
          options: [
            { uz: "Biyektiv", en: "It is bijective" },
            { uz: "In'ektiv, lekin syur'ektiv emas", en: "It is injective but not surjective" },
            { uz: "Na in'ektiv, na syur'ektiv", en: "It is neither injective nor surjective" },
            { uz: "Syur'ektiv, lekin in'ektiv emas", en: "It is surjective but not injective" },
          ],
          correct: 2,
        },
        {
          q: { uz: "Biyektiv funksiyaning muhim xususiyati nima?", en: "What is the key property of a bijective function?" },
          options: [
            { uz: "U hech qachon mavjud bo'la olmaydi", en: "It can never exist" },
            { uz: "U teskari funksiyaga ega bo'ladi", en: "It has an inverse function" },
            { uz: "U doim chiziqli bo'ladi", en: "It is always linear" },
            { uz: "U faqat sonlar to'plamlari uchun aniqlanadi", en: "It is only defined for sets of numbers" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "discrete-math-04-combinatorics",
      title: { uz: "Kombinatorika: sanash qoidalari", en: "Combinatorics: Counting Rules" },
      content: {
        uz: `
          <p>Kombinatorika — "necha xil usul bilan qilish mumkin?" degan savolga javob beruvchi
          matematika bo'limi. Algoritmlarning bajarilish vaqtini hisoblashda, parolning mustahkamligini
          baholashda va ehtimollar nazariyasida kombinatorika markaziy o'rin tutadi.</p>

          <h3>Yig'indi va ko'paytma qoidalari</h3>
          <p><strong>Ko'paytma qoidasi (multiplication principle):</strong> agar birinchi ish m
          usulda, ikkinchi ish esa (birinchisidan qat'i nazar) n usulda bajarilsa, ikkalasini
          birgalikda bajarish m × n usulda mumkin. Masalan, 3 xil ko'ylak va 4 xil shim bo'lsa,
          3 × 4 = 12 xil kiyinish kombinatsiyasi mavjud.</p>
          <p><strong>Yig'indi qoidasi (addition principle):</strong> agar ish A yoki B usullaridan
          biri bilan bajarilishi mumkin bo'lsa (A va B bir-birini istisno qiladi), umumiy usullar soni
          |A| + |B| ga teng.</p>

          <h3>Faktorial va permutatsiyalar</h3>
          <p>n ta har xil obyektni tartib bilan joylashtirish usullari sonini <strong>n faktorial
          (n!)</strong> bilan hisoblaymiz: n! = n × (n−1) × (n−2) × ... × 2 × 1, va 0! = 1 deb qabul
          qilingan.</p>
          <pre><code>5! = 5 × 4 × 3 × 2 × 1 = 120</code></pre>
          <p>Agar n ta obyektdan faqat r tasini tanlab, tartib bilan joylashtirish kerak bo'lsa, bu
          <strong>permutatsiya (permutation)</strong> deyiladi:</p>
          <pre><code>P(n, r) = n! / (n − r)!

Misol: 10 ta sportchidan 3 tasini oltin-kumush-bronza uchun tanlash:
P(10, 3) = 10! / 7! = 10 × 9 × 8 = 720 usul</code></pre>

          <h3>Kombinatsiyalar (combinations)</h3>
          <p>Agar tartib muhim bo'lmasa (faqat qaysi elementlar tanlanganini bilish kerak bo'lsa), bu
          <strong>kombinatsiya (combination)</strong> deyiladi:</p>
          <pre><code>C(n, r) = n! / (r! × (n − r)!)

Misol: 10 ta o'yinchidan 3 tasini jamoaga (pozitsiyasiz) tanlash:
C(10, 3) = 10! / (3! × 7!) = 720 / 6 = 120 usul</code></pre>
          <p>C(n, r) qiymatlari <strong>Paskal uchburchagi (Pascal's triangle)</strong> deb ataluvchi
          struktura orqali ham hisoblanishi mumkin va binomial formulada (a + b)ⁿ ning ochilishida
          koeffitsient sifatida ishlatiladi.</p>

          <h3>Qachon qaysi formuladan foydalanish kerak?</h3>
          <table>
            <tr><th>Savol</th><th>Formula</th></tr>
            <tr><td>Tartib muhim, takrorlanish yo'q</td><td>P(n, r) = n! / (n−r)!</td></tr>
            <tr><td>Tartib muhim emas, takrorlanish yo'q</td><td>C(n, r) = n! / (r!(n−r)!)</td></tr>
            <tr><td>Har bir tanlov m variantdan, n marta takrorlanadi</td><td>mⁿ (ko'paytma qoidasi)</td></tr>
          </table>

          <div class="callout">
            <strong>CS bilan bog'liqlik:</strong> Parolning mustahkamligini hisoblash aynan ko'paytma
            qoidasiga asoslanadi (masalan, 8 belgili, 62 xil belgidan tuzilgan parolning variantlari
            soni 62⁸). Algoritmlarning eng yomon holatdagi bajarilish vaqtini baholashda (masalan,
            barcha kombinatsiyalarni sinab ko'ruvchi brute-force algoritmlar) va ehtimollar
            nazariyasida (masalan, hash-kolliziya ehtimoli) kombinatorika asosiy vosita hisoblanadi.</p>
          </div>
        `,
        en: `
          <p>Combinatorics is the branch of math that answers "in how many ways can this be done?"
          It plays a central role in estimating an algorithm's running time, evaluating password
          strength, and in probability theory.</p>

          <h3>The addition and multiplication principles</h3>
          <p><strong>Multiplication principle:</strong> if a first task can be done in m ways, and a
          second task (regardless of the first) in n ways, both together can be done in m × n ways.
          For example, with 3 shirts and 4 pairs of pants, there are 3 × 4 = 12 possible outfits.</p>
          <p><strong>Addition principle:</strong> if a task can be done by method A or method B (and
          A, B are mutually exclusive), the total number of ways is |A| + |B|.</p>

          <h3>Factorials and permutations</h3>
          <p>The number of ways to arrange n distinct objects in order is given by <strong>n
          factorial (n!)</strong>: n! = n × (n−1) × (n−2) × ... × 2 × 1, with 0! defined as 1.</p>
          <pre><code>5! = 5 x 4 x 3 x 2 x 1 = 120</code></pre>
          <p>If we choose and arrange only r objects out of n (order matters), this is called a
          <strong>permutation</strong>:</p>
          <pre><code>P(n, r) = n! / (n - r)!

Example: choosing 3 out of 10 athletes for gold-silver-bronze:
P(10, 3) = 10! / 7! = 10 x 9 x 8 = 720 ways</code></pre>

          <h3>Combinations</h3>
          <p>When order does not matter (we only care which elements are chosen), this is called a
          <strong>combination</strong>:</p>
          <pre><code>C(n, r) = n! / (r! x (n - r)!)

Example: choosing 3 out of 10 players for a team (no positions):
C(10, 3) = 10! / (3! x 7!) = 720 / 6 = 120 ways</code></pre>
          <p>C(n, r) values can also be computed via <strong>Pascal's triangle</strong>, and they
          appear as coefficients in the binomial expansion of (a + b)^n.</p>

          <h3>Which formula to use when</h3>
          <table>
            <tr><th>Question</th><th>Formula</th></tr>
            <tr><td>Order matters, no repetition</td><td>P(n, r) = n! / (n-r)!</td></tr>
            <tr><td>Order doesn't matter, no repetition</td><td>C(n, r) = n! / (r!(n-r)!)</td></tr>
            <tr><td>Each choice has m options, repeated n times</td><td>m^n (multiplication principle)</td></tr>
          </table>

          <div class="callout">
            <strong>Connection to CS:</strong> Estimating password strength relies directly on the
            multiplication principle (e.g., an 8-character password from 62 possible characters has
            62^8 possibilities). Combinatorics is central to analyzing an algorithm's worst-case
            running time (e.g., brute-force algorithms that try every combination) and to
            probability theory (e.g., estimating the chance of a hash collision).</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "5! (5 faktorial) nechaga teng?", en: "What is 5! (5 factorial)?" },
          options: [
            { uz: "25", en: "25" },
            { uz: "120", en: "120" },
            { uz: "60", en: "60" },
            { uz: "20", en: "20" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Tartib muhim bo'lmaganda qaysi formuladan foydalaniladi?", en: "Which formula is used when order does not matter?" },
          options: [
            { uz: "Permutatsiya P(n, r)", en: "Permutation P(n, r)" },
            { uz: "Kombinatsiya C(n, r)", en: "Combination C(n, r)" },
            { uz: "nʳ", en: "n^r" },
            { uz: "n + r", en: "n + r" },
          ],
          correct: 1,
        },
        {
          q: { uz: "C(10, 3) nechaga teng?", en: "What is C(10, 3)?" },
          options: [
            { uz: "720", en: "720" },
            { uz: "30", en: "30" },
            { uz: "120", en: "120" },
            { uz: "1000", en: "1000" },
          ],
          correct: 2,
        },
      ],
    },

    {
      id: "discrete-math-05-graph-theory",
      title: { uz: "Graflar nazariyasiga kirish", en: "Introduction to Graph Theory" },
      content: {
        uz: `
          <p>Graf (graph) — obyektlar orasidagi bog'lanishlarni tasvirlaydigan matematik struktura.
          Ijtimoiy tarmoqlar, yo'l xaritalari, internet, hatto dasturdagi funksiya chaqiruvlari —
          bularning barchasi graf sifatida ifodalanishi mumkin, shuning uchun graflar nazariyasi
          algoritmlar fanining eng amaliy bo'limlaridan biri hisoblanadi.</p>

          <h3>Graf nima?</h3>
          <p>Graf G = (V, E) ikkita to'plamdan iborat: <strong>V</strong> — <strong>uchlar
          (vertices/nodes)</strong> to'plami va <strong>E</strong> — <strong>qirralar (edges)</strong>
          to'plami, ya'ni uchlar orasidagi bog'lanishlar. Qirra ikkita uchni bog'laydi va V × V ning
          bir elementi (yoki qism to'plami) sifatida ifodalanadi.</p>
          <ul>
            <li><strong>Yo'naltirilmagan graf (undirected graph)</strong> — qirralar ikki tomonlama:
            agar A B bilan bog'langan bo'lsa, B ham A bilan bog'langan (masalan, do'stlik munosabati
            Facebook'da).</li>
            <li><strong>Yo'naltirilgan graf (directed graph, digraph)</strong> — qirralar yo'nalishga
            ega: A → B degani A dan B ga qirra bor, lekin B dan A ga bo'lmasligi mumkin (masalan,
            Twitter/X'dagi "follow qilish").</li>
          </ul>

          <h3>Asosiy tushunchalar</h3>
          <ul>
            <li><strong>Daraja (degree)</strong> — uchga tegishli qirralar soni. Yo'naltirilgan
            grafda kirish darajasi (in-degree) va chiqish darajasi (out-degree) alohida hisoblanadi.</li>
            <li><strong>Yo'l (path)</strong> — bir uchdan boshqasiga qirralar orqali borish
            ketma-ketligi, unda uchlar takrorlanmaydi.</li>
            <li><strong>Sikl (cycle)</strong> — boshlanish va tugash uchi bir xil bo'lgan yo'l.</li>
            <li><strong>Bog'langan graf (connected graph)</strong> — istalgan ikki uch orasida yo'l
            mavjud bo'lgan graf.</li>
          </ul>

          <h3>Daraja yig'indisi teoremasi (handshake lemma)</h3>
          <p>Har qanday yo'naltirilmagan grafda barcha uchlar darajalarining yig'indisi qirralar
          sonining ikki barobariga teng: ∑deg(v) = 2|E|. Bu shunchaki har bir qirra ikkita uchning
          darajasiga bittadan qo'shilishi bilan izohlanadi. Natijada, toq darajali uchlar soni har
          doim juft bo'lishi kerak.</p>

          <h3>Daraxtlar (trees) — grafning maxsus turi</h3>
          <p><strong>Daraxt</strong> — sikllari bo'lmagan bog'langan graf. n ta uchdan iborat daraxt
          aynan n−1 ta qirraga ega. Daraxtlar fayl tizimlari (papka-fayl ierarxiyasi), ma'lumotlar
          tuzilmalari (binar daraxtlar) va qaror qabul qilish algoritmlarida keng qo'llaniladi.</p>

          <h3>Graflarni kompyuterda ifodalash</h3>
          <p>Graf dasturda odatda ikki usulda saqlanadi:</p>
          <pre><code>Qo'shnilik matritsasi:               Qo'shnilik ro'yxati:
    A  B  C                              A: [B, C]
A [ 0  1  1 ]                            B: [A]
B [ 1  0  0 ]                            C: [A]
C [ 1  0  0 ]</code></pre>
          <p>Matritsa usuli qirra mavjudligini tekshirishda tez (O(1)), lekin xotira sarfi ko'p
          (O(V²)); ro'yxat usuli esa siyrak (sparse) graflar uchun xotirani tejaydi.</p>

          <div class="callout">
            <strong>CS bilan bog'liqlik:</strong> GPS-navigatordagi eng qisqa yo'lni topish (Dijkstra
            algoritmi), ijtimoiy tarmoqdagi "do'stlar do'sti"ni topish, veb-sahifalarni Google
            PageRank orqali baholash, hatto kompilyatordagi funksiya chaqiruvlari grafigi —
            bularning barchasi graflar nazariyasi ustiga qurilgan. Ma'lumotlar tuzilmalari va
            algoritmlar modulida bu mavzu chuqurroq (BFS, DFS, eng qisqa yo'l algoritmlari) davom
            ettiriladi.</p>
          </div>
        `,
        en: `
          <p>A graph is a mathematical structure that represents connections between objects. Social
          networks, road maps, the internet, even function call chains in a program — all of these
          can be represented as graphs, which is why graph theory is one of the most practical
          branches of algorithmic science.</p>

          <h3>What is a graph?</h3>
          <p>A graph G = (V, E) consists of two sets: <strong>V</strong>, the set of
          <strong>vertices (nodes)</strong>, and <strong>E</strong>, the set of
          <strong>edges</strong> — the connections between vertices. An edge connects two vertices
          and can be thought of as an element (or subset) of V × V.</p>
          <ul>
            <li><strong>Undirected graph</strong> — edges go both ways: if A is connected to B, B is
            also connected to A (e.g., a friendship on Facebook).</li>
            <li><strong>Directed graph (digraph)</strong> — edges have direction: A → B means there's
            an edge from A to B, but not necessarily from B to A (e.g., "following" someone on
            Twitter/X).</li>
          </ul>

          <h3>Core concepts</h3>
          <ul>
            <li><strong>Degree</strong> — the number of edges attached to a vertex. In a directed
            graph, in-degree and out-degree are counted separately.</li>
            <li><strong>Path</strong> — a sequence of edges going from one vertex to another, without
            repeating vertices.</li>
            <li><strong>Cycle</strong> — a path whose start and end vertex are the same.</li>
            <li><strong>Connected graph</strong> — a graph where a path exists between any two
            vertices.</li>
          </ul>

          <h3>The handshake lemma</h3>
          <p>In any undirected graph, the sum of all vertex degrees equals twice the number of
          edges: ∑deg(v) = 2|E|. This follows because each edge adds exactly one to the degree of
          each of its two endpoints. A consequence: the number of odd-degree vertices must always be
          even.</p>

          <h3>Trees — a special kind of graph</h3>
          <p>A <strong>tree</strong> is a connected graph with no cycles. A tree with n vertices has
          exactly n−1 edges. Trees are widely used in file systems (folder-file hierarchies), data
          structures (binary trees), and decision-making algorithms.</p>

          <h3>Representing graphs in a computer</h3>
          <p>A graph is typically stored in a program in one of two ways:</p>
          <pre><code>Adjacency matrix:                    Adjacency list:
    A  B  C                              A: [B, C]
A [ 0  1  1 ]                            B: [A]
B [ 1  0  0 ]                            C: [A]
C [ 1  0  0 ]</code></pre>
          <p>The matrix approach checks edge existence quickly (O(1)) but uses more memory (O(V^2));
          the list approach saves memory for sparse graphs.</p>

          <div class="callout">
            <strong>Connection to CS:</strong> Finding the shortest route in a GPS navigator
            (Dijkstra's algorithm), finding "friends of friends" on a social network, ranking web
            pages with Google's PageRank, even a compiler's function call graph — all of these are
            built on graph theory. This topic continues in more depth (BFS, DFS, shortest-path
            algorithms) in the Data Structures and Algorithms module.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Yo'naltirilmagan grafda barcha uchlar darajalari yig'indisi nimaga teng?", en: "In an undirected graph, what does the sum of all vertex degrees equal?" },
          options: [
            { uz: "|E|", en: "|E|" },
            { uz: "2|E|", en: "2|E|" },
            { uz: "|V|", en: "|V|" },
            { uz: "|V| − 1", en: "|V| − 1" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Daraxt (tree) qanday graf hisoblanadi?", en: "What kind of graph is a tree?" },
          options: [
            { uz: "Sikli bo'lmagan bog'langan graf", en: "A connected graph with no cycles" },
            { uz: "Har doim yo'naltirilgan graf", en: "Always a directed graph" },
            { uz: "Qirralari bo'lmagan graf", en: "A graph with no edges" },
            { uz: "Faqat bitta uchdan iborat graf", en: "A graph with only one vertex" },
          ],
          correct: 0,
        },
        {
          q: { uz: "n ta uchga ega bo'lgan daraxt nechta qirraga ega?", en: "How many edges does a tree with n vertices have?" },
          options: [
            { uz: "n", en: "n" },
            { uz: "n + 1", en: "n + 1" },
            { uz: "n − 1", en: "n − 1" },
            { uz: "2n", en: "2n" },
          ],
          correct: 2,
        },
      ],
    },

    {
      id: "discrete-math-06-mathematical-induction",
      title: { uz: "Matematik induksiya usuli bilan isbotlash", en: "Proof by Mathematical Induction" },
      content: {
        uz: `
          <p>Matematik induksiya — cheksiz ko'p holat (masalan, "barcha natural sonlar uchun") uchun
          bir vaqtning o'zida isbot berish usuli. Bu usul algoritmning to'g'riligini isbotlashda,
          rekursiv funksiyalarni tekshirishda va tsikl invariantlarini asoslashda dasturchilar uchun
          asosiy vosita hisoblanadi.</p>

          <h3>Induksiya g'oyasi: domino effekti</h3>
          <p>Domino toshlarining uzun qatorini tasavvur qiling. Agar (1) birinchi domino yiqilishini
          bilsangiz va (2) har qanday domino yiqilganda undan keyingisi ham albatta yiqilishini
          bilsangiz — demak, barcha dominolar yiqiladi, qanchalik uzun bo'lmasin. Matematik induksiya
          aynan shu mantiqqa asoslanadi.</p>

          <h3>Induksiya isbotining tuzilishi</h3>
          <p>P(n) — n ga bog'liq biror tasdiq bo'lsin (masalan, "1 + 2 + ... + n = n(n+1)/2"). P(n)
          barcha natural n ≥ n₀ uchun rost ekanligini isbotlash uchun ikki qadam bajariladi:</p>
          <ol>
            <li><strong>Baza holati (base case)</strong> — P(n₀) rostligini to'g'ridan-to'g'ri
            tekshirish (odatda n₀ = 0 yoki 1).</li>
            <li><strong>Induktiv qadam (inductive step)</strong> — P(k) rost deb faraz qilib (bu
            <em>induktiv faraz</em> deyiladi), P(k+1) ham rost ekanligini isbotlash, ixtiyoriy k ≥ n₀
            uchun.</li>
          </ol>
          <p>Agar ikkala qadam ham to'g'ri bajarilsa, P(n) barcha n ≥ n₀ uchun rost bo'ladi — chunki
          baza rost, u P(n₀+1) ni rost qiladi, bu esa P(n₀+2) ni rost qiladi, va hokazo —
          cheksizlikka qadar.</p>

          <h3>Misol: 1 dan n gacha bo'lgan sonlar yig'indisi</h3>
          <p>Isbotlanadigan tasdiq: P(n): 1 + 2 + ... + n = n(n+1)/2, barcha n ≥ 1 uchun.</p>
          <pre><code>Baza holati (n=1): chap tomon = 1, o'ng tomon = 1(1+1)/2 = 1. Rost.

Induktiv qadam: P(k) rost deb faraz qilamiz:
  1 + 2 + ... + k = k(k+1)/2

P(k+1) ni isbotlaymiz:
  1 + 2 + ... + k + (k+1) = k(k+1)/2 + (k+1)     [induktiv faraz bo'yicha]
                          = (k+1)(k/2 + 1)
                          = (k+1)(k+2)/2

Bu aynan P(k+1) formulasi (n=k+1 qo'yilganda), demak isbotlandi.</code></pre>

          <h3>Kuchli induksiya (strong induction)</h3>
          <p>Ba'zan P(k+1) ni isbotlash uchun faqat P(k) emas, balki P(n₀), P(n₀+1), ..., P(k) —
          barcha oldingi holatlar kerak bo'ladi. Bu <strong>kuchli induksiya</strong> deb ataladi va,
          masalan, "har qanday n&gt;1 son tub sonlarning ko'paytmasi sifatida ifodalanishi mumkin"
          kabi tasdiqlarni isbotlashda ishlatiladi (chunki n ni bo'luvchilarga ajratganda, ular n dan
          kichik, lekin bittadan katta bo'lishi mumkin).</p>

          <h3>Nega bu dasturchilar uchun muhim?</h3>
          <p>Rekursiv algoritmning to'g'riligini isbotlash aynan induksiya mantig'iga to'g'ri keladi:
          agar algoritm kichikroq masala uchun to'g'ri ishlashini (baza holati) va kattaroq masalani
          kichikroq masala yechimidan to'g'ri qurishini (induktiv qadam) ko'rsata olsangiz, algoritm
          barcha o'lchamlar uchun to'g'ri ishlaydi. Tsikl invarianti (loop invariant) usuli ham aynan
          shu g'oyaning iterativ dasturlardagi ko'rinishi.</p>

          <div class="callout">
            <strong>Eslatma:</strong> Induktiv faraz — "P(k) rost" deb faraz qilish emas, "P(k) rost
            bo'lsa, P(k+1) ham rost bo'lishini" isbotlashdir. Ko'p talabalar bu joyda adashishadi:
            siz P(n) ni har bir n uchun alohida isbotlamayapsiz, balki "domino effekti" ishlashini
            isbotlayapsiz.</p>
          </div>
        `,
        en: `
          <p>Mathematical induction is a technique for proving a statement true for infinitely many
          cases at once (e.g., "for all natural numbers"). It's a core tool for programmers: proving
          an algorithm's correctness, verifying recursive functions, and justifying loop
          invariants.</p>

          <h3>The idea behind induction: the domino effect</h3>
          <p>Picture a long row of dominoes. If you know (1) the first domino falls, and (2)
          whenever any domino falls, the next one is guaranteed to fall too — then all the dominoes
          fall, no matter how long the row is. Mathematical induction is built on exactly this
          logic.</p>

          <h3>The structure of an inductive proof</h3>
          <p>Let P(n) be some statement depending on n (e.g., "1 + 2 + ... + n = n(n+1)/2"). To prove
          P(n) is true for all natural n ≥ n0, two steps are required:</p>
          <ol>
            <li><strong>Base case</strong> — directly verify that P(n0) is true (usually n0 = 0 or
            1).</li>
            <li><strong>Inductive step</strong> — assuming P(k) is true (called the <em>inductive
            hypothesis</em>), prove that P(k+1) is also true, for an arbitrary k ≥ n0.</li>
          </ol>
          <p>If both steps hold, P(n) is true for all n ≥ n0 — because the base case makes P(n0+1)
          true, which makes P(n0+2) true, and so on, forever.</p>

          <h3>Example: the sum of numbers from 1 to n</h3>
          <p>Statement to prove: P(n): 1 + 2 + ... + n = n(n+1)/2, for all n ≥ 1.</p>
          <pre><code>Base case (n=1): left side = 1, right side = 1(1+1)/2 = 1. True.

Inductive step: assume P(k) is true:
  1 + 2 + ... + k = k(k+1)/2

We prove P(k+1):
  1 + 2 + ... + k + (k+1) = k(k+1)/2 + (k+1)     [by the inductive hypothesis]
                          = (k+1)(k/2 + 1)
                          = (k+1)(k+2)/2

This is exactly the P(k+1) formula (substituting n=k+1), so the proof is complete.</code></pre>

          <h3>Strong induction</h3>
          <p>Sometimes proving P(k+1) requires not just P(k), but all previous cases P(n0), P(n0+1),
          ..., P(k). This is called <strong>strong induction</strong>, and it's used, for example, to
          prove statements like "every integer n&gt;1 can be written as a product of primes" (since
          when you factor n, its factors could be any size smaller than n but greater than 1).</p>

          <h3>Why this matters for programmers</h3>
          <p>Proving a recursive algorithm's correctness follows exactly the logic of induction: if
          you can show the algorithm works correctly on the smallest case (base case) and that it
          correctly builds a solution for a larger problem from the solution to a smaller one
          (inductive step), the algorithm works correctly for every size. The loop invariant
          technique is exactly this same idea applied to iterative programs.</p>

          <div class="callout">
            <strong>Note:</strong> The inductive hypothesis isn't "assume P(k) is true" as the whole
            proof — it's proving that "if P(k) is true, then P(k+1) is true." Many students trip up
            here: you're not proving P(n) separately for every n, you're proving that the "domino
            effect" works.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Induksiya isbotining ikkita asosiy qadami qaysilar?", en: "What are the two core steps of an inductive proof?" },
          options: [
            { uz: "Baza holati va induktiv qadam", en: "Base case and inductive step" },
            { uz: "Faqat baza holati", en: "Only the base case" },
            { uz: "Faqat induktiv qadam", en: "Only the inductive step" },
            { uz: "Tasodifiy tanlash va tekshirish", en: "Random sampling and checking" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Induktiv qadamda aslida nima isbotlanadi?", en: "What is actually proven in the inductive step?" },
          options: [
            { uz: "P(k) rostligi mustaqil ravishda", en: "That P(k) is true, independently" },
            { uz: "Agar P(k) rost bo'lsa, P(k+1) ham rost bo'lishi", en: "That if P(k) is true, then P(k+1) is also true" },
            { uz: "P(0) rostligi", en: "That P(0) is true" },
            { uz: "P(n) barcha n uchun yolg'onligi", en: "That P(n) is false for all n" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Kuchli induksiya oddiy induksiyadan nimasi bilan farq qiladi?", en: "How does strong induction differ from ordinary induction?" },
          options: [
            { uz: "Faqat P(k) emas, barcha oldingi holatlar ham faraz qilinadi", en: "It assumes not just P(k), but all previous cases as well" },
            { uz: "Unda baza holati kerak emas", en: "It doesn't require a base case" },
            { uz: "U faqat juft sonlar uchun ishlaydi", en: "It only works for even numbers" },
            { uz: "U hech qachon amaliyotda ishlatilmaydi", en: "It is never used in practice" },
          ],
          correct: 0,
        },
      ],
    },
  ],
});
