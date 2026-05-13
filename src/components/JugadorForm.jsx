import { useState } from 'react'
import StarRating from './StarRating'

const POSICIONES = [
  'Arquero', 'Defensor Central', 'Lateral Derecho', 'Lateral Izquierdo',
  'Mediocampista Defensivo', 'Mediocampista Central', 'Mediocampista Ofensivo',
  'Extremo Derecho', 'Extremo Izquierdo', 'Delantero Centro', 'Segundo Delantero',
]

const PIERNAS = ['Derecha', 'Izquierda', 'Ambas']
const POTENCIALES = ['BAJO', 'MEDIO', 'ALTO', 'MUY_ALTO']
const ESTADOS_SEGUIMIENTO = ['SIN_ESTADO', 'A_SEGUIR', 'EN_OBSERVACION', 'COMPLETADO', 'DESCARTADO']
const ESTADOS_INFORME = ['BORRADOR', 'FINALIZADO']

const INITIAL_PROFILE = {
  nombre: '', apellido: '', edad: '', fechaNacimiento: '', nacionalidad: '', liga: '',
  clubActual: '', posicion: '', posicionSecundaria: '', altura: '', piernaHabil: '',
  potencialGeneral: '', estadoSeguimiento: 'SIN_ESTADO', linkVideoGeneral: '',
}

const INITIAL_REPORT = {
  descripcion: '', observaciones: '', calificacionGeneral: 0, potencial: '',
  estadoInforme: 'FINALIZADO',
  tecnica: 0, velocidad: 0, fisico: 0, inteligenciaTactica: 0, pegada: 0,
  personalidad: 0, caracteristicasDefensivas: 0, caracteristicasOfensivas: 0,
  regate: 0, pases: 0, remates: 0, juegoAereo: 0, marca: 0, presion: 0,
  tomaDecisiones: 0, lecturaJuego: 0, unoContraUno: 0, centros: 0, definicion: 0,
}

const STAR_FIELDS = [
  { section: 'Generales', fields: [
    { key: 'tecnica', label: 'Técnica' },
    { key: 'velocidad', label: 'Velocidad' },
    { key: 'fisico', label: 'Físico' },
    { key: 'inteligenciaTactica', label: 'Inteligencia táctica' },
    { key: 'pegada', label: 'Pegada' },
    { key: 'personalidad', label: 'Personalidad' },
  ]},
  { section: 'Cualidades', fields: [
    { key: 'caracteristicasDefensivas', label: 'Cual. defensivas' },
    { key: 'caracteristicasOfensivas', label: 'Cual. ofensivas' },
    { key: 'regate', label: 'Regate' },
    { key: 'pases', label: 'Pases' },
    { key: 'remates', label: 'Remates' },
    { key: 'juegoAereo', label: 'Juego aéreo' },
  ]},
  { section: 'Actitud y táctica', fields: [
    { key: 'marca', label: 'Marca' },
    { key: 'presion', label: 'Presión' },
    { key: 'tomaDecisiones', label: 'Toma decisiones' },
    { key: 'lecturaJuego', label: 'Lectura de juego' },
    { key: 'unoContraUno', label: 'Uno contra uno' },
    { key: 'centros', label: 'Centros' },
    { key: 'definicion', label: 'Definición' },
  ]},
]

function JugadorForm({ onSave, onCancel }) {
  const [profile, setProfile] = useState(INITIAL_PROFILE)
  const [report, setReport] = useState(INITIAL_REPORT)
  const [errors, setErrors] = useState({})

  const handleProfileChange = (e) => {
    const { name, value } = e.target
    setProfile((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleReportChange = (e) => {
    const { name, value } = e.target
    setReport((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleStarChange = (key, val) => {
    setReport((prev) => ({ ...prev, [key]: val }))
  }

  const validate = () => {
    const errs = {}
    if (!profile.nombre.trim()) errs.nombre = 'Obligatorio'
    if (!profile.apellido.trim()) errs.apellido = 'Obligatorio'
    if (!profile.posicion.trim()) errs.posicion = 'Obligatorio'
    if (!report.calificacionGeneral || report.calificacionGeneral < 1 || report.calificacionGeneral > 5)
      errs.calificacionGeneral = 'Seleccioná una calificación'
    if (profile.edad && (profile.edad < 14 || profile.edad > 60))
      errs.edad = 'Debe ser entre 14 y 60'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const payload = {
      nombre: profile.nombre.trim(),
      apellido: profile.apellido.trim(),
      edad: profile.edad ? Number(profile.edad) : null,
      fechaNacimiento: profile.fechaNacimiento || null,
      nacionalidad: profile.nacionalidad.trim(),
      liga: profile.liga.trim(),
      clubActual: profile.clubActual.trim(),
      posicion: profile.posicion.trim(),
      posicionSecundaria: profile.posicionSecundaria.trim(),
      altura: profile.altura ? Number(profile.altura) : null,
      piernaHabil: profile.piernaHabil,
      potencialGeneral: profile.potencialGeneral || null,
      estadoSeguimiento: profile.estadoSeguimiento || null,
      linkVideoGeneral: profile.linkVideoGeneral.trim(),

      descripcion: report.descripcion.trim(),
      observaciones: report.observaciones.trim(),
      calificacionGeneral: report.calificacionGeneral || null,
      potencial: report.potencial || null,
      estadoInforme: report.estadoInforme || null,

      tecnica: report.tecnica || null,
      velocidad: report.velocidad || null,
      fisico: report.fisico || null,
      inteligenciaTactica: report.inteligenciaTactica || null,
      pegada: report.pegada || null,
      personalidad: report.personalidad || null,
      caracteristicasDefensivas: report.caracteristicasDefensivas || null,
      caracteristicasOfensivas: report.caracteristicasOfensivas || null,
      regate: report.regate || null,
      pases: report.pases || null,
      remates: report.remates || null,
      juegoAereo: report.juegoAereo || null,
      marca: report.marca || null,
      presion: report.presion || null,
      tomaDecisiones: report.tomaDecisiones || null,
      lecturaJuego: report.lecturaJuego || null,
      unoContraUno: report.unoContraUno || null,
      centros: report.centros || null,
      definicion: report.definicion || null,
    }

    onSave(payload)
  }

  const renderStars = (key, label) => (
    <div className="form-star-group">
      <label>{label}</label>
      <StarRating value={report[key] || 0} onChange={(v) => handleStarChange(key, v)} />
    </div>
  )

  return (
    <form className="jugador-form" onSubmit={handleSubmit} noValidate>
      <div className="form-section">
        <div className="form-section-title">
          <span className="section-number">1</span>
          Datos generales
        </div>
        <div className="form-grid">
          <div className="form-group">
            <label>Nombre *</label>
            <input name="nombre" value={profile.nombre} onChange={handleProfileChange} placeholder="Nombre" />
            {errors.nombre && <span className="error">{errors.nombre}</span>}
          </div>
          <div className="form-group">
            <label>Apellido *</label>
            <input name="apellido" value={profile.apellido} onChange={handleProfileChange} placeholder="Apellido" />
            {errors.apellido && <span className="error">{errors.apellido}</span>}
          </div>
          <div className="form-group">
            <label>Edad</label>
            <input name="edad" type="number" min="14" max="60" value={profile.edad} onChange={handleProfileChange} placeholder="23" />
            {errors.edad && <span className="error">{errors.edad}</span>}
          </div>
          <div className="form-group">
            <label>Fecha de nacimiento</label>
            <input name="fechaNacimiento" type="date" value={profile.fechaNacimiento} onChange={handleProfileChange} />
          </div>
          <div className="form-group">
            <label>Nacionalidad</label>
            <input name="nacionalidad" value={profile.nacionalidad} onChange={handleProfileChange} placeholder="Argentina" />
          </div>
          <div className="form-group">
            <label>Liga</label>
            <input name="liga" value={profile.liga} onChange={handleProfileChange} placeholder="Liga Profesional" />
          </div>
          <div className="form-group full-width">
            <label>Club actual</label>
            <input name="clubActual" value={profile.clubActual} onChange={handleProfileChange} placeholder="Club" />
          </div>
        </div>
      </div>

      <div className="form-section">
        <div className="form-section-title">
          <span className="section-number">2</span>
          Datos deportivos
        </div>
        <div className="form-grid">
          <div className="form-group">
            <label>Posición *</label>
            <select name="posicion" value={profile.posicion} onChange={handleProfileChange}>
              <option value="">Seleccionar</option>
              {POSICIONES.map((p) => (<option key={p} value={p}>{p}</option>))}
            </select>
            {errors.posicion && <span className="error">{errors.posicion}</span>}
          </div>
          <div className="form-group">
            <label>Posición secundaria</label>
            <select name="posicionSecundaria" value={profile.posicionSecundaria} onChange={handleProfileChange}>
              <option value="">Ninguna</option>
              {POSICIONES.map((p) => (<option key={p} value={p}>{p}</option>))}
            </select>
          </div>
          <div className="form-group">
            <label>Altura (m)</label>
            <input name="altura" type="number" step="0.01" min="1.00" max="2.50" value={profile.altura} onChange={handleProfileChange} placeholder="1.80" />
          </div>
          <div className="form-group">
            <label>Pierna hábil</label>
            <select name="piernaHabil" value={profile.piernaHabil} onChange={handleProfileChange}>
              <option value="">Seleccionar</option>
              {PIERNAS.map((p) => (<option key={p} value={p}>{p}</option>))}
            </select>
          </div>
          <div className="form-group">
            <label>Potencial general</label>
            <select name="potencialGeneral" value={profile.potencialGeneral} onChange={handleProfileChange}>
              <option value="">Seleccionar</option>
              {POTENCIALES.map((p) => (<option key={p} value={p}>{p}</option>))}
            </select>
          </div>
          <div className="form-group">
            <label>Estado seguimiento</label>
            <select name="estadoSeguimiento" value={profile.estadoSeguimiento} onChange={handleProfileChange}>
              {ESTADOS_SEGUIMIENTO.map((e) => (<option key={e} value={e}>{e.replace('_', ' ')}</option>))}
            </select>
          </div>
          <div className="form-group full-width">
            <label>Link video</label>
            <input name="linkVideoGeneral" value={profile.linkVideoGeneral} onChange={handleProfileChange} placeholder="https://..." />
          </div>
        </div>
      </div>

      <div className="form-section">
        <div className="form-section-title">
          <span className="section-number">3</span>
          Informe técnico
        </div>
        <div className="form-group full-width">
          <label>Descripción técnica</label>
          <textarea name="descripcion" value={report.descripcion} onChange={handleReportChange}
            placeholder="Cualidades técnicas, tácticas y físicas..." rows="4" />
        </div>
        <div className="form-group full-width">
          <label>Observaciones</label>
          <textarea name="observaciones" value={report.observaciones} onChange={handleReportChange}
            placeholder="Observaciones adicionales..." rows="3" />
        </div>
        <div className="form-grid" style={{ marginTop: '1rem' }}>
          <div className="form-group">
            <label>Calificación general *</label>
            <StarRating value={report.calificacionGeneral || 0} onChange={(v) => handleStarChange('calificacionGeneral', v)} />
            {errors.calificacionGeneral && <span className="error">{errors.calificacionGeneral}</span>}
          </div>
          <div className="form-group">
            <label>Potencial</label>
            <select name="potencial" value={report.potencial} onChange={handleReportChange}>
              <option value="">Seleccionar</option>
              {POTENCIALES.map((p) => (<option key={p} value={p}>{p}</option>))}
            </select>
          </div>
          <div className="form-group">
            <label>Estado del informe</label>
            <select name="estadoInforme" value={report.estadoInforme} onChange={handleReportChange}>
              {ESTADOS_INFORME.map((e) => (<option key={e} value={e}>{e}</option>))}
            </select>
          </div>
        </div>

        {STAR_FIELDS.map((group) => (
          <div key={group.section} className="star-section">
            <div className="star-section-title">{group.section}</div>
            <div className="star-grid">
              {group.fields.map((f) => (
                <div key={f.key} className="form-star-group">
                  {renderStars(f.key, f.label)}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancelar</button>
        <button type="submit" className="btn btn-gold">Guardar informe</button>
      </div>
    </form>
  )
}

export default JugadorForm
