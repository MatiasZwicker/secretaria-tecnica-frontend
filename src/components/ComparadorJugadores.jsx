import { useState, useEffect } from 'react'

const API_PERFILES = 'http://localhost:8080/api/perfiles-jugadores'
const API_RESUMEN = (id) => `${API_PERFILES}/${id}/resumen`

const CAMPOS_COMPARACION = [
  { key: 'edad', label: 'Edad' },
  { key: 'nacionalidad', label: 'Nacionalidad' },
  { key: 'liga', label: 'Liga' },
  { key: 'clubActual', label: 'Club actual' },
  { key: 'posicion', label: 'Posición' },
  { key: 'posicionSecundaria', label: 'Posición secundaria' },
  { key: 'altura', label: 'Altura' },
  { key: 'piernaHabil', label: 'Pierna hábil' },
  { key: 'potencialGeneral', label: 'Potencial general' },
  { key: 'estadoSeguimiento', label: 'Estado seguimiento' },
  { key: 'cantidadInformes', label: 'Informes cargados' },
  { key: 'promedioCalificacionGeneral', label: 'Calificación promedio' },
]

const CAMPOS_ESTRELLAS = [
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

function renderStars(val) {
  if (!val) return '-'
  const num = Math.round(val)
  return '★'.repeat(num) + '☆'.repeat(5 - num)
}

function ComparadorJugadores() {
  const [perfiles, setPerfiles] = useState([])
  const [id1, setId1] = useState('')
  const [id2, setId2] = useState('')
  const [data1, setData1] = useState(null)
  const [data2, setData2] = useState(null)

  useEffect(() => {
    fetch(API_PERFILES)
      .then((r) => r.json())
      .then(setPerfiles)
      .catch(() => {})
  }, [])

  const cargarResumen = async (id, setter) => {
    if (!id) { setter(null); return }
    try {
      const r = await fetch(API_RESUMEN(id))
      const data = await r.json()
      setter(data)
    } catch {
      setter(null)
    }
  }

  useEffect(() => { cargarResumen(id1, setData1) }, [id1])
  useEffect(() => { cargarResumen(id2, setData2) }, [id2])

  const getVal = (data, key) => {
    if (!data) return '-'
    if (key === 'cantidadInformes') return data.cantidadInformes ?? '-'
    if (key === 'promedioCalificacionGeneral') return data.promedioCalificacionGeneral ?? '-'
    const perfil = data.perfil
    if (!perfil) return '-'
    const val = perfil[key]
    return val ?? '-'
  }

  const getPromedioEstrella = (data, campo) => {
    if (!data?.promediosCalificaciones) return null
    return data.promediosCalificaciones[campo]
  }

  return (
    <div className="comparador">
      <div className="section-header">
        <h2>Comparar jugadores</h2>
        <p>Seleccioná dos jugadores para comparar sus perfiles</p>
      </div>

      <div className="comparador-selectores">
        <div className="comparador-selector">
          <label>Jugador 1</label>
          <select value={id1} onChange={(e) => setId1(e.target.value)}>
            <option value="">Seleccionar...</option>
            {perfiles.map((p) => (
              <option key={p.id} value={p.id}>{p.nombre} {p.apellido}</option>
            ))}
          </select>
        </div>
        <div className="comparador-vs">VS</div>
        <div className="comparador-selector">
          <label>Jugador 2</label>
          <select value={id2} onChange={(e) => setId2(e.target.value)}>
            <option value="">Seleccionar...</option>
            {perfiles.map((p) => (
              <option key={p.id} value={p.id}>{p.nombre} {p.apellido}</option>
            ))}
          </select>
        </div>
      </div>

      {id1 && id2 && data1 && data2 && (
        <div className="comparador-tabla">
          <table>
            <thead>
              <tr>
                <th></th>
                <th className="cmp-header">
                  <span className="cmp-nombre">{getVal(data1, 'nombre')} {getVal(data1, 'apellido')}</span>
                </th>
                <th className="cmp-header">
                  <span className="cmp-nombre">{getVal(data2, 'nombre')} {getVal(data2, 'apellido')}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="cmp-section-row"><td colSpan="3">Datos generales</td></tr>
              {CAMPOS_COMPARACION.map((campo) => (
                <tr key={campo.key}>
                  <td className="cmp-label">{campo.label}</td>
                  <td className="cmp-val">{getVal(data1, campo.key)}</td>
                  <td className="cmp-val">{getVal(data2, campo.key)}</td>
                </tr>
              ))}

              <tr className="cmp-section-row"><td colSpan="3">Calificaciones (promedio)</td></tr>
              {CAMPOS_ESTRELLAS.map((campo) => (
                <tr key={campo.key}>
                  <td className="cmp-label">{campo.label}</td>
                  <td className="cmp-stars">{renderStars(getPromedioEstrella(data1, campo.key))}</td>
                  <td className="cmp-stars">{renderStars(getPromedioEstrella(data2, campo.key))}</td>
                </tr>
              ))}

              <tr className="cmp-section-row"><td colSpan="3">Scouts que informaron</td></tr>
              <tr>
                <td className="cmp-label">Scouts</td>
                <td className="cmp-val">{(data1.scouts || []).join(', ') || '-'}</td>
                <td className="cmp-val">{(data2.scouts || []).join(', ') || '-'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {(!id1 || !id2) && (
        <div className="empty-state" style={{ marginTop: '2rem' }}>
          <div className="empty-icon">&#8644;</div>
          <h3>Seleccioná dos jugadores</h3>
          <p>Elegí dos perfiles para ver la comparación lado a lado</p>
        </div>
      )}
    </div>
  )
}

export default ComparadorJugadores
