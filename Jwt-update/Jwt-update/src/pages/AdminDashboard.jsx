import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/admin/Header'
import Footer from '../components/admin/Footer'
import SubmissionsManager from '../components/admin/SubmissionsManager'
import { isAuthenticated as checkAuth, getCurrentUser, removeStoredToken } from '../lib/auth'

const AdminDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    // Check if user is authenticated using our JWT system
    console.log('Checking authentication on component mount')
    const isAuth = checkAuth()
    console.log('Authentication check result:', isAuth)
    if (isAuth) {
      setIsAuthenticated(true)
      console.log('User is authenticated, setting state to true')
    } else {
      console.log('User is not authenticated')
    }
    setIsLoading(false)
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const email = formData.get('email')
    const password = formData.get('password')

    console.log('Admin login attempt:', email)

    try {
      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      })

      const data = await response.json()
      console.log('Login response:', data)
      
      if (data.success) {
        // Store the JWT token
        localStorage.setItem('hospice_admin_token', data.token)
        console.log('Token stored, setting authenticated to true')
        setIsAuthenticated(true)
      } else {
        alert('Login failed: ' + data.message)
      }
    } catch (error) {
      console.error('Login error:', error)
      alert('Login failed: ' + error.message)
    }
  }

  const handleLogout = () => {
    removeStoredToken()
    setIsAuthenticated(false)
    navigate('/login')
  }

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-[60vh] text-[#62708d] text-[18px]">Loading...</div>
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#fcfcfa]">
        <Header />
        <main className="py-12 flex items-center justify-center min-h-[60vh]">
          <div className="w-full mx-auto px-4 sm:max-w-[640px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1280px]">
            <div className="bg-white p-12 rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.04),_0_1px_2px_rgba(0,0,0,0.02)] border border-[rgba(94,82,64,0.12)] w-full max-w-[400px] mx-auto">
              <h2 className="text-[#13323b] text-[24px] mb-8 text-center">Admin Login</h2>
              <form onSubmit={handleLogin}>
                <div className="mb-6">
                  <label htmlFor="email" className="block mb-3 font-medium text-[14px] text-[#13323b]">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="block w-full px-4 py-3 border-2 border-[rgba(94,82,64,0.2)] rounded-lg text-[14px] text-[#13323b] bg-[#fcfcfa]"
                    required
                  />
                </div>
                <div className="mb-6">
                  <label htmlFor="password" className="block mb-3 font-medium text-[14px] text-[#13323b]">Password</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    className="block w-full px-4 py-3 border-2 border-[rgba(94,82,64,0.2)] rounded-lg text-[14px] text-[#13323b] bg-[#fcfcfa]"
                    required
                  />
                </div>
                <button type="submit" className="w-full px-6 py-4 bg-[#2185a1] text-white rounded-lg text-[16px] font-[550] transition-all duration-200 hover:bg-[#1a6b7d]">
                  Login
                </button>
              </form>
              <div className="text-center mt-8">
                <p className="text-[#62708d] text-sm">
                  Use: theajey001@gmail.com / Admin@123!
                </p>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#fcfcfa]">
      <Header />
      <main className="py-8">
        <div className="w-full mx-auto px-4">
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-[rgba(94,82,64,0.12)]">
            <h2 className="text-[#13323b] text-[28px] m-0">Submissions Dashboard</h2>
            <button
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-[14px] font-medium leading-[1.5] cursor-pointer transition-all duration-200 border-0 bg-[rgba(94,82,64,0.12)] text-[#13323b] hover:bg-[rgba(94,82,64,0.2)]"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
          <SubmissionsManager />
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default AdminDashboard
