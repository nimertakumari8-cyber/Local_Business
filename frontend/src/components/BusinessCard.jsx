import { Link } from 'react-router-dom'

export default function BusinessCard({ business }) {
  return (
    <Link
      to={`/business/${business.id}`}
      className="block border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow"
    >
      <h3 className="text-lg font-bold text-green-900">{business.name}</h3>
      <p className="text-sm text-gray-500">{business.category}</p>
      <p className="mt-2 text-gray-700 text-sm">{business.description}</p>
      <p className="mt-3 text-sm text-gray-600">📍 {business.city}</p>
    </Link>
  )
}