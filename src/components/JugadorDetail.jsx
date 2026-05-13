import { useState, useEffect } from 'react'
import StarRating from './StarRating'
import { exportPDF } from './ExportInformePDF'

const API_INFORMES_POR_JUGADOR = (id) => `http://localhost:8080/api/informes/por-jugador/${id}`
const API_PERFIL = (id) => `http://localhost:8080/api/perfiles-jugadores/${id}`

const STAR_FIELDS = [
  { key: 'tecnica', label: 'Técnica' },
  { key: 'velocidad', label: 'Velocidad' },
  { key: 'fisico', label: 'Físico' },
  { key: 'inteligenciaTactica', label: 'Int. táctica' },
  { key: 'pegada', label: 'Pegada' },
  { key: 'personalidad', label: 'Personalidad' },
  { key: 'caracteristicasDefensivas', label: 'Cual. defensivas' },
  { key: 'caracteristicasOfensivas', label: 'Cual. ofensivas' },
  { key: 'regate', label: 'Regate' },
  { key: 'pases', label: 'Pases' },
  { key: 'remates', label: 'Remates' },
  { key: 'juegoAereo', label: 'Juego aéreo' },
  { key: 'marca', label: 'Marca' },
  { key: 'presion', label: 'Presión' },
  { key: 'tomaDecisiones', label: 'Toma decisiones' },
  { key: 'lecturaJuego', label: 'Lectura juego' },
  { key: 'unoContraUno', label: '1 vs 1' },
  { key: 'centros', label: 'Centros' },
  { key: 'definicion', label: 'Definición' },
]

function formatDate(d) {
  if (!d) return '-'
  const date = new Date(d)
  return date.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

function JugadorDetail({ perfilId, onBack }) {
  const [perfil, setPerfil] = useState(null)
  const [informes, setInformes] = useState([])
  const [informeExpandido, setInformeExpandido] = useState(null)

  useEffect(() => {
    if (!perfilId) return
    fetch(API_PERFIL(perfilId)).then((r) => r.json()).then(setPerfil).catch(() => {})
    fetch(API_INFORMES_POR_JUGADOR(perfilId)).then((r) => r.json()).then(setInformes).catch(() => {})
  }, [perfilId])

  if (!perfil) return <div className="empty-state"><h3>Cargando...</h3></div>

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'A_SEGUIR': return '#58a6ff'
      case 'EN_OBSERVACION': return '#d29922'
      case 'COMPLETADO': return '#3fb950'
      case 'DESCARTADO': return '#f85149'
      default: return '#555'
    }
  }

  return (
    <div className="jugador-detail">
      <div className="detail-top-bar">
        <button className="btn-back" onClick={onBack}>&larr; Volver</button>
      </div>

      <div className="detail-header-card">
        <div className="detail-name-section">
          <h1>{perfil.nombre} {perfil.apellido}</h1>
          {perfil.posicion && <span className="detail-posicion">{perfil.posicion}</span>}
          {perfil.estadoSeguimiento && perfil.estadoSeguimiento !== 'SIN_ESTADO' && (
            <span className="detail-estado-badge" style={{ backgroundColor: getEstadoColor(perfil.estadoSeguimiento) }}>
              {perfil.estadoSeguimiento.replace('_', ' ')}
            </span>
          )}
        </div>
        <div className="detail-stats">
          <div className="detail-stat">
            <span className="detail-stat-value">{informes.length}</span>
            <span className="detail-stat-label">Informes</span>
          </div>
        </div>
      </div>

      <div className="detail-grids">
        <div className="detail-grid-container">
          <div className="detail-grid-title">Datos personales</div>
          <div className="detail-grid">
            {perfil.edad && <div className="detail-item"><span className="detail-label">Edad</span><span className="detail-value">{perfil.edad} años</span></div>}
            {perfil.nacionalidad && <div className="detail-item"><span className="detail-label">Nacionalidad</span><span className="detail-value">{perfil.nacionalidad}</span></div>}
            {perfil.altura && <div className="detail-item"><span className="detail-label">Altura</span><span className="detail-value">{perfil.altura} m</span></div>}
            {perfil.piernaHabil && <div className="detail-item"><span className="detail-label">Pierna hábil</span><span className="detail-value">{perfil.piernaHabil}</span></div>}
          </div>
        </div>
        <div className="detail-grid-container">
          <div className="detail-grid-title">Datos deportivos</div>
          <div className="detail-grid">
            {perfil.posicion && <div className="detail-item"><span className="detail-label">Posición</span><span className="detail-value">{perfil.posicion}</span></div>}
            {perfil.posicionSecundaria && <div className="detail-item"><span className="detail-label">Posición sec.</span><span className="detail-value">{perfil.posicionSecundaria}</span></div>}
            {perfil.clubActual && <div className="detail-item"><span className="detail-label">Club actual</span><span className="detail-value">{perfil.clubActual}</span></div>}
            {perfil.liga && <div className="detail-item"><span className="detail-label">Liga</span><span className="detail-value">{perfil.liga}</span></div>}
            {perfil.potencialGeneral && <div className="detail-item"><span className="detail-label">Potencial</span><span className="detail-value">{perfil.potencialGeneral}</span></div>}
          </div>
        </div>
      </div>

      {perfil.linkVideoGeneral && (
        <div className="detail-section-card">
          <h3>Video general</h3>
          <a href={perfil.linkVideoGeneral} target="_blank" rel="noopener noreferrer" className="video-link">Ver video</a>
        </div>
      )}

      <div className="detail-informes">
        <h3>Informes ({informes.length})</h3>

        {informes.length === 0 && (
          <div className="empty-state" style={{ padding: '2rem' }}>
            <p>Este jugador no tiene informes cargados.</p>
          </div>
        )}

        {informes.map((inf) => (
          <div key={inf.id} className={`informe-card ${informeExpandido === inf.id ? 'expanded' : ''}`}>
            <div className="informe-header" onClick={() => setInformeExpandido(informeExpandido === inf.id ? null : inf.id)}>
              <div className="informe-header-left">
                <span className="informe-scout">{inf.scout?.nombre} {inf.scout?.apellido}</span>
                <span className="informe-fecha">{formatDate(inf.fechaInforme)}</span>
              </div>
              <div className="informe-header-right">
                {inf.calificacionGeneral && <span className="informe-cal">{inf.calificacionGeneral}</span>}
                {inf.potencial && <span className="informe-potencial">{inf.potencial}</span>}
                <span className="informe-expand-icon">{informeExpandido === inf.id ? '▲' : '▼'}</span>
              </div>
            </div>

            {informeExpandido === inf.id && (
              <div className="informe-body">
                {inf.descripcion && (
                  <div className="informe-section">
                    <strong>Descripción técnica</strong>
                    <p>{inf.descripcion}</p>
                  </div>
                )}
                {inf.observaciones && (
                  <div className="informe-section">
                    <strong>Observaciones</strong>
                    <p>{inf.observaciones}</p>
                  </div>
                )}
                <div className="informe-stars">
                  {STAR_FIELDS.map((f) => (
                    <div key={f.key} className="informe-star-row">
                      <span className="informe-star-label">{f.label}</span>
                      <StarRating value={inf[f.key] || 0} readonly />
                    </div>
                  ))}
                </div>
                <button className="btn btn-gold-sm" style={{ marginTop: '1rem' }} onClick={() => exportPDF(inf, perfil)}>
                  Exportar PDF
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default JugadorDetail
