import { useState } from 'react'
import type { Lang } from '../../types'

interface DsStudyHubProps {
  lang: Lang
}

type DsTab = 'cheatsheets' | 'interactive' | 'traps'
type JoinType = 'inner' | 'left' | 'right' | 'full'

export default function DsStudyHub({ lang }: DsStudyHubProps) {
  const [activeTab, setActiveTab] = useState<DsTab>('interactive')
  const [joinType, setJoinType] = useState<JoinType>('inner')
  const [cheatSection, setCheatSection] = useState<'r' | 'py' | 'sql' | 'mongo'>('sql')

  // R Vector Recycling simulator state
  const [vBLen, setVBLen] = useState<number>(2) // 2 or 3

  // Mongo Pipeline stage
  const [pipelineStage, setPipelineStage] = useState<number>(0)

  // Join data mock
  const students = [
    { id: 1, name: 'Ali' },
    { id: 2, name: 'Vali' },
    { id: 3, name: 'Zokir' },
  ]
  const enrollments = [
    { student_id: 1, course: 'Python' },
    { student_id: 2, course: 'SQL' },
    { student_id: 4, course: 'R Lang' },
  ]

  // Compute join result
  type JoinedRow = { id: number | string; name: string; course: string; note: string; matchType: 'match' | 'left-null' | 'right-null' }
  const getJoinResults = (): JoinedRow[] => {
    if (joinType === 'inner') {
      return [
        { id: 1, name: 'Ali', course: 'Python', note: lang === 'uz' ? 'Ikkala jadvalda ham bor' : 'Found in both tables', matchType: 'match' },
        { id: 2, name: 'Vali', course: 'SQL', note: lang === 'uz' ? 'Ikkala jadvalda ham bor' : 'Found in both tables', matchType: 'match' },
      ]
    }
    if (joinType === 'left') {
      return [
        { id: 1, name: 'Ali', course: 'Python', note: lang === 'uz' ? 'Mos keldi' : 'Matched', matchType: 'match' },
        { id: 2, name: 'Vali', course: 'SQL', note: lang === 'uz' ? 'Mos keldi' : 'Matched', matchType: 'match' },
        { id: 3, name: 'Zokir', course: 'NULL', note: lang === 'uz' ? 'Kursi yo‘q (NULL bilan to‘ldirildi)' : 'No course enrolled (padded with NULL)', matchType: 'left-null' },
      ]
    }
    if (joinType === 'right') {
      return [
        { id: 1, name: 'Ali', course: 'Python', note: lang === 'uz' ? 'Mos keldi' : 'Matched', matchType: 'match' },
        { id: 2, name: 'Vali', course: 'SQL', note: lang === 'uz' ? 'Mos keldi' : 'Matched', matchType: 'match' },
        { id: 'NULL', name: 'NULL', course: 'R Lang', note: lang === 'uz' ? 'Talabasi yo‘q (NULL bilan to‘ldirildi)' : 'No student found (padded with NULL)', matchType: 'right-null' },
      ]
    }
    // full outer
    return [
      { id: 1, name: 'Ali', course: 'Python', note: lang === 'uz' ? 'Mos keldi' : 'Matched', matchType: 'match' },
      { id: 2, name: 'Vali', course: 'SQL', note: lang === 'uz' ? 'Mos keldi' : 'Matched', matchType: 'match' },
      { id: 3, name: 'Zokir', course: 'NULL', note: lang === 'uz' ? 'Faqat chapda bor (NULL o‘ngda)' : 'Left-only (NULL on right)', matchType: 'left-null' },
      { id: 'NULL', name: 'NULL', course: 'R Lang', note: lang === 'uz' ? 'Faqat o‘ngda bor (NULL chapda)' : 'Right-only (NULL on left)', matchType: 'right-null' },
    ]
  }

  const joinRows = getJoinResults()

  return (
    <div className="study-hub panel">
      <div className="study-hub-header">
        <div className="study-hub-title-row">
          <span className="icon sm-glyph" style={{ fontSize: '1.4rem' }}>λ</span>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.15rem' }}>
              {lang === 'uz'
                ? 'Data Science & Data Management O‘rganish Markazi'
                : 'Data Science & Data Management Learning Hub'}
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '.84rem', color: 'var(--text-dim)' }}>
              {lang === 'uz'
                ? 'R, Python, SQL va MongoDB bo‘yicha interaktiv simulyatorlar, vizual diagrammalar va shpargalkalar'
                : 'Interactive simulators, visual diagrams and cheatsheets for R, Python, SQL, and MongoDB'}
            </p>
          </div>
        </div>

        <div className="hub-tabs">
          <button
            className={`hub-tab-btn ${activeTab === 'interactive' ? 'active' : ''}`}
            onClick={() => setActiveTab('interactive')}
          >
            {lang === 'uz' ? '⚡ Interaktiv Vizualizator' : '⚡ Interactive Tools'}
          </button>
          <button
            className={`hub-tab-btn ${activeTab === 'cheatsheets' ? 'active' : ''}`}
            onClick={() => setActiveTab('cheatsheets')}
          >
            {lang === 'uz' ? '💡 Vizual Shpargalkalar' : '💡 Cheatsheets'}
          </button>
          <button
            className={`hub-tab-btn ${activeTab === 'traps' ? 'active' : ''}`}
            onClick={() => setActiveTab('traps')}
          >
            {lang === 'uz' ? '🎯 Imtihon Strategiyasi' : '🎯 Exam Strategy'}
          </button>
        </div>
      </div>

      {activeTab === 'interactive' && (
        <div className="hub-content">
          <div className="interactive-grid">
            {/* Tool 1: Interactive SQL Join Visualizer */}
            <div className="hub-card interactive-tool-card" style={{ gridColumn: '1 / -1' }}>
              <div className="tool-title-row">
                <h4>{lang === 'uz' ? '1. Interaktiv SQL JOIN Vizualizatori' : '1. Interactive SQL JOIN Visualizer'}</h4>
                <div className="join-type-buttons">
                  <button
                    className={`preset-btn ${joinType === 'inner' ? 'active-preset' : ''}`}
                    onClick={() => setJoinType('inner')}
                  >
                    INNER JOIN
                  </button>
                  <button
                    className={`preset-btn ${joinType === 'left' ? 'active-preset' : ''}`}
                    onClick={() => setJoinType('left')}
                  >
                    LEFT JOIN
                  </button>
                  <button
                    className={`preset-btn ${joinType === 'right' ? 'active-preset' : ''}`}
                    onClick={() => setJoinType('right')}
                  >
                    RIGHT JOIN
                  </button>
                  <button
                    className={`preset-btn ${joinType === 'full' ? 'active-preset' : ''}`}
                    onClick={() => setJoinType('full')}
                  >
                    FULL OUTER JOIN
                  </button>
                </div>
              </div>

              <div className="join-tables-container">
                {/* Source Table 1 */}
                <div className="source-table-card">
                  <span className="source-table-title">TABLE students (Left)</span>
                  <table className="mini-data-table">
                    <thead>
                      <tr><th>id</th><th>name</th></tr>
                    </thead>
                    <tbody>
                      {students.map((s) => (
                        <tr key={s.id} className={s.id === 3 && (joinType === 'inner' || joinType === 'right') ? 'dimmed-row' : ''}>
                          <td>{s.id}</td>
                          <td>{s.name}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="join-arrow-symbol">⟕ ➔ ⟖</div>

                {/* Source Table 2 */}
                <div className="source-table-card">
                  <span className="source-table-title">TABLE enrollments (Right)</span>
                  <table className="mini-data-table">
                    <thead>
                      <tr><th>student_id</th><th>course</th></tr>
                    </thead>
                    <tbody>
                      {enrollments.map((e, i) => (
                        <tr key={i} className={e.student_id === 4 && (joinType === 'inner' || joinType === 'left') ? 'dimmed-row' : ''}>
                          <td>{e.student_id}</td>
                          <td>{e.course}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Join Result Table */}
              <div className="join-result-wrapper">
                <div className="join-result-header">
                  <strong>{lang === 'uz' ? 'Natijaviy jadval (Output Table):' : 'Result Table (Output):'}</strong>
                  <span className="join-query-badge">
                    SELECT * FROM students {joinType.toUpperCase()} JOIN enrollments ON students.id = enrollments.student_id;
                  </span>
                </div>
                <table className="mini-data-table result-table">
                  <thead>
                    <tr>
                      <th>id</th>
                      <th>name</th>
                      <th>course</th>
                      <th>{lang === 'uz' ? 'Holat' : 'Status'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {joinRows.map((row, i) => (
                      <tr key={i} className={`row-${row.matchType}`}>
                        <td>{row.id}</td>
                        <td>{row.name}</td>
                        <td className={row.course === 'NULL' ? 'null-cell' : ''}>{row.course}</td>
                        <td className="note-cell">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Tool 2: R Vector Recycling Simulator */}
            <div className="hub-card interactive-tool-card">
              <div className="tool-title-row">
                <h4>{lang === 'uz' ? '2. R Vektorlarni Qayta Ishlatish (Recycling)' : '2. R Vector Recycling Simulator'}</h4>
                <div className="preset-buttons">
                  <button
                    className={`preset-btn ${vBLen === 2 ? 'active-preset' : ''}`}
                    onClick={() => setVBLen(2)}
                  >
                    B uzunligi = 2 (Karrali)
                  </button>
                  <button
                    className={`preset-btn ${vBLen === 3 ? 'active-preset' : ''}`}
                    onClick={() => setVBLen(3)}
                  >
                    B uzunligi = 3 (Karrali emas)
                  </button>
                </div>
              </div>

              <p className="tool-desc">
                {lang === 'uz'
                  ? 'R da turli uzunlikdagi vektorlar qo‘shilganda kichik vektor kattasi uzunligigacha takrorlanadi (recycle).'
                  : 'In R, when adding vectors of unequal length, the shorter vector is recycled to match the longer.'}
              </p>

              <div className="recycling-visual-box">
                <div className="vec-line">
                  <span className="vec-tag">A (uzunligi 4):</span>
                  <div className="vec-cells">
                    <span className="vec-cell">10</span>
                    <span className="vec-cell">20</span>
                    <span className="vec-cell">30</span>
                    <span className="vec-cell">40</span>
                  </div>
                </div>

                <div className="vec-line">
                  <span className="vec-tag">B (uzunligi {vBLen}):</span>
                  <div className="vec-cells">
                    {vBLen === 2 ? (
                      <>
                        <span className="vec-cell highlight-cell">1</span>
                        <span className="vec-cell highlight-cell">2</span>
                        <span className="vec-cell recycle-cell">1 (takror)</span>
                        <span className="vec-cell recycle-cell">2 (takror)</span>
                      </>
                    ) : (
                      <>
                        <span className="vec-cell highlight-cell">1</span>
                        <span className="vec-cell highlight-cell">2</span>
                        <span className="vec-cell highlight-cell">3</span>
                        <span className="vec-cell warning-cell">1 (ogohlantirish!)</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="vec-line result-line">
                  <span className="vec-tag">A + B =</span>
                  <div className="vec-cells">
                    {vBLen === 2 ? (
                      <>
                        <span className="vec-cell sum-cell">11</span>
                        <span className="vec-cell sum-cell">22</span>
                        <span className="vec-cell sum-cell">31</span>
                        <span className="vec-cell sum-cell">42</span>
                      </>
                    ) : (
                      <>
                        <span className="vec-cell sum-cell">11</span>
                        <span className="vec-cell sum-cell">22</span>
                        <span className="vec-cell sum-cell">33</span>
                        <span className="vec-cell sum-cell">41</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {vBLen === 3 ? (
                <div className="callout callout-warning" style={{ margin: '10px 0 0', fontSize: '.82rem' }}>
                  <strong>⚠️ Warning message:</strong> longer object length is not a multiple of shorter object length.
                </div>
              ) : (
                <div className="callout callout-tip" style={{ margin: '10px 0 0', fontSize: '.82rem' }}>
                  <strong>✅ Mos karrali:</strong> 4 soni 2 ga karrali bo‘lgani uchun R ogohlantirishsiz xavfsiz hisoblaydi.
                </div>
              )}
            </div>

            {/* Tool 3: MongoDB Aggregation Pipeline Step-through */}
            <div className="hub-card interactive-tool-card">
              <div className="tool-title-row">
                <h4>{lang === 'uz' ? '3. MongoDB Aggregation Pipeline' : '3. MongoDB Aggregation Pipeline'}</h4>
                <div className="preset-buttons">
                  {[0, 1, 2, 3].map((step) => (
                    <button
                      key={step}
                      className={`preset-btn ${pipelineStage === step ? 'active-preset' : ''}`}
                      onClick={() => setPipelineStage(step)}
                    >
                      {step === 0 ? 'Boshlang‘ich' : `Qadam ${step}`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pipeline-stepper-view">
                {pipelineStage === 0 && (
                  <div>
                    <span className="pipeline-code-badge">db.movies.find() — Kolleksiya (3 ta hujjat)</span>
                    <pre className="pipeline-snippet">
{`[
  { title: "Inception", year: 2010, rating: 8.8, genres: ["Action", "Sci-Fi"] },
  { title: "Interstellar", year: 2014, rating: 8.7, genres: ["Adventure", "Sci-Fi"] },
  { title: "Old Movie", year: 1980, rating: 7.2, genres: ["Drama"] }
]`}
                    </pre>
                  </div>
                )}

                {pipelineStage === 1 && (
                  <div>
                    <span className="pipeline-code-badge">$match: &#123; rating: &#123; $gte: 8.5 &#125; &#125; — Reytingi past qator elandi</span>
                    <pre className="pipeline-snippet">
{`[
  { title: "Inception", rating: 8.8, genres: ["Action", "Sci-Fi"] },
  { title: "Interstellar", rating: 8.7, genres: ["Adventure", "Sci-Fi"] }
  // "Old Movie" (7.2) filtrlash bosqichida tushib qoldi!
]`}
                    </pre>
                  </div>
                )}

                {pipelineStage === 2 && (
                  <div>
                    <span className="pipeline-code-badge">$unwind: "$genres" — Massiv yoyildi (har bir janr alohida hujjat)</span>
                    <pre className="pipeline-snippet">
{`[
  { title: "Inception", genre: "Action" },
  { title: "Inception", genre: "Sci-Fi" },
  { title: "Interstellar", genre: "Adventure" },
  { title: "Interstellar", genre: "Sci-Fi" }
  // Massivdagi har bir element uchun hujjat dublikat qilindi
]`}
                    </pre>
                  </div>
                )}

                {pipelineStage === 3 && (
                  <div>
                    <span className="pipeline-code-badge">$group: &#123; _id: "$genre", count: &#123; $sum: 1 &#125; &#125; — Guruhlash</span>
                    <pre className="pipeline-snippet">
{`[
  { _id: "Action", count: 1 },
  { _id: "Sci-Fi", count: 2 },      // Ikkala kinoda ham Sci-Fi bor
  { _id: "Adventure", count: 1 }
]`}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'cheatsheets' && (
        <div className="hub-content">
          <div className="sub-hub-tabs">
            <button
              className={`sub-tab-btn ${cheatSection === 'sql' ? 'active' : ''}`}
              onClick={() => setCheatSection('sql')}
            >
              SQL Relational
            </button>
            <button
              className={`sub-tab-btn ${cheatSection === 'mongo' ? 'active' : ''}`}
              onClick={() => setCheatSection('mongo')}
            >
              MongoDB NoSQL
            </button>
            <button
              className={`sub-tab-btn ${cheatSection === 'r' ? 'active' : ''}`}
              onClick={() => setCheatSection('r')}
            >
              R Framework
            </button>
            <button
              className={`sub-tab-btn ${cheatSection === 'py' ? 'active' : ''}`}
              onClick={() => setCheatSection('py')}
            >
              Python / pandas
            </button>
          </div>

          {cheatSection === 'sql' && (
            <div className="hub-card">
              <h4>SQL So‘rovlarining Mantiqiy Bajarilish Tartibi</h4>
              <p style={{ fontSize: '.86rem', color: 'var(--text-dim)', margin: '4px 0 12px' }}>
                {lang === 'uz'
                  ? 'So‘rov matnidagi tartib bilan ma’lumotlar bazasi dvijogi uni hisoblash tartibi farq qiladi:'
                  : 'Execution order differs from writing order — understand why SELECT aliases fail in WHERE:'}
              </p>
              <ol className="sql-exec-order-list">
                <li><strong>1. FROM &amp; JOIN:</strong> {lang === 'uz' ? 'Jadvallar tanlanadi va kartesian/join bilan bog‘lanadi' : 'Tables loaded and joined'}</li>
                <li><strong>2. WHERE:</strong> {lang === 'uz' ? 'Qatorlar shart bo‘yicha elanadi (guruhlashdan oldin!)' : 'Row-level filtering before grouping'}</li>
                <li><strong>3. GROUP BY:</strong> {lang === 'uz' ? 'Qatorlar ko‘rsatilgan ustunlar bo‘yicha guruhlanadi' : 'Bucketing into groups'}</li>
                <li><strong>4. HAVING:</strong> {lang === 'uz' ? 'Guruhlangan natijalar elanadi (agregat funksiyalar: COUNT, AVG)' : 'Group-level filtering with aggregates'}</li>
                <li><strong>5. SELECT:</strong> {lang === 'uz' ? 'Ustunlar proyeksiyalanadi va alias (nom) beriladi' : 'Columns projected and aliases defined'}</li>
                <li><strong>6. DISTINCT:</strong> {lang === 'uz' ? 'Dublikat qatorlar olib tashlanadi' : 'Duplicate rows stripped'}</li>
                <li><strong>7. ORDER BY:</strong> {lang === 'uz' ? 'Tartiblanadi (SELECT aliaslari bu yerda ishlaydi!)' : 'Sorting rows (SELECT aliases valid here!)'}</li>
                <li><strong>8. LIMIT / OFFSET:</strong> {lang === 'uz' ? 'Faqat kerakli miqdordagi qatorlar olinadi' : 'Windowing row count'}</li>
              </ol>
            </div>
          )}

          {cheatSection === 'mongo' && (
            <div className="hub-card">
              <h4>SQL vs MongoDB Ekvivalentlari va Pipeline</h4>
              <table className="mini-data-table">
                <thead>
                  <tr><th>SQL Tushunchasi</th><th>MongoDB Tushunchasi</th><th>Izoh</th></tr>
                </thead>
                <tbody>
                  <tr><td>TABLE</td><td>COLLECTION</td><td>Hujjatlar to‘plami</td></tr>
                  <tr><td>ROW / TUPLE</td><td>DOCUMENT (BSON)</td><td>Kalit-qiymatli obyekt</td></tr>
                  <tr><td>COLUMN</td><td>FIELD</td><td>Hujjat ichidagi maydon</td></tr>
                  <tr><td>PRIMARY KEY</td><td>_id</td><td>Avtomatik ObjectId</td></tr>
                  <tr><td>WHERE condition</td><td>$match: &#123; ... &#125;</td><td>Filtrlash operatori</td></tr>
                  <tr><td>GROUP BY</td><td>$group: &#123; _id: ... &#125;</td><td>Agregatsiyalash</td></tr>
                  <tr><td>JOIN</td><td>$lookup yoki Embedded</td><td>Ichma-ich saqlash afzal</td></tr>
                </tbody>
              </table>
            </div>
          )}

          {cheatSection === 'r' && (
            <div className="hub-card">
              <h4>R Tili Asosiy Qoidalari va Apply Oilasi</h4>
              <ul className="sm-list">
                <li><strong>1-based indexing:</strong> {lang === 'uz' ? 'R da indekslash 1 dan boshlanadi (Python kabi 0 emas).' : '1-based indexing (starts at 1, not 0).'}</li>
                <li><strong>Manfiy indeks tashlab yuboradi:</strong> <code>x[-2]</code> {lang === 'uz' ? '2-elementni olib tashlab, qolganini qaytaradi.' : 'drops element at index 2.'}</li>
                <li><strong>Recycling:</strong> {lang === 'uz' ? 'Amallarda qisqa vektor kattasi uzunligigacha takrorlanadi.' : 'Shorter vector is recycled to longer length.'}</li>
                <li><strong>apply(M, 1, f):</strong> {lang === 'uz' ? 'Matritsa qatorlari bo‘ylab bajaradi.' : 'Row-wise execution on matrix.'}</li>
                <li><strong>apply(M, 2, f):</strong> {lang === 'uz' ? 'Matritsa ustunlari bo‘ylab bajaradi.' : 'Column-wise execution on matrix.'}</li>
                <li><strong>lapply() vs sapply():</strong> <code>lapply</code> {lang === 'uz' ? 'har doim ro‘yxat (list) qaytaradi; ' : 'always returns a list; '} <code>sapply</code> {lang === 'uz' ? 'vektorga soddalashtirishga urinadi.' : 'simplifies to vector if possible.'}</li>
              </ul>
            </div>
          )}

          {cheatSection === 'py' && (
            <div className="hub-card">
              <h4>Python va Pandas Asoslari</h4>
              <ul className="sm-list">
                <li><strong>Slicing [start:stop:step]:</strong> {lang === 'uz' ? 'stop indeksi olinmaydi! a[1:4] faqat 1, 2, 3 indekslarni beradi.' : 'stop index is excluded! a[1:4] gives indices 1, 2, 3.'}</li>
                <li><strong>Aliasing xavfi:</strong> <code>b = a</code> {lang === 'uz' ? 'xotiradagi bitta obyektga havola! Mustaqil nusxa uchun ' : 'is an alias! For a real copy use '} <code>b = a.copy()</code>.</li>
                <li><strong>.loc[] vs .iloc[]:</strong> <code>.loc</code> {lang === 'uz' ? 'nom/label bo‘yicha (oxiri kiradi!); ' : 'is label-based (includes endpoint); '} <code>.iloc</code> {lang === 'uz' ? 'faqat butun sonli pozitsiya bo‘yicha (oxiri kirmaydi!).' : 'is integer-position based (excludes endpoint).'}</li>
                <li><strong>Scikit-learn qoidasi:</strong> <code>fit()</code> {lang === 'uz' ? 'faqat train data ustida o‘rganadi; test data ustida faqat ' : 'learns parameters on train; on test only run '} <code>predict()</code> {lang === 'uz' ? 'chaqiriladi!' : '!'}</li>
              </ul>
            </div>
          )}
        </div>
      )}

      {activeTab === 'traps' && (
        <div className="hub-content">
          <div className="traps-list">
            <div className="trap-item">
              <span className="trap-num">1</span>
              <div>
                <strong>{lang === 'uz' ? 'R: Manfiy indekslash (x[-1])' : 'R: Negative indexing (x[-1])'}</strong>
                <p>
                  {lang === 'uz'
                    ? 'Python da x[-1] eng oxirgi elementni olsa, R da x[-1] 1-elementni O‘CHIRIB TASHAB qolganini qaytaradi!'
                    : 'In Python x[-1] gets the last element, but in R x[-1] EXCLUDES the first element! A massive exam trap.'}
                </p>
              </div>
            </div>

            <div className="trap-item">
              <span className="trap-num">2</span>
              <div>
                <strong>{lang === 'uz' ? 'SQL: COUNT(*) vs COUNT(ustun)' : 'SQL: COUNT(*) vs COUNT(column)'}</strong>
                <p>
                  {lang === 'uz'
                    ? 'COUNT(*) NULL bo‘lgan qatorlarni ham sanaydi. COUNT(ustun_nomi) esa faqat NULL bo‘lmagan qiymatlarni sanaydi!'
                    : 'COUNT(*) counts all rows including NULLs; COUNT(col) strictly counts non-NULL entries.'}
                </p>
              </div>
            </div>

            <div className="trap-item">
              <span className="trap-num">3</span>
              <div>
                <strong>{lang === 'uz' ? 'MongoDB: Maydon qiymati oldidagi dollar ($)' : 'MongoDB: The dollar sign ($) before field names'}</strong>
                <p>
                  {lang === 'uz'
                    ? 'Pipeline ichida ($group, $project) maydonning *qiymatiga* murojaat qilish uchun "$title" yoziladi. Kalit nomiga esa quotesiz "title" yoziladi.'
                    : 'In pipeline stages ($group, $project) use "$field" to read its value, but "field" without $ for the key name.'}
                </p>
              </div>
            </div>

            <div className="trap-item">
              <span className="trap-num">4</span>
              <div>
                <strong>{lang === 'uz' ? 'SQL: WHERE va HAVING farqi' : 'SQL: WHERE vs HAVING distinction'}</strong>
                <p>
                  {lang === 'uz'
                    ? 'WHERE guruhlashdan oldin alohida qatorlarni filtrlaydi (agregat funksiya ishlatib bo‘lmaydi). HAVING esa GROUP BY dan keyin guruhlarni filtrlaydi.'
                    : 'WHERE filters rows before aggregation (no COUNT/AVG allowed); HAVING filters aggregated group metrics.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
