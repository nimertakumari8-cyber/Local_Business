import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  const canManageBusinesses = user && (user.role === 'business_owner' || user.role === 'admin')

  return (
    <nav className="bg-green-900 text-white px-6 py-4 flex items-center justify-between">
      <Link to="/" className="text-xl font-bold">
        Neighborhood Directory
      </Link>

      <div className="flex gap-4 items-center">
        <Link to="/" className="hover:text-yellow-300">Browse</Link>
        {canManageBusinesses && (
          <>
            <Link to="/register-business" className="hover:text-yellow-300">List a Business</Link>
            <Link to="/dashboard" className="hover:text-yellow-300">Dashboard</Link>
          </>
        )}
        {user && user.role === 'admin' && (
          <Link to="/admin" className="hover:text-yellow-300">Admin</Link>
        )}

        {user ? (
          <>
            <span className="text-sm text-white/70">{user.name}</span>
            <button onClick={handleLogout} className="text-sm hover:text-yellow-300">Log out</button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-yellow-300">Log in</Link>
            <Link to="/register" className="bg-yellow-500 text-green-900 px-3 py-1.5 rounded font-semibold hover:bg-yellow-400">
              Sign up
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}