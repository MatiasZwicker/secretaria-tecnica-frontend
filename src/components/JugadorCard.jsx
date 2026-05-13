function JugadorCard({ perfil, onSelect, onEdit, onDelete }) {
  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'A_SEGUIR': return '#58a6ff'
      case 'EN_OBSERVACION': return '#d29922'
      case 'COMPLETADO': return '#3fb950'
      case 'DESCARTADO': return '#f85149'
      default: return '#555'
    }
  }

  const getPotencialStars = (pot) => {
    switch (pot) {
      case 'MUY_ALTO': return 4
      case 'ALTO': return 3
      case 'MEDIO': return 2
      case 'BAJO': return 1
      default: return 0
    }
  }

  const cantInformes = perfil.informes?.length || 0

  return (
    <div className="jugador-card" onClick={() => onSelect(perfil)}>
      <div className="card-top">
        <div>
          <div className="card-name">{perfil.nombre} {perfil.apellido}</div>
          {perfil.posicion && <div className="card-posicion">{perfil.posicion}</div>}
        </div>
        {perfil.estadoSeguimiento && perfil.estadoSeguimiento !== 'SIN_ESTADO' && (
          <div className="estado-badge" style={{ backgroundColor: getEstadoColor(perfil.estadoSeguimiento) }}>
            {perfil.estadoSeguimiento.replace('_', ' ')}
          </div>
        )}
      </div>

      <div className="card-body">
        {perfil.clubActual && (
          <div className="card-info">
            <span className="label">Club</span>
            <span className="dot">&#9679;</span>
            {perfil.clubActual}
          </div>
        )}
        {perfil.nacionalidad && (
          <div className="card-info">
            <span className="label">Nacionalidad</span>
            <span className="dot">&#9679;</span>
            {perfil.nacionalidad}
          </div>
        )}
        {perfil.edad && (
          <div className="card-info">
            <span className="label">Edad</span>
            <span className="dot">&#9679;</span>
            {perfil.edad} años
          </div>
        )}
        {perfil.liga && (
          <div className="card-info">
            <span className="label">Liga</span>
            <span className="dot">&#9679;</span>
            {perfil.liga}
          </div>
        )}
        {perfil.potencialGeneral && (
          <div className="card-info">
            <span className="label">Potencial</span>
            <span className="dot">&#9679;</span>
            {'★'.repeat(getPotencialStars(perfil.potencialGeneral)) + '☆'.repeat(4 - getPotencialStars(perfil.potencialGeneral))}
          </div>
        )}
        <div className="card-info" style={{ color: cantInformes > 0 ? '#d4af37' : '#666' }}>
          <span className="label">Informes</span>
          <span className="dot">&#9679;</span>
          {cantInformes}
        </div>
      </div>

      <div className="card-actions">
        <button className="btn-card" onClick={() => onSelect(perfil)}>Ver perfil</button>
        {onEdit && <button className="btn-card" onClick={(e) => { e.stopPropagation(); onEdit(perfil) }}>Editar</button>}
        {onDelete && <button className="btn-card danger" onClick={(e) => { e.stopPropagation(); onDelete(perfil.id) }}>Eliminar</button>}
      </div>
    </div>
  )
}

export default JugadorCard
