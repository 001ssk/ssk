import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import './App.css'

function App() {
  const [search, setSearch] = useState('')
  const [selectedModel, setSelectedModel] = useState(null)
  const [activeTag, setActiveTag] = useState('all')
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [copiedBtn, setCopiedBtn] = useState(null)
  const [cars, setCars] = useState([])
  const [faults, setFaults] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCars()
  }, [])

  const fetchCars = async () => {
    const { data, error } = await supabase
      .from('cars')
      .select('*')
      .order('name')

    if (!error) {
      setCars(data || [])
    }
    setLoading(false)
  }

  const fetchFaults = async (carId) => {
    const { data, error } = await supabase
      .from('faults')
      .select('*')
      .eq('car_id', carId)

    if (!error) {
      setFaults(data || [])
    }
  }

  const carNames = cars.map(c => c.name)

  const queryParams = new URLSearchParams(window.location.search)
  const robotModel = queryParams.get('model')
  const robotProblem = queryParams.get('problem')

  useEffect(() => {
    if (robotModel && carNames.includes(robotModel)) {
      setSearch(robotModel)
      const car = cars.find(c => c.name === robotModel)
      if (car) {
        setSelectedModel(car)
        fetchFaults(car.id)
      }
    }
  }, [cars])

  const handleSearch = (value) => {
    setSearch(value)
    if (value.trim()) {
      const matches = carNames.filter(m =>
        m.toLowerCase().includes(value.toLowerCase())
      )
      setSuggestions(matches)
      setShowSuggestions(matches.length > 0)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }

  const selectModel = (name) => {
    setSearch(name)
    const car = cars.find(c => c.name === name)
    if (car) {
      setSelectedModel(car)
      fetchFaults(car.id)
    }
    setSuggestions([])
    setShowSuggestions(false)
  }

  const clearSearch = () => {
    setSearch('')
    setSuggestions([])
    setShowSuggestions(false)
  }

  const closeResults = () => {
    setSelectedModel(null)
    setFaults([])
  }

  const copyToClipboard = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedBtn(id)
      setTimeout(() => setCopiedBtn(null), 2000)
    } catch (err) {
      console.error('Kopeerimine ebaõnnestus', err)
    }
  }

  const visibleFaults = faults.filter(f =>
    activeTag === 'all' || f.tags?.includes(activeTag)
  )

  const totalMin = visibleFaults.reduce((sum, f) => sum + f.estimate_min, 0)
  const totalMax = visibleFaults.reduce((sum, f) => sum + f.estimate_max, 0)
  const avgMin = visibleFaults.length ? Math.round(totalMin / visibleFaults.length) : 0
  const avgMax = visibleFaults.length ? Math.round(totalMax / visibleFaults.length) : 0
  const avgCenter = Math.round((avgMin + avgMax) / 2)

  const TAG_LABELS = {
    mootor: 'mootor',
    pidurid: 'pidurid',
    vedrustus: 'vedrustus',
    elekter: 'elekter',
    koputus: 'koputus',
    leke: 'leked'
  }

  const symptomCount = {}
  visibleFaults.forEach(f => f.tags?.forEach(t => symptomCount[t] = (symptomCount[t] || 0) + 1))
  const topTag = Object.entries(symptomCount).sort((a, b) => b[1] - a[1])[0]
  const topLabel = topTag ? TAG_LABELS[topTag[0]] || topTag[0] : '—'

  const costPriority = { odav: 1, kesk: 2, kallis: 3 }
  const dominantFault = visibleFaults.reduce((best, f) => {
    if (!best || costPriority[f.cost_level] > costPriority[best.cost_level]) return f
    return best
  }, null)

  const riskText = dominantFault
    ? dominantFault.cost_level === 'kallis' ? 'Kõrge risk'
      : dominantFault.cost_level === 'kesk' ? 'Keskmine risk' : 'Madal risk'
    : '—'

  const actionText = dominantFault
    ? dominantFault.cost_level === 'kallis'
      ? 'Küsi esmalt põhjalik diagnoos ja kontrolli olulised osad.'
      : dominantFault.cost_level === 'kesk'
        ? 'Kontrolli kõigepealt märgitud elemendid ja varuosa kättesaadavus.'
        : 'Alusta väiksematest kontrollidest ja vaata hooldusvajadusi.'
    : 'Vali mudel, et näha juhiseid.'

  const tags = ['all', 'mootor', 'pidurid', 'vedrustus', 'elekter', 'koputus', 'leke']
  const tagLabels = { all: 'Kõik', mootor: 'Mootor', pidurid: 'Pidurid', vedrustus: 'Vedrustus', elekter: 'Elektri', koputus: 'Koputus', leke: 'Lekked' }

  if (loading) {
    return (
      <div className="loading">
        <p>Laadin andmeid...</p>
      </div>
    )
  }

  return (
    <>
      <header>
        <div className="header-inner">
          <span className="header-pill">Autoabi info</span>
          <h1>FixMyCar</h1>
          <p className="subtitle">Leia kiiresti levinud probleemid, ligikaudne remondikulu ja sobivad varuosade poed.</p>
          <div className="hero-actions">
            <a className="hero-btn primary" href="#search-panel">Alusta otsimist</a>
          </div>
        </div>
      </header>

      <div className="container">
        <section className="info-strip">
          <div className="info-card">
            <strong>Tüüpvigade otsing</strong>
            <span>Kiired soovitused erinevate mudelite järgi.</span>
          </div>
          <div className="info-card">
            <strong>Ligikaudne kulu</strong>
            <span>Vaata, kui palju remont umbes maksma võib minna.</span>
          </div>
        </section>

        <section className="persona-strip">
          <div className="persona-card">
            <h3>Kiire abi</h3>
            <p>Neile, kes soovivad kiiresti aru saada, mis võib probleemi põhjustada.</p>
          </div>
          <div className="persona-card">
            <h3>Põhjalik kontroll</h3>
            <p>Neile, kes soovivad võrrelda kulusid, märke ja järgmist sammu.</p>
          </div>
        </section>

        <section className="workflow-section">
          <div className="workflow-card">
            <div className="workflow-icon">1</div>
            <h3>Vali auto</h3>
            <p>Otsi mudelit või klõpsa soovitatud variandil.</p>
          </div>
          <div className="workflow-card">
            <div className="workflow-icon">2</div>
            <h3>Vaata tüüpvigu</h3>
            <p>Filtreeri sümptomeid ja võrdle erinevaid probleeme.</p>
          </div>
          <div className="workflow-card">
            <div className="workflow-icon">3</div>
            <h3>Leia varuosa</h3>
            <p>Mine otse Eesti e-poodidesse, kus osad kättesaadavad on.</p>
          </div>
        </section>

        <section className="search-panel" id="search-panel">
          <div className="search-box">
            <input
              type="text"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Otsi autot või mudelit..."
            />
            {search && (
              <button className="clear-btn visible" onClick={clearSearch}>✕</button>
            )}
            {showSuggestions && (
              <div className="suggestions show">
                {suggestions.map(model => (
                  <button
                    key={model}
                    className="suggestion-item"
                    onClick={() => selectModel(model)}
                  >
                    {model}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {selectedModel && (
          <section className="results">
            <div className="results-header">
              <span>{selectedModel.name}</span>
              <button className="close-results" onClick={closeResults}>✕</button>
            </div>
            <div className="results-meta">
              <div>
                <span className="meta-label">Tüüpvigade arv</span>
                <strong>{visibleFaults.length}</strong>
              </div>
              <div>
                <span className="meta-label">Keskmine kulu</span>
                <strong>{avgCenter}€</strong>
              </div>
              <div>
                <span className="meta-label">Levinud sümptom</span>
                <strong>{topLabel}</strong>
              </div>
            </div>
            <div className="insight-strip">
              <div className="insight-card">
                <span className="meta-label">Soovitus</span>
                <strong>{actionText}</strong>
              </div>
              <div className="insight-card">
                <span className="meta-label">Riskitase</span>
                <strong>{riskText}</strong>
              </div>
              <div className="insight-card">
                <span className="meta-label">Peamine märk</span>
                <strong>{topLabel}</strong>
              </div>
            </div>
            <div className="helper-panel">
              <div className="helper-label">Sümptomid / probleemid</div>
              <div className="tag-row">
                {tags.map(tag => (
                  <button
                    key={tag}
                    className={`tag-btn ${activeTag === tag ? 'active' : ''}`}
                    onClick={() => setActiveTag(tag)}
                  >
                    {tagLabels[tag]}
                  </button>
                ))}
              </div>
            </div>
            <div className="fault-list">
              {visibleFaults.length === 0 ? (
                <p>Selle kategooria jaoks ei ole praegu ühtegi sobivat tüüpviga.</p>
              ) : (
                visibleFaults.map((fault, i) => (
                  <div key={fault.id || i} className={`fault-card ${fault.cost_level}`}>
                    <h3>{fault.title}</h3>
                    <p>{fault.description}</p>
                    <div className="card-actions">
                      <span className={`cost ${fault.cost_level}`}>
                        {fault.cost_level.toUpperCase()}
                      </span>
                      <button
                        className={`copy-btn ${copiedBtn === fault.id ? 'copied' : ''}`}
                        onClick={() => copyToClipboard(fault.search_query, fault.id)}
                      >
                        {copiedBtn === fault.id ? '✅ Kopeeritud!' : '📋 Kopeeri otsing'}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="estimate-panel">
              <strong>Ligikaudne remondikulu</strong>
              <div className="estimate-summary">
                <div className="estimate-range">
                  {visibleFaults.length ? `${avgMin}€ – ${avgMax}€` : 'Ei leitud'}
                </div>
                <span className="summary-pill">Ühe tüüpvigade kohta</span>
              </div>
              <div className="estimate-note">
                {visibleFaults.length
                  ? `Ligikaudne vahemik ${visibleFaults.length} valitud tüüpviga kohta.`
                  : 'Selle kategooria jaoks ei ole praegu ühtegi sobivat tüüpviga.'
                }
              </div>
            </div>
            <div className="stores">
              <p className="stores-title"><strong>Otsi varuosi:</strong></p>
              <div className="stores-grid">
                <a href="https://iparts.ee/" target="_blank" rel="noopener noreferrer">iParts</a>
                <a href="https://www.fixus.ee/" target="_blank" rel="noopener noreferrer">Fixus</a>
                <a href="https://automaailm.ee/" target="_blank" rel="noopener noreferrer">Automaailm</a>
              </div>
            </div>
          </section>
        )}
      </div>

      <div className="robot-launcher">
        <a href="robot-help.html" title="Ava autoabi robotileht">🤖</a>
      </div>
    </>
  )
}

export default App
