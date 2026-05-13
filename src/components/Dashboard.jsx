import { useState, useEffect } from 'react'

const API = 'http://localhost:8080/api/dashboard'

function Dashboard() {
  const [data, setData] = useState(null)

  useEffect(() => {
    fetch(API)
      .then((r) => r.json())
      .then(setData)
      .catch(() => {})
  }, [])

  if (!data) {
    return <div className="dashboard-loading">Cargando dashboard...</div>
  }

  return (
    <div className="dashboard">
      <div className="dashboard-hero">
        <img src="/logo.png" alt="Secretaría Técnica" className="dashboard-logo" />
        <h2>Dashboard</h2>
        <p>Estadísticas generales de la plataforma</p>
      </div>

      <div className="dashboard-cards">
        <div className="dash-card">
          <div className="dash-card-icon gold">&#9679;</div>
          <div className="dash-card-body">
            <span className="dash-card-value">{data.totalPerfiles}</span>
            <span className="dash-card-label">Perfiles de jugadores</span>
          </div>
        </div>
        <div className="dash-card">
          <div className="dash-card-icon gold">&#9679;</div>
          <div className="dash-card-body">
            <span className="dash-card-value">{data.totalInformes}</span>
            <span className="dash-card-label">Informes cargados</span>
          </div>
        </div>
        <div className="dash-card">
          <div className="dash-card-icon gold">&#9679;</div>
          <div className="dash-card-body">
            <span className="dash-card-value">{data.promedioCalificacionGeneral}</span>
            <span className="dash-card-label">Calificación promedio</span>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dash-section">
          <h3>Informes por scout</h3>
          <div className="dash-list">
            {Object.entries(data.informesPorScout || {}).map(([scout, count]) => (
              <div key={scout} className="dash-list-item">
                <span>{scout}</span>
                <span className="dash-badge">{count}</span>
              </div>
            ))}
            {Object.keys(data.informesPorScout || {}).length === 0 && (
              <p className="dash-empty">Sin datos</p>
            )}
          </div>
        </div>

        <div className="dash-section">
          <h3>Perfiles por posición</h3>
          <div className="dash-list">
            {Object.entries(data.perfilesPorPosicion || {}).map(([pos, count]) => (
              <div key={pos} className="dash-list-item">
                <span>{pos}</span>
                <span className="dash-badge">{count}</span>
              </div>
            ))}
            {Object.keys(data.perfilesPorPosicion || {}).length === 0 && (
              <p className="dash-empty">Sin datos</p>
            )}
          </div>
        </div>

        <div className="dash-section">
          <h3>Perfiles por potencial</h3>
          <div className="dash-list">
            {Object.entries(data.perfilesPorPotencial || {}).map(([pot, count]) => (
              <div key={pot} className="dash-list-item">
                <span>{pot}</span>
                <span className="dash-badge">{count}</span>
              </div>
            ))}
            {Object.keys(data.perfilesPorPotencial || {}).length === 0 && (
              <p className="dash-empty">Sin datos</p>
            )}
          </div>
        </div>

        <div className="dash-section">
          <h3>Perfiles por estado</h3>
          <div className="dash-list">
            {Object.entries(data.perfilesPorEstadoSeguimiento || {}).map(([estado, count]) => (
              <div key={estado} className="dash-list-item">
                <span>{estado}</span>
                <span className="dash-badge">{count}</span>
              </div>
            ))}
            {Object.keys(data.perfilesPorEstadoSeguimiento || {}).length === 0 && (
              <p className="dash-empty">Sin datos</p>
            )}
          </div>
        </div>
      </div>

      <div className="dash-section full">
        <h3>Últimos informes cargados</h3>
        <div className="dash-table-wrapper">
          <table className="dash-table">
            <thead>
              <tr>
                <th>Jugador</th>
                <th>Scout</th>
                <th>Calificación</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {data.ultimosInformes?.map((item) => (
                <tr key={item.id}>
                  <td>{item.jugador}</td>
                  <td>{item.scout}</td>
                  <td><span className="dash-cal">{item.calificacion}</span></td>
                  <td>{item.fecha ? new Date(item.fecha).toLocaleDateString('es-AR') : '-'}</td>
                </tr>
              ))}
              {(!data.ultimosInformes || data.ultimosInformes.length === 0) && (
                <tr><td colSpan="4" className="dash-empty">Sin datos</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
