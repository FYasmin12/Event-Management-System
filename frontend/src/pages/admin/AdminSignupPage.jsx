import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiRequest, loadAuthSession, saveAuthSession } from '../../api.js'

function SignupCrown() {
  return <svg viewBox="0 0 46 30" aria-hidden="true" className="crown-mark"><path d="M5 22 3 8l10 8L23 3l10 13 10-8-2 14H5Z"/><path d="M7 26h32M8 22h30"/><circle cx="3" cy="6" r="2"/><circle cx="23" cy="2.5" r="2"/><circle cx="43" cy="6" r="2"/></svg>
}

export default function AdminSignupPage() {
  const navigate = useNavigate()
  const [access, setAccess] = useState('checking')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [inviteCode, setInviteCode] = useState('')
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!loadAuthSession()?.token) {
      setAccess('invite')
      return
    }
    apiRequest('/auth/me')
      .then((result) => setAccess(result.user?.role === 'admin' ? 'admin' : 'invite'))
      .catch(() => setAccess('invite'))
  }, [])

  async function submit(event) {
    event.preventDefault()
    setError('')
    setNotice('')
    if (password !== confirmPassword) {
      setError('The passwords do not match.')
      return
    }
    setBusy(true)
    try {
      if (access === 'admin') {
        await apiRequest('/admin/users', {
          method: 'POST',
          body: JSON.stringify({ name, email, password, role: 'admin' }),
        })
        setNotice('Admin account created. They can now sign in at the admin page.')
        setName('')
        setEmail('')
        setPassword('')
        setConfirmPassword('')
      } else {
        const result = await apiRequest('/auth/admin-signup', {
          method: 'POST',
          body: JSON.stringify({ name, email, password, inviteCode }),
        })
        saveAuthSession(result)
        navigate('/admin', { replace: true })
      }
    } catch (problem) {
      setError(problem.message)
    } finally {
      setBusy(false)
    }
  }

  return <main className="admin-login-screen"><section className="admin-login-card" aria-labelledby="admin-signup-title">
    <SignupCrown />
    <span className="admin-overline">ADORN EVENTS · ADMIN ACCESS</span>
    <h1 id="admin-signup-title">Create an admin account.</h1>
    {access === 'checking' ? <p>Checking your admin access…</p> : <>
      <p>{access === 'admin' ? 'Create an administrator account for a teammate.' : 'Have an admin invite code? Use it to create your account.'}</p>
      <form className="admin-signup-form" onSubmit={submit}>
        <label>Full name<input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required maxLength={80}/></label>
        <label>Email address<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required/></label>
        {access !== 'admin' && <label>Admin invite code<input type="password" autoComplete="off" value={inviteCode} onChange={(event) => setInviteCode(event.target.value)} required/></label>}
        <label>Password<input type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={12}/></label>
        <label>Confirm password<input type="password" autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required minLength={12}/></label>
        {error && <p className="admin-error" role="alert">{error}</p>}
        {notice && <p className="admin-signup-success" role="status">{notice}</p>}
        <button className="adorn-button" disabled={busy}>{busy ? 'Creating account…' : 'Create admin account'} <span>↗</span></button>
      </form>
    </>}
    <Link className="admin-signup-back" to="/admin">← Back to sign in</Link>
  </section></main>
}
