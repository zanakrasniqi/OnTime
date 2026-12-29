const tones = {
  default: 'text-ink',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
}

function StatCard({ label, value, tone = 'default' }) {
  return (
    <div className="bg-white border border-border rounded-lg p-5">
      <div className="text-sm text-muted font-medium">{label}</div>
      <div className={`text-3xl font-bold mt-1 ${tones[tone]}`}>{value}</div>
    </div>
  )
}

export default StatCard