import { useState } from 'react'
import JugadorCard from './JugadorCard'

const POSICIONES = [
  'Arquero', 'Defensor Central', 'Lateral Derecho', 'Lateral Izquierdo',
  'Mediocampista Defensivo', 'Mediocampista Central', 'Mediocampista Ofensivo',
  'Extremo Derecho', 'Extremo Izquierdo', 'Delantero Centro', 'Segundo Delantero',
]
const POTENCIALES = ['BAJO', 'MEDIO', 'ALTO', 'MUY_ALTO']
const ESTADOS = ['SIN_ESTADO', 'A_SEGUIR', 'EN_OBSERVACION', 'COMPLETADO', 'DESCARTADO']

function JugadorList({ perfiles, onSelect, onEditProfile, onDeleteProfile }) {
  const [busqueda, setBusqueda] = useState('')
  const [filtroPosicion, setFiltroPosicion] = useState('')
  const [filtroPotencial, setFiltroPotencial] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('')
  const [filtroLiga, setFiltroLiga] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const perfilesFiltrados = perfiles.filter((p) => {
    const texto = busqueda.toLowerCase()
    if (texto) {
      const match =
        (p.nombre?.toLowerCase().includes(texto) ||
         p.apellido?.toLowerCase().includes(texto) ||
         p.posicion?.toLowerCase().includes(texto) ||
         p.clubActual?.toLowerCase().includes(texto) ||
         p.nacionalidad?.toLowerCase().includes(texto) ||
         p.liga?.toLowerCase().includes(texto))
      if (!match) return false
    }
    if (filtroPosicion && p.posicion !== filtroPosicion) return false
    if (filtroPotencial && p.potencialGeneral !== filtroPotencial) return false
    if (filtroEstado && p.estadoSeguimiento !== filtroEstado) return false
    if (filtroLiga && p.liga?.toLowerCase() !== filtroLiga.toLowerCase()) return false
    return true
  })

  const limpiarFiltros = () => {
    setFiltroPosicion(''); setFiltroPotencial(''); setFiltroEstado('')
    setFiltroLiga(''); setBusqueda('')
  }

  const hayFiltros = filtroPosicion || filtroPotencial || filtroEstado || filtroLiga

  if (perfiles.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">+</div>
        <h3>No hay jugadores cargados</h3>
        <p>Cargá el primer informe para comenzar a gestionar tu base de datos.</p>
      </div>
    )
  }

  return (
    <div className="jugador-list">
      <div className="search-bar">
        <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
        <input className="search-input" type="text" placeholder="Buscar por nombre, posición, club, liga, país..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        {busqueda && <button className="search-clear" onClick={() => setBusqueda('')}>&times;</button>}
        <button className={`btn-filtros ${showFilters || hayFiltros ? 'active' : ''}`} onClick={() => setShowFilters(!showFilters)}>
          Filtros {hayFiltros ? `(${[filtroPosicion, filtroPotencial, filtroEstado, filtroLiga].filter(Boolean).length})` : ''}
        </button>
      </div>

      {showFilters && (
        <div className="filters-panel">
          <div className="filters-grid">
            <div className="filter-group">
              <label>Posición</label>
              <select value={filtroPosicion} onChange={(e) => setFiltroPosicion(e.target.value)}>
                <option value="">Todas</option>
                {POSICIONES.map((p) => (<option key={p} value={p}>{p}</option>))}
              </select>
            </div>
            <div className="filter-group">
              <label>Potencial</label>
              <select value={filtroPotencial} onChange={(e) => setFiltroPotencial(e.target.value)}>
                <option value="">Todos</option>
                {POTENCIALES.map((p) => (<option key={p} value={p}>{p}</option>))}
              </select>
            </div>
            <div className="filter-group">
              <label>Estado seguimiento</label>
              <select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}>
                <option value="">Todos</option>
                {ESTADOS.map((e) => (<option key={e} value={e}>{e.replace('_', ' ')}</option>))}
              </select>
            </div>
            <div className="filter-group">
              <label>Liga</label>
              <input value={filtroLiga} onChange={(e) => setFiltroLiga(e.target.value)} placeholder="Nombre de liga" />
            </div>
          </div>
          {hayFiltros && <button className="btn btn-secondary" style={{ marginTop: '0.5rem', padding: '0.4rem 1rem', fontSize: '0.8rem' }} onClick={limpiarFiltros}>Limpiar filtros</button>}
        </div>
      )}

      <div className="search-results-count">
        {perfilesFiltrados.length} de {perfiles.length} resultado{perfilesFiltrados.length !== 1 ? 's' : ''}
      </div>

      {perfilesFiltrados.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">?</div>
          <h3>No se encontraron jugadores</h3>
          <p>Probá cambiar los filtros o el término de búsqueda</p>
        </div>
      ) : (
        <div className="cards-grid">
          {perfilesFiltrados.map((p) => (
            <JugadorCard
              key={p.id}
              perfil={p}
              onSelect={onSelect}
              onEdit={onEditProfile}
              onDelete={onDeleteProfile}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default JugadorList
