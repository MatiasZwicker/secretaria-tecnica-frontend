import { useState, useEffect } from 'react'

const API = 'http://localhost:8080/api/perfiles-jugadores'

const ESTADOS = {
  A_SEGUIR: { label: 'A seguir', color: '#58a6ff' },
  EN_OBSERVACION: { label: 'En observación', color: '#d29922' },
  COMPLETADO: { label: 'Completados', color: '#3fb950' },
  DESCARTADO: { label: 'Descartados', color: '#f85149' },
}

function Seguimiento({ onSelectProfile }) {
  const [perfiles, setPerfiles] = useState([])

  useEffect(() => {
    fetch(API)
      .then((r) => r.json())
      .then(setPerfiles)
      .catch(() => {})
  }, [])

  const agrupados = {}
  Object.keys(ESTADOS).forEach((key) => { agrupados[key] = [] })
  perfiles.forEach((p) => {
    const estado = p.estadoSeguimiento || 'SIN_ESTADO'
    if (agrupados[estado]) agrupados[estado].push(p)
  })

  return (
    <div className="seguimiento">
      <div className="section-header">
        <h2>Seguimiento de jugadores</h2>
        <p>Gestioná el estado de cada jugador</p>
      </div>

      <div className="seguimiento-grid">
        {Object.entries(ESTADOS).map(([key, config]) => (
          <div key={key} className="seguimiento-columna">
            <div className="seguimiento-header" style={{ borderColor: config.color }}>
              <span className="seguimiento-titulo" style={{ color: config.color }}>{config.label}</span>
              <span className="seguimiento-count" style={{ background: config.color, color: '#000' }}>{agrupados[key]?.length || 0}</span>
            </div>
            <div className="seguimiento-lista">
              {agrupados[key]?.length === 0 && (
                <p className="seguimiento-vacio">Sin jugadores</p>
              )}
              {agrupados[key]?.map((p) => (
                <div key={p.id} className="seguimiento-card" onClick={() => onSelectProfile?.(p)}>
                  <div className="seguimiento-card-nombre">{p.nombre} {p.apellido}</div>
                  <div className="seguimiento-card-info">
                    {p.posicion && <span>{p.posicion}</span>}
                    {p.clubActual && <span>{p.clubActual}</span>}
                  </div>
                  {p.potencialGeneral && (
                    <span className="seguimiento-potencial">{p.potencialGeneral}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Seguimiento
