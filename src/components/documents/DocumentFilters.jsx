const filters = [
  { key: 'all', label: 'Të gjitha' },
  { key: 'ok', label: 'Në rregull' },
  { key: 'soon', label: 'Afër skadimit' },
  { key: 'expired', label: 'Kanë skaduar' },
]

function DocumentFilters({ value, counts, onChange }) {
  return (
    <div role="group" aria-label="Filtro dokumentet" className="flex flex-wrap gap-2">
      {filters.map((filter) => {
        const active = filter.key === value
        return (
          <button
            key={filter.key}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(filter.key)}
            className={`min-h-11 px-4 rounded-full border text-sm cursor-pointer ${
              active
                ? 'bg-brand border-brand text-white font-semibold'
                : 'bg-white border-gray-300 text-ink font-medium hover:bg-gray-50'
            }`}
          >
            {filter.label} ({counts[filter.key]})
          </button>
        )
      })}
    </div>
  )
}

export default DocumentFilters
