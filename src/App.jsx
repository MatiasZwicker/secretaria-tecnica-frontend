import { useState, useEffect, useCallback } from 'react'
import AuthPage from './components/AuthPage'
import Home from './components/Home'
import Dashboard from './components/Dashboard'
import JugadorForm from './components/JugadorForm'
import JugadorList from './components/JugadorList'
import JugadorDetail from './components/JugadorDetail'
import Seguimiento from './components/Seguimiento'
import ComparadorJugadores from './components/ComparadorJugadores'

const API_PERFILES = 'http://localhost:8080/api/perfiles-jugadores'
const API_INFORMES = 'http://localhost:8080/api/informes'

function App() {
  const [usuario, setUsuario] = useState(() => {
    const stored = localStorage.getItem('usuario')
    return stored ? JSON.parse(stored) : null
  })
  const [perfiles, setPerfiles] = useState([])
  const [view, setView] = useState('home')
  const [selectedPerfilId, setSelectedPerfilId] = useState(null)
  const [success, setSuccess] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const fetchPerfiles = useCallback(async () => {
    try {
      const res = await fetch(API_PERFILES)
      const data = await res.json()
      setPerfiles(data)
    } catch {
      console.error('Error al obtener perfiles')
    }
  }, [])

  useEffect(() => {
    if (usuario) fetchPerfiles()
  }, [usuario, fetchPerfiles])

  const handleLogin = (user) => {
    localStorage.setItem('usuario', JSON.stringify(user))
    setUsuario(user)
    setView('home')
  }

  const handleLogout = () => {
    localStorage.removeItem('usuario')
    setUsuario(null)
  }

  const handleSave = async (data) => {
    const payload = {
      ...data,
      scoutId: usuario?.id,
      edad: data.edad ? Number(data.edad) : null,
      altura: data.altura ? Number(data.altura) : null,
    }
    console.log('Enviando informe:', JSON.stringify(payload))
    try {
      const res = await fetch(API_INFORMES, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Error al guardar')
      }
      const result = await res.json()
      setSuccess('Informe guardado correctamente')
      setView('detail')
      setSelectedPerfilId(result.perfil?.id || result.informe?.perfilJugador?.id)
      fetchPerfiles()
      setTimeout(() => setSuccess(''), 3000)
    } catch (e) {
      alert('Error al guardar el informe: ' + e.message)
    }
  }

  const handleDeleteProfile = async (id) => {
    if (!confirm('¿Estás seguro de eliminar este perfil y todos sus informes?')) return
    try {
      const res = await fetch(`${API_PERFILES}/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Error al eliminar')
      setSuccess('Perfil eliminado correctamente')
      fetchPerfiles()
      setTimeout(() => setSuccess(''), 3000)
    } catch {
      alert('Error al eliminar el perfil')
    }
  }

  const navigate = (target) => {
    setView(target)
    setSelectedPerfilId(null)
    setMenuOpen(false)
  }

  if (!usuario) {
    return <AuthPage onLogin={handleLogin} />
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-brand" onClick={() => navigate('dashboard')}>
          <img src="/logo.png" alt="Secretaría Técnica" className="nav-logo-img" />
          <div className="nav-title">
            <span className="nav-title-main">Secretaría Técnica</span>
            <span className="nav-title-sub">Scouting Profesional</span>
          </div>
        </div>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <button className={`nav-link ${view === 'home' ? 'active' : ''}`} onClick={() => navigate('home')}>Home</button>
          <button className={`nav-link ${view === 'dashboard' ? 'active' : ''}`} onClick={() => navigate('dashboard')}>Dashboard</button>
          <button className={`nav-link ${view === 'list' ? 'active' : ''}`} onClick={() => navigate('list')}>Jugadores</button>
          <button className={`nav-link ${view === 'form' ? 'active' : ''}`} onClick={() => navigate('form')}>Cargar informe</button>
          <button className={`nav-link ${view === 'seguimiento' ? 'active' : ''}`} onClick={() => navigate('seguimiento')}>Seguimiento</button>
          <button className={`nav-link ${view === 'comparar' ? 'active' : ''}`} onClick={() => navigate('comparar')}>Comparar</button>
          <div className="nav-user">
            <span className="nav-user-name">{usuario.nombre} {usuario.apellido}</span>
            <button className="nav-link logout" onClick={handleLogout}>Cerrar sesión</button>
          </div>
        </div>
      </nav>

      {success && <div className="success-message">{success}</div>}

      {view === 'home' && <Home onNavigate={navigate} />}

      {view === 'dashboard' && <Dashboard />}

      {view === 'form' && (
        <>
          <div className="section-header">
            <h2>Nuevo informe</h2>
            <p>Completá los datos del jugador y tu informe técnico</p>
          </div>
          <JugadorForm onSave={handleSave} onCancel={() => navigate('list')} />
        </>
      )}

      {view === 'list' && !selectedPerfilId && (
        <>
          <div className="section-header">
            <h2>Jugadores</h2>
            <p>Total: {perfiles.length} perfil{perfiles.length !== 1 ? 'es' : ''}</p>
          </div>
          <JugadorList
            perfiles={perfiles}
            onSelect={(p) => { setSelectedPerfilId(p.id); setView('detail') }}
            onDeleteProfile={handleDeleteProfile}
          />
        </>
      )}

      {view === 'detail' && selectedPerfilId && (
        <JugadorDetail
          perfilId={selectedPerfilId}
          onBack={() => { setSelectedPerfilId(null); setView('list') }}
        />
      )}

      {view === 'seguimiento' && (
        <Seguimiento onSelectProfile={(p) => { setSelectedPerfilId(p.id); setView('detail') }} />
      )}

      {view === 'comparar' && <ComparadorJugadores />}

      <footer className="footer">
        <p>Secretaría Técnica &middot; Scouting Personal</p>
      </footer>
    </div>
  )
}

export default App
