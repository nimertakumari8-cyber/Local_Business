import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

const emptyForm = {
  name: '', description: '', categoryId: '', services: '',
  email: '', phone: '', website: '', addressLine: '', city: '', state: '', postalCode: '',
}

export default function RegisterBusiness() {
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data.categories)).catch(() => {})
  }, [])

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await api.post('/businesses', {
        ...form,
        categoryId: form.categoryId || null,
        services: form.services.split(',').map((s) => s.trim()).filter(Boolean),
      })
      setSubmitted(true)
      setTimeout(() => navigate('/dashboard'), 1500)
    } catch (err) {
      setError(err.response?.data?.error || 'Could not submit your business.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto mt-16 p-8 text-center">
        <h1 className="text-2xl font-bold text-green-900">Listing submitted!</h1>
        <p className="mt-2 text-gray-600">Redirecting to your dashboard…</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8">
      <h1 className="text-2xl font-bold text-green-900 mb-2">Register your business</h1>
      <p className="text-gray-600 mb-6">Submissions are reviewed by an admin before appearing publicly.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Business name</label>
          <input required value={form.name} onChange={(e) => update('name', e.target.value)}
            className="w-full px-3 py-2 border rounded" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea required rows={3} value={form.description} onChange={(e) => update('description', e.target.value)}
            className="w-full px-3 py-2 border rounded" />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select value={form.categoryId} onChange={(e) => update('categoryId', e.target.value)}
              className="w-full px-3 py-2 border rounded">
              <option value="">Select a category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Services (comma separated)</label>
            <input value={form.services} onChange={(e) => update('services', e.target.value)}
              className="w-full px-3 py-2 border rounded" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)}
              className="w-full px-3 py-2 border rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input value={form.phone} onChange={(e) => update('phone', e.target.value)}
              className="w-full px-3 py-2 border rounded" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Street address</label>
          <input value={form.addressLine} onChange={(e) => update('addressLine', e.target.value)}
            className="w-full px-3 py-2 border rounded" />
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">City</label>
            <input value={form.city} onChange={(e) => update('city', e.target.value)}
              className="w-full px-3 py-2 border rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">State</label>
            <input value={form.state} onChange={(e) => update('state', e.target.value)}
              className="w-full px-3 py-2 border rounded" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Postal code</label>
            <input value={form.postalCode} onChange={(e) => update('postalCode', e.target.value)}
              className="w-full px-3 py-2 border rounded" />
          </div>
        </div>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button type="submit" disabled={submitting}
          className="w-full bg-green-800 text-white py-2.5 rounded font-medium hover:bg-green-900 disabled:opacity-50">
          {submitting ? 'Submitting…' : 'Submit for review'}
        </button>
      </form>
    </div>
  )
}