// Grafik shtyllash i thjeshtë, pa librari: lartësia e çdo shtylle është % e muajit më të shtrenjtë
function MonthlyChart({ history }) {
  const max = Math.max(...history.map((month) => month.total), 1)
  const current = history[history.length - 1]
  const previous = history[history.length - 2]
  const difference = previous ? current.total - previous.total : 0

  let comparison = 'Njëjtë si muaji i kaluar.'
  if (difference < 0) comparison = `Ky muaj është €${Math.abs(difference).toFixed(2)} më i lirë se muaji i kaluar.`
  if (difference > 0) comparison = `Ky muaj është €${difference.toFixed(2)} më i shtrenjtë se muaji i kaluar.`

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6">
      <h2 className="text-lg font-semibold">6 muajt e fundit</h2>
      <p className="text-sm text-muted">Totali mujor i faturave</p>

      <div
        role="img"
        aria-label={`Grafik i totalit mujor: ${history.map((m) => `${m.label} €${m.total.toFixed(2)}`).join(', ')}`}
        className="mt-5 h-48 flex items-end justify-between gap-2 border-b border-gray-300"
      >
        {history.map((month) => (
          <div key={month.label} className="flex-1 h-full flex flex-col items-center justify-end gap-1.5">
            <span className="text-[11px] font-semibold">€{Math.round(month.total)}</span>
            <div
              className={`w-full max-w-9 rounded-t ${month.current ? 'bg-brand' : 'bg-[#B9C7DA]'}`}
              style={{ height: `${(month.total / max) * 80}%` }}
            />
          </div>
        ))}
      </div>

      <div className="mt-2 flex justify-between gap-2">
        {history.map((month) => (
          <span
            key={month.label}
            className={`flex-1 text-center text-xs ${month.current ? 'font-semibold text-ink' : 'text-muted'}`}
          >
            {month.label}
          </span>
        ))}
      </div>

      <p className="mt-4 text-sm text-muted">{comparison}</p>
    </section>
  )
}

export default MonthlyChart
