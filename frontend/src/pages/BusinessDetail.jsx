import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../api/axios'

export default function BusinessDetail() {
  const { id } = useParams()
  const [business, setBusiness] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    api.get(`/businesses/${id}`)
      .then((res) => setBusiness(res.data.business))
      .catch(() => setError('This business could not be found.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="p-8">Loading…</div>

  if (error || !business) {
    return (
      <div className="p-8">
        <p className="text-red-600">{error}</p>
        <Link to="/" className="text-green-700 underline">Back to directory</Link>
      </div>
    )
  }

  return (
    <div className="p-8 max-w-2xl">
      <Link to="/" className="text-sm text-green-700 hover:underline">&larr; Back to directory</Link>

      <p className="mt-4 text-sm uppercase tracking-wide text-gray-500">{business.category_name || 'Uncategorized'}</p>
      <h1 className="text-3xl font-bold text-green-900">{business.name}</h1>
      <p className="mt-4 text-gray-700">{business.description}</p>

      {business.services && business.services.length > 0 && (
        <div className="mt-6">
          <h2 className="font-semibold text-gray-800">Services</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {business.services.map((s) => (
              <span key={s} className="text-sm bg-green-50 border border-green-200 text-green-800 px-3 py-1 rounded">
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 space-y-1 text-gray-700">
        {business.city && <p>📍 {business.city}{business.state ? `, ${business.state}` : ''}</p>}
        {business.phone && <p>📞 {business.phone}</p>}
        {business.email && <p>✉️ {business.email}</p>}
      </div>
    </div>
  )
}