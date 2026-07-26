import { useEffect, useState } from 'react'
import api from '../api/axios'

const statusStyles = {
  pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  approved: 'bg-green-100 text-green-800 border-green-300',
  rejected: 'bg-red-100 text-red-800 border-red-300',
}

export default function AdminPanel() {
  const [businesses, setBusinesses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  function loadPending() {
    setLoading(true)
    setError('')
    api.get('/admin/businesses', { params: { status: 'pending' } })
      .then((res) => setBusinesses(res.data.results))   // was res.data.businesses
      .catch((err) => {
        console.error(err)                               // temp: check the real cause in DevTools console
        setError(err.response?.data?.error || 'Could not load businesses.')
      })
      .finally(() => setLoading(false))
  }

  useEffect(loadPending, [])

  async function handleApprove(id) {
    try {
      await api.patch(`/admin/businesses/${id}/status`, { status: 'approved' })
      loadPending()
    } catch (err) {
      setError('Could not approve this business.')
    }
  }

  async function handleReject(id) {
    try {
      await api.patch(`/admin/businesses/${id}/status`, { status: 'rejected' })
      loadPending()
    } catch (err) {
      setError('Could not reject this business.')
    }
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 p-8">
      <h1 className="text-2xl font-bold text-green-900 mb-6">Admin panel — pending listings</h1>

      {loading && <p className="text-gray-500">Loading…</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && businesses.length === 0 && !error && (
        <p className="text-gray-500">No pending businesses right now.</p>
      )}

      <div className="space-y-3">
        {businesses.map((b) => (
          <div key={b.id} className="flex items-center justify-between border rounded-lg p-4">
            <div>
              <p className="font-semibold text-green-900">{b.name}</p>
              <p className="text-sm text-gray-500">{b.category_name || 'Uncategorized'} · {b.city}</p>
            </div>

            <div className="flex items-center gap-2">
              <span className={`text-xs font-medium px-2.5 py-1 rounded border ${statusStyles[b.status]}`}>
                {b.status}
              </span>
              <button onClick={() => handleApprove(b.id)}
                className="text-xs bg-green-800 text-white px-3 py-1.5 rounded hover:bg-green-900">
                Approve
              </button>
              <button onClick={() => handleReject(b.id)}
                className="text-xs border border-red-300 text-red-700 px-3 py-1.5 rounded hover:bg-red-50">
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}