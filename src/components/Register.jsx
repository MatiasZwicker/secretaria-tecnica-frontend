import { useState } from 'react'

const API = 'http://localhost:8080/api/auth/register'

function Register({ onRegister }) {
  const [form, setForm] = useState({ nombre: '', apellido: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!form.nombre.trim() || !form.apellido.trim() || !form.email.trim() || !form.password) {
      setError('Completá todos los campos')
      return
    }
    if (form.password.length < 4) {
      setError('La contraseña debe tener al menos 4 caracteres')
      return
    }

    setLoading(true)
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: form.nombre.trim(),
          apellido: form.apellido.trim(),
          email: form.email.trim(),
          password: form.password,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Error al registrarse')
        return
      }
      setSuccess('Registro exitoso. Ahora iniciá sesión.')
      setTimeout(() => onRegister(), 1500)
    } catch {
      setError('Error de conexión con el servidor')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <div className="auth-form-row">
        <div className="auth-form-group">
          <label>Nombre</label>
          <input name="nombre" value={form.nombre} onChange={handleChange} placeholder="Nombre" />
        </div>
        <div className="auth-form-group">
          <label>Apellido</label>
          <input name="apellido" value={form.apellido} onChange={handleChange} placeholder="Apellido" />
        </div>
      </div>
      <div className="auth-form-group">
        <label>Email</label>
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="tu@email.com" />
      </div>
      <div className="auth-form-group">
        <label>Contraseña</label>
        <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="••••••••" />
      </div>
      {error && <div className="auth-error">{error}</div>}
      {success && <div className="auth-success">{success}</div>}
      <button type="submit" className="btn btn-gold auth-submit" disabled={loading}>
        {loading ? 'Registrando...' : 'Crear cuenta'}
      </button>
    </form>
  )
}

export default Register
