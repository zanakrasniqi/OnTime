const styles = {
  expired: 'bg-danger-soft text-danger',
  soon: 'bg-warning-soft text-warning',
  ok: 'bg-success-soft text-success',
  paid: 'bg-success-soft text-success',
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