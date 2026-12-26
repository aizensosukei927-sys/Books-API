import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api, { message } from '../services/api'

export default function LoginPage() {
  const navigate = useNavigate()
  const [register, setRegister] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event) {
    event.preventDefault()
    const { name, email, password } = Object.fromEntries(new FormData(event.currentTarget))
    setBusy(true)
    setError('')
    try {
      if (register) await api.post('/auth/signup', { name, email, password })
      const response = await api.post('/auth/signin', { email, password })
      sessionStorage.setItem('token', response.data.token)
      navigate('/books')
    } catch (err) {
      setError(message(err))
    } finally {
      setBusy(false)
    }
  }

  if (sessionStorage.getItem('token')) {
    return <button onClick={() => {
      sessionStorage.removeItem('token')
      navigate('/books')
    }}>Se déconnecter</button>
  }

  return <form onSubmit={submit}>
    <h1>{register ? 'Inscription' : 'Connexion'}</h1>
    {register && <label>Nom<input name="name" required /></label>}
    <label>Email<input name="email" type="email" required /></label>
    <label>Mot de passe<input name="password" type="password" required /></label>
    {error && <p className="error">{error}</p>}
    <button disabled={busy}>{register ? 'Créer mon compte' : 'Se connecter'}</button>{' '}
    <button disabled={busy} type="button" onClick={() => {
      setRegister(!register)
      setError('')
    }}>{register ? 'Déjà inscrit' : 'Créer un compte'}</button>
  </form>
}
