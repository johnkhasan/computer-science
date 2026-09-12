/* Module: Version Control (Git) / Versiyalarni boshqarish (Git) */
window.CS_MODULES = window.CS_MODULES || [];
window.CS_MODULES.push({
  id: "git",
  order: 10,
  icon: "🔧",
  title: { uz: "Versiyalarni boshqarish (Git)", en: "Version Control (Git)" },
  description: {
    uz: "Git nima, u qanday ishlaydi va jamoaviy dasturiy loyihalarda kod tarixini, branchlarni va GitHub orqali hamkorlikni qanday boshqarish mumkinligini o'rganing.",
    en: "Learn what Git is, how it works under the hood, and how to manage code history, branches, and collaboration through GitHub.",
  },
  lessons: [
    {
      id: "git-01-what-is-version-control",
      title: { uz: "Versiyalarni boshqarish nima va nega kerak", en: "What Is Version Control and Why It Matters" },
      content: {
        uz: `
          <p>Tasavvur qiling: siz kurs loyihasi ustida ishlayapsiz va faylni "loyiha_final.py",
          keyin "loyiha_final_v2.py", keyin "loyiha_final_HAQIQIY.py" deb saqlayverasiz. Bir necha
          kundan so'ng qaysi versiya eng so'nggisi ekanini, nima o'zgarganini va nega o'zgartirilganini
          eslay olmay qolasiz. Bu muammoni hal qilish uchun <strong>versiyalarni boshqarish tizimlari
          (Version Control Systems, VCS)</strong> yaratilgan — ular faylning har bir o'zgarishini
          vaqt bo'yicha kuzatib boradi, kim, qachon va nima uchun o'zgartirganini saqlaydi, va kerak
          bo'lsa istalgan eski holatga qaytarish imkonini beradi.</p>

          <h3>Git nima?</h3>
          <p><strong>Git</strong> — bu 2005-yilda Linux yadrosi yaratuvchisi <strong>Linus
          Torvalds</strong> tomonidan yaratilgan, hozirgi kunda eng ko'p ishlatiladigan
          <strong>taqsimlangan (distributed) versiyalarni boshqarish tizimi</strong>dir. "Taqsimlangan"
          degani — loyihaning to'liq tarixi (barcha commitlar, branchlar) nafaqat markaziy serverda,
          balki har bir dasturchining shaxsiy kompyuterida ham to'liq nusxada saqlanadi. Bu shuni
          anglatadiki, internet aloqasi bo'lmasa ham siz o'z kompyuteringizda ishlashni, commit
          qilishni va hatto tarixni ko'rishni davom ettira olasiz.</p>

          <div class="callout">
            <strong>Git va GitHub — bu bir xil narsa emas!</strong> Git — bu sizning kompyuteringizda
            ishlaydigan dastur (versiyalarni boshqarish vositasi). GitHub esa — Git repozitoriylarini
            internetda saqlash va jamoa bo'lib ishlash uchun mo'ljallangan xizmat (platforma). Git
            GitHub'siz ham ishlay oladi, lekin GitHub Git asosida qurilgan.</p>
          </div>

          <h3>Versiyalarni boshqarish nima uchun kerak?</h3>
          <ul>
            <li><strong>Tarixni saqlash</strong> — loyihaning har bir bosqichi saqlanadi, kerak bo'lsa
            istalgan eski holatga qaytish mumkin.</li>
            <li><strong>Eksperiment qilish imkoniyati</strong> — yangi g'oyani asosiy kodni buzish
            xavfisiz sinab ko'rish mumkin (buning uchun "branch" tushunchasi ishlatiladi, keyingi
            darslarda o'rganamiz).</li>
            <li><strong>Jamoaviy ishlash</strong> — bir nechta dasturchi bir vaqtning o'zida bitta
            loyiha ustida ishlashi, keyin ularning ishlarini birlashtirish (merge) mumkin.</li>
            <li><strong>Javobgarlik va shaffoflik</strong> — har bir o'zgarish "kim, qachon, nima
            uchun" degan izoh bilan saqlanadi — bu xatolarni topishni ancha osonlashtiradi.</li>
            <li><strong>Zaxira nusxa (backup)</strong> — kod bir nechta joyda (masalan, har bir
            dasturchining kompyuterida va serverda) saqlangani uchun bitta kompyuter buzilib qolsa
            ham loyiha yo'qolmaydi.</li>
          </ul>

          <h3>Git ishlash modeli: uch bosqich + remote</h3>
          <p>Gitni tushunish uchun eng muhim narsa — undagi to'rtta "joy"ni tushunishdir. Fayl
          Gitda quyidagi yo'lni bosib o'tadi:</p>
          <pre><code>Working Directory        Staging Area         Local Repository         Remote Repository
(ish katalogi)      -->  (staging/index)  -->  (.git papkasi)     -->   (masalan, GitHub)
   git add                  git commit               git push
   fayllarni tahrirlash     "nashrga tayyor"         doimiy tarix          boshqalar bilan
                            ro'yxati                 sifatida saqlash      almashish</code></pre>
          <ul>
            <li><strong>Working Directory (ish katalogi)</strong> — sizning kompyuteringizdagi
            oddiy fayllar, ularni istalgan matn muharririda tahrirlaysiz.</li>
            <li><strong>Staging Area (indeks)</strong> — "keyingi commitga qo'shmoqchi bo'lgan
            o'zgarishlar" ro'yxati. Bu Gitning o'ziga xos xususiyati: siz barcha o'zgargan
            fayllarni emas, faqat tanlab olganlarini commit qilishingiz mumkin.</li>
            <li><strong>Local Repository (mahalliy ombor)</strong> — <code>.git</code> papkasida
            saqlanadigan, barcha commitlar tarixi bo'lgan ma'lumotlar bazasi.</li>
            <li><strong>Remote Repository (masofaviy ombor)</strong> — GitHub, GitLab kabi
            serverlarda saqlanadigan nusxa, jamoa bilan almashish uchun ishlatiladi.</li>
          </ul>

          <h3>Git vs boshqa VCS turlari</h3>
          <p>Gitdan oldin ko'proq <strong>markazlashgan (centralized)</strong> tizimlar (masalan,
          SVN, CVS) ishlatilgan — ularda faqat bitta markaziy server to'liq tarixni saqlaydi, va
          har bir amal (hatto tarixni ko'rish ham) server bilan aloqa talab qiladi. Git esa
          taqsimlangan bo'lgani uchun tezroq, ishonchliroq va offlayn holatda ham ishlay oladi.
          Bugungi kunda deyarli barcha zamonaviy dasturiy loyihalar (ochiq manbali va korporativ)
          Gitdan foydalanadi.</p>

          <div class="callout">
            <strong>Analogiya:</strong> Git — bu "chekmasdan cheksiz Ctrl+Z" tizimi, lekin oddiy
            Ctrl+Z dan farqli o'laroq, u har bir "saqlangan nuqta"ni (commit) izoh bilan birga
            abadiy saqlaydi va sizga o'sha nuqtaga istalgan vaqt qaytish, uni boshqalar bilan
            solishtirish va parallel "tarmoqlar" (branch) yaratish imkonini beradi.</p>
          </div>
        `,
        en: `
          <p>Imagine working on a class project and saving files as "project_final.py", then
          "project_final_v2.py", then "project_final_ACTUAL.py". A few days later you can't
          remember which version is the latest, what changed, or why. This is exactly the problem
          <strong>version control systems (VCS)</strong> were built to solve — they track every
          change to your files over time, record who changed what and why, and let you jump back
          to any previous state whenever you need to.</p>

          <h3>What is Git?</h3>
          <p><strong>Git</strong> is a <strong>distributed version control system</strong> created
          in 2005 by <strong>Linus Torvalds</strong>, the creator of the Linux kernel, and it is by
          far the most widely used VCS today. "Distributed" means the entire project history
          (every commit, every branch) is stored not only on a central server but as a full copy
          on every developer's own machine. This means you can keep working, committing, and even
          browsing history without an internet connection.</p>

          <div class="callout">
            <strong>Git and GitHub are not the same thing!</strong> Git is the tool that runs on
            your computer and manages versions. GitHub is a service (platform) for hosting Git
            repositories online and collaborating with a team. Git works perfectly fine without
            GitHub, but GitHub itself is built on top of Git.</p>
          </div>

          <h3>Why do we need version control?</h3>
          <ul>
            <li><strong>Preserving history</strong> — every stage of a project is saved, and you
            can return to any previous state whenever needed.</li>
            <li><strong>Freedom to experiment</strong> — you can try a risky new idea without fear
            of breaking the main code (this uses the concept of a "branch," covered in later
            lessons).</li>
            <li><strong>Collaboration</strong> — multiple developers can work on the same project
            at the same time, and their work can later be combined (merged).</li>
            <li><strong>Accountability and transparency</strong> — every change is recorded with
            who, when, and why — which makes debugging much easier.</li>
            <li><strong>Backup</strong> — since the code exists in multiple places (each
            developer's machine plus the server), losing one computer doesn't lose the project.</li>
          </ul>

          <h3>Git's mental model: three stages plus a remote</h3>
          <p>The single most important thing to understand about Git is the "four places" a file
          passes through:</p>
          <pre><code>Working Directory        Staging Area         Local Repository         Remote Repository
(your files)        -->  (staging/index)  -->  (.git folder)      -->   (e.g., GitHub)
   git add                  git commit               git push
   edit files               "ready to be              store as permanent   share with
                             committed" list           history               others</code></pre>
          <ul>
            <li><strong>Working directory</strong> — the ordinary files on your computer that you
            edit in any text editor.</li>
            <li><strong>Staging area (index)</strong> — a list of changes you intend to include in
            the next commit. This is a distinctive Git feature: you don't have to commit every
            changed file at once, only the ones you choose.</li>
            <li><strong>Local repository</strong> — the database of all commits, stored inside the
            <code>.git</code> folder.</li>
            <li><strong>Remote repository</strong> — a copy hosted on a server like GitHub or
            GitLab, used to share work with a team.</li>
          </ul>

          <h3>Git versus other kinds of VCS</h3>
          <p>Before Git, most tools were <strong>centralized</strong> (e.g., SVN, CVS) — a single
          central server held the full history, and every operation (even viewing history) required
          talking to that server. Because Git is distributed, it's faster, more resilient, and
          works fully offline. Today nearly every modern software project, open-source or
          corporate, uses Git.</p>

          <div class="callout">
            <strong>Analogy:</strong> Git is like an "unlimited, permanent Ctrl+Z" system. Unlike a
            plain undo, though, every "save point" (commit) is kept forever along with a note
            explaining it, and you can jump back to it anytime, compare it to others, and create
            parallel "timelines" called branches.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Git va GitHub o'rtasidagi farq nimada?", en: "What is the difference between Git and GitHub?" },
          options: [
            { uz: "Ular bir xil narsa, faqat nomi boshqacha", en: "They are the same thing, just different names" },
            { uz: "Git — mahalliy versiya boshqaruv vositasi, GitHub — uni internetda joylashtirish va hamkorlik uchun xizmat", en: "Git is the local version control tool; GitHub is a hosting/collaboration service built on top of it" },
            { uz: "GitHub Git dan oldin yaratilgan", en: "GitHub was created before Git" },
            { uz: "Git faqat GitHub bilan ishlatilishi mumkin", en: "Git can only be used together with GitHub" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Gitning \"taqsimlangan (distributed)\" bo'lishi nimani anglatadi?", en: "What does it mean that Git is \"distributed\"?" },
          options: [
            { uz: "Kod bir nechta dasturlash tillarida yozilgan", en: "The code is written in multiple programming languages" },
            { uz: "Loyihaning to'liq tarixi har bir dasturchining kompyuterida ham saqlanadi, faqat markaziy serverda emas", en: "The full project history exists on every developer's machine, not only on a central server" },
            { uz: "Loyiha bir nechta serverga bo'lib joylashtirilgan", en: "The project is split across multiple servers" },
            { uz: "Faqat internet orqali ishlash mumkin", en: "It can only be used over the internet" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Staging area (indeks) nima uchun kerak?", en: "What is the staging area (index) for?" },
          options: [
            { uz: "Fayllarni butunlay o'chirish uchun", en: "To permanently delete files" },
            { uz: "Keyingi commitga qaysi o'zgarishlar kiritilishini tanlab belgilash uchun", en: "To select which changes will be included in the next commit" },
            { uz: "Remote serverga ulanish uchun", en: "To connect to the remote server" },
            { uz: "Branchlarni birlashtirish uchun", en: "To merge branches" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "git-02-core-commands",
      title: { uz: "Git asosiy buyruqlari: init, add, commit", en: "Core Git Commands: init, add, commit" },
      content: {
        uz: `
          <p>Endi Gitning eng asosiy uchta buyrug'ini amaliy misollar bilan ko'rib chiqamiz:
          <code>git init</code>, <code>git add</code> va <code>git commit</code>. Bu uchtasi
          Gitning "yurak" qismi — deyarli har bir Git ish jarayoni shu uchta amaldan boshlanadi.</p>

          <h3>Repozitoriyani boshlash: git init</h3>
          <p>Yangi loyihani Git bilan kuzatishni boshlash uchun loyiha papkasida quyidagi buyruq
          ishlatiladi:</p>
          <pre><code>cd mening-loyiham
git init</code></pre>
          <p>Bu buyruq joriy papka ichida yashirin <code>.git</code> nomli papka yaratadi — aynan
          shu yerda butun loyiha tarixi, barcha commitlar va konfiguratsiya saqlanadi. Agar bu
          papkani o'chirsangiz, butun Git tarixi yo'qoladi (lekin fayllarning o'zi joyida qoladi).</p>

          <h3>Holatni tekshirish: git status</h3>
          <p>Bu — eng ko'p ishlatiladigan buyruq bo'lishi mumkin. U hozirgi holatni ko'rsatadi:
          qaysi fayllar o'zgargan, qaysilari staging areada, qaysilari hali kuzatilmayapti (untracked).</p>
          <pre><code>git status

# Natija taxminan shunday ko'rinadi:
# On branch main
# Untracked files:
#   (use "git add <file>..." to include in what will be committed)
#         app.py
#         README.md</code></pre>

          <h3>O'zgarishlarni staging areaga qo'shish: git add</h3>
          <p>Fayl o'zgarganidan keyin, uni commit qilishdan oldin, avval staging areaga
          "qo'shish" kerak:</p>
          <pre><code># Bitta faylni qo'shish
git add app.py

# Bir nechta faylni birdaniga qo'shish
git add app.py README.md

# Joriy papkadagi BARCHA o'zgargan fayllarni qo'shish
git add .</code></pre>
          <div class="callout">
            <strong>Nega staging area kerak?</strong> Faraz qiling, bir vaqtning o'zida ikkita
            mustaqil narsa ustida ishlayapsiz: bag fix va yangi funksiya. Staging area sizga
            faqat bag fixga tegishli fayllarni tanlab commit qilish, yangi funksiya fayllarini
            esa keyingi commitga qoldirish imkonini beradi. Bu commitlarni mantiqiy va toza
            saqlashga yordam beradi.</p>
          </div>

          <h3>O'zgarishlarni saqlash: git commit</h3>
          <p>Staging areadagi o'zgarishlarni doimiy tarixga yozish uchun commit qilinadi — har bir
          commit izoh (commit message) bilan birga keladi:</p>
          <pre><code>git commit -m "Foydalanuvchi login funksiyasini qo'shish"</code></pre>
          <p>Har bir commit o'ziga xos, noyob identifikator (SHA-1 hash, masalan
          <code>a3f5e21...</code>) oladi, muallif ismi, sana va commit izohi bilan birga saqlanadi.
          Commit — bu aslida butun loyihaning ma'lum bir paytdagi "suratga olingan holati"
          (snapshot).</p>

          <h3>Tarixni ko'rish: git log</h3>
          <pre><code>git log

# Qisqaroq, bitta qatorli formatda:
git log --oneline

# Natija:
# a3f5e21 Foydalanuvchi login funksiyasini qo'shish
# 8b2c9d4 Boshlang'ich loyiha strukturasini yaratish</code></pre>

          <h3>.gitignore fayli</h3>
          <p>Ba'zi fayllarni (masalan, maxfiy kalitlar, vaqtinchalik fayllar, katta binar
          fayllar, <code>node_modules</code> papkasi) Git kuzatuvidan chetlab o'tish kerak bo'ladi.
          Buning uchun loyiha ildizida <code>.gitignore</code> nomli fayl yaratiladi:</p>
          <pre><code># .gitignore fayli mazmuni
__pycache__/
*.log
.env
node_modules/</code></pre>
          <p>Bu faylda ko'rsatilgan naqshlarga mos keluvchi fayllar <code>git status</code> va
          <code>git add .</code> buyruqlarida e'tiborga olinmaydi.</p>

          <h3>To'liq oddiy ish jarayoni misoli</h3>
          <pre><code>git init
echo "print('Salom, dunyo!')" > app.py
git add app.py
git commit -m "Birinchi commit: salom dunyo dasturi"
git status
git log --oneline</code></pre>
        `,
        en: `
          <p>Let's walk through Git's three most fundamental commands with practical examples:
          <code>git init</code>, <code>git add</code>, and <code>git commit</code>. These three
          form the "heart" of Git — almost every Git workflow starts with them.</p>

          <h3>Starting a repository: git init</h3>
          <p>To start tracking a new project with Git, run this inside the project folder:</p>
          <pre><code>cd my-project
git init</code></pre>
          <p>This creates a hidden folder named <code>.git</code> inside the current directory —
          this is where the entire project history, all commits, and configuration live. Deleting
          this folder erases all Git history (though your actual files remain untouched).</p>

          <h3>Checking status: git status</h3>
          <p>This might be the most frequently used Git command. It shows the current state: which
          files changed, which are staged, and which are not yet tracked at all.</p>
          <pre><code>git status

# Output looks roughly like:
# On branch main
# Untracked files:
#   (use "git add <file>..." to include in what will be committed)
#         app.py
#         README.md</code></pre>

          <h3>Staging changes: git add</h3>
          <p>After a file changes, before it can be committed, it must first be "added" to the
          staging area:</p>
          <pre><code># Add a single file
git add app.py

# Add several files at once
git add app.py README.md

# Add ALL changed files in the current directory
git add .</code></pre>
          <div class="callout">
            <strong>Why does a staging area exist?</strong> Suppose you're working on two
            unrelated things at once: a bug fix and a new feature. The staging area lets you
            selectively commit only the files related to the bug fix, leaving the new feature's
            files for a later commit. This keeps commits logical and clean.</p>
          </div>

          <h3>Saving changes: git commit</h3>
          <p>To write staged changes permanently into history, you commit them — every commit
          comes with a message describing it:</p>
          <pre><code>git commit -m "Add user login feature"</code></pre>
          <p>Each commit gets a unique identifier (a SHA-1 hash, e.g. <code>a3f5e21...</code>) and
          is stored along with the author's name, a timestamp, and the commit message. A commit is
          essentially a "snapshot" of the entire project at a particular moment.</p>

          <h3>Viewing history: git log</h3>
          <pre><code>git log

# A shorter, one-line-per-commit format:
git log --oneline

# Output:
# a3f5e21 Add user login feature
# 8b2c9d4 Set up initial project structure</code></pre>

          <h3>The .gitignore file</h3>
          <p>Some files (secret keys, temporary files, large binaries, a <code>node_modules</code>
          folder) should never be tracked by Git. For this you create a file named
          <code>.gitignore</code> at the project root:</p>
          <pre><code># .gitignore contents
__pycache__/
*.log
.env
node_modules/</code></pre>
          <p>Files matching the patterns listed here are ignored by <code>git status</code> and
          <code>git add .</code>.</p>

          <h3>A complete minimal workflow example</h3>
          <pre><code>git init
echo "print('Hello, world!')" > app.py
git add app.py
git commit -m "First commit: hello world program"
git status
git log --oneline</code></pre>
        `,
      },
      quiz: [
        {
          q: { uz: "git init buyrug'i nima qiladi?", en: "What does the git init command do?" },
          options: [
            { uz: "Loyihani GitHub'ga yuklaydi", en: "It uploads the project to GitHub" },
            { uz: "Joriy papkada .git papkasini yaratib, Git kuzatuvini boshlaydi", en: "It creates a .git folder in the current directory and starts Git tracking" },
            { uz: "Barcha fayllarni commit qiladi", en: "It commits all files" },
            { uz: "Yangi branch yaratadi", en: "It creates a new branch" },
          ],
          correct: 1,
        },
        {
          q: { uz: "git add buyrug'ining vazifasi nima?", en: "What is the purpose of the git add command?" },
          options: [
            { uz: "Faylni butunlay o'chiradi", en: "It permanently deletes the file" },
            { uz: "O'zgarishlarni staging areaga qo'shib, commitga tayyorlaydi", en: "It stages changes, preparing them for a commit" },
            { uz: "Remote repozitoriyga ulanadi", en: "It connects to the remote repository" },
            { uz: "Commit tarixini ko'rsatadi", en: "It shows commit history" },
          ],
          correct: 1,
        },
        {
          q: { uz: ".gitignore faylining vazifasi nima?", en: "What is the .gitignore file used for?" },
          options: [
            { uz: "Commit izohlarini saqlash uchun", en: "To store commit messages" },
            { uz: "Belgilangan naqshlarga mos fayllarni Git kuzatuvidan chetlab o'tish uchun", en: "To exclude files matching listed patterns from Git tracking" },
            { uz: "Branchlar ro'yxatini ko'rsatish uchun", en: "To list branches" },
            { uz: "Remote serverni ko'rsatish uchun", en: "To specify the remote server" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "git-03-branches-and-merging",
      title: { uz: "Branchlar va merge", en: "Branches and Merging" },
      content: {
        uz: `
          <p>Loyiha kattalashgan sari, bir nechta g'oyani parallel ravishda, bir-biriga xalaqit
          bermay sinab ko'rish zarurati tug'iladi. Bu yerda Gitning eng kuchli vositalaridan biri —
          <strong>branch (tarmoq)</strong> tushunchasi yordamga keladi.</p>

          <h3>Branch nima?</h3>
          <p>Branch — bu commitlar tarixining mustaqil "chizig'i". Har bir Git repozitoriyasi
          odatda <code>main</code> (ba'zan <code>master</code>) nomli asosiy branch bilan
          boshlanadi. Yangi branch yaratganingizda, siz o'sha nuqtadan boshlab mustaqil ravishda
          o'zgarishlar kiritishingiz mumkin — bu o'zgarishlar asosiy branchga ta'sir qilmaydi, toki
          siz ularni ataylab birlashtirmaguningizcha (merge).</p>
          <pre><code>          C1---C2---C3  (main)
                      \\
                       C4---C5  (feature/login)</code></pre>
          <p>Bu yerda <code>C3</code> nuqtasidan <code>feature/login</code> nomli yangi branch
          ajralib chiqqan, va unda alohida <code>C4</code>, <code>C5</code> commitlari qilingan —
          main branch esa hali ham faqat <code>C1-C2-C3</code> holatida qoladi.</p>

          <h3>HEAD nima?</h3>
          <p><strong>HEAD</strong> — bu "siz hozir qaysi branch/commitdasiz" degan ko'rsatkich.
          Odatda HEAD joriy branchning eng oxirgi commitiga ishora qiladi. Branch almashtirganda
          (<code>git checkout</code> yoki <code>git switch</code>), HEAD ham o'sha branchga
          o'tkaziladi va working directory shu branchning holatiga mos ravishda yangilanadi.</p>

          <h3>Branch yaratish va almashish</h3>
          <pre><code># Yangi branch yaratish
git branch feature/login

# Yaratilgan branchga o'tish
git checkout feature/login

# Yoki ikkalasini bitta buyruqda: yarat va o'tish
git checkout -b feature/login

# Zamonaviyroq usul (Git 2.23+):
git switch -c feature/login

# Barcha branchlar ro'yxatini ko'rish
git branch</code></pre>

          <h3>Merge: branchlarni birlashtirish</h3>
          <p>Ishni tugatgach, feature branchdagi o'zgarishlarni asosiy branchga qo'shish uchun
          <code>merge</code> ishlatiladi:</p>
          <pre><code>git checkout main
git merge feature/login</code></pre>

          <h3>Fast-forward merge vs uch tomonlama (three-way) merge</h3>
          <p>Git ikki xil turdagi merge qiladi:</p>
          <ul>
            <li><strong>Fast-forward merge</strong> — agar main branch feature branch
            ajralganidan beri o'zgarmagan bo'lsa, Git shunchaki main ko'rsatkichini feature
            branchning oxirgi commitiga "siljitib qo'yadi". Yangi merge commit yaratilmaydi,
            tarix chiziqli qoladi.</li>
            <li><strong>Uch tomonlama (three-way) merge</strong> — agar main branch feature
            ajralganidan beri o'zgargan bo'lsa (ya'ni ikkala branch ham parallel rivojlangan
            bo'lsa), Git uchta commitni solishtiradi: ikkala branchning oxirgi commiti va
            ularning umumiy "ota-bobo" commiti. Natijada maxsus <strong>merge commit</strong>
            yaratiladi — bu commitning ikkita ota-commiti bo'ladi.</li>
          </ul>
          <pre><code>Fast-forward:                     Three-way merge:
main:  C1---C2                    main:  C1---C2--------C5 (merge commit)
              \\                                \\      /
feature:       C3---C4            feature:       C3---C4

(main C3, C4 gacha shunchaki       (main ham o'z holicha rivojlangan,
"siljiydi")                        shuning uchun alohida merge commit kerak)</code></pre>

          <h3>Nega branch va merge muhim?</h3>
          <ul>
            <li>Har bir yangi funksiya yoki bug fix uchun alohida branch ochish orqali asosiy
            kod (main) doimo barqaror va ishlaydigan holatda saqlanadi.</li>
            <li>Bir nechta dasturchi bir vaqtning o'zida turli branchlarda ishlashi, bir-biriga
            xalaqit bermasligi mumkin.</li>
            <li>Agar eksperiment muvaffaqiyatsiz chiqsa, oddiygina o'sha branchni o'chirib
            tashlash mumkin — main branchga hech qanday zarar yetmaydi.</li>
          </ul>

          <div class="callout">
            <strong>Analogiya:</strong> Branch — bu kitobning muqobil syujeti (parallel timeline)
            kabi. Siz asosiy hikoyani (main) davom ettirmasdan turib, alohida bo'limda ("nima
            bo'lardi agar...") voqealarni yozasiz. Agar bu bo'lim yaxshi chiqsa, uni asosiy
            hikoyaga (merge orqali) qo'shib qo'yasiz; yoqmasa — shunchaki tashlab yuborasiz.</p>
          </div>
        `,
        en: `
          <p>As a project grows, you often need to try out several ideas in parallel without them
          interfering with each other. This is where one of Git's most powerful tools comes in:
          the <strong>branch</strong>.</p>

          <h3>What is a branch?</h3>
          <p>A branch is an independent "line" of commit history. Every Git repository usually
          starts with a main branch called <code>main</code> (sometimes <code>master</code>). When
          you create a new branch, you can make changes independently starting from that point —
          those changes don't affect the main branch until you deliberately combine them (merge).</p>
          <pre><code>          C1---C2---C3  (main)
                      \\
                       C4---C5  (feature/login)</code></pre>
          <p>Here, a new branch called <code>feature/login</code> split off at <code>C3</code>, and
          separate commits <code>C4</code>, <code>C5</code> were made on it — the main branch still
          sits at just <code>C1-C2-C3</code>.</p>

          <h3>What is HEAD?</h3>
          <p><strong>HEAD</strong> is a pointer to "which branch/commit you are currently on." It
          usually points to the latest commit of the current branch. When you switch branches
          (<code>git checkout</code> or <code>git switch</code>), HEAD moves to that branch and your
          working directory is updated to match its state.</p>

          <h3>Creating and switching branches</h3>
          <pre><code># Create a new branch
git branch feature/login

# Switch to it
git checkout feature/login

# Or do both in one command: create and switch
git checkout -b feature/login

# The newer way (Git 2.23+):
git switch -c feature/login

# List all branches
git branch</code></pre>

          <h3>Merge: combining branches</h3>
          <p>Once work is done, use <code>merge</code> to bring the feature branch's changes into
          the main branch:</p>
          <pre><code>git checkout main
git merge feature/login</code></pre>

          <h3>Fast-forward merge vs three-way merge</h3>
          <p>Git performs two different kinds of merges:</p>
          <ul>
            <li><strong>Fast-forward merge</strong> — if main hasn't changed since the feature
            branch split off, Git simply moves the main pointer forward to the feature branch's
            latest commit. No new merge commit is created, and history stays linear.</li>
            <li><strong>Three-way merge</strong> — if main has changed since the split (i.e., both
            branches evolved in parallel), Git compares three commits: the latest commit of each
            branch and their common ancestor commit. The result is a special <strong>merge
            commit</strong> — a commit that has two parent commits.</li>
          </ul>
          <pre><code>Fast-forward:                     Three-way merge:
main:  C1---C2                    main:  C1---C2--------C5 (merge commit)
              \\                                \\      /
feature:       C3---C4            feature:       C3---C4

(main just "moves forward"         (main also moved forward on its own,
to C3, C4)                          so a separate merge commit is needed)</code></pre>

          <h3>Why do branches and merges matter?</h3>
          <ul>
            <li>Opening a separate branch for each feature or bug fix keeps the main branch stable
            and always in a working state.</li>
            <li>Multiple developers can work on different branches at the same time without
            stepping on each other's toes.</li>
            <li>If an experiment fails, you can simply delete that branch — main is never harmed.</li>
          </ul>

          <div class="callout">
            <strong>Analogy:</strong> A branch is like an alternate storyline in a book. You keep
            writing a "what if..." section separately, without touching the main story (main). If
            that section turns out great, you fold it back into the main story (via a merge); if
            not, you simply discard it.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "HEAD nimani anglatadi?", en: "What does HEAD refer to?" },
          options: [
            { uz: "Repozitoriyaning eng birinchi commiti", en: "The very first commit of the repository" },
            { uz: "Siz hozir turgan branch/commitga ishora qiluvchi ko'rsatkich", en: "A pointer indicating which branch/commit you are currently on" },
            { uz: "Remote serverning manzili", en: "The address of the remote server" },
            { uz: ".gitignore faylining nomi", en: "The name of the .gitignore file" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Fast-forward merge qachon sodir bo'ladi?", en: "When does a fast-forward merge happen?" },
          options: [
            { uz: "Main branch feature branch ajralganidan beri o'zgarmagan bo'lsa", en: "When main has not changed since the feature branch split off" },
            { uz: "Ikkala branch ham parallel ravishda o'zgargan bo'lsa", en: "When both branches changed in parallel" },
            { uz: "Har doim, istisnosiz", en: "Always, without exception" },
            { uz: "Faqat GitHub'da ishlatilganda", en: "Only when using GitHub" },
          ],
          correct: 0,
        },
        {
          q: { uz: "Uch tomonlama (three-way) merge natijasida nima yuziga chiqadi?", en: "What results from a three-way merge?" },
          options: [
            { uz: "Ikkita ota-commiti bo'lgan alohida merge commit", en: "A separate merge commit that has two parent commits" },
            { uz: "Branch avtomatik o'chib ketadi", en: "The branch is automatically deleted" },
            { uz: "Hech qanday yangi commit yaratilmaydi", en: "No new commit is created" },
            { uz: "Faqat main branch o'chiriladi", en: "Only the main branch is deleted" },
          ],
          correct: 0,
        },
      ],
    },

    {
      id: "git-04-github-remote-push-pull-pr",
      title: { uz: "GitHub bilan ishlash: remote, push, pull, Pull Request", en: "Working with GitHub: remote, push, pull, Pull Requests" },
      content: {
        uz: `
          <p>Hozirgacha biz faqat mahalliy (local) repozitoriya bilan ishladik. Endi bu tarixni
          internetdagi serverga — <strong>remote repozitoriya</strong>ga — qanday ulash va u
          orqali jamoa bilan qanday ishlashni ko'ramiz. Bu darsda <strong>GitHub</strong>ni misol
          sifatida olamiz, lekin xuddi shu tamoyillar GitLab, Bitbucket kabi platformalarga ham
          tegishli.</p>

          <h3>Remote nima?</h3>
          <p><strong>Remote</strong> — bu sizning mahalliy repozitoriyangiz bilan bog'langan,
          odatda internetda joylashgan repozitoriya nusxasiga beriladigan nom (taxallus). Standart
          nomi — <code>origin</code>. Bitta repozitoriyada bir nechta remote bo'lishi ham mumkin
          (masalan, o'zingizning fork'ingiz va asl loyiha).</p>
          <pre><code># Remote qo'shish
git remote add origin https://github.com/foydalanuvchi/loyiha.git

# Qo'shilgan remote'larni ko'rish
git remote -v

# Natija:
# origin  https://github.com/foydalanuvchi/loyiha.git (fetch)
# origin  https://github.com/foydalanuvchi/loyiha.git (push)</code></pre>

          <h3>Push: mahalliy commitlarni serverga yuborish</h3>
          <pre><code># Birinchi marta push qilishda branchni "kuzatuvga" ulash
git push -u origin main

# Keyingi safarlarda shunchaki
git push</code></pre>
          <p><code>-u</code> (<code>--set-upstream</code>) bayrog'i mahalliy <code>main</code>
          branchni remote'dagi <code>origin/main</code> bilan bog'laydi — shundan keyin oddiy
          <code>git push</code> va <code>git pull</code> buyruqlarini branch nomisiz ham ishlatish
          mumkin bo'ladi.</p>

          <h3>Pull: serverdagi o'zgarishlarni olib kelish</h3>
          <p>Boshqa dasturchilar remote repozitoriyaga o'z o'zgarishlarini push qilgan bo'lsa, siz
          ularni o'zingizning mahalliy repozitoriyangizga olib kelishingiz kerak:</p>
          <pre><code>git pull</code></pre>
          <p><code>git pull</code> aslida ikkita amalni ketma-ket bajaradi: <code>git fetch</code>
          (remote'dagi yangi commitlarni yuklab olish, lekin ularni joriy branchga birlashtirmaslik)
          va <code>git merge</code> (yuklab olingan o'zgarishlarni joriy branchga birlashtirish).</p>

          <h3>Clone: mavjud repozitoriyani ko'chirib olish</h3>
          <p>Agar loyiha allaqachon GitHub'da mavjud bo'lsa va siz uni birinchi marta o'z
          kompyuteringizga olmoqchi bo'lsangiz:</p>
          <pre><code>git clone https://github.com/foydalanuvchi/loyiha.git</code></pre>
          <p>Bu buyruq butun tarix bilan birga repozitoriyaning to'liq nusxasini yaratadi va
          <code>origin</code> remote'ini avtomatik sozlaydi.</p>

          <h3>Fork va Pull Request (PR) ish jarayoni</h3>
          <p>Ochiq manbali (open-source) loyihalarga hissa qo'shishning odatiy usuli quyidagicha:</p>
          <ol>
            <li><strong>Fork</strong> — asl repozitoriyaning o'z GitHub akkauntingizdagi to'liq
            nusxasini yaratasiz (bu tugma orqali, bitta bosishda amalga oshadi).</li>
            <li><strong>Clone</strong> — o'zingizning fork'ingizni mahalliy kompyuteringizga
            ko'chirib olasiz.</li>
            <li><strong>Branch yaratish</strong> — o'zgartirish uchun alohida branch ochasiz
            (masalan, <code>fix/typo-in-readme</code>).</li>
            <li><strong>O'zgartirish va commit qilish</strong> — kerakli o'zgarishlarni kiritib,
            commit qilasiz.</li>
            <li><strong>Push</strong> — o'zgarishlarni o'zingizning fork'ingizga push qilasiz.</li>
            <li><strong>Pull Request (PR) ochish</strong> — GitHub'da "sizning fork'ingizdagi
            branchni asl loyihaning main branchiga birlashtirishni so'rayman" degan taklif
            yuborasiz. PR — bu shunchaki taklif; loyiha egasi uni ko'rib chiqadi, izoh qoldiradi,
            o'zgartirish so'raydi va oxir-oqibat "merge" tugmasini bosib qabul qiladi (yoki rad etadi).</li>
          </ol>

          <div class="callout">
            <strong>Muhim farq:</strong> Agar loyihaga to'g'ridan-to'g'ri yozish huquqingiz bo'lsa
            (masalan, o'z jamoangiznikida), fork qilish shart emas — shunchaki repozitoriyani clone
            qilib, yangi branch ochib, to'g'ridan-to'g'ri o'sha repozitoriyaga push qilib, PR
            ochaverasiz. Fork faqat sizda yozish huquqi bo'lmagan repozitoriylarga hissa qo'shish
            uchun kerak.</p>
          </div>

          <h3>Nega to'g'ridan-to'g'ri main'ga push qilinmaydi?</h3>
          <p>Ko'pchilik jamoalar main branchni to'g'ridan-to'g'ri o'zgartirishni taqiqlaydi
          (bu "branch protection" deb ataladi) — barcha o'zgarishlar PR orqali, kamida bitta
          hamkasbning ko'rib chiqishi (code review) bilan kirishi shart qilinadi. Bu kod sifatini
          nazorat qilish va xatolarni erta aniqlashning eng samarali usullaridan biridir.</p>
        `,
        en: `
          <p>So far we've only worked with a local repository. Now let's see how to connect that
          history to a server on the internet — a <strong>remote repository</strong> — and
          collaborate with a team through it. We'll use <strong>GitHub</strong> as our example, but
          the same principles apply to platforms like GitLab and Bitbucket.</p>

          <h3>What is a remote?</h3>
          <p>A <strong>remote</strong> is a nickname your local repository uses for a copy of the
          repository usually hosted online. The default name is <code>origin</code>. A single
          repository can have several remotes (e.g., your own fork and the original project).</p>
          <pre><code># Add a remote
git remote add origin https://github.com/username/project.git

# List configured remotes
git remote -v

# Output:
# origin  https://github.com/username/project.git (fetch)
# origin  https://github.com/username/project.git (push)</code></pre>

          <h3>Push: sending local commits to the server</h3>
          <pre><code># First push: also set up tracking for the branch
git push -u origin main

# Subsequent pushes:
git push</code></pre>
          <p>The <code>-u</code> (<code>--set-upstream</code>) flag links your local <code>main</code>
          branch to <code>origin/main</code> on the remote — afterward, plain <code>git push</code>
          and <code>git pull</code> work without needing to specify the branch name.</p>

          <h3>Pull: bringing changes down from the server</h3>
          <p>If other developers have pushed changes to the remote, you need to bring them into
          your local repository:</p>
          <pre><code>git pull</code></pre>
          <p><code>git pull</code> is actually two operations in sequence: <code>git fetch</code>
          (download new commits from the remote without merging them into your current branch) and
          <code>git merge</code> (merge the downloaded changes into your current branch).</p>

          <h3>Clone: copying an existing repository</h3>
          <p>If a project already exists on GitHub and you want to get it onto your computer for
          the first time:</p>
          <pre><code>git clone https://github.com/username/project.git</code></pre>
          <p>This creates a full copy of the repository, including its entire history, and
          automatically configures the <code>origin</code> remote.</p>

          <h3>The fork-and-Pull-Request workflow</h3>
          <p>The standard way to contribute to open-source projects looks like this:</p>
          <ol>
            <li><strong>Fork</strong> — you create a full copy of the original repository under
            your own GitHub account (a single button click).</li>
            <li><strong>Clone</strong> — you download your fork to your local machine.</li>
            <li><strong>Create a branch</strong> — you open a separate branch for your change
            (e.g., <code>fix/typo-in-readme</code>).</li>
            <li><strong>Edit and commit</strong> — you make the change and commit it.</li>
            <li><strong>Push</strong> — you push your changes to your fork.</li>
            <li><strong>Open a Pull Request (PR)</strong> — on GitHub, you propose "please merge
            this branch from my fork into the original project's main branch." A PR is just a
            proposal; the project's maintainer reviews it, leaves comments, requests changes, and
            eventually accepts it by clicking "merge" (or rejects it).</li>
          </ol>

          <div class="callout">
            <strong>Important distinction:</strong> If you already have direct write access to a
            project (e.g., your own team's repository), forking isn't necessary — you just clone
            the repository, create a branch, push directly to that same repository, and open a PR.
            Forking is only needed for contributing to repositories you don't have write access to.</p>
          </div>

          <h3>Why not push directly to main?</h3>
          <p>Many teams disallow direct changes to the main branch (called "branch protection") —
          every change must come in through a PR, with at least one teammate's code review
          required. This is one of the most effective ways to maintain code quality and catch
          mistakes early.</p>
        `,
      },
      quiz: [
        {
          q: { uz: "git push -u origin main buyrug'idagi -u bayrog'i nima qiladi?", en: "What does the -u flag do in git push -u origin main?" },
          options: [
            { uz: "Faylni o'chiradi", en: "It deletes a file" },
            { uz: "Mahalliy branchni remote branch bilan bog'lab, keyingi push/pull larni soddalashtiradi", en: "It links the local branch to the remote branch, simplifying future push/pull commands" },
            { uz: "Yangi repozitoriya yaratadi", en: "It creates a new repository" },
            { uz: "Commit tarixini o'chiradi", en: "It clears commit history" },
          ],
          correct: 1,
        },
        {
          q: { uz: "git pull aslida qanday ikkita amalni bajaradi?", en: "Which two operations does git pull actually perform?" },
          options: [
            { uz: "git add va git commit", en: "git add and git commit" },
            { uz: "git fetch va git merge", en: "git fetch and git merge" },
            { uz: "git clone va git push", en: "git clone and git push" },
            { uz: "git init va git status", en: "git init and git status" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Fork qilish odatda qachon kerak bo'ladi?", en: "When is forking a repository typically necessary?" },
          options: [
            { uz: "Sizda repozitoriyaga to'g'ridan-to'g'ri yozish huquqi bo'lmaganda", en: "When you don't have direct write access to the repository" },
            { uz: "Har safar commit qilishdan oldin", en: "Every time before making a commit" },
            { uz: "Faqat mahalliy branch yaratishda", en: "Only when creating a local branch" },
            { uz: "Repozitoriyani o'chirish uchun", en: "To delete a repository" },
          ],
          correct: 0,
        },
      ],
    },

    {
      id: "git-05-resolving-merge-conflicts",
      title: { uz: "Konfliktlarni hal qilish", en: "Resolving Merge Conflicts" },
      content: {
        uz: `
          <p>Git juda aqlli tizim bo'lsa-da, u ba'zan ikkita o'zgarishni avtomatik birlashtira
          olmay qoladi. Bu holat <strong>merge konflikt (merge conflict)</strong> deb ataladi va
          har bir Git foydalanuvchisi ertami-kechmi bunga duch keladi. Yaxshi xabar shuki, konflikt
          hal qilish — qo'rqinchli emas, faqat aniq tushunishni talab qiladigan jarayon.</p>

          <h3>Konflikt qachon yuzaga keladi?</h3>
          <p>Konflikt odatda quyidagi holatda paydo bo'ladi: ikkita branch (masalan,
          <code>main</code> va <code>feature/login</code>) <strong>bir xil faylning bir xil
          qatorini</strong> boshqa-boshqacha o'zgartirgan bo'lsa, va siz ularni merge qilishga
          harakat qilsangiz, Git qaysi versiyani saqlashni "bilmaydi" — shuning uchun sizdan
          qaror qilishni so'raydi.</p>
          <pre><code>git checkout main
git merge feature/login

# Natija:
# Auto-merging index.html
# CONFLICT (content): Merge conflict in index.html
# Automatic merge failed; fix conflicts and then commit the result.</code></pre>

          <h3>Konflikt belgilarini o'qish</h3>
          <p>Git konfliktli faylni ochganingizda, u ichida maxsus belgilar bilan ajratilgan
          bo'ladi:</p>
          <pre><code><<<<<<< HEAD
<h1>Xush kelibsiz, mehmon!</h1>
=======
<h1>Xush kelibsiz, aziz foydalanuvchi!</h1>
>>>>>>> feature/login</code></pre>
          <ul>
            <li><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> dan <code>=======</code> gacha —
            bu joriy branchdagi (odatda <code>main</code>, siz turgan branch) versiya.</li>
            <li><code>=======</code> dan <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature/login</code>
            gacha — bu birlashtirilayotgan branchdagi versiya.</li>
          </ul>

          <h3>Konfliktni qanday hal qilish kerak?</h3>
          <p>Konfliktni hal qilish uchun quyidagi qadamlarni bajaring:</p>
          <ol>
            <li>Konfliktli faylni matn muharririda oching.</li>
            <li>Ikkala versiyani diqqat bilan o'qing va qaysi natija to'g'ri ekanini hal qiling
            — bitta versiyani saqlashingiz, ikkalasini birlashtirishingiz yoki mutlaqo yangi
            variant yozishingiz mumkin.</li>
            <li><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>, <code>=======</code> va
            <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code> belgilarining barchasini fayldan
            <strong>butunlay o'chiring</strong> — bu belgilar Gitning yordamchi izohlari, xolos,
            ular faylda qolib ketmasligi kerak.</li>
            <li>Faylni saqlab, uni staging areaga qo'shing: <code>git add index.html</code>.</li>
            <li>Merge'ni yakunlash uchun commit qiling: <code>git commit</code> (Git odatda
            avtomatik izoh taklif qiladi, uni o'zgartirmasdan qabul qilsangiz ham bo'ladi).</li>
          </ol>
          <pre><code># Konfliktni "Xush kelibsiz, aziz foydalanuvchi!" versiyasini
# tanlab hal qilgandan keyin:

git add index.html
git commit -m "Merge feature/login: konfliktni hal qilish"</code></pre>

          <h3>Konfliktlardan qochish uchun maslahatlar</h3>
          <ul>
            <li><strong>Tez-tez pull qiling</strong> — main branchdagi o'zgarishlarni o'z
            branchingizga imkon qadar tez-tez birlashtirib turing, shunda kichik va oson hal
            qilinadigan konfliktlar bilan to'qnashasiz, katta va murakkab emas.</li>
            <li><strong>Kichik va aniq maqsadli branchlar yarating</strong> — bir branchda ko'p
            narsani o'zgartirmang, bu konflikt ehtimolini oshiradi.</li>
            <li><strong>Jamoa bilan aloqada bo'ling</strong> — agar bilasiz bir hamkasbingiz aynan
            shu faylda ishlayotgan bo'lsa, oldindan kelishib olish foydali.</li>
          </ul>

          <div class="callout">
            <strong>Muhim:</strong> Konflikt — bu xatolik yoki fojia emas, bu Gitning "men ikkita
            o'zgarishni avtomatik birlashtira olmadim, iltimos siz qaror qiling" degan tabiiy
            xabaridir. Har bir tajribali dasturchi konfliktlarni muntazam hal qiladi — bu jarayon
            odatiy va o'rganib olinadigan ko'nikma.</p>
          </div>

          <h3>Merge'ni bekor qilish</h3>
          <p>Agar konflikt juda murakkab bo'lib ketsa va siz merge jarayonini butunlay bekor
          qilib, boshidan boshlamoqchi bo'lsangiz:</p>
          <pre><code>git merge --abort</code></pre>
          <p>Bu buyruq sizni merge boshlanishidan oldingi holatga qaytaradi — hech qanday
          o'zgarish yo'qolmaydi, faqat merge jarayoni bekor qilinadi.</p>
        `,
        en: `
          <p>Even though Git is quite smart, sometimes it simply cannot automatically combine two
          changes. This situation is called a <strong>merge conflict</strong>, and every Git user
          runs into one sooner or later. The good news: resolving a conflict isn't scary — it just
          requires a clear understanding of what's happening.</p>

          <h3>When does a conflict happen?</h3>
          <p>A conflict typically arises when two branches (say, <code>main</code> and
          <code>feature/login</code>) have each modified <strong>the same line of the same
          file</strong> differently, and you try to merge them — Git doesn't "know" which version
          to keep, so it asks you to decide.</p>
          <pre><code>git checkout main
git merge feature/login

# Output:
# Auto-merging index.html
# CONFLICT (content): Merge conflict in index.html
# Automatic merge failed; fix conflicts and then commit the result.</code></pre>

          <h3>Reading conflict markers</h3>
          <p>When you open the conflicted file, Git marks it up with special separators:</p>
          <pre><code><<<<<<< HEAD
<h1>Welcome, guest!</h1>
=======
<h1>Welcome, valued user!</h1>
>>>>>>> feature/login</code></pre>
          <ul>
            <li>Between <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> and <code>=======</code> —
            the version from the current branch (usually <code>main</code>, the one you're on).</li>
            <li>Between <code>=======</code> and <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;
            feature/login</code> — the version from the branch being merged in.</li>
          </ul>

          <h3>How to resolve a conflict</h3>
          <p>Follow these steps to resolve it:</p>
          <ol>
            <li>Open the conflicted file in a text editor.</li>
            <li>Read both versions carefully and decide what the correct final result should be —
            you might keep one version, combine both, or write something entirely new.</li>
            <li><strong>Completely remove</strong> the <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>,
            <code>=======</code>, and <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code> markers from the
            file — these are just Git's helper annotations and must not remain in the file.</li>
            <li>Save the file and stage it: <code>git add index.html</code>.</li>
            <li>Commit to finish the merge: <code>git commit</code> (Git usually suggests an
            automatic message, which you can accept as-is).</li>
          </ol>
          <pre><code># After resolving the conflict by choosing
# "Welcome, valued user!":

git add index.html
git commit -m "Merge feature/login: resolve conflict"</code></pre>

          <h3>Tips to avoid conflicts</h3>
          <ul>
            <li><strong>Pull frequently</strong> — merge changes from main into your branch as
            often as you reasonably can, so you deal with small, easy conflicts rather than large,
            tangled ones.</li>
            <li><strong>Keep branches small and focused</strong> — changing too much in one branch
            raises the odds of a conflict.</li>
            <li><strong>Communicate with your team</strong> — if you know a teammate is working on
            the same file, coordinating beforehand helps a lot.</li>
          </ul>

          <div class="callout">
            <strong>Important:</strong> A conflict is not an error or a disaster — it's just Git's
            natural way of saying "I couldn't automatically combine these two changes, please
            decide." Every experienced developer resolves conflicts regularly — it's a routine,
            learnable skill.</p>
          </div>

          <h3>Aborting a merge</h3>
          <p>If a conflict gets too messy and you want to cancel the merge entirely and start
          over:</p>
          <pre><code>git merge --abort</code></pre>
          <p>This restores you to the state before the merge began — nothing is lost, the merge
          attempt is simply cancelled.</p>
        `,
      },
      quiz: [
        {
          q: { uz: "Merge konflikt odatda qachon yuzaga keladi?", en: "When does a merge conflict typically occur?" },
          options: [
            { uz: "Har bir git push da", en: "On every git push" },
            { uz: "Ikkita branch bir xil faylning bir xil qatorini turlicha o'zgartirganda", en: "When two branches modify the same line of the same file differently" },
            { uz: "Faqat git init qilinganda", en: "Only when running git init" },
            { uz: "Fayl o'chirilganda har doim", en: "Whenever a file is deleted" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Konfliktni hal qilgandan so'ng <<<<<<<, ======= va >>>>>>> belgilariga nima qilish kerak?", en: "After resolving a conflict, what should be done with the <<<<<<<, =======, and >>>>>>> markers?" },
          options: [
            { uz: "Ularni faylda saqlab qo'yish kerak", en: "They should be kept in the file" },
            { uz: "Ularni faylning oxiriga ko'chirish kerak", en: "They should be moved to the end of the file" },
            { uz: "Ularning barchasini fayldan butunlay o'chirish kerak", en: "They should all be completely removed from the file" },
            { uz: "Faqat ======= ni qoldirish kerak", en: "Only the ======= marker should be kept" },
          ],
          correct: 2,
        },
        {
          q: { uz: "git merge --abort buyrug'i nima qiladi?", en: "What does git merge --abort do?" },
          options: [
            { uz: "Konfliktni avtomatik hal qiladi", en: "It automatically resolves the conflict" },
            { uz: "Merge jarayonini bekor qilib, merge boshlanishidan oldingi holatga qaytaradi", en: "It cancels the merge and restores the state from before the merge began" },
            { uz: "Branchni butunlay o'chiradi", en: "It permanently deletes the branch" },
            { uz: "Barcha commitlarni o'chiradi", en: "It deletes all commits" },
          ],
          correct: 1,
        },
      ],
    },

    {
      id: "git-06-best-practices-workflow",
      title: { uz: "Git best practices va ish jarayoni (workflow)", en: "Git Best Practices and Workflow" },
      content: {
        uz: `
          <p>Gitning buyruqlarini bilish — bu boshlanishi, xolos. Uni <strong>samarali va toza</strong>
          ishlatish uchun jamoalar yillar davomida sinovdan o'tgan amaliyotlar (best practices)
          to'plamini ishlab chiqishgan. Bu darsda ana shu amaliyotlarni va eng mashhur ish
          jarayonlarini (workflow) ko'rib chiqamiz.</p>

          <h3>Yaxshi commit yozish san'ati</h3>
          <p>Commit — bu shunchaki "saqlash" emas, bu <strong>hikoya</strong>. Yaxshi commit
          bitta aniq maqsadga xizmat qiladi va o'zini tushunarli izohlaydi.</p>
          <ul>
            <li><strong>Kichik va atomik commitlar</strong> — har bir commit bitta mantiqiy
            o'zgarishni ifodalashi kerak (masalan, "login formasiga validatsiya qo'shish"), 10 xil
            narsani bitta commitga qamab qo'ymang.</li>
            <li><strong>Aniq va ma'noli izohlar</strong> — "fix bug" yoki "update" kabi noaniq
            izohlar o'rniga, nima va nega o'zgartirilganini yozing: "Login formasida bo'sh parolni
            tekshirish qo'shildi, chunki foydalanuvchilar bo'sh parol bilan kira olishayotgan edi".</li>
            <li><strong>Buyruq maylida yozish</strong> — ko'p loyihalarda commit izohini "Add
            feature" (buyruq mayli) shaklida yozish odat tusiga kirgan, "Added feature" yoki
            "Adding feature" emas.</li>
          </ul>
          <pre><code># Yomon misol
git commit -m "fix"
git commit -m "asdasd"
git commit -m "update stuff"

# Yaxshi misol
git commit -m "Login formasida email formatini tekshirishni qo'shish"
git commit -m "Foydalanuvchi profili sahifasidagi memory leak muammosini tuzatish"</code></pre>

          <h3>Branching strategiyalari</h3>
          <p>Jamoalar odatda ikkita asosiy yondashuvdan birini tanlaydi:</p>
          <ul>
            <li><strong>Feature branching</strong> — har bir yangi funksiya yoki bug fix uchun
            alohida branch ochiladi (masalan, <code>feature/payment-integration</code>,
            <code>bugfix/header-overlap</code>), ish tugagach PR orqali main'ga birlashtiriladi,
            so'ng branch o'chiriladi. Bu eng ko'p ishlatiladigan, boshlang'ich jamoalar uchun
            qulay yondashuv.</li>
            <li><strong>Trunk-based development</strong> — dasturchilar juda kichik, tez-tez
            (kuniga bir necha marta) o'zgarishlarni to'g'ridan-to'g'ri (yoki juda qisqa umr
            ko'radigan branchlar orqali) asosiy branchga ("trunk"/main) qo'shishadi. Bu yondashuv
            uzluksiz integratsiya (CI) bilan chambarchas bog'liq va katta, tajribali jamoalarda
            ko'proq ishlatiladi, chunki u konfliktlarni kamaytiradi, lekin qattiq test madaniyatini
            talab qiladi.</li>
          </ul>

          <h3>Branch nomlash konvensiyalari</h3>
          <pre><code>feature/user-authentication
bugfix/navbar-mobile-view
hotfix/critical-payment-error
refactor/database-queries</code></pre>
          <p>Bunday prefikslar (<code>feature/</code>, <code>bugfix/</code>, <code>hotfix/</code>)
          branch nima uchun ochilganini bir qarashda tushunishga yordam beradi.</p>

          <h3>Code review va Pull Request madaniyati</h3>
          <ul>
            <li>Har bir PR imkon qadar kichik va bitta maqsadga yo'naltirilgan bo'lsin — katta
            PR'larni ko'rib chiqish qiyin va sekin.</li>
            <li>PR tavsifida nima o'zgargani va nega o'zgartirilganini yozing, kerak bo'lsa
            skrinshot yoki test natijalarini qo'shing.</li>
            <li>Kamida bitta hamkasbingizdan tasdiq (approval) olishni odatga aylantiring.</li>
          </ul>

          <h3>Boshqa muhim amaliyotlar</h3>
          <ul>
            <li><strong>.gitignore ni loyiha boshida sozlang</strong> — maxfiy ma'lumotlar
            (<code>.env</code> fayllari, API kalitlar) hech qachon repozitoriyaga tushmasligi
            kerak.</li>
            <li><strong>main branchni himoyalang</strong> — GitHub'da "branch protection rules"
            orqali main'ga to'g'ridan-to'g'ri push qilishni taqiqlang, faqat PR orqali kirishga
            ruxsat bering.</li>
            <li><strong>Tez-tez commit qiling, tez-tez pull qiling</strong> — uzoq vaqt commit
            qilmasdan ishlash katta, boshqarish qiyin bo'lgan o'zgarishlar va ko'proq konfliktlarga
            olib keladi.</li>
            <li><strong>Force push'dan ehtiyot bo'ling</strong> — <code>git push --force</code>
            umumiy (shared) branchlarda boshqalarning ishini yo'qotib qo'yishi mumkin; buning
            o'rniga <code>git push --force-with-lease</code> ishlatish xavfsizroq.</li>
          </ul>

          <div class="callout">
            <strong>Yakuniy maslahat:</strong> Git — bu vosita, lekin uning atrofidagi
            <em>jamoaviy odatlar</em> (kichik commitlar, aniq izohlar, muntazam code review) aynan
            loyihaning uzoq muddatli sog'lig'ini belgilaydi. Texnik jihatdan to'g'ri Git buyrug'ini
            bilish yetarli emas — uni intizom bilan, jamoa bilan kelishilgan tartibda qo'llash
            muhimroq.</p>
          </div>
        `,
        en: `
          <p>Knowing Git's commands is just the beginning. Using it <strong>effectively and
          cleanly</strong> is a set of practices teams have refined over years of experience. In
          this lesson we'll cover those practices and the most popular workflows.</p>

          <h3>The art of writing a good commit</h3>
          <p>A commit isn't just a "save" — it's a piece of a <strong>story</strong>. A good commit
          serves one clear purpose and explains itself clearly.</p>
          <ul>
            <li><strong>Small, atomic commits</strong> — each commit should represent one logical
            change (e.g., "add validation to login form"), not ten unrelated things bundled
            together.</li>
            <li><strong>Clear, meaningful messages</strong> — instead of vague messages like "fix
            bug" or "update," write what changed and why: "Add empty-password check to login form,
            since users were able to log in with a blank password."</li>
            <li><strong>Use the imperative mood</strong> — most projects write commit messages as
            "Add feature" (imperative), not "Added feature" or "Adding feature."</li>
          </ul>
          <pre><code># Bad examples
git commit -m "fix"
git commit -m "asdasd"
git commit -m "update stuff"

# Good examples
git commit -m "Add email format validation to login form"
git commit -m "Fix memory leak on the user profile page"</code></pre>

          <h3>Branching strategies</h3>
          <p>Teams typically choose one of two main approaches:</p>
          <ul>
            <li><strong>Feature branching</strong> — a separate branch is opened for each feature
            or bug fix (e.g., <code>feature/payment-integration</code>,
            <code>bugfix/header-overlap</code>); once done, it's merged into main via a PR and then
            deleted. This is the most common approach and works well for smaller teams.</li>
            <li><strong>Trunk-based development</strong> — developers integrate very small changes
            directly (or via extremely short-lived branches) into the main branch ("trunk") very
            frequently, sometimes several times a day. This approach is closely tied to continuous
            integration (CI) and is more common in larger, experienced teams because it reduces
            conflicts — but it demands a strong testing culture.</li>
          </ul>

          <h3>Branch naming conventions</h3>
          <pre><code>feature/user-authentication
bugfix/navbar-mobile-view
hotfix/critical-payment-error
refactor/database-queries</code></pre>
          <p>Prefixes like these (<code>feature/</code>, <code>bugfix/</code>,
          <code>hotfix/</code>) make it obvious at a glance why a branch was created.</p>

          <h3>Code review and Pull Request culture</h3>
          <ul>
            <li>Keep every PR as small and focused on a single purpose as possible — large PRs are
            slow and hard to review.</li>
            <li>Write what changed and why in the PR description, adding screenshots or test
            results when useful.</li>
            <li>Make it a habit to require at least one teammate's approval.</li>
          </ul>

          <h3>Other important practices</h3>
          <ul>
            <li><strong>Set up .gitignore at the start</strong> — secrets (<code>.env</code> files,
            API keys) should never end up in the repository.</li>
            <li><strong>Protect the main branch</strong> — use GitHub's "branch protection rules"
            to forbid direct pushes to main, allowing changes only through PRs.</li>
            <li><strong>Commit and pull often</strong> — going a long time without committing
            leads to large, hard-to-manage changes and more conflicts.</li>
            <li><strong>Be careful with force push</strong> — <code>git push --force</code> on a
            shared branch can wipe out other people's work; <code>git push --force-with-lease</code>
            is a safer alternative.</li>
          </ul>

          <div class="callout">
            <strong>Final tip:</strong> Git is a tool, but the <em>team habits</em> around it
            (small commits, clear messages, regular code review) are what actually determine a
            project's long-term health. Knowing the technically correct Git command isn't enough —
            applying it with discipline and a team-agreed process matters more.</p>
          </div>
        `,
      },
      quiz: [
        {
          q: { uz: "Yaxshi commit izohi qanday xususiyatga ega bo'lishi kerak?", en: "What quality should a good commit message have?" },
          options: [
            { uz: "Iloji boricha qisqa va noaniq bo'lishi", en: "Being as short and vague as possible" },
            { uz: "Nima va nega o'zgartirilganini aniq va tushunarli tarzda tushuntirishi", en: "Clearly explaining what changed and why" },
            { uz: "Faqat sana ko'rsatishi", en: "Only stating a date" },
            { uz: "Har doim inglizcha bo'lmasligi", en: "Never being in English" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Feature branching yondashuvining mohiyati nimada?", en: "What is the core idea of feature branching?" },
          options: [
            { uz: "Barcha o'zgarishlar to'g'ridan-to'g'ri main'ga kiritiladi", en: "All changes are made directly on main" },
            { uz: "Har bir yangi funksiya yoki tuzatish uchun alohida branch ochib, keyin PR orqali birlashtiriladi", en: "A separate branch is opened for each feature or fix, then merged in via a PR" },
            { uz: "Branchlar hech qachon o'chirilmaydi", en: "Branches are never deleted" },
            { uz: "Faqat bitta dasturchi ishlatishi mumkin", en: "It can only be used by a single developer" },
          ],
          correct: 1,
        },
        {
          q: { uz: "Nega umumiy (shared) branchlarda git push --force ishlatishdan ehtiyot bo'lish kerak?", en: "Why should you be cautious using git push --force on a shared branch?" },
          options: [
            { uz: "U repozitoriyani butunlay o'chirib yuboradi", en: "It permanently deletes the entire repository" },
            { uz: "U boshqa dasturchilarning tarixini yo'qotib qo'yishi mumkin", en: "It can overwrite and lose other developers' history" },
            { uz: "U faqat local branchlarda ishlaydi", en: "It only works on local branches" },
            { uz: "U avtomatik ravishda barcha konfliktlarni hal qiladi", en: "It automatically resolves all conflicts" },
          ],
          correct: 1,
        },
      ],
    },
  ],
});
