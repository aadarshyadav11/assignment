import React, { useEffect, useState } from 'react'
// import { me } from '../api'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const [userEmail, setUserEmail] = useState('')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    async function load() {
      const token = localStorage.getItem('token')
      if (!token) return navigate('/login')
      try {
        const data = await me(token)
        setUserEmail(data.user.email)
      } catch (err) {
        localStorage.removeItem('token')
        navigate('/login')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [navigate])

  const logout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  if (loading) return <div className="container"><p>Loading...</p></div>

  return (
    <div className="container">
      <h2>Welcome, {userEmail}</h2>
      <p className="small">This is your dashboard.</p>
      <button onClick={logout}>Logout</button>
    </div>
  )
}
