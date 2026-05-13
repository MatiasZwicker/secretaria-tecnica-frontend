function Home({ onNavigate }) {
  const cards = [
    { key: 'dashboard', icon: '📊', title: 'Dashboard', desc: 'Estadísticas generales de la plataforma' },
    { key: 'list', icon: '👥', title: 'Jugadores', desc: 'Explorá y gestioná todos los perfiles' },
    { key: 'form', icon: '📋', title: 'Cargar informe', desc: 'Nuevo informe técnico de scouting' },
    { key: 'seguimiento', icon: '📌', title: 'Seguimiento', desc: 'Estado y progreso de cada jugador' },
    { key: 'comparar', icon: '⚖️', title: 'Comparar jugadores', desc: 'Compará perfiles lado a lado' },
  ]

  return (
    <div className="home">
      <div className="home-inner">
        <div className="home-left">
          <div className="home-logo-wrap">
            <div className="home-logo-ring" />
            <div className="home-logo-glow" />
            <img src="/logo.png" alt="Secretaría Técnica" className="home-logo" />
          </div>
          <div className="home-brand">
            <div className="home-badge">Scouting Personal</div>
            <h1 className="home-title">
              <span className="home-title-line">Secretaría</span>
              <span className="home-title-line">Técnica</span>
            </h1>
            <div className="home-divider" />
            <p className="home-desc">
              Gestioná perfiles, informes y comparaciones de jugadores desde una plataforma
              profesional pensada para el análisis futbolístico.
            </p>
            <p className="home-desc-secondary">
              Centralizá datos, seguimiento y evaluaciones en un solo lugar.
            </p>
          </div>
        </div>

        <div className="home-right">
          {cards.map((card) => (
            <button key={card.key} className="home-card" onClick={() => onNavigate(card.key)}>
              <span className="home-card-icon">{card.icon}</span>
              <div className="home-card-body">
                <span className="home-card-title">{card.title}</span>
                <span className="home-card-desc">{card.desc}</span>
              </div>
              <span className="home-card-arrow">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 4l4 4-4 4" />
                </svg>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home
