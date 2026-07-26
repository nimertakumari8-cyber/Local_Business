import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'member' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await register(form)
      navigate(form.role === 'business_owner' ? '/register-business' : '/')
    } catch (err) {
      setError(err.response?.data?.error || 'Could not create your account.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-sm mx-auto mt-16 p-8 border rounded-lg shadow-sm">
      <h1 className="text-2xl font-bold text-green-900 mb-6">Create an account</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Full name</label>
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3 py-2 border rounded" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3 py-2 border rounded" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input type="password" required minLength={8} value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full px-3 py-2 border rounded" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">I'm signing up as</label>
          <div className="flex gap-2">
            <button type="button" onClick={() => setForm({ ...form, role: 'member' })}
              className={`flex-1 py-2 rounded border text-sm ${form.role === 'member' ? 'bg-green-800 text-white' : 'text-gray-700'}`}>
              Community member
            </button>
            <button type="button" onClick={() => setForm({ ...form, role: 'business_owner' })}
              className={`flex-1 py-2 rounded border text-sm ${form.role === 'business_owner' ? 'bg-green-800 text-white' : 'text-gray-700'}`}>
              Business owner
            </button>
          </div>
        </div>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button type="submit" disabled={submitting}
          className="w-full bg-green-800 text-white py-2 rounded font-medium hover:bg-green-900 disabled:opacity-50">
          {submitting ? 'Creating account…' : 'Sign up'}
        </button>
      </form>

      <p className="mt-4 text-sm text-gray-600">
        Already have an account? <Link to="/login" className="text-green-700 underline">Log in</Link>
      </p>
    </div>
  )
}