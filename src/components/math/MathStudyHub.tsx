import { useState } from 'react'
import type { Lang } from '../../types'
import { renderMath } from '../../utils/inlineText'

interface MathStudyHubProps {
  lang: Lang
}

type MathTab = 'formulas' | 'interactive' | 'traps'

export default function MathStudyHub({ lang }: MathStudyHubProps) {
  const [activeTab, setActiveTab] = useState<MathTab>('formulas')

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
    matrixType = lang === 'uz' ? "Karrali xos qiymat (Degenerate node)" : 'Repeated eigenvalue'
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
                ? 'Imtihonga tayyorlanish uchun tezkor formulalar, interaktiv kalkulyatorlar va asosiy tushunchalar'
                : 'Rapid formulas, interactive calculators and core concepts for exam success'}
            </p>
          </div>
        </div>

        <div className="hub-tabs">
          <button
            className={`hub-tab-btn ${activeTab === 'formulas' ? 'active' : ''}`}
            onClick={() => setActiveTab('formulas')}
          >
            {lang === 'uz' ? '📐 Formulalar to‘plami' : '📐 Formula Sheet'}
          </button>
          <button
            className={`hub-tab-btn ${activeTab === 'interactive' ? 'active' : ''}`}
            onClick={() => setActiveTab('interactive')}
          >
            {lang === 'uz' ? '⚡ Interaktiv Vizualizator' : '⚡ Interactive Tools'}
          </button>
          <button
            className={`hub-tab-btn ${activeTab === 'traps' ? 'active' : ''}`}
            onClick={() => setActiveTab('traps')}
          >
            {lang === 'uz' ? '🎯 Imtihon Tuzoqlari' : '🎯 Exam Traps'}
          </button>
        </div>
      </div>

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
