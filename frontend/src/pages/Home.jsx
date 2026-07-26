import { useState, useEffect } from 'react'
import BusinessCard from '../components/BusinessCard'
import SearchFilter from '../components/SearchFilter'
import api from '../api/axios'

export default function Home() {
  const [businesses, setBusinesses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [city, setCity] = useState('')
  const [sort, setSort] = useState('newest')

  useEffect(() => {
    setLoading(true)
    const timeout = setTimeout(() => {
      api.get('/businesses', { params: { q: search, category, city, sort } })
        .then((res) => setBusinesses(res.data.businesses))
        .catch(() => setError('Could not load businesses. Is the backend running?'))
        .finally(() => setLoading(false))
    }, 300) // small delay so it doesn't fire on every keystroke instantly

    return () => clearTimeout(timeout)
  }, [search, category, city, sort])

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-green-900">Welcome to the Neighborhood Directory</h1>
      <p className="mt-2 text-gray-600">Browse local businesses in your community.</p>

      <div className="mt-6">
        <SearchFilter
          search={search} setSearch={setSearch}
          category={category} setCategory={setCategory}
          city={city} setCity={setCity}
          sort={sort} setSort={setSort}
        />
      </div>

      {loading && <p className="mt-8 text-gray-500">Loading…</p>}
      {error && <p className="mt-8 text-red-600">{error}</p>}

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {businesses.map((business) => (
          <BusinessCard key={business.id} business={business} />
        ))}
      </div>

      {!loading && !error && businesses.length === 0 && (
        <p className="mt-8 text-center text-gray-500">No businesses match your search.</p>
      )}
    </div>
  )
}