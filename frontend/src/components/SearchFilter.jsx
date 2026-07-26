export default function SearchFilter({ search, setSearch, category, setCategory, city, setCity, sort, setSort }) {
  return (
    <div className="bg-gray-50 border rounded-lg p-4 space-y-3">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Search by name or keyword"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-3 py-2 border rounded"
        />

        <input
          type="text"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="px-3 py-2 border rounded sm:w-48"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 border rounded"
        >
          <option value="">All categories</option>
          <option value="food-drink">Food & Drink</option>
          <option value="home-services">Home Services</option>
          <option value="health-wellness">Health & Wellness</option>
          <option value="retail-shops">Retail & Shops</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs uppercase tracking-wide text-gray-500">Sort:</span>
        {[
          { key: 'newest', label: 'Newest' },
          { key: 'oldest', label: 'Oldest' },
          { key: 'name_asc', label: 'Name A-Z' },
          { key: 'name_desc', label: 'Name Z-A' },
        ].map((opt) => (
          <button
            key={opt.key}
            onClick={() => setSort(opt.key)}
            className={`text-xs px-2.5 py-1 rounded border ${
              sort === opt.key ? 'bg-green-800 text-white border-green-800' : 'text-gray-600 border-gray-300'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}