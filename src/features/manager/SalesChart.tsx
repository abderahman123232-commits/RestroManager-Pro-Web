import { useStore } from '@/store/useStore'
import { TrendingUp } from 'lucide-react'

export function SalesChart() {
  const { orders } = useStore()
  const served = orders.filter((o) => o.statusEn === 'served')

  const hourlyData = Array.from({ length: 12 }, (_, i) => {
    const hour = i + 8
    const hourOrders = served.filter((o) => new Date(o.createdAt).getHours() === hour)
    return {
      label: `${hour}:00`,
      count: hourOrders.length,
      revenue: hourOrders.reduce((s, o) => s + o.total, 0),
    }
  })

  const maxRevenue = Math.max(...hourlyData.map((d) => d.revenue), 1)

  return (
    <div className="rounded-xl border border-dark-600 bg-dark-800 p-4">
      <div className="mb-4 flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-primary" />
        <h3 className="font-bold text-white">المبيعات خلال اليوم</h3>
      </div>

      <div className="flex items-end gap-2" style={{ height: 180 }}>
        {hourlyData.map((d, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-1">
            <span className="text-xs text-gray-500">{d.revenue > 0 ? `${d.revenue}ر` : ''}</span>
            <div
              className="w-full rounded-t-md bg-gradient-to-t from-primary to-primary-light transition-all duration-500"
              style={{
                height: `${Math.max((d.revenue / maxRevenue) * 150, d.count > 0 ? 8 : 2)}px`,
              }}
            />
            <span className="text-[10px] text-gray-600">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
