import { useState } from 'react'
import Login from './Login'
import Register from './Register'

function AuthPage({ onLogin }) {
  const [showLogin, setShowLogin] = useState(true)

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <img src="/logo.png" alt="Secretaría Técnica" className="auth-logo-img" />
          <h1>Secretaría Técnica</h1>
          <p>Plataforma profesional de scouting</p>
        </div>

        <div className="auth-tabs">
          <button
            className={`auth-tab ${showLogin ? 'active' : ''}`}
            onClick={() => setShowLogin(true)}
          >
            Iniciar sesión
          </button>
          <button
            className={`auth-tab ${!showLogin ? 'active' : ''}`}
            onClick={() => setShowLogin(false)}
          >
            Registrarse
          </button>
        </div>

        {showLogin ? <Login onLogin={onLogin} /> : <Register onRegister={() => setShowLogin(true)} />}
      </div>

      <div className="auth-decoration">
        <div className="auth-circle"></div>
        <div className="auth-circle-small"></div>
      </div>
    </div>
  )
}

export default AuthPage
