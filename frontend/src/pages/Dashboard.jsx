import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

const statusStyles = {
  pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  approved: 'bg-green-100 text-green-800 border-green-300',
  rejected: 'bg-red-100 text-red-800 border-red-300',
  suspended: 'bg-gray-100 text-gray-700 border-gray-300',
}

export default function Dashboard() {
  const [businesses, setBusinesses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/businesses/mine')
      .then((res) => setBusinesses(res.data.businesses))
      .catch(() => setError('Could not load your listings.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="max-w-3xl mx-auto mt-10 p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-green-900">Your listings</h1>
        <Link to="/register-business" className="bg-green-800 text-white px-4 py-2 rounded text-sm hover:bg-green-900">
          + New listing
        </Link>
      </div>

      {loading && <p className="text-gray-500">Loading…</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && businesses.length === 0 && !error && (
        <p className="text-gray-500">You haven't listed a business yet.</p>
      )}

      <div className="space-y-3">
        {businesses.map((b) => (
          <div key={b.id} className="flex items-center justify-between border rounded-lg p-4">
            <div>
              <Link to={`/business/${b.id}`} className="font-semibold text-green-900 hover:underline">
                {b.name}
              </Link>
              <p className="text-sm text-gray-500">{b.category_name || 'Uncategorized'} · {b.city}</p>
            </div>
            <span className={`text-xs font-medium px-2.5 py-1 rounded border ${statusStyles[b.status]}`}>
              {b.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}