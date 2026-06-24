import { useStore } from '@/store/useStore'
import { Card, CardTitle, CardContent } from '@/components/ui/card'
import { Award } from 'lucide-react'

export function BestSellers() {
  const { orders, menuItems } = useStore()

  const itemCounts: Record<string, { name: string; count: number; revenue: number }> = {}

  orders.forEach((order) => {
    order.items.forEach((item) => {
      if (!itemCounts[item.menuItemId]) {
        itemCounts[item.menuItemId] = { name: item.name, count: 0, revenue: 0 }
      }
      itemCounts[item.menuItemId].count += item.quantity
      itemCounts[item.menuItemId].revenue += item.price * item.quantity
    })
  })

  const sorted = Object.values(itemCounts).sort((a, b) => b.count - a.count).slice(0, 8)
  const maxCount = Math.max(...sorted.map((s) => s.count), 1)

  return (
    <Card className="h-full">
      <CardTitle className="flex items-center gap-2">
        <Award className="h-5 w-5 text-yellow-500" />
        الأصناف الأكثر مبيعاً
      </CardTitle>
      <CardContent>
        <div className="space-y-3">
          {sorted.map((item, i) => (
            <div key={item.name}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-600">#{i + 1}</span>
                  <span className="text-white">{item.name}</span>
                </div>
                <span className="text-xs text-gray-400">{item.count} طلب</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-dark-600">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-primary to-secondary transition-all duration-500"
                  style={{ width: `${(item.count / maxCount) * 100}%` }}
                />
              </div>
            </div>
          ))}
          {sorted.length === 0 && (
            <p className="py-8 text-center text-sm text-gray-500">
              لا توجد بيانات مبيعات بعد
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
