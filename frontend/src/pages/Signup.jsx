import React, { useState } from 'react'
// import { signup } from '../api'
import { useNavigate } from 'react-router-dom'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) return setError('All fields required')
    if (password.length < 6) return setError('Password must be 6+ characters')

    setLoading(true)
    try {
      const data = await signup(email, password)
      localStorage.setItem('token', data.token)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h2>Create account</h2>
      <p className="small">Sign up to continue</p>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={email}
          onChange={(e)=>setEmail(e.target.value)} />
        <input type="password" placeholder="Password (6+ chars)" value={password}
          onChange={(e)=>setPassword(e.target.value)} />
        {error && <div className="error">{error}</div>}
        <button type="submit" disabled={loading}>{loading ? 'Signing up...' : 'Sign Up'}</button>
      </form>
      <p className="link" onClick={()=>navigate('/login')}>Already have account? Login</p>
    </div>
  )
}
