/* Module: Object-Oriented Programming (OOP) / Ob'ektga yo'naltirilgan dasturlash */
window.CS_MODULES = window.CS_MODULES || [];
window.CS_MODULES.push({
  id: "oop",
  order: 5,
  icon: "🏛️",
  title: { uz: "Ob'ektga yo'naltirilgan dasturlash (OOP)", en: "Object-Oriented Programming (OOP)" },
  description: {
    uz: "Klass, ob'ekt, inkapsulyatsiya, meros, polimorfizm va abstraksiya kabi OOP ustunlarini, shuningdek SOLID tamoyillarini real misollar orqali o'rganing.",
    en: "Learn the pillars of OOP — classes, objects, encapsulation, inheritance, polymorphism, and abstraction — along with an introduction to the SOLID principles, through consistent, real examples.",
  },
  lessons: [
    {
      id: "oop-01-classes-objects",
      title: { uz: "Klass va ob'ekt tushunchasi", en: "Classes and Objects" },
      content: {
        uz: `
          <p>Dasturlarimiz kattalashgani sari faqat o'zgaruvchilar va funksiyalar bilan ishlash
          tobora chalkash bo'lib boradi. <strong>Ob'ektga yo'naltirilgan dasturlash (OOP)</strong> —
          bu ma'lumot (state) va shu ma'lumot ustida ishlaydigan xatti-harakatlarni (behavior) bitta
          yaxlit birlikka — <strong>ob'ekt</strong>ga birlashtirish g'oyasiga asoslangan dasturlash
          uslubi. Bu modulda biz OOP ning to'rtta ustuni — inkapsulyatsiya, meros, polimorfizm va
          abstraksiya — bilan tanishamiz, va barcha misollarni bitta izchil mavzu: hayvonlar va
          geometrik shakllar orqali ko'rib chiqamiz.</p>

          <h3>Klass — bu chizma, ob'ekt — bu narsa</h3>
          <p><strong>Klass (class)</strong> — bu qandaydir turdagi narsalarning umumiy tuzilishini
          tavsiflovchi "chizma" yoki "andoza" (blueprint). Klass o'zi hech narsa emas — u faqat
          qanday ma'lumot (maydonlar, fields) va qanday xatti-harakat (metodlar, methods) bo'lishi
          kerakligini belgilaydi. <strong>Ob'ekt (object)</strong> — bu klass asosida yaratilgan
          aniq, real "nusxa" (instance). Masalan, "Uy loyihasi" — klass, sizning ko'changizdagi
          har bir aniq uy esa — shu loyiha asosida qurilgan ob'ekt.</p>

          <h3>Birinchi klassimiz: Animal</h3>
          <p>Keling, hayvonni tavsiflovchi klass yaratamiz. Har bir hayvonning ismi va yoshi bor
          (bu — <em>maydonlar</em>), va u ovoz chiqara oladi (bu — <em>metod</em>):</p>
          <pre><code>class Animal:
    // maydonlar (fields) — ob'ektning holati (state)
    name
    age

    // konstruktor — yangi ob'ekt yaratilganda ishga tushadi
    constructor(name, age):
        this.name = name
        this.age = age

    // metod — ob'ektning xatti-harakati (behavior)
    method makeSound():
        print(this.name + " bir ovoz chiqardi")

    method describe():
        print(this.name + ", yoshi: " + this.age)</code></pre>

          <p>Bu yerda <code>constructor</code> — maxsus metod bo'lib, u yangi ob'ekt yaratilgan
          paytda avtomatik chaqiriladi va boshlang'ich qiymatlarni o'rnatadi. <code>this</code>
          kalit so'zi esa "aynan shu ob'ektning o'zi" degan ma'noni bildiradi — u orqali metod
          o'zining maydonlariga murojaat qiladi.</p>

          <h3>Ob'ektlarni yaratish</h3>
          <p>Endi shu klass asosida bir nechta aniq ob'ektlar (nusxalar) yarataylik:</p>
          <pre><code>a1 = new Animal("Bars", 3)
a2 = new Animal("Milkiy", 1)

a1.makeSound()   // Bars bir ovoz chiqardi
a2.describe()    // Milkiy, yoshi: 1</code></pre>
          <p><code>a1</code> va <code>a2</code> — ikkalasi ham <code>Animal</code> klassidan
          yaratilgan ob'ektlar, lekin ularning holati (state) — ismi va yoshi — bir-biridan farq
          qiladi. Bu OOP ning eng muhim g'oyalaridan biri: <strong>bitta klass — cheksiz ko'p,
          bir-biridan mustaqil ob'ektlar yaratish imkonini beradi</strong>.</p>

          <h3>Klass va ob'ekt farqi — jadval</h3>
          <table>
            <tr><th>Klass</th><th>Ob'ekt</th></tr>
            <tr><td>Andoza, chizma, turni tavsiflaydi</td><td>Chizma asosida yaratilgan aniq nusxa</td></tr>
            <tr><td>Xotirada joy egallamaydi (faqat ta'rif)</td><td>Xotirada haqiqiy joy egallaydi</td></tr>
            <tr><td>Bitta: <code>Animal</code></td><td>Ko'p: <code>a1</code>, <code>a2</code>, <code>a3</code>...</td></tr>
          </table>

          <div class="callout">
            <strong>Analogiya:</strong> "Pechene qolipi" (cookie cutter) — bu klass. Uning
            yordamida qaymoqdan kesib olingan har bir pechene — ob'ekt. Qolip bitta, lekin undan
            cheksiz ko'p pechene tayyorlash mumkin, va har birining o'z holati bo'lishi mumkin
            (masalan, biri pishirilgan, biri hali xom).
          </div>

          <h3>Nega bu muhim?</h3>
          <p>Agar biz OOP siz ishlaganimizda, har bir hayvon uchun alohida o'zgaruvchilar
          (<code>bars_name</code>, <code>bars_age</code>, <code>milkiy_name</code>,
          <code>milkiy_age</code>...) va ularni boshqaradigan alohida funksiyalar yozishimizga
          to'g'ri kelardi. Bu tezda chalkashlikka olib keladi. Klass va ob'ekt tushunchasi bizga
          ma'lumot va uni boshqaruvchi mantiqni bitta joyda, tartibli holda saqlash imkonini
          beradi — bu keyingi darslarda ko'radigan barcha OOP ustunlarining fundamenti hisoblanadi.</p>
        `,
        en: `
          <p>As programs grow, juggling loose variables and functions becomes increasingly messy.
          <strong>Object-Oriented Programming (OOP)</strong> is a programming style built around
          bundling data (state) and the behavior that operates on that data into a single unit
          called an <strong>object</strong>. In this module we'll explore the four pillars of
          OOP — encapsulation, inheritance, polymorphism, and abstraction — using one consistent
          running example: animals and geometric shapes.</p>

          <h3>A class is a blueprint, an object is a thing</h3>
          <p>A <strong>class</strong> is a "blueprint" or "template" that describes the common
          structure of a kind of thing. A class by itself is nothing concrete — it only defines
          what data (fields) and what behavior (methods) something of that kind should have. An
          <strong>object</strong> is a concrete, real "instance" created from a class. For
          example, a house blueprint is a class; every actual house on your street built from
          that blueprint is an object.</p>

          <h3>Our first class: Animal</h3>
          <p>Let's build a class describing an animal. Every animal has a name and an age (these
          are <em>fields</em>), and it can make a sound (this is a <em>method</em>):</p>
          <pre><code>class Animal:
    // fields — the object's state
    name
    age

    // constructor — runs automatically when a new object is created
    constructor(name, age):
        this.name = name
        this.age = age

    // method — the object's behavior
    method makeSound():
        print(this.name + " made a sound")

    method describe():
        print(this.name + ", age: " + this.age)</code></pre>

          <p>Here, <code>constructor</code> is a special method automatically invoked when a new
          object is created, setting up its initial values. The keyword <code>this</code> refers
          to "the current object itself" — through it, a method accesses its own fields.</p>

          <h3>Creating objects</h3>
          <p>Now let's create a few concrete objects (instances) from this class:</p>
          <pre><code>a1 = new Animal("Rex", 3)
a2 = new Animal("Milk", 1)

a1.makeSound()   // Rex made a sound
a2.describe()    // Milk, age: 1</code></pre>
          <p><code>a1</code> and <code>a2</code> are both objects created from the <code>Animal</code>
          class, but their state — name and age — differs. This is one of the most important
          ideas in OOP: <strong>a single class lets you create endlessly many independent
          objects</strong>.</p>

          <h3>Class vs. object — a table</h3>
          <table>
            <tr><th>Class</th><th>Object</th></tr>
            <tr><td>A template describing a kind</td><td>A concrete instance built from the template</td></tr>
            <tr><td>Takes no memory by itself (just a definition)</td><td>Occupies actual memory at runtime</td></tr>
            <tr><td>One: <code>Animal</code></td><td>Many: <code>a1</code>, <code>a2</code>, <code>a3</code>...</td></tr>
          </table>

          <div class="callout">
            <strong>Analogy:</strong> A cookie cutter is a class. Every cookie cut from dough
            using it is an object. There's one cutter, but you can make endless cookies from it,
            each with its own state (one might be baked, another still raw dough).
          </div>

          <h3>Why does this matter?</h3>
          <p>Without OOP, we'd need separate variables for every animal (<code>rex_name</code>,
          <code>rex_age</code>, <code>milk_name</code>, <code>milk_age</code>...) and separate
          functions to manage them. That quickly becomes unmanageable. Classes and objects let us
          keep data and the logic that manages it together, in one organized place — this is the
          foundation for every OOP pillar we'll cover in the coming lessons.</p>
        `,
      },
      quiz: [
        {
          q: { uz: "Klass va ob'ekt o'rtasidagi asosiy farq nima?", en: "What is the main difference between a class and an object?" },
          options: [
            { uz: "Klass — andoza (blueprint), ob'ekt — shu andoza asosida yaratilgan aniq nusxa", en: "A class is a blueprint; an object is a concrete instance built from it" },
            { uz: "Ular bir xil narsa, faqat nomi boshqacha", en: "They are the same thing, just named differently" },
            { uz: "Ob'ekt har doim klassdan oldin yaratiladi", en: "An object is always created before its class" },
            { uz: "Klass faqat metodlardan iborat bo'ladi, maydonlarga ega bo'lmaydi", en: "A class only contains methods and never has fields" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Konstruktor (constructor) nima uchun ishlatiladi?", en: "What is a constructor used for?" },
          options: [
            { uz: "Klassni butunlay o'chirish uchun", en: "To completely delete a class" },
            { uz: "Yangi ob'ekt yaratilganda uning boshlang'ich holatini (maydonlarini) o'rnatish uchun", en: "To set up a new object's initial state (its fields) when it is created" },
            { uz: "Faqat konsolga matn chiqarish uchun", en: "Only to print text to the console" },
            { uz: "Ikki klassni bir-biriga bog'lash uchun", en: "To link two classes together" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Bitta Animal klassidan nechta ob'ekt yaratish mumkin?", en: "How many objects can be created from a single Animal class?" },
          options: [
            { uz: "Faqat bitta", en: "Only one" },
            { uz: "Aniq ikkita", en: "Exactly two" },
            { uz: "Cheksiz ko'p, har biri o'z holatiga ega bo'lgan holda", en: "Endlessly many, each with its own independent state" },
            { uz: "Klassdan ob'ekt umuman yaratib bo'lmaydi", en: "Objects can never be created from a class" },
          ],
          correct: 2,
        },
      ],
    },

    {
      id: "oop-02-encapsulation",
      title: { uz: "Inkapsulyatsiya", en: "Encapsulation" },
      content: {
        uz: `
          <p><strong>Inkapsulyatsiya (encapsulation)</strong> — bu ob'ektning ichki holatini
          (maydonlarini) tashqi dunyodan yashirish va unga faqat nazorat qilingan metodlar orqali
          murojaat qilishga ruxsat berish tamoyili. So'z lotincha "capsula" — "kichik quti"
          so'zidan kelib chiqqan: ma'lumotni "quti ichiga" solib, uni tashqi, nazoratsiz
          o'zgartirishlardan himoya qilamiz.</p>

          <h3>Muammo: inkapsulyatsiyasiz kod</h3>
          <p>Oldingi darsdagi <code>Animal</code> klassini eslang — <code>age</code> maydoni
          hech qanday himoyasiz, tashqaridan to'g'ridan-to'g'ri o'zgartirilishi mumkin edi:</p>
          <pre><code>a1 = new Animal("Bars", 3)
a1.age = -50          // hech qanday xatolik bermaydi, lekin mantiqsiz!
a1.name = ""          // bo'sh ism ham ruxsat etiladi</code></pre>
          <p>Bu yerda muammo shundaki, hech narsa <code>age</code> manfiy bo'lishining oldini
          olmaydi. Katta loyihada bunday "himoyasiz" maydonlar ko'plab mantiqsiz holatlarga va
          topish qiyin bo'lgan xatoliklarga olib keladi.</p>

          <h3>Yechim: maydonlarni yashirish (private)</h3>
          <p>Inkapsulyatsiya g'oyasi — maydonlarni <strong>private</strong> (shaxsiy) deb
          belgilash va ularga faqat maxsus <strong>getter</strong> (o'qish) va <strong>setter</strong>
          (yozish) metodlari orqali murojaat qilishga ruxsat berishdir. Setter ichida esa biz
          tekshiruv (validatsiya) mantig'ini joylashtiramiz:</p>
          <pre><code>class Animal:
    private name
    private age

    constructor(name, age):
        this.setName(name)
        this.setAge(age)

    // getter — qiymatni o'qish uchun xavfsiz yo'l
    method getAge():
        return this.age

    // setter — qiymatni yozishdan oldin tekshiradi
    method setAge(newAge):
        if newAge less than 0:
            print("Xato: yosh manfiy bo'lishi mumkin emas")
            return
        this.age = newAge

    method setName(newName):
        if newName is empty:
            print("Xato: ism bo'sh bo'lishi mumkin emas")
            return
        this.name = newName</code></pre>

          <p>Endi tashqaridan <code>a1.age = -50</code> deb to'g'ridan-to'g'ri yozish mumkin emas
          (chunki maydon <code>private</code>) — faqat <code>a1.setAge(-50)</code> chaqirish
          mumkin, va bu chaqiruv ichkarida tekshiriladi hamda rad etiladi.</p>

          <h3>Kirish darajalari (access modifiers)</h3>
          <table>
            <tr><th>Modifikator</th><th>Kim murojaat qila oladi</th></tr>
            <tr><td><code>public</code></td><td>Istalgan joydan — klassdan tashqarida ham</td></tr>
            <tr><td><code>protected</code></td><td>Shu klass va undan meros olgan klasslardan</td></tr>
            <tr><td><code>private</code></td><td>Faqat aynan shu klass ichidan</td></tr>
          </table>

          <div class="callout">
            <strong>Nega bu muhim?</strong> Inkapsulyatsiya bizga ikkita katta foyda beradi:
            (1) <em>ma'lumotni himoya qilish</em> — noto'g'ri qiymatlar ob'ekt holatiga kira
            olmaydi; (2) <em>ichki tuzilishni yashirish</em> — klass ichidagi amalga oshirishni
            (implementation) keyinchalik o'zgartirsak ham, tashqi kod (getter/setter chaqiruvlari)
            buzilmaydi. Bu — "black box" (qora quti) tamoyili: foydalanuvchi nima ekanini
            biladi, lekin qanday ekanini bilishi shart emas.
          </div>

          <h3>Real hayotdagi misol</h3>
          <p>Bank hisobingizni o'ylab ko'ring: siz to'g'ridan-to'g'ri bankning ma'lumotlar
          bazasidagi balans yozuvini o'zgartira olmaysiz. Buning o'rniga, siz faqat "pul
          qo'yish" yoki "pul yechish" kabi nazorat qilingan amallardan (metodlardan)
          foydalanasiz — va bank bu amallar ichida tekshiruvlar (masalan, "yetarli mablag'
          bormi?") o'tkazadi. Bu — inkapsulyatsiyaning aynan o'zi.</p>
        `,
        en: `
          <p><strong>Encapsulation</strong> is the principle of hiding an object's internal state
          (its fields) from the outside world and allowing access to it only through controlled
          methods. The word comes from Latin "capsula" ("small box"): we put data "inside a box"
          to protect it from uncontrolled outside changes.</p>

          <h3>The problem: code without encapsulation</h3>
          <p>Recall the <code>Animal</code> class from the previous lesson — its <code>age</code>
          field had no protection and could be changed directly from outside:</p>
          <pre><code>a1 = new Animal("Rex", 3)
a1.age = -50          // no error at all, yet completely nonsensical!
a1.name = ""          // an empty name is allowed too</code></pre>
          <p>The problem is that nothing prevents <code>age</code> from becoming negative. In a
          large project, such "unprotected" fields lead to many invalid states and bugs that are
          hard to track down.</p>

          <h3>The solution: hiding fields (private)</h3>
          <p>Encapsulation means marking fields as <strong>private</strong> and only allowing
          access through dedicated <strong>getter</strong> (read) and <strong>setter</strong>
          (write) methods. Inside the setter, we place validation logic:</p>
          <pre><code>class Animal:
    private name
    private age

    constructor(name, age):
        this.setName(name)
        this.setAge(age)

    // getter — a safe way to read the value
    method getAge():
        return this.age

    // setter — validates before writing the value
    method setAge(newAge):
        if newAge less than 0:
            print("Error: age cannot be negative")
            return
        this.age = newAge

    method setName(newName):
        if newName is empty:
            print("Error: name cannot be empty")
            return
        this.name = newName</code></pre>

          <p>Now writing <code>a1.age = -50</code> directly from outside is not possible (since
          the field is <code>private</code>) — only <code>a1.setAge(-50)</code> can be called,
          and that call is validated and rejected internally.</p>

          <h3>Access modifiers</h3>
          <table>
            <tr><th>Modifier</th><th>Who can access it</th></tr>
            <tr><td><code>public</code></td><td>Anyone — even from outside the class</td></tr>
            <tr><td><code>protected</code></td><td>The class itself and classes that inherit from it</td></tr>
            <tr><td><code>private</code></td><td>Only from within that exact class</td></tr>
          </table>

          <div class="callout">
            <strong>Why does this matter?</strong> Encapsulation gives us two big benefits:
            (1) <em>data protection</em> — invalid values can never enter an object's state; and
            (2) <em>hiding internal structure</em> — we can later change how a class works
            internally without breaking outside code that only calls its getters/setters. This is
            the "black box" principle: a user knows what something does but doesn't need to know
            how it does it.
          </div>

          <h3>A real-world example</h3>
          <p>Think of your bank account: you can't directly edit the balance field in the bank's
          database. Instead, you only use controlled operations (methods) like "deposit" or
          "withdraw" — and the bank runs checks inside those operations (e.g., "is there enough
          balance?"). That is encapsulation in action.</p>
        `,
      },
      quiz: [
        {
          q: { uz: "Inkapsulyatsiyaning asosiy maqsadi nima?", en: "What is the main purpose of encapsulation?" },
          options: [
            { uz: "Kodni tezroq ishlatish", en: "To make code run faster" },
            { uz: "Ob'ektning ichki holatini yashirish va unga faqat nazorat qilingan metodlar orqali murojaat qildirish", en: "To hide an object's internal state and allow access only through controlled methods" },
            { uz: "Klasslar sonini kamaytirish", en: "To reduce the number of classes" },
            { uz: "Dasturni bir necha tilga tarjima qilish", en: "To translate the program into multiple languages" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Quyidagi modifikatorlardan qaysi biri maydonni faqat o'sha klass ichidan foydalanishga ruxsat beradi?", en: "Which of the following modifiers allows a field to be accessed only from within its own class?" },
          options: [
            { uz: "public", en: "public" },
            { uz: "protected", en: "protected" },
            { uz: "private", en: "private" },
            { uz: "static", en: "static" },
          ],
          correct: 2,
        },
        {
          q: { uz: "Setter metodining odatiy vazifasi nima?", en: "What is the typical role of a setter method?" },
          options: [
            { uz: "Ob'ektni butunlay o'chirish", en: "To completely delete the object" },
            { uz: "Yangi qiymatni yozishdan oldin uni tekshirish (validatsiya) va keyin maydonga yozish", en: "To validate a new value before writing it into the field" },
            { uz: "Faqat konsolga chop etish", en: "Only to print to the console" },
            { uz: "Klassni boshqa klassdan meros qildirish", en: "To make a class inherit from another class" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "oop-03-inheritance",
      title: { uz: "Meros (Inheritance)", en: "Inheritance" },
      content: {
        uz: `
          <p><strong>Meros (inheritance)</strong> — bu bir klass (bola, subclass) boshqa bir
          klassning (ota-klass, superclass) maydonlari va metodlarini "meros qilib olishi" va
          ularning ustiga o'zining qo'shimcha xususiyatlarini qo'shishi mumkin bo'lgan mexanizm.
          Bu OOP ning eng kuchli vositalaridan biri — u kodni takrorlamaslikka (DRY — "Don't
          Repeat Yourself") yordam beradi.</p>

          <h3>Muammo: takrorlanuvchi kod</h3>
          <p>Faraz qilaylik, bizga <code>Dog</code> va <code>Cat</code> klasslari kerak. Meros
          tushunchasisiz biz shunday yozgan bo'lardik:</p>
          <pre><code>class Dog:
    name
    age
    method makeSound(): print(this.name + ": Vov-vov!")
    method describe(): print(this.name + ", yoshi: " + this.age)
    method fetch(): print(this.name + " to'p orqasidan yuguradi")

class Cat:
    name
    age
    method makeSound(): print(this.name + ": Miyov!")
    method describe(): print(this.name + ", yoshi: " + this.age)
    method scratch(): print(this.name + " timog'ini charxlaydi")</code></pre>
          <p><code>name</code>, <code>age</code> va <code>describe()</code> ikkala klassda ham
          aynan bir xil takrorlangan — bu kodni saqlashni qiyinlashtiradi: agar
          <code>describe()</code> mantig'ini o'zgartirish kerak bo'lsa, buni ikkala joyda ham
          qilishga to'g'ri keladi (va uchinchi hayvon qo'shilganda — uchinchi joyda ham).</p>

          <h3>Yechim: umumiy ota-klass yaratish</h3>
          <p>Bu takrorlanishning oldini olish uchun umumiy qismni <code>Animal</code> ota-klassiga
          chiqaramiz, <code>Dog</code> va <code>Cat</code> esa undan meros oladi:</p>
          <pre><code>class Animal:
    protected name
    protected age

    constructor(name, age):
        this.name = name
        this.age = age

    method makeSound():
        print(this.name + " bir ovoz chiqardi")

    method describe():
        print(this.name + ", yoshi: " + this.age)

class Dog extends Animal:
    constructor(name, age):
        super(name, age)     // ota-klass konstruktorini chaqiradi

    method fetch():
        print(this.name + " to'p orqasidan yuguradi")

class Cat extends Animal:
    constructor(name, age):
        super(name, age)

    method scratch():
        print(this.name + " timog'ini charxlaydi")</code></pre>

          <p><code>extends</code> kalit so'zi "<code>Dog</code> klassi <code>Animal</code>dan
          meros oladi" degan ma'noni bildiradi. <code>super(...)</code> chaqiruvi esa ota-klass
          konstruktorini ishga tushirib, <code>name</code> va <code>age</code> maydonlarini
          o'rnatadi. Endi <code>Dog</code> va <code>Cat</code> avtomatik ravishda
          <code>describe()</code> va <code>makeSound()</code> metodlariga ega — ularni qayta
          yozishning hojati yo'q!</p>

          <pre><code>d = new Dog("Aka", 2)
d.describe()   // Aka, yoshi: 2   (Animal dan meros)
d.fetch()      // Aka to'p orqasidan yuguradi   (Dog ga xos)</code></pre>

          <h3>"is-a" munosabati</h3>
          <p>Meros faqat kod ko'chirilishini emas, balki mantiqiy munosabatni ham ifodalaydi:
          "<strong>Dog — bu Animal</strong>" ("is-a" munosabati). Agar ikki klass orasida bunday
          mantiqiy munosabat bo'lmasa (masalan, "Car" klassi "Animal"dan meros olmasligi kerak),
          meros ishlatilmasligi kerak — bu OOP dizaynidagi keng tarqalgan xatolardan biri.</p>

          <div class="callout">
            <strong>Diqqat:</strong> Ko'p tillarda (Java, C# kabi) bitta klass faqat <em>bitta</em>
            ota-klassdan meros olishi mumkin (yagona meros — single inheritance), lekin bir nechta
            interfeysni amalga oshirishi (implement qilishi) mumkin. Ba'zi tillar (masalan,
            Python, C++) esa <em>ko'p meros</em>ni (multiple inheritance) qo'llab-quvvatlaydi,
            biroq bu ko'pincha murakkablikni oshiradi va ehtiyotkorlik talab qiladi.
          </div>
        `,
        en: `
          <p><strong>Inheritance</strong> is a mechanism that lets one class (a child, or
          subclass) "inherit" the fields and methods of another class (a parent, or superclass)
          and add its own extra features on top. It's one of OOP's most powerful tools — it helps
          us avoid repeating code ("Don't Repeat Yourself," or DRY).</p>

          <h3>The problem: duplicated code</h3>
          <p>Suppose we need <code>Dog</code> and <code>Cat</code> classes. Without inheritance,
          we might write:</p>
          <pre><code>class Dog:
    name
    age
    method makeSound(): print(this.name + ": Woof!")
    method describe(): print(this.name + ", age: " + this.age)
    method fetch(): print(this.name + " runs after the ball")

class Cat:
    name
    age
    method makeSound(): print(this.name + ": Meow!")
    method describe(): print(this.name + ", age: " + this.age)
    method scratch(): print(this.name + " sharpens its claws")</code></pre>
          <p><code>name</code>, <code>age</code>, and <code>describe()</code> are duplicated
          identically in both classes — this makes maintenance hard: if we need to change the
          logic in <code>describe()</code>, we'd have to change it in both places (and a third
          place once a third animal is added).</p>

          <h3>The solution: a shared parent class</h3>
          <p>To avoid this duplication, we move the shared part into an <code>Animal</code>
          parent class, and <code>Dog</code> and <code>Cat</code> inherit from it:</p>
          <pre><code>class Animal:
    protected name
    protected age

    constructor(name, age):
        this.name = name
        this.age = age

    method makeSound():
        print(this.name + " made a sound")

    method describe():
        print(this.name + ", age: " + this.age)

class Dog extends Animal:
    constructor(name, age):
        super(name, age)     // calls the parent class's constructor

    method fetch():
        print(this.name + " runs after the ball")

class Cat extends Animal:
    constructor(name, age):
        super(name, age)

    method scratch():
        print(this.name + " sharpens its claws")</code></pre>

          <p>The keyword <code>extends</code> means "the <code>Dog</code> class inherits from
          <code>Animal</code>." The call <code>super(...)</code> invokes the parent's
          constructor, setting up the <code>name</code> and <code>age</code> fields. Now
          <code>Dog</code> and <code>Cat</code> automatically have <code>describe()</code> and
          <code>makeSound()</code> — no need to rewrite them!</p>

          <pre><code>d = new Dog("Rex", 2)
d.describe()   // Rex, age: 2   (inherited from Animal)
d.fetch()      // Rex runs after the ball   (specific to Dog)</code></pre>

          <h3>The "is-a" relationship</h3>
          <p>Inheritance doesn't just copy code — it expresses a logical relationship: "<strong>a
          Dog is an Animal</strong>" (an "is-a" relationship). If there's no such logical
          relationship between two classes (for example, a "Car" class shouldn't inherit from
          "Animal"), inheritance shouldn't be used — misusing it this way is a common OOP design
          mistake.</p>

          <div class="callout">
            <strong>Note:</strong> In many languages (like Java or C#), a class can only inherit
            from <em>one</em> parent class (single inheritance), though it can implement multiple
            interfaces. Some languages (like Python or C++) support <em>multiple
            inheritance</em>, but this often adds complexity and requires care.
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Meros (inheritance) qanday muammoni hal qiladi?", en: "What problem does inheritance solve?" },
          options: [
            { uz: "Dasturni tezroq ishga tushirish", en: "Making the program start faster" },
            { uz: "O'xshash klasslar orasidagi kod takrorlanishini yo'qotish", en: "Eliminating duplicated code between similar classes" },
            { uz: "Xotira sarfini butunlay yo'qotish", en: "Completely eliminating memory usage" },
            { uz: "Klasslarni private qilish", en: "Making classes private" },
          ],
          correct: 1,
        },
        {
          q: { uz: "super(...) chaqiruvi odatda nima uchun ishlatiladi?", en: "What is the super(...) call typically used for?" },
          options: [
            { uz: "Ota-klassning konstruktorini yoki metodini chaqirish uchun", en: "To call the parent class's constructor or method" },
            { uz: "Klassni butunlay o'chirish uchun", en: "To completely delete the class" },
            { uz: "Yangi interfeys yaratish uchun", en: "To create a new interface" },
            { uz: "Faqat statik metodlarni chaqirish uchun", en: "Only to call static methods" },
          ],
          correct: 0,
        },
        {
          q: { uz: "\"Dog — bu Animal\" kabi munosabat qanday nomlanadi?", en: "What is a relationship like \"a Dog is an Animal\" called?" },
          options: [
            { uz: "has-a munosabati", en: "a has-a relationship" },
            { uz: "is-a munosabati", en: "an is-a relationship" },
            { uz: "uses-a munosabati", en: "a uses-a relationship" },
            { uz: "Bunday munosabat OOP da mavjud emas", en: "Such a relationship doesn't exist in OOP" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "oop-04-polymorphism",
      title: { uz: "Polimorfizm", en: "Polymorphism" },
      content: {
        uz: `
          <p><strong>Polimorfizm</strong> (yunoncha "poly" — ko'p, "morphe" — shakl) — bir xil
          nomdagi metod turli klasslarda turlicha xatti-harakat ko'rsatishi mumkinligini
          bildiruvchi tamoyil. Boshqacha aytganda, biz bir xil "interfeys" (metod chaqiruvi)
          orqali turli ob'ektlar bilan ishlashimiz mumkin, va har bir ob'ekt o'ziga xos tarzda
          javob beradi.</p>

          <h3>Metodni qayta yozish (method overriding)</h3>
          <p>Oldingi darsda ko'rgan <code>Animal</code>, <code>Dog</code>, <code>Cat</code>
          klasslarini eslang. <code>makeSound()</code> metodi <code>Animal</code>da mavjud edi,
          lekin har bir hayvon o'zicha ovoz chiqaradi — <code>Dog</code> "Vov-vov", <code>Cat</code>
          "Miyov" deydi. Bolalar klasslar ota-klass metodini o'zining versiyasi bilan
          <strong>almashtirishi (override qilishi)</strong> mumkin:</p>
          <pre><code>class Animal:
    protected name
    constructor(name): this.name = name
    method makeSound():
        print(this.name + " bir ovoz chiqardi")

class Dog extends Animal:
    method makeSound():             // Animal dagi versiyani almashtiradi
        print(this.name + ": Vov-vov!")

class Cat extends Animal:
    method makeSound():             // Animal dagi versiyani almashtiradi
        print(this.name + ": Miyov!")</code></pre>

          <h3>Polimorfizmning kuchi: bitta ro'yxat, turli xatti-harakat</h3>
          <p>Endi eng muhim qismi — biz turli xil ob'ektlarni <strong>bitta umumiy tur</strong>
          (<code>Animal</code>) sifatida bir ro'yxatda saqlab, ularning barchasiga bir xil
          <code>makeSound()</code> chaqiruvini yuborishimiz mumkin, va har biri o'zicha javob
          beradi:</p>
          <pre><code>animals = [new Dog("Aka", 2), new Cat("Pushti", 1), new Dog("Rio", 4)]

for each a in animals:
    a.makeSound()

// Chiqish:
// Aka: Vov-vov!
// Pushti: Miyov!
// Rio: Vov-vov!</code></pre>
          <p>Diqqat qiling: kod <code>a</code> ning aniq <code>Dog</code> yoki <code>Cat</code>
          ekanligini <em>bilishi shart emas</em> — u faqat "bu <code>Animal</code>" deb biladi va
          <code>makeSound()</code> ni chaqiradi. Qaysi kod bajarilishini dastur ishga tushgan
          paytda (runtime da) hal qiladi — bu <strong>dinamik dispetcherlik (dynamic dispatch)</strong>
          deb ataladi.</p>

          <h3>Overriding va overloading farqi</h3>
          <p>Ko'pincha ikkita atama chalkashtiriladi:</p>
          <table>
            <tr><th>Tushuncha</th><th>Ta'rifi</th></tr>
            <tr><td><strong>Overriding (qayta yozish)</strong></td><td>Bola klass ota-klassning metodini <em>xuddi shu imzo</em> (nom + parametrlar) bilan qayta belgilaydi — ishlash vaqtida (runtime) hal qilinadi.</td></tr>
            <tr><td><strong>Overloading (ortiqcha yuklash)</strong></td><td>Bitta klass ichida <em>bir xil nomli</em>, lekin <em>turli parametrli</em> bir nechta metod yozish — kompilyatsiya vaqtida (compile-time) hal qilinadi.</td></tr>
          </table>
          <pre><code>class Calculator:
    method add(a, b): return a + b
    method add(a, b, c): return a + b + c   // overloading: parametrlar soni boshqa</code></pre>

          <div class="callout">
            <strong>Nega bu muhim?</strong> Polimorfizm bo'lmasa, yuqoridagi <code>for</code>
            tsiklini yozish uchun har bir hayvon turi uchun alohida <code>if</code> shartlarini
            tekshirishga to'g'ri kelardi ("agar Dog bo'lsa — shunday qil, agar Cat bo'lsa — bunday
            qil"). Polimorfizm bunday shart zanjirlarini yo'q qiladi va yangi hayvon turi
            qo'shilganda (masalan, <code>Bird</code>) mavjud kodni o'zgartirmasdan, faqat yangi
            klass qo'shish kifoya qiladi.
          </div>
        `,
        en: `
          <p><strong>Polymorphism</strong> (Greek "poly" — many, "morphe" — form) is the
          principle that a method with the same name can behave differently across different
          classes. In other words, we can work with different objects through the same
          "interface" (method call), and each object responds in its own way.</p>

          <h3>Method overriding</h3>
          <p>Recall the <code>Animal</code>, <code>Dog</code>, and <code>Cat</code> classes from
          the previous lesson. The <code>makeSound()</code> method existed on <code>Animal</code>,
          but each animal makes its own sound — <code>Dog</code> says "Woof," <code>Cat</code>
          says "Meow." Child classes can <strong>override</strong> a parent's method with their
          own version:</p>
          <pre><code>class Animal:
    protected name
    constructor(name): this.name = name
    method makeSound():
        print(this.name + " made a sound")

class Dog extends Animal:
    method makeSound():             // overrides Animal's version
        print(this.name + ": Woof!")

class Cat extends Animal:
    method makeSound():             // overrides Animal's version
        print(this.name + ": Meow!")</code></pre>

          <h3>The power of polymorphism: one list, different behavior</h3>
          <p>Now for the most important part — we can store different objects in one list under
          a <strong>single common type</strong> (<code>Animal</code>) and send the same
          <code>makeSound()</code> call to all of them, and each one responds in its own way:</p>
          <pre><code>animals = [new Dog("Rex", 2), new Cat("Pinky", 1), new Dog("Rio", 4)]

for each a in animals:
    a.makeSound()

// Output:
// Rex: Woof!
// Pinky: Meow!
// Rio: Woof!</code></pre>
          <p>Notice: the code doesn't need to know whether <code>a</code> is specifically a
          <code>Dog</code> or <code>Cat</code> — it only knows "this is an <code>Animal</code>"
          and calls <code>makeSound()</code>. Which exact code runs is decided while the program
          is running — this is called <strong>dynamic dispatch</strong>.</p>

          <h3>Overriding vs. overloading</h3>
          <p>These two terms are often confused:</p>
          <table>
            <tr><th>Concept</th><th>Definition</th></tr>
            <tr><td><strong>Overriding</strong></td><td>A child class redefines a parent's method with the <em>same signature</em> (name + parameters) — resolved at runtime.</td></tr>
            <tr><td><strong>Overloading</strong></td><td>Writing several methods with the <em>same name</em> but <em>different parameters</em> within one class — resolved at compile-time.</td></tr>
          </table>
          <pre><code>class Calculator:
    method add(a, b): return a + b
    method add(a, b, c): return a + b + c   // overloading: a different number of parameters</code></pre>

          <div class="callout">
            <strong>Why does this matter?</strong> Without polymorphism, writing the <code>for</code>
            loop above would require checking a separate condition for every animal type ("if
            it's a Dog, do this; if it's a Cat, do that"). Polymorphism eliminates such chains of
            conditionals, and when a new animal type is added (say, <code>Bird</code>), you only
            need to add a new class — the existing code doesn't need to change at all.
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Polimorfizm nimaga imkon beradi?", en: "What does polymorphism enable?" },
          options: [
            { uz: "Bir xil metod chaqiruvi turli ob'ektlarda turlicha xatti-harakat ko'rsatishiga", en: "The same method call to behave differently across different objects" },
            { uz: "Barcha klasslarni bitta klassga birlashtirishga", en: "Merging all classes into a single class" },
            { uz: "Maydonlarni to'liq yashirishga", en: "Fully hiding fields" },
            { uz: "Dasturni tezroq kompilyatsiya qilishga", en: "Compiling the program faster" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Method overriding qachon hal qilinadi (qaysi versiya chaqirilishi)?", en: "When is method overriding resolved (which version gets called)?" },
          options: [
            { uz: "Kod yozilayotgan paytda (dasturchi tomonidan qo'lda)", en: "While the code is being written (manually by the developer)" },
            { uz: "Dastur ishga tushgan vaqtda (runtime da)", en: "While the program is running (at runtime)" },
            { uz: "Faqat kompilyatsiya bosqichida", en: "Only during compilation" },
            { uz: "Hech qachon hal qilinmaydi", en: "It is never resolved" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Overloading (ortiqcha yuklash) nima?", en: "What is overloading?" },
          options: [
            { uz: "Bir xil nomli, lekin turli parametrli bir nechta metodni bitta klassda yozish", en: "Writing several methods with the same name but different parameters in one class" },
            { uz: "Ota-klass metodini bola klassda almashtirish", en: "Replacing a parent class's method in a child class" },
            { uz: "Klassni butunlay o'chirish", en: "Completely deleting a class" },
            { uz: "Faqat private maydonlar yaratish", en: "Only creating private fields" },
          ],
          correct: 0,
        },
      ],
    },

    {
      id: "oop-05-abstraction-interfaces",
      title: { uz: "Abstraksiya va interfeyslar", en: "Abstraction and Interfaces" },
      content: {
        uz: `
          <p><strong>Abstraksiya (abstraction)</strong> — bu murakkab tafsilotlarni yashirib,
          faqat foydalanuvchi uchun muhim bo'lgan yuqori darajadagi xatti-harakatni ko'rsatish
          tamoyili. Agar inkapsulyatsiya "qanday" (implementatsiya)ni yashirsa, abstraksiya "nima"
          (interfeys, imkoniyat)ga e'tiborni qaratadi. Bu darsda mavzuni geometrik shakllar
          misolida ko'ramiz.</p>

          <h3>Abstrakt klass: umumiy shaklni belgilash, lekin amalga oshirmaslik</h3>
          <p>Faraz qilaylik, bizga turli geometrik shakllar (doira, kvadrat) kerak, va har biri
          o'zining yuzasini (<code>area</code>) hisoblay olishi kerak. Ammo "shaklning yuzasi"
          tushunchasi umumiy — biz "Shape" degan mavhum narsaning aniq yuzasini hisoblay olmaymiz,
          faqat "har qanday Shape yuzasini hisoblay olishi kerak" degan <em>talab</em>ni
          belgilashimiz mumkin:</p>
          <pre><code>abstract class Shape:
    // abstrakt metod — tanasi (bajarilishi) yo'q, faqat imzosi bor
    abstract method area()

    // odatiy (konkret) metod ham bo'lishi mumkin
    method describe():
        print("Bu shaklning yuzasi: " + this.area())

class Circle extends Shape:
    radius
    constructor(radius): this.radius = radius
    method area():                   // abstrakt metodni albatta amalga oshirish kerak
        return 3.14159 * this.radius * this.radius

class Square extends Shape:
    side
    constructor(side): this.side = side
    method area():
        return this.side * this.side</code></pre>
          <p><code>Shape</code> klassidan to'g'ridan-to'g'ri ob'ekt yaratib bo'lmaydi
          (<code>new Shape()</code> xato beradi) — u faqat <code>Circle</code> yoki
          <code>Square</code> kabi "to'liq" bolalar uchun umumiy shartnoma (kontrakt) vazifasini
          o'taydi. Ammo <code>describe()</code> kabi umumiy metod bir marta yozilib, barcha
          bolalar tomonidan meros olinadi va ishlatiladi (bu — polimorfizm bilan birga ishlaydi).</p>

          <h3>Interfeys: faqat "shartnoma", hech qanday amalga oshirish yo'q</h3>
          <p><strong>Interfeys (interface)</strong> — abstrakt klassdan ham "qattiqroq" mavhum
          tushuncha: u faqat metodlarning imzolarini (nom + parametrlar) belgilaydi, hech qanday
          amalga oshirish (implementatsiya) bermaydi. Klass bir nechta interfeysni "amalga
          oshirishi" (implement qilishi) mumkin:</p>
          <pre><code>interface Movable:
    method move(dx, dy)

interface Drawable:
    method draw()

class Circle extends Shape implements Movable, Drawable:
    x, y, radius
    method move(dx, dy):
        this.x = this.x + dx
        this.y = this.y + dy
    method draw():
        print("Doira chizildi: (" + this.x + ", " + this.y + ")")</code></pre>
          <p>Bu yerda <code>Circle</code> bir vaqtning o'zida ham <code>Shape</code>dan meros
          oladi (is-a Shape), ham <code>Movable</code> va <code>Drawable</code> "qobiliyatlarini"
          amalga oshiradi (can-move, can-draw). Interfeyslar sinflarga "nima qila olishi
          kerakligi"ni belgilaydi, lekin "qanday" ekanini har bir klass o'zi hal qiladi.</p>

          <h3>Abstrakt klass va interfeys — qachon qaysi birini tanlash</h3>
          <table>
            <tr><th>Abstrakt klass</th><th>Interfeys</th></tr>
            <tr><td>Umumiy maydonlar va tayyor (konkret) metodlarni ham berishi mumkin</td><td>Odatda hech qanday maydon yoki tayyor amalga oshirish bermaydi</td></tr>
            <tr><td>Bitta klass faqat bitta abstrakt klassdan meros oladi</td><td>Bitta klass bir nechta interfeysni amalga oshirishi mumkin</td></tr>
            <tr><td>"is-a" munosabati uchun mos ("Dog is-a Animal")</td><td>"can-do" qobiliyati uchun mos ("Circle can-draw")</td></tr>
          </table>

          <div class="callout">
            <strong>Analogiya:</strong> "Elektr rozetkasi" — bu interfeys. U faqat "shu shakldagi
            vilkani qabul qilaman" degan shartnomani belgilaydi. Rozetkaga ulanadigan qurilma
            — televizor bo'ladimi, zaryadlagich bo'ladimi — rozetka uchun ahamiyatsiz, muhimi —
            shartnomaga mos kelishi. Abstraksiya aynan shu — "qanday ishlashi" emas, balki "nima
            qila olishi"ga e'tibor qaratish.
          </div>
        `,
        en: `
          <p><strong>Abstraction</strong> is the principle of hiding complex details and
          exposing only the high-level behavior that matters to the user. If encapsulation hides
          the "how" (implementation), abstraction focuses attention on the "what" (interface,
          capability). In this lesson, we'll explore this using geometric shapes.</p>

          <h3>Abstract classes: defining a shared shape without implementing it</h3>
          <p>Suppose we need several kinds of shapes (circle, square), and each must be able to
          compute its area. But "a shape's area" is a general concept — we can't compute the area
          of an abstract "Shape" itself, only state the <em>requirement</em> that "any Shape must
          be able to compute its area":</p>
          <pre><code>abstract class Shape:
    // abstract method — no body (implementation), only a signature
    abstract method area()

    // a regular (concrete) method can exist too
    method describe():
        print("This shape's area is: " + this.area())

class Circle extends Shape:
    radius
    constructor(radius): this.radius = radius
    method area():                   // the abstract method must be implemented
        return 3.14159 * this.radius * this.radius

class Square extends Shape:
    side
    constructor(side): this.side = side
    method area():
        return this.side * this.side</code></pre>
          <p>You cannot directly create an object from <code>Shape</code> (<code>new Shape()</code>
          would be an error) — it only serves as a shared contract for "complete" children like
          <code>Circle</code> or <code>Square</code>. But a shared method like <code>describe()</code>
          is written once and inherited and used by all children (this works together with
          polymorphism).</p>

          <h3>Interfaces: a pure "contract," no implementation at all</h3>
          <p>An <strong>interface</strong> is an even "stricter" abstract concept than an
          abstract class: it only defines method signatures (name + parameters), with no
          implementation whatsoever. A class can "implement" multiple interfaces:</p>
          <pre><code>interface Movable:
    method move(dx, dy)

interface Drawable:
    method draw()

class Circle extends Shape implements Movable, Drawable:
    x, y, radius
    method move(dx, dy):
        this.x = this.x + dx
        this.y = this.y + dy
    method draw():
        print("Circle drawn at: (" + this.x + ", " + this.y + ")")</code></pre>
          <p>Here <code>Circle</code> both inherits from <code>Shape</code> (is-a Shape) and
          implements the <code>Movable</code> and <code>Drawable</code> "capabilities" (can-move,
          can-draw). Interfaces define what classes must be able to do, while each class decides
          for itself how.</p>

          <h3>Abstract class vs. interface — which to choose</h3>
          <table>
            <tr><th>Abstract class</th><th>Interface</th></tr>
            <tr><td>Can provide shared fields and ready-made (concrete) methods too</td><td>Usually provides no fields or ready-made implementation</td></tr>
            <tr><td>A class can inherit from only one abstract class</td><td>A class can implement multiple interfaces</td></tr>
            <tr><td>Fits an "is-a" relationship ("Dog is-a Animal")</td><td>Fits a "can-do" capability ("Circle can-draw")</td></tr>
          </table>

          <div class="callout">
            <strong>Analogy:</strong> An electrical outlet is an interface. It only defines the
            contract "I accept a plug of this shape." Whatever device connects to it — a TV, a
            phone charger — doesn't matter to the outlet, as long as it matches the contract.
            That's exactly what abstraction is about: focusing on "what it can do," not "how it
            works internally."
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Abstrakt metod nima?", en: "What is an abstract method?" },
          options: [
            { uz: "Tanasi (bajarilishi) bo'lmagan, faqat imzosi belgilangan metod, uni bola klasslar amalga oshirishi shart", en: "A method with no body (implementation), only a signature, that child classes must implement" },
            { uz: "Hech qachon chaqirilmaydigan metod", en: "A method that is never called" },
            { uz: "Faqat private maydonlarni qaytaradigan metod", en: "A method that only returns private fields" },
            { uz: "Statik metodning boshqa nomi", en: "Another name for a static method" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Interfeys va abstrakt klass o'rtasidagi asosiy farqlardan biri nima?", en: "What is one of the key differences between an interface and an abstract class?" },
          options: [
            { uz: "Interfeys hech qanday farq qilmaydi, ular bir xil", en: "There is no difference at all, they are identical" },
            { uz: "Bitta klass faqat bitta abstrakt klassdan meros olishi mumkin, lekin bir nechta interfeysni amalga oshirishi mumkin", en: "A class can inherit from only one abstract class, but can implement multiple interfaces" },
            { uz: "Interfeys faqat maydonlardan iborat bo'ladi", en: "An interface consists only of fields" },
            { uz: "Abstrakt klassdan ob'ekt yaratish har doim majburiy", en: "Creating an object from an abstract class is always mandatory" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Abstraksiya asosan nimaga e'tibor qaratadi?", en: "What does abstraction primarily focus on?" },
          options: [
            { uz: "Ob'ekt \"nima qila olishi\"ga (yuqori darajadagi imkoniyat), \"qanday\" ekaniga emas", en: "What an object \"can do\" (high-level capability), not \"how\" it does it" },
            { uz: "Kodni tezroq bajarilishiga", en: "Making code execute faster" },
            { uz: "Barcha maydonlarni public qilishga", en: "Making all fields public" },
            { uz: "Klasslar sonini ko'paytirishga", en: "Increasing the number of classes" },
          ],
          correct: 0,
        },
      ],
    },

    {
      id: "oop-06-solid",
      title: { uz: "SOLID tamoyillariga kirish", en: "Introduction to SOLID Principles" },
      content: {
        uz: `
          <p>OOP ustunlarini (inkapsulyatsiya, meros, polimorfizm, abstraksiya) bilgan holda ham,
          klasslarni <em>yomon</em> loyihalash mumkin. <strong>SOLID</strong> — Robert C. Martin
          tomonidan tizimlashtirilgan, moslashuvchan, tushunarli va oson qo'llab-quvvatlanadigan
          OOP kodi yozishga yordam beruvchi beshta tamoyilning qisqartmasi. Bu darsda har birini
          qisqacha va misol bilan ko'rib chiqamiz — bu tamoyillar keyingi "Dasturiy injiniring"
          mavzularida yanada chuqurroq o'rganiladi.</p>

          <h3>S — Single Responsibility Principle (Yagona mas'uliyat tamoyili)</h3>
          <p>"Har bir klass faqat bitta o'zgarish sababiga ega bo'lishi kerak" — ya'ni klass
          faqat bitta aniq vazifani bajarishi lozim. Masalan, <code>Animal</code> klassi hayvon
          haqidagi ma'lumotni saqlashi kerak, lekin uni fayl bazasiga yozish mantig'ini o'zida
          saqlamasligi kerak:</p>
          <pre><code>// Yomon: bitta klass ikkita mas'uliyatni bajaradi
class Animal:
    method describe(): ...
    method saveToDatabase(): ...     // bu mutlaqo boshqa mas'uliyat!

// Yaxshi: mas'uliyatlar ajratilgan
class Animal:
    method describe(): ...

class AnimalRepository:
    method save(animal): ...</code></pre>

          <h3>O — Open/Closed Principle (Ochiq/Yopiq tamoyili)</h3>
          <p>"Klasslar kengaytirish uchun ochiq, lekin o'zgartirish uchun yopiq bo'lishi kerak."
          Ya'ni yangi xatti-harakat qo'shish uchun mavjud, ishlab turgan kodni o'zgartirish shart
          bo'lmasligi kerak — buning o'rniga meros yoki interfeys orqali kengaytirish kerak.
          Oldingi darsdagi <code>Shape</code> misolini eslang: yangi shakl (<code>Triangle</code>)
          qo'shish uchun <code>Shape</code>ning o'zini o'zgartirish shart emas — shunchaki yangi
          bola klass qo'shiladi.</p>

          <h3>L — Liskov Substitution Principle (Liskov almashtirish tamoyili)</h3>
          <p>"Agar <code>Dog</code> — <code>Animal</code>ning bola klassi bo'lsa, dasturning
          istalgan joyida <code>Animal</code> o'rniga <code>Dog</code>ni qo'yish dasturni
          buzmasligi kerak." Bu tamoyil merosning <em>to'g'ri</em> ishlatilishini ta'minlaydi.
          Klassik xato misoli:</p>
          <pre><code>class Bird:
    method fly(): print("Uchяpti")

class Penguin extends Bird:
    method fly(): throw Error("Pingvinlar ucha olmaydi!")   // LSP buzilishi!</code></pre>
          <p>Bu yerda <code>Penguin</code> — <code>Bird</code>ning bola klassi, lekin uni
          <code>Bird</code> o'rniga ishlatish dasturni buzadi (kutilmagan xatolik beradi). Bu —
          noto'g'ri meros iyerarxiyasi qurilganining belgisi.</p>

          <h3>I — Interface Segregation Principle (Interfeysni ajratish tamoyili)</h3>
          <p>"Klasslar ular foydalanmaydigan metodlarga bog'liq bo'lishga majbur qilinmasligi
          kerak." Ya'ni bitta katta, "hammasi birga" interfeys yaratish o'rniga, bir nechta
          kichik, aniq interfeys yaratish yaxshiroq:</p>
          <pre><code>// Yomon: haddan tashqari katta interfeys
interface Animal:
    method fly()
    method swim()
    method walk()

// Yaxshi: kichik, aniq interfeyslar
interface Flyable: method fly()
interface Swimmable: method swim()
interface Walkable: method walk()

class Dog implements Walkable: ...      // faqat kerakli qobiliyatni oladi
class Duck implements Flyable, Swimmable, Walkable: ...</code></pre>

          <h3>D — Dependency Inversion Principle (Bog'liqlikni teskarilash tamoyili)</h3>
          <p>"Yuqori darajadagi modullar quyi darajadagi modullarga emas, balki abstraksiyalarga
          (interfeyslarga) bog'liq bo'lishi kerak." Masalan, agar <code>Zoo</code> klassi hayvonni
          to'g'ridan-to'g'ri <code>Dog</code> klassiga bog'liq qilib yozilsa, kelajakda
          <code>Cat</code> qo'shish uchun <code>Zoo</code>ni o'zgartirishga to'g'ri keladi. Buning
          o'rniga <code>Zoo</code> mavhum <code>Animal</code> (yoki interfeys) turiga bog'liq
          bo'lishi kerak:</p>
          <pre><code>// Yomon: to'g'ridan-to'g'ri bog'liqlik
class Zoo:
    dog: Dog
    method makeAllSounds(): this.dog.makeSound()

// Yaxshi: mavhum turga bog'liqlik
class Zoo:
    animals: list of Animal
    method makeAllSounds():
        for each a in animals: a.makeSound()</code></pre>

          <div class="callout">
            <strong>Xulosa:</strong> SOLID — bu qat'iy qonunlar emas, balki tajribali
            muhandislar to'plagan <em>dizayn ko'rsatmalari</em>. Ularni har doim, har qanday
            holatda mexanik tarzda qo'llash shart emas — lekin ular sizga "bu klass tuzilishi
            kelajakda muammo keltirib chiqarishi mumkinmi?" degan savolni berishga yordam beradi.
            Bu tamoyillar dasturiy injiniring va dizayn andozalari (design patterns) mavzularida
            yanada chuqur o'rganiladi.
          </div>
        `,
        en: `
          <p>Even knowing the pillars of OOP (encapsulation, inheritance, polymorphism,
          abstraction), it's still possible to design classes <em>poorly</em>. <strong>SOLID</strong>
          is an acronym for five principles, systematized by Robert C. Martin, that help you write
          flexible, understandable, and maintainable OOP code. In this lesson we'll cover each one
          briefly with an example — you'll study these more deeply in later Software Engineering
          topics.</p>

          <h3>S — Single Responsibility Principle</h3>
          <p>"Every class should have only one reason to change" — meaning a class should do
          exactly one clear job. For example, an <code>Animal</code> class should hold data about
          an animal, but it shouldn't also contain logic for saving to a database:</p>
          <pre><code>// Bad: one class does two jobs
class Animal:
    method describe(): ...
    method saveToDatabase(): ...     // this is a completely different responsibility!

// Good: responsibilities are separated
class Animal:
    method describe(): ...

class AnimalRepository:
    method save(animal): ...</code></pre>

          <h3>O — Open/Closed Principle</h3>
          <p>"Classes should be open for extension but closed for modification." That is, adding
          new behavior shouldn't require changing existing, working code — instead, you should
          extend it via inheritance or interfaces. Recall the <code>Shape</code> example from
          the previous lesson: to add a new shape (<code>Triangle</code>), you don't need to
          modify <code>Shape</code> itself — you just add a new child class.</p>

          <h3>L — Liskov Substitution Principle</h3>
          <p>"If <code>Dog</code> is a child class of <code>Animal</code>, substituting a
          <code>Dog</code> anywhere an <code>Animal</code> is expected should not break the
          program." This principle ensures inheritance is used <em>correctly</em>. A classic
          example of violating it:</p>
          <pre><code>class Bird:
    method fly(): print("Flying")

class Penguin extends Bird:
    method fly(): throw Error("Penguins can't fly!")   // LSP violation!</code></pre>
          <p>Here <code>Penguin</code> is a child of <code>Bird</code>, but using it in place of
          a <code>Bird</code> breaks the program (it throws an unexpected error). This signals a
          poorly designed inheritance hierarchy.</p>

          <h3>I — Interface Segregation Principle</h3>
          <p>"Classes shouldn't be forced to depend on methods they don't use." That is, instead
          of one huge, "does-everything" interface, it's better to create several small, focused
          interfaces:</p>
          <pre><code>// Bad: an overly large interface
interface Animal:
    method fly()
    method swim()
    method walk()

// Good: small, focused interfaces
interface Flyable: method fly()
interface Swimmable: method swim()
interface Walkable: method walk()

class Dog implements Walkable: ...      // only takes on the capability it needs
class Duck implements Flyable, Swimmable, Walkable: ...</code></pre>

          <h3>D — Dependency Inversion Principle</h3>
          <p>"High-level modules should depend on abstractions (interfaces), not on low-level
          modules." For example, if a <code>Zoo</code> class is written to depend directly on the
          concrete <code>Dog</code> class, adding <code>Cat</code> later would require modifying
          <code>Zoo</code>. Instead, <code>Zoo</code> should depend on the abstract
          <code>Animal</code> type (or interface):</p>
          <pre><code>// Bad: a direct, concrete dependency
class Zoo:
    dog: Dog
    method makeAllSounds(): this.dog.makeSound()

// Good: a dependency on an abstract type
class Zoo:
    animals: list of Animal
    method makeAllSounds():
        for each a in animals: a.makeSound()</code></pre>

          <div class="callout">
            <strong>Takeaway:</strong> SOLID isn't a set of strict laws but a collection of
            <em>design guidelines</em> gathered from experienced engineers. You don't need to
            apply them mechanically in every single situation — but they help you ask, "could
            this class's structure cause problems down the line?" You'll explore these principles
            in much greater depth in software engineering and design patterns topics.
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Single Responsibility Principle nimani bildiradi?", en: "What does the Single Responsibility Principle mean?" },
          options: [
            { uz: "Har bir klass faqat bitta aniq vazifa/mas'uliyatga ega bo'lishi kerak", en: "Every class should have only one clear job or responsibility" },
            { uz: "Dasturda faqat bitta klass bo'lishi kerak", en: "A program should have only one class" },
            { uz: "Har bir metod bitta parametr qabul qilishi kerak", en: "Every method must take exactly one parameter" },
            { uz: "Klasslar hech qachon meros olmasligi kerak", en: "Classes should never use inheritance" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Liskov almashtirish tamoyili (LSP) nimani ta'kidlaydi?", en: "What does the Liskov Substitution Principle (LSP) emphasize?" },
          options: [
            { uz: "Bola klass ota-klass o'rniga qo'yilganda dastur mantig'ini buzmasligi kerak", en: "A child class, when substituted for its parent, should not break the program's correctness" },
            { uz: "Har bir klass kamida bitta interfeysni amalga oshirishi shart", en: "Every class must implement at least one interface" },
            { uz: "Klasslar hech qanday metodga ega bo'lmasligi kerak", en: "Classes should have no methods at all" },
            { uz: "Faqat statik metodlar ishlatilishi kerak", en: "Only static methods should be used" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Open/Closed Principle qanday tamoyilni ifodalaydi?", en: "What principle does the Open/Closed Principle express?" },
          options: [
            { uz: "Klasslar kengaytirish uchun ochiq, lekin mavjud kodni o'zgartirish uchun yopiq bo'lishi kerak", en: "Classes should be open for extension but closed for modifying existing code" },
            { uz: "Barcha klasslar public bo'lishi kerak", en: "All classes must be public" },
            { uz: "Klasslarni hech qachon kengaytirib bo'lmaydi", en: "Classes can never be extended" },
            { uz: "Har bir klass faylni ochib-yopishi kerak", en: "Every class must open and close a file" },
          ],
          correct: 0,
        },
      ],
    },
  ],
});
