import { useState } from 'react'
import type { Lang } from '../../types'
import { renderMath } from '../../utils/inlineText'

interface MathStudyHubProps {
  lang: Lang
}

type MathTab = 'intuition' | 'flashcards' | 'symbols' | 'formulas' | 'interactive' | 'traps'

export default function MathStudyHub({ lang }: MathStudyHubProps) {
  const [activeTab, setActiveTab] = useState<MathTab>('intuition')

  // Flashcards state
  const [flashcardIdx, setFlashcardIdx] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)

  // Matrix calculator state
  const [mA, setMA] = useState(2)
  const [mB, setMB] = useState(1)
  const [mC, setMC] = useState(1)
  const [mD, setMD] = useState(2)

  // Hessian tester state
  const [fxx, setFxx] = useState(2)
  const [fyy, setFyy] = useState(3)
  const [fxy, setFxy] = useState(1)

  // Matrix calculations
  const trace = mA + mD
  const det = mA * mD - mB * mC
  const discriminant = trace * trace - 4 * det

  let lambda1Str = ''
  let lambda2Str = ''
  let matrixType = ''
  let matrixBadgeClass = 'badge-info'

  if (discriminant > 0) {
    const l1 = (trace + Math.sqrt(discriminant)) / 2
    const l2 = (trace - Math.sqrt(discriminant)) / 2
    lambda1Str = Number.isInteger(l1) ? `${l1}` : l1.toFixed(2)
    lambda2Str = Number.isInteger(l2) ? `${l2}` : l2.toFixed(2)

    if (l1 > 0 && l2 > 0) {
      matrixType = lang === 'uz' ? "Noturg'un tugun (Unstable node / Manba)" : 'Unstable node (Source)'
      matrixBadgeClass = 'badge-danger'
    } else if (l1 < 0 && l2 < 0) {
      matrixType = lang === 'uz' ? "Turg'un tugun (Stable node / Qabul qiluvchi)" : 'Stable node (Sink)'
      matrixBadgeClass = 'badge-success'
    } else {
      matrixType = lang === 'uz' ? 'Egar nuqta (Saddle point - noturg’un)' : 'Saddle point (Unstable)'
      matrixBadgeClass = 'badge-warning'
    }
  } else if (discriminant === 0) {
    const l = trace / 2
    lambda1Str = lambda2Str = Number.isInteger(l) ? `${l}` : l.toFixed(2)
    matrixType = lang === 'uz' ? 'Karrali xos qiymat (Degenerate node)' : 'Repeated eigenvalue'
    matrixBadgeClass = 'badge-info'
  } else {
    const alpha = trace / 2
    const beta = Math.sqrt(-discriminant) / 2
    const alphaStr = Number.isInteger(alpha) ? `${alpha}` : alpha.toFixed(2)
    const betaStr = Number.isInteger(beta) ? `${beta}` : beta.toFixed(2)
    lambda1Str = `${alphaStr} + ${betaStr}i`
    lambda2Str = `${alphaStr} - ${betaStr}i`

    if (alpha < 0) {
      matrixType = lang === 'uz' ? "Turg'un spiral (Stable spiral sink)" : 'Stable spiral (Sink)'
      matrixBadgeClass = 'badge-success'
    } else if (alpha > 0) {
      matrixType = lang === 'uz' ? "Noturg'un spiral (Unstable spiral source)" : 'Unstable spiral (Source)'
      matrixBadgeClass = 'badge-danger'
    } else {
      matrixType = lang === 'uz' ? 'Markaz (Center - tebranma, neytral)' : 'Center (Neutral orbits)'
      matrixBadgeClass = 'badge-info'
    }
  }

  // Hessian calculations
  const hessianDet = fxx * fyy - fxy * fxy
  let hessianVerdict = ''
  let hessianClass = 'badge-info'
  let hessianExplain = ''

  if (hessianDet > 0) {
    if (fxx > 0) {
      hessianVerdict = lang === 'uz' ? 'Lokal minimum (Qavariq / Bowl)' : 'Local Minimum (Bowl)'
      hessianClass = 'badge-success'
      hessianExplain =
        lang === 'uz'
          ? "det(H) > 0 va f_xx > 0 bo'lgani uchun Gessian musbat aniqlangan. Funksiya bu nuqtada chuqurcha hosil qiladi."
          : 'Hessian is positive definite since det(H) > 0 and f_xx > 0. The surface forms a local minimum bowl.'
    } else {
      hessianVerdict = lang === 'uz' ? 'Lokal maksimum (Botiq / Dome)' : 'Local Maximum (Dome)'
      hessianClass = 'badge-danger'
      hessianExplain =
        lang === 'uz'
          ? "det(H) > 0 va f_xx < 0 bo'lgani uchun Gessian manfiy aniqlangan. Funksiya bu nuqtada cho'qqi hosil qiladi."
          : 'Hessian is negative definite since det(H) > 0 and f_xx < 0. The surface forms a local peak.'
    }
  } else if (hessianDet < 0) {
    hessianVerdict = lang === 'uz' ? 'Egar nuqta (Saddle point)' : 'Saddle Point'
    hessianClass = 'badge-warning'
    hessianExplain =
      lang === 'uz'
        ? "det(H) < 0 bo'lgani uchun Gessian noaniq. Bir yo'nalishda o'sadi, boshqasida kamayadi (ot egariga o'xshaydi)."
        : 'Hessian is indefinite since det(H) < 0. It curves up in one direction and down in another.'
  } else {
    hessianVerdict = lang === 'uz' ? 'Noaniq (Test javob bermaydi)' : 'Inconclusive (det = 0)'
    hessianClass = 'badge-info'
    hessianExplain =
      lang === 'uz'
        ? "det(H) = 0 bo'lganda 2-tartibli hosila yetarli emas. Yuqori tartibli hadlar yoki ta'rif orqali tekshiriladi."
        : 'Second derivative test fails when det(H) = 0. Higher-order terms or direct analysis are required.'
  }

  // Flashcards collection
  const flashcards = [
    {
      q: lang === 'uz' ? "det(c · A) nimaniga teng? (A — n×n matritsa)" : "What is det(c · A)? (A is n×n matrix)",
      a: lang === 'uz' ? "cⁿ · det(A)" : "cⁿ · det(A)",
      note: lang === 'uz'
        ? "Sababi: har bir qator c ga ko'payadi. Agar matritsa 3×3 bo'lsa, det(2A) = 2³ det(A) = 8 det(A) bo'ladi. Eng ko'p xato qilinadigan savol!"
        : "Because every row is multiplied by c. For 3×3: det(2A) = 8 det(A)."
    },
    {
      q: lang === 'uz' ? "det(A) = 0 nimani anglatadi?" : "What does det(A) = 0 mean geometrically and algebraically?",
      a: lang === 'uz' ? "Matritsa teskarilanmaydi, kamida bitta xos qiymat λ = 0, fazo pastki o'lchamga ezilgan" : "A is not invertible, at least one eigenvalue λ = 0, volume collapsed to zero",
      note: lang === 'uz'
        ? "Agar 2D tekislikda det = 0 bo'lsa, u bitta to'g'ri chiziqqa aylanib qolgan. Orqaga qaytarib bo'lmaydi (A⁻¹ mavjud emas)."
        : "The transformation crushes 2D space into a 1D line or point."
    },
    {
      q: lang === 'uz' ? "Matritsaning izi tr(A) va determinanti det(A) xos qiymatlar bilan qanday bog'langan?" : "How are trace tr(A) and det(A) related to eigenvalues?",
      a: lang === 'uz' ? "tr(A) = ∑ λᵢ (yig'indisi),  det(A) = ∏ λᵢ (ko'paytmasi)" : "tr(A) = ∑ λᵢ (sum),  det(A) = ∏ λᵢ (product)",
      note: lang === 'uz'
        ? "Imtihonda xos qiymatlarni hisoblagach, ularni qo'shib va ko'paytirib darhol javobingiz to'g'riligini tekshirib olishingiz mumkin!"
        : "Use this to immediately check your calculated eigenvalues on exams!"
    },
    {
      q: lang === 'uz' ? "Gessian matritsasida det(H) < 0 bo'lsa nima deyiladi?" : "In the Hessian test, what if det(H) < 0?",
      a: lang === 'uz' ? "Darhol EGAR NUQTA (Saddle point)! f_xx ni tekshirish shart emas." : "Immediately a SADDLE POINT! No need to check f_xx.",
      note: lang === 'uz'
        ? "Ko'p talabalar f_xx ga qarab chalg'iydi. det(H) < 0 bo'lsa, f_xx musbatmi yoki manfiymi qat'i nazar bu egar nuqtadir."
        : "If det(H) < 0, the Hessian is indefinite. It is a saddle point unconditionally."
    },
    {
      q: lang === 'uz' ? "Laplas matritsasi L = D - A ning eng kichik xos qiymati har doim nechchi?" : "What is the smallest eigenvalue of the Graph Laplacian L = D - A?",
      a: lang === 'uz' ? "Har doim λ₁ = 0 bo'ladi" : "Always λ₁ = 0",
      note: lang === 'uz'
        ? "Chunki L ning har bir qator yig'indisi 0 ga teng, va v = (1, 1, ..., 1)ᵀ doimo L ning xos vektoridir (L · 1 = 0)."
        : "Because row sums are always 0, giving L · 1 = 0."
    },
    {
      q: lang === 'uz' ? "Grafda nechta alohida bog'langan orollar (komponentalar) borligini L ning nimasi aytadi?" : "What property of L tells the number of connected components?",
      a: lang === 'uz' ? "λ = 0 xos qiymatining karraliligi (multiplicity)" : "The multiplicity of eigenvalue λ = 0",
      note: lang === 'uz'
        ? "Agar λ = 0 bitta bo'lsa — graf yaxlit bog'langan. Agar ikkita bo'lsa (0, 0, 2, 4) — graf 2 ta alohida orolga bo'lingan!"
        : "If λ = 0 has multiplicity k, the graph has k disconnected components."
    },
    {
      q: lang === 'uz' ? "Gradient ∇f(x₀, y₀) sath chizig'iga qanday burchak ostida bo'ladi?" : "At what angle is the gradient ∇f relative to the level curve?",
      a: lang === 'uz' ? "Doimo 90° perpendikulyar (ortogonal)" : "Always orthogonal (90° perpendicular)",
      note: lang === 'uz'
        ? "Gradient doimo eng tik ko'tarilish (tepaga chiqish) yo'nalishini ko'rsatadi, sath chizig'i bo'ylab esa balandlik o'zgarmaydi."
        : "Gradient points in the direction of steepest ascent, orthogonal to the tangent."
    },
    {
      q: lang === 'uz' ? "Simmetrik matritsaning (A = Aᵀ) xos qiymatlari qanday xususiyatga ega?" : "What special properties do symmetric matrices (A = Aᵀ) have?",
      a: lang === 'uz' ? "Barcha xos qiymatlari doimo haqiqiy sonlardir (kompleks bo'lmaydi) va xos vektorlari o'zaro ortogonaldir" : "All eigenvalues are real (never complex), and eigenvectors are orthogonal",
      note: lang === 'uz'
        ? "Bu Spektral teorema deyiladi: A = Q Λ Qᵀ ko'rinishida ortogonal matritsa bilan diagonallanadi."
        : "Spectral Theorem: A = Q Λ Qᵀ where Q is orthogonal."
    },
    {
      q: lang === 'uz' ? "Ortogonal matritsa Q ning teskarisi (Q⁻¹) nima?" : "What is the inverse of an orthogonal matrix Q?",
      a: lang === 'uz' ? "Q⁻¹ = Qᵀ (uning transponirlangani!)" : "Q⁻¹ = Qᵀ (simply its transpose!)",
      note: lang === 'uz'
        ? "Chunki Qᵀ Q = I. Matritsa inversiyasini hisoblab o'tirish shart emas — shunchaki qatorlarni ustunga aylantirib qo'yasiz."
        : "Since Qᵀ Q = I, computing the inverse is free — just transpose."
    },
    {
      q: lang === 'uz' ? "2×2 matritsaning xarakteristik tenglamasini 5 soniyada yozish formulasi qanday?" : "What is the 5-second characteristic equation shortcut for 2×2?",
      a: lang === 'uz' ? "λ² - tr(A)·λ + det(A) = 0" : "λ² - tr(A)·λ + det(A) = 0",
      note: lang === 'uz'
        ? "Determinant (A - λI) ochib o'tirmasdan, darhol bosh diagonal yig'indisi (tr) va determinantni qo'yib yozasiz."
        : "Instant shortcut: no need to expand det(A - λI) step by step."
    }
  ]

  // Symbols list
  const symbols = [
    {
      sym: '∇f',
      read: lang === 'uz' ? '"Nabla f" yoki "Gradient f"' : '"Nabla f" or "Gradient of f"',
      meaning: lang === 'uz' ? 'Funksiyaning eng tez o‘sish yo‘nalishi va tezligi vektori' : 'Vector pointing in the direction of steepest ascent',
      analogy: lang === 'uz' ? '3D tog‘da turibsiz, eng tik cho‘qqiga olib boruvchi kompas strelkasi' : 'Compass pointing straight uphill on a 3D terrain'
    },
    {
      sym: '∂f / ∂x',
      read: lang === 'uz' ? '"Dyu f bo‘yicha dyu x" (Xususiy hosila)' : '"Partial of f with respect to x"',
      meaning: lang === 'uz' ? 'Boshqa barcha o‘zgaruvchilarni (y, z) o‘zgarmas (son) deb qarab, faqat x bo‘yicha olingan hosila' : 'Derivative with respect to x holding all other variables constant',
      analogy: lang === 'uz' ? 'Faqat sharqqa yursangiz balandlik qanday o‘zgarishini ko‘rish' : 'Walking strictly east and measuring the slope'
    },
    {
      sym: 'H',
      read: lang === 'uz' ? 'Gessian matritsasi (Hessian matrix)' : 'Hessian matrix',
      meaning: lang === 'uz' ? 'Barcha 2-tartibli xususiy hosilalardan tuzilgan simmetrik matritsa' : 'Matrix of second-order partial derivatives',
      analogy: lang === 'uz' ? 'Siz turgan nuqtadagi yer relyefi: chuqurlikmi (min), cho‘qqimi (max) yoki egarmi?' : 'Curvature of the surface: bowl (min), dome (max), or saddle'
    },
    {
      sym: 'λ (Lambda)',
      read: lang === 'uz' ? '"Lambda" (Xos qiymat)' : '"Lambda" (Eigenvalue)',
      meaning: lang === 'uz' ? 'Matritsa xos vektorni necha barobarga cho‘zishini bildiruvchi masshtab koeffitsiyenti' : 'Scale factor by which an eigenvector is stretched',
      analogy: lang === 'uz' ? 'Agar λ = 3 bo‘lsa, shu o‘q bo‘ylab hamma narsa 3 barobar uzayadi' : 'Stretch multiplier along the eigen-axis'
    },
    {
      sym: 'det(A)',
      read: lang === 'uz' ? 'Determinant' : 'Determinant',
      meaning: lang === 'uz' ? 'Matritsa fazodagi maydon yoki hajmni necha barobar kattalashtirishi' : 'Scaling factor of area or volume under transformation',
      analogy: lang === 'uz' ? 'det = 0 bo‘lsa, 2D rasm 1D chiziqqa ezildi (orqaga qaytarib bo‘lmaydi!)' : 'If det = 0, 2D area collapses into 1D line (irreversible)'
    },
    {
      sym: 'tr(A)',
      read: lang === 'uz' ? '"Treys" yoki "Iz" (Trace)' : 'Trace of A',
      meaning: lang === 'uz' ? 'Matritsaning bosh diagonalidagi sonlar yig‘indisi' : 'Sum of main diagonal elements',
      analogy: lang === 'uz' ? 'Barcha xos qiymatlar yig‘indisiga teng: tr(A) = λ₁ + λ₂ + ...' : 'Always equals the sum of all eigenvalues'
    },
    {
      sym: 'L = D - A',
      read: lang === 'uz' ? 'Graf Laplas matritsasi' : 'Graph Laplacian matrix',
      meaning: lang === 'uz' ? 'Darajalar matritsasi (D) ayirilgan Qo‘shnilik matritsasi (A)' : 'Degree matrix D minus Adjacency matrix A',
      analogy: lang === 'uz' ? 'Tarmoqda ma’lumot tarqalishi va orollar (komponentalar) sonini aniqlovchi xarita' : 'Diffusion map and connectivity indicator of a network'
    },
    {
      sym: 'v ⟂ w',
      read: lang === 'uz' ? '"v va w ortogonal" (Perpendikulyar)' : '"v and w are orthogonal"',
      meaning: lang === 'uz' ? 'Oralaridagi burchak 90°, skalyar ko‘paytmasi v · w = 0' : 'Angle between them is 90°, dot product is 0',
      analogy: lang === 'uz' ? 'Toza x va y o‘qlari kabi bir-biriga mutlaqo bog‘liq bo‘lmagan yo‘nalishlar' : 'Completely independent directions, like Cartesian X and Y'
    },
    {
      sym: '||v||',
      read: lang === 'uz' ? 'Vektor normasi (Norm / Length)' : 'Vector norm (length)',
      meaning: lang === 'uz' ? 'Vektorning geometrik uzunligi: √(v₁² + v₂² + ...)' : 'Euclidean length of vector',
      analogy: lang === 'uz' ? 'Pifagor teoremasi bo‘yicha strelkaning haqiqiy uzunligi' : 'Pythagorean length of the arrow'
    }
  ]

  // Mental models list
  const mentalModels = [
    {
      title: lang === 'uz' ? '1. Vektor va Matritsani qanday tasavvur qilish kerak?' : '1. How to visualize Vectors and Matrices?',
      analogy: lang === 'uz'
        ? 'Vektor — bu fazodagi strelka (yoki bitta obyektning xususiyatlari, masalan: [yoshi, oyligi]). Matritsa esa fazoni o‘zgartiruvchi "mashina". Siz vektorga matritsani ko‘paytirsangiz (A·v), matritsa bu vektorni buradi, cho‘zadi yoki ezadi.'
        : 'A vector is an arrow (or a feature vector: [age, salary]). A matrix is a transformation machine. Multiplying A·v stretches, rotates or shears the vector.'
    },
    {
      title: lang === 'uz' ? '2. Determinant: nega u "0" bo‘lsa yomon?' : '2. Determinant: why is det = 0 so important?',
      analogy: lang === 'uz'
        ? 'Determinant — bu maydon (yoki hajm) necha marta kattalashganini ko‘rsatadi. det(A) = 2 bo‘lsa, har bir kvadrat 2 marta kattalashadi. Agar det(A) = 0 bo‘lsa, butun 2D tekislik ezilib 1D chiziqqa aylanadi! Chiziqdan esa orqaga tekislikni tiklab bo‘lmaydi — shuning uchun det = 0 bo‘lganda teskari matritsa (A⁻¹) mavjud emas!'
        : 'Determinant measures area scaling. If det = 0, 2D space collapses to a 1D line — information is lost, so no inverse matrix can undo it.'
    },
    {
      title: lang === 'uz' ? '3. Xos vektor (Eigenvector) va Xos qiymat (Eigenvalue) siri' : '3. The intuition of Eigenvalues and Eigenvectors',
      analogy: lang === 'uz'
        ? 'Tasavvur qiling, siz rezina choyshabni ikki tomonga tortdingiz. Ko‘pchilik chiziqlar burilib ketadi. Lekin aynan bitta o‘q bor — u O‘Z YO‘NALISHINI O‘ZGARTIRMAYDI, faqat uzayadi! Shu yo‘nalish — Xos vektor (v). U necha marta uzaygani esa — Xos qiymat (λ). Avtomatlashtirish, dinamika va PCA aynan shuning ustiga qurilgan!'
        : 'When stretching a rubber sheet, most directions rotate. But along specific axes, vectors keep their direction and only stretch! That axis is the eigenvector; the stretch factor is the eigenvalue.'
    },
    {
      title: lang === 'uz' ? '4. Gradient (∇f) va Gessian (H): 3D xarita' : '4. Gradient and Hessian: 3D Topography',
      analogy: lang === 'uz'
        ? 'Gradient (∇f) — siz turgan joydagi kompas. U "eng tik tepaga yurish uchun mana bu tomonga yuring" deydi. Kritik nuqtada gradient 0 bo‘ladi (tepalik tekislanadi). Gessian (H) esa siz chuqurlikdami (lokal min), cho‘qqidami (lokal max) yoki ot egaridami (bir tomonga tepaga, bir tomonga pastga) ekanligingizni aytadi.'
        : 'Gradient is a compass pointing to steepest ascent. Hessian classifies the curvature at stationary points: local bowl (min), local dome (max), or saddle pass.'
    },
    {
      title: lang === 'uz' ? '5. Laplas matritsasi (L = D - A): Grafning yuragi' : '5. Graph Laplacian: Network Connectivity',
      analogy: lang === 'uz'
        ? 'Grafdagi har bir tugun bir-biriga quvurlar bilan ulangan deb tasavvur qiling. Bir tugunga issiqlik bersangiz, u qo‘shnilariga tarqaladi. L = D - A matritsasi aynan shu oqimni hisoblaydi. Agar grafda 2 ta alohida orol bo‘lsa, u darhol ikkita λ = 0 xos qiymatini beradi.'
        : 'Represents diffusion across a graph. The multiplicity of λ = 0 precisely equals the number of disconnected subgraphs.'
    }
  ]

  const currentCard = flashcards[flashcardIdx]

  return (
    <div className="study-hub panel">
      <div className="study-hub-header">
        <div className="study-hub-title-row">
          <span className="icon sm-glyph" style={{ fontSize: '1.4rem' }}>∑</span>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.15rem' }}>
              {lang === 'uz' ? 'Matematika O‘rganish Markazi va Spravka' : 'Mathematics Learning Hub & Reference'}
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '.84rem', color: 'var(--text-dim)' }}>
              {lang === 'uz'
                ? '5-6 yillik tanaffusdan keyin formulalarni oddiy tilda tushunish, yodlash va imtihonga tayyorlanish'
                : 'Rapid mental models, interactive flashcards, formula sheets and calculators for exam success'}
            </p>
          </div>
        </div>

        <div className="hub-tabs">
          <button
            className={`hub-tab-btn ${activeTab === 'intuition' ? 'active' : ''}`}
            onClick={() => setActiveTab('intuition')}
          >
            {lang === 'uz' ? '💡 Oddiy Tilda' : '💡 Intuition'}
          </button>
          <button
            className={`hub-tab-btn ${activeTab === 'flashcards' ? 'active' : ''}`}
            onClick={() => setActiveTab('flashcards')}
          >
            {lang === 'uz' ? '🗂️ Yodlash Kartochkalari' : '🗂️ Flashcards'}
          </button>
          <button
            className={`hub-tab-btn ${activeTab === 'symbols' ? 'active' : ''}`}
            onClick={() => setActiveTab('symbols')}
          >
            {lang === 'uz' ? '📖 Belgilar Lug‘ati' : '📖 Symbols Glossary'}
          </button>
          <button
            className={`hub-tab-btn ${activeTab === 'formulas' ? 'active' : ''}`}
            onClick={() => setActiveTab('formulas')}
          >
            {lang === 'uz' ? '📐 Formulalar' : '📐 Formulas'}
          </button>
          <button
            className={`hub-tab-btn ${activeTab === 'interactive' ? 'active' : ''}`}
            onClick={() => setActiveTab('interactive')}
          >
            {lang === 'uz' ? '⚡ Kalkulyator' : '⚡ Tools'}
          </button>
          <button
            className={`hub-tab-btn ${activeTab === 'traps' ? 'active' : ''}`}
            onClick={() => setActiveTab('traps')}
          >
            {lang === 'uz' ? '🎯 Imtihon Tuzoqlari' : '🎯 Exam Traps'}
          </button>
        </div>
      </div>

      {/* TAB 1: INTUITION & MENTAL MODELS */}
      {activeTab === 'intuition' && (
        <div className="hub-content">
          <div className="callout callout-tip" style={{ marginBottom: 16 }}>
            <strong>{lang === 'uz' ? '5-6 yillik tanaffusdan keyin qanday o‘rganish kerak?' : 'How to study after a long break:'}</strong>{' '}
            {lang === 'uz'
              ? 'Matematikada qiyin narsa yo‘q — hamma narsa tasavvurga tayanadi. Formulalarni yodlashdan oldin ularning hayotiy yoki vizual ma’nosini tushunib oling. Quyidagi 5 ta asosiy tasavvurni o‘qib chiqsangiz, keyingi darslar 10 barobar osonlashadi!'
              : 'Before memorizing formulas, internalize their geometric and physical mental models below.'}
          </div>

          <div className="mental-models-grid">
            {mentalModels.map((m, i) => (
              <div key={i} className="hub-card mental-model-card">
                <h4>{m.title}</h4>
                <p className="mental-model-text">{m.analogy}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: FLASHCARDS (Active Recall) */}
      {activeTab === 'flashcards' && (
        <div className="hub-content">
          <div className="flashcard-wrapper">
            <div className="flashcard-counter">
              <span>
                {lang === 'uz' ? 'Kartochka:' : 'Card:'} {flashcardIdx + 1} / {flashcards.length}
              </span>
              <span className="flashcard-hint-text">
                {lang === 'uz' ? '(Javobni ko‘rish uchun kartochkani bosing)' : '(Click card to reveal answer)'}
              </span>
            </div>

            <div
              className={`flashcard-box ${isFlipped ? 'flipped' : ''}`}
              onClick={() => setIsFlipped(!isFlipped)}
            >
              <div className="flashcard-inner">
                {/* Front Side */}
                <div className="flashcard-front">
                  <span className="flashcard-tag">{lang === 'uz' ? 'SAVOL / FORMULA' : 'QUESTION'}</span>
                  <p className="flashcard-q">{currentCard.q}</p>
                  <span className="flashcard-action-btn">
                    {lang === 'uz' ? 'Javobni ochish ➔' : 'Flip to see answer ➔'}
                  </span>
                </div>

                {/* Back Side */}
                <div className="flashcard-back">
                  <span className="flashcard-tag answer-tag">{lang === 'uz' ? 'TO‘G‘RI JAVOB' : 'ANSWER'}</span>
                  <p className="flashcard-a">{currentCard.a}</p>
                  <div className="flashcard-note">
                    <strong>{lang === 'uz' ? '💡 Eslab qolish usuli:' : '💡 Memory Trick:'}</strong> {currentCard.note}
                  </div>
                </div>
              </div>
            </div>

            <div className="flashcard-nav-row">
              <button
                className="hub-btn"
                disabled={flashcardIdx === 0}
                onClick={() => {
                  setIsFlipped(false)
                  setFlashcardIdx((prev) => Math.max(0, prev - 1))
                }}
              >
                &larr; {lang === 'uz' ? 'Oldingisi' : 'Previous'}
              </button>
              <button
                className="hub-btn primary"
                onClick={() => {
                  setIsFlipped(false)
                  setFlashcardIdx((prev) => (prev + 1) % flashcards.length)
                }}
              >
                {lang === 'uz' ? 'Keyingisi' : 'Next'} &rarr;
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SYMBOLS GLOSSARY */}
      {activeTab === 'symbols' && (
        <div className="hub-content">
          <p style={{ fontSize: '.86rem', color: 'var(--text-dim)', margin: '0 0 14px' }}>
            {lang === 'uz'
              ? 'Matematik kitob va konspektlardagi qo‘rqinchli belgilarning oddiy tildagi tarjimoni:'
              : 'Plain-language translations for intimidating mathematical symbols and notation:'}
          </p>
          <div className="symbols-table-wrap">
            <table className="mini-data-table symbols-table">
              <thead>
                <tr>
                  <th>{lang === 'uz' ? 'Belgi' : 'Symbol'}</th>
                  <th>{lang === 'uz' ? 'Qanday o‘qiladi' : 'Pronunciation'}</th>
                  <th>{lang === 'uz' ? 'Oddiy ma’nosi' : 'Plain Meaning'}</th>
                  <th>{lang === 'uz' ? 'Hayotiy analogiya' : 'Analogy / Example'}</th>
                </tr>
              </thead>
              <tbody>
                {symbols.map((s, i) => (
                  <tr key={i}>
                    <td className="symbol-cell">{s.sym}</td>
                    <td className="read-cell">{s.read}</td>
                    <td>{s.meaning}</td>
                    <td className="analogy-cell">{s.analogy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: FORMULAS */}
      {activeTab === 'formulas' && (
        <div className="hub-content">
          <div className="formula-category-grid">
            {/* Linear Algebra & Matrices */}
            <div className="hub-card">
              <h4>{lang === 'uz' ? '1. Matritsalar va Chiziqli Algebra' : '1. Matrices & Linear Algebra'}</h4>
              <div className="formula-row">
                <span className="formula-name">Determinant (2×2):</span>
                <span
                  className="formula-math"
                  dangerouslySetInnerHTML={{ __html: renderMath('\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc', false) }}
                />
              </div>
              <div className="formula-row">
                <span className="formula-name">Teskari matritsa:</span>
                <span
                  className="formula-math"
                  dangerouslySetInnerHTML={{ __html: renderMath('A^{-1} = \\frac{1}{\\det A} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}', false) }}
                />
              </div>
              <div className="formula-row">
                <span className="formula-name">Skalyar ko‘paytma va burchak:</span>
                <span
                  className="formula-math"
                  dangerouslySetInnerHTML={{ __html: renderMath('\\mathbf{v} \\cdot \\mathbf{w} = \\|\\mathbf{v}\\| \\|\\mathbf{w}\\| \\cos\\theta', false) }}
                />
              </div>
              <div className="formula-row">
                <span className="formula-name">Gram-Shmidt proyeksiyasi:</span>
                <span
                  className="formula-math"
                  dangerouslySetInnerHTML={{ __html: renderMath('\\mathbf{u}_2 = \\mathbf{v}_2 - \\frac{\\mathbf{v}_2 \\cdot \\mathbf{u}_1}{\\mathbf{u}_1 \\cdot \\mathbf{u}_1} \\mathbf{u}_1', false) }}
                />
              </div>
            </div>

            {/* Eigenvalues & Spectral */}
            <div className="hub-card">
              <h4>{lang === 'uz' ? '2. Xos Qiymatlar va Diagonallash' : '2. Eigenvalues & Diagonalization'}</h4>
              <div className="formula-row">
                <span className="formula-name">Xarakteristik tenglama:</span>
                <span
                  className="formula-math"
                  dangerouslySetInnerHTML={{ __html: renderMath('\\det(A - \\lambda I) = 0', false) }}
                />
              </div>
              <div className="formula-row">
                <span className="formula-name">Iz va Determinant xossalari:</span>
                <span
                  className="formula-math"
                  dangerouslySetInnerHTML={{ __html: renderMath('\\operatorname{tr}(A) = \\sum \\lambda_i, \\quad \\det(A) = \\prod \\lambda_i', false) }}
                />
              </div>
              <div className="formula-row">
                <span className="formula-name">Diagonallash formulasi:</span>
                <span
                  className="formula-math"
                  dangerouslySetInnerHTML={{ __html: renderMath('A = P D P^{-1} \\implies A^k = P D^k P^{-1}', false) }}
                />
              </div>
              <div className="formula-row">
                <span className="formula-name">Simmetrik matritsalar:</span>
                <span
                  className="formula-math"
                  dangerouslySetInnerHTML={{ __html: renderMath('A = A^{\\mathsf T} \\implies A = Q \\Lambda Q^{\\mathsf T} \\quad (Q^{\\mathsf T}Q = I)', false) }}
                />
              </div>
            </div>

            {/* Graphs & Laplacian */}
            <div className="hub-card">
              <h4>{lang === 'uz' ? '3. Graflar va Laplas Matritsasi' : '3. Graphs & Graph Laplacian'}</h4>
              <div className="formula-row">
                <span className="formula-name">Laplas matritsasi ta’rifi:</span>
                <span
                  className="formula-math"
                  dangerouslySetInnerHTML={{ __html: renderMath('L = D - A \\quad (D_{ii} = \\deg(v_i), \\; A_{ij} = 1)', false) }}
                />
              </div>
              <div className="formula-row">
                <span className="formula-name">Dirixle energiyasi (Kvadratik forma):</span>
                <span
                  className="formula-math"
                  dangerouslySetInnerHTML={{ __html: renderMath('\\mathbf{x}^{\\mathsf T} L \\mathbf{x} = \\sum_{(i,j) \\in E} (x_i - x_j)^2 \\ge 0', false) }}
                />
              </div>
              <div className="formula-row">
                <span className="formula-name">Bog‘liqlik komponentlari:</span>
                <span
                  className="formula-math"
                  dangerouslySetInnerHTML={{ __html: renderMath('\\lambda_1 = 0 \\le \\lambda_2 \\le \\dots \\le \\lambda_n; \\; \\lambda_2 > 0 \\iff \\text{bog‘langan}', false) }}
                />
              </div>
              <div className="formula-row">
                <span className="formula-name">Xos vektor 1:</span>
                <span
                  className="formula-math"
                  dangerouslySetInnerHTML={{ __html: renderMath('L \\mathbf{1} = \\mathbf{0} \\quad (\\text{har bir qator yig‘indisi 0})', false) }}
                />
              </div>
            </div>

            {/* Multivariable & Optimization */}
            <div className="hub-card">
              <h4>{lang === 'uz' ? '4. Ko‘p O‘zgaruvchili Hisob va Gessian' : '4. Multivariable & Hessian'}</h4>
              <div className="formula-row">
                <span className="formula-name">Gradient vektori:</span>
                <span
                  className="formula-math"
                  dangerouslySetInnerHTML={{ __html: renderMath('\\nabla f = \\begin{pmatrix} \\frac{\\partial f}{\\partial x} & \\frac{\\partial f}{\\partial y} \\end{pmatrix}^{\\mathsf T} \\perp \\text{sath chizig‘i}', false) }}
                />
              </div>
              <div className="formula-row">
                <span className="formula-name">Gessian matritsasi:</span>
                <span
                  className="formula-math"
                  dangerouslySetInnerHTML={{ __html: renderMath('H = \\begin{pmatrix} f_{xx} & f_{xy} \\\\ f_{yx} & f_{yy} \\end{pmatrix}, \\quad f_{xy} = f_{yx}', false) }}
                />
              </div>
              <div className="formula-row">
                <span className="formula-name">Kritik nuqta testi:</span>
                <span
                  className="formula-math"
                  dangerouslySetInnerHTML={{ __html: renderMath('\\det H > 0, f_{xx} > 0 \\implies \\min; \\quad \\det H < 0 \\implies \\text{egar nuqta}', false) }}
                />
              </div>
              <div className="formula-row">
                <span className="formula-name">Yo‘nalish bo‘yicha hosila:</span>
                <span
                  className="formula-math"
                  dangerouslySetInnerHTML={{ __html: renderMath('D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u} = \\|\\nabla f\\| \\cos\\theta', false) }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: INTERACTIVE CALCULATOR */}
      {activeTab === 'interactive' && (
        <div className="hub-content">
          <div className="interactive-grid">
            {/* 2x2 Matrix Eigenvalue Calculator */}
            <div className="hub-card interactive-tool-card">
              <div className="tool-title-row">
                <h4>{lang === 'uz' ? '2×2 Matritsa va Xos Qiymat Kalkulyatori' : '2×2 Matrix & Eigenvalue Calculator'}</h4>
                <span className={`pill-badge ${matrixBadgeClass}`}>{matrixType}</span>
              </div>
              <p className="tool-desc">
                {lang === 'uz'
                  ? 'Matritsa elementlarini o‘zgartiring va determinant, xarakteristik tenglama hamda fazaviy portret tipini real vaqtda ko‘ring.'
                  : 'Adjust matrix values to see the determinant, characteristic polynomial and phase portrait classification in real-time.'}
              </p>

              {/* Matrix Input Grid */}
              <div className="matrix-input-box">
                <span className="matrix-bracket">[</span>
                <div className="matrix-cells">
                  <div className="matrix-row">
                    <input
                      type="number"
                      value={mA}
                      onChange={(e) => setMA(parseFloat(e.target.value) || 0)}
                      className="matrix-num"
                    />
                    <input
                      type="number"
                      value={mB}
                      onChange={(e) => setMB(parseFloat(e.target.value) || 0)}
                      className="matrix-num"
                    />
                  </div>
                  <div className="matrix-row">
                    <input
                      type="number"
                      value={mC}
                      onChange={(e) => setMC(parseFloat(e.target.value) || 0)}
                      className="matrix-num"
                    />
                    <input
                      type="number"
                      value={mD}
                      onChange={(e) => setMD(parseFloat(e.target.value) || 0)}
                      className="matrix-num"
                    />
                  </div>
                </div>
                <span className="matrix-bracket">]</span>
              </div>

              {/* Quick Presets */}
              <div className="preset-buttons">
                <span style={{ fontSize: '.78rem', color: 'var(--text-dim)', alignSelf: 'center' }}>
                  {lang === 'uz' ? 'Namunalar:' : 'Presets:'}
                </span>
                <button
                  type="button"
                  className="preset-btn"
                  onClick={() => {
                    setMA(2); setMB(1); setMC(1); setMD(2);
                  }}
                >
                  {lang === 'uz' ? 'Simmetrik' : 'Symmetric'}
                </button>
                <button
                  type="button"
                  className="preset-btn"
                  onClick={() => {
                    setMA(1); setMB(2); setMC(2); setMD(-1);
                  }}
                >
                  {lang === 'uz' ? 'Egar (Saddle)' : 'Saddle'}
                </button>
                <button
                  type="button"
                  className="preset-btn"
                  onClick={() => {
                    setMA(0); setMB(-2); setMC(2); setMD(0);
                  }}
                >
                  {lang === 'uz' ? 'Markaz (Center)' : 'Center'}
                </button>
                <button
                  type="button"
                  className="preset-btn"
                  onClick={() => {
                    setMA(-1); setMB(-2); setMC(2); setMD(-1);
                  }}
                >
                  {lang === 'uz' ? 'Spiral' : 'Spiral'}
                </button>
              </div>

              {/* Output Results */}
              <div className="calc-results-grid">
                <div className="calc-result-item">
                  <span className="calc-label">{lang === 'uz' ? 'Iz tr(A):' : 'Trace tr(A):'}</span>
                  <span className="calc-value">{trace}</span>
                </div>
                <div className="calc-result-item">
                  <span className="calc-label">{lang === 'uz' ? 'Determinant det(A):' : 'Determinant det(A):'}</span>
                  <span className="calc-value">{det}</span>
                </div>
                <div className="calc-result-item">
                  <span className="calc-label">{lang === 'uz' ? 'Diskriminant Δ:' : 'Discriminant Δ:'}</span>
                  <span className="calc-value">{discriminant}</span>
                </div>
                <div className="calc-result-item">
                  <span className="calc-label">{lang === 'uz' ? 'Xos qiymatlar:' : 'Eigenvalues:'}</span>
                  <span className="calc-value highlight-val">
                    λ₁ = {lambda1Str}, λ₂ = {lambda2Str}
                  </span>
                </div>
              </div>

              <div className="callout callout-note" style={{ margin: '14px 0 0', fontSize: '.84rem' }}>
                <strong>{lang === 'uz' ? 'Xarakteristik tenglama:' : 'Characteristic polynomial:'}</strong>{' '}
                λ² − ({trace})λ + ({det}) = 0
              </div>
            </div>

            {/* Hessian Extrema Diagnostic Tool */}
            <div className="hub-card interactive-tool-card">
              <div className="tool-title-row">
                <h4>{lang === 'uz' ? 'Gessian va Ekstremum Testeri' : 'Hessian & Extrema Tester'}</h4>
                <span className={`pill-badge ${hessianClass}`}>{hessianVerdict}</span>
              </div>
              <p className="tool-desc">
                {lang === 'uz'
                  ? 'Kritik nuqtadagi 2-tartibli hosilalarni kiriting va ekstremum turini darhol aniqlang.'
                  : 'Enter second partial derivatives at a critical point to instantly test extrema.'}
              </p>

              <div className="hessian-inputs-row">
                <label className="input-field-wrap">
                  <span className="math-label">f_xx:</span>
                  <input
                    type="number"
                    value={fxx}
                    onChange={(e) => setFxx(parseFloat(e.target.value) || 0)}
                    className="calc-input"
                  />
                </label>
                <label className="input-field-wrap">
                  <span className="math-label">f_yy:</span>
                  <input
                    type="number"
                    value={fyy}
                    onChange={(e) => setFyy(parseFloat(e.target.value) || 0)}
                    className="calc-input"
                  />
                </label>
                <label className="input-field-wrap">
                  <span className="math-label">f_xy:</span>
                  <input
                    type="number"
                    value={fxy}
                    onChange={(e) => setFxy(parseFloat(e.target.value) || 0)}
                    className="calc-input"
                  />
                </label>
              </div>

              {/* Visual mini-diagram of the surface */}
              <div className="extrema-visual-box">
                <div className="visual-formula">
                  <span>det(H) = ({fxx})({fyy}) − ({fxy})² = </span>
                  <strong style={{ color: hessianDet > 0 ? 'var(--success)' : hessianDet < 0 ? 'var(--danger)' : 'var(--accent)' }}>
                    {hessianDet}
                  </strong>
                </div>
                <p className="visual-explain-text">{hessianExplain}</p>
              </div>

              <div className="preset-buttons" style={{ marginTop: 12 }}>
                <span style={{ fontSize: '.78rem', color: 'var(--text-dim)', alignSelf: 'center' }}>
                  {lang === 'uz' ? 'Misollar:' : 'Presets:'}
                </span>
                <button
                  type="button"
                  className="preset-btn"
                  onClick={() => {
                    setFxx(2); setFyy(2); setFxy(0);
                  }}
                >
                  {lang === 'uz' ? 'Minimum (2, 2, 0)' : 'Minimum'}
                </button>
                <button
                  type="button"
                  className="preset-btn"
                  onClick={() => {
                    setFxx(-2); setFyy(-2); setFxy(0);
                  }}
                >
                  {lang === 'uz' ? 'Maksimum (-2, -2, 0)' : 'Maximum'}
                </button>
                <button
                  type="button"
                  className="preset-btn"
                  onClick={() => {
                    setFxx(1); setFyy(-1); setFxy(0);
                  }}
                >
                  {lang === 'uz' ? 'Egar nuqta (1, -1, 0)' : 'Saddle'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: TRAPS */}
      {activeTab === 'traps' && (
        <div className="hub-content">
          <div className="traps-list">
            <div className="trap-item">
              <span className="trap-num">1</span>
              <div>
                <strong>{lang === 'uz' ? 'det(cA) = cⁿ det(A), c·det(A) emas!' : 'det(cA) = cⁿ det(A), NOT c·det(A)!'}</strong>
                <p>
                  {lang === 'uz'
                    ? "Agar n×n matritsani c ga ko'paytirsangiz, har bir qator c ga ko'payadi. Masalan 3×3 matritsada det(2A) = 2³ det(A) = 8 det(A)."
                    : 'Multiplying an n×n matrix by scalar c multiplies every row by c, giving cⁿ det(A). For a 3×3 matrix, det(2A) = 8 det(A).'}
                </p>
              </div>
            </div>

            <div className="trap-item">
              <span className="trap-num">2</span>
              <div>
                <strong>{lang === 'uz' ? 'det(H) < 0 bo‘lsa darhol Egar Nuqta!' : 'If det(H) < 0, it is IMMEDIATELY a saddle!'}</strong>
                <p>
                  {lang === 'uz'
                    ? "Agar det(H) < 0 bo'lsa, f_xx ning ishorasiga qarashning HOJATI YO'Q! Bu har qanday holatda ham egar nuqtadir (saddle point)."
                    : 'If det(H) < 0, do NOT check the sign of f_xx! The point is guaranteed to be a saddle point.'}
                </p>
              </div>
            </div>

            <div className="trap-item">
              <span className="trap-num">3</span>
              <div>
                <strong>{lang === 'uz' ? 'Laplas matritsasi har doim λ₁ = 0 ga ega' : 'Graph Laplacian always has λ₁ = 0'}</strong>
                <p>
                  {lang === 'uz'
                    ? 'L = D - A matritsasining har bir qator yig‘indisi 0 ga teng. Shuning uchun v = (1, 1, ..., 1)ᵀ doimo λ = 0 xos qiymatiga mos xos vektordir.'
                    : 'Every row of L = D - A sums to zero. Hence v = (1, 1, ..., 1)ᵀ is always an eigenvector with eigenvalue λ = 0.'}
                </p>
              </div>
            </div>

            <div className="trap-item">
              <span className="trap-num">4</span>
              <div>
                <strong>{lang === 'uz' ? 'Uchburchak matritsaning xos qiymatlari' : 'Eigenvalues of triangular matrices'}</strong>
                <p>
                  {lang === 'uz'
                    ? "Yuqori yoki quyi uchburchak matritsaning xos qiymatlarini hisoblash shart emas: ular bevosita bosh diagonal elementlariga tengdir!"
                    : 'For upper or lower triangular matrices, the eigenvalues are simply the diagonal entries! No polynomial solving needed.'}
                </p>
              </div>
            </div>

            <div className="trap-item">
              <span className="trap-num">5</span>
              <div>
                <strong>{lang === 'uz' ? 'Gradient sath chizig‘iga doimo perpendikulyar' : 'Gradient is always orthogonal to level curves'}</strong>
                <p>
                  {lang === 'uz'
                    ? "∇f(x₀, y₀) vektori f(x, y) = c sath chizig‘ining urinmasiga har doim perpendikulyar bo'lib, funksiyaning eng tez o‘sish yo‘nalishini ko‘rsatadi."
                    : '∇f(x₀, y₀) is always perpendicular to the level curve f(x, y) = c, pointing in the direction of maximum ascent.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
