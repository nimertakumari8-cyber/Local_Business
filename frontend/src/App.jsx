import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import BusinessDetail from './pages/BusinessDetail'
import Dashboard from './pages/Dashboard'
import AdminPanel from './pages/AdminPanel'
import RegisterBusiness from './pages/RegisterBusiness'

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/business/:id" element={<BusinessDetail />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/register-business" element={<RegisterBusiness />} />
      </Routes>
    </div>
  )
}

export default App