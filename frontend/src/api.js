const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export async function signup(email, password) {
  const res = await fetch(`${API}/api/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Signup failed')
  return data
}

export async function login(email, password) {
  const res = await fetch(`${API}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Login failed')
  return data
}

export async function me(token) {
  const res = await fetch(`${API}/api/auth/me`, {
    headers: { Authorization: 'Bearer ' + token }
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Not authorized')
  return data
}
