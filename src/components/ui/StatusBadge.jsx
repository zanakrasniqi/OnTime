const styles = {
  expired: 'bg-red-50 text-red-700',
  soon: 'bg-orange-50 text-orange-800',
  ok: 'bg-green-50 text-green-800',
  paid: 'bg-green-50 text-green-800',
  upcoming: 'bg-brand-light text-brand',
}

function StatusBadge({ status }) {
  return (
    <span className={`inline-block whitespace-nowrap text-sm font-semibold px-3 py-1.5 rounded-full ${styles[status.key]}`}>
      {status.label}
    </span>
  )
}

export default StatusBadge