

type StatType = {
  totalRevenue: number
  totalPayments: number
  successPayments: number
  failedPayments: number
  pendingPayments: number
}
export function StatCards({totalRevenue,totalPayments,successPayments,failedPayments,pendingPayments}: StatType) {
  const performanceMetrics = [
  { title: 'Revenu total', current: `${totalRevenue} $`, growth: '+12,5%' },
  { title: 'Toutes les transactions', current: totalPayments, growth: '' },
  { title: 'Transactions reussies', current: successPayments, growth: '' },
  { title: 'Transactions En attente', current: pendingPayments, growth: '' },
  { title: 'Transactions Échouées', current: failedPayments, growth: '' },
]
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {performanceMetrics.map((metric, index) => (
        <div key={index} className="rounded-lg border bg-card px-4 py-5">
          <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{metric.title}</p>
          <div className="mt-2 flex items-baseline gap-2"><strong className="text-sm tabular-nums">{metric.current}</strong></div>
        </div>
      ))}
    </div>
  )
}
