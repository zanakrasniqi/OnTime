import StatCard from '../components/ui/StatCard'

const tones = {
  default: 'text-ink',
  success: 'text-green-800',
  warning: 'text-orange-800',
  danger: 'text-red-700',
}

function StatCard({ label, value, tone = 'default' }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5">
      <div className="text-sm text-muted font-medium">{label}</div>
      <div className={`text-3xl font-bold mt-1 ${tones[tone]}`}>{value}</div>
    </div>
  )
}

export default StatCard