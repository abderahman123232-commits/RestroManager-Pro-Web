import { useStore } from '@/store/useStore'
import { OrderCard } from './OrderCard'
import { motion } from 'framer-motion'
import { ChefHat, CheckCircle2, ClipboardList } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

type FilterTab = 'all' | 'new' | 'preparing' | 'ready'

const tabs: { key: FilterTab; label: string; icon: typeof ChefHat }[] = [
  { key: 'all', label: 'الكل', icon: ClipboardList },
  { key: 'new', label: 'جديد', icon: ChefHat },
  { key: 'preparing', label: 'قيد التحضير', icon: ChefHat },
  { key: 'ready', label: 'جاهز', icon: CheckCircle2 },
]

export function KitchenPanel() {
  const { orders } = useStore()
  const [filter, setFilter] = useState<FilterTab>('new')

  const filtered = filter === 'all'
    ? orders.filter((o) => o.statusEn !== 'served')
    : orders.filter((o) => o.statusEn === filter)

  const counts = {
    new: orders.filter((o) => o.statusEn === 'new').length,
    preparing: orders.filter((o) => o.statusEn === 'preparing').length,
    ready: orders.filter((o) => o.statusEn === 'ready').length,
  }

  return (
    <div className="p-4 lg:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">شاشة المطبخ</h1>
        <p className="text-sm text-gray-500">إدارة وتحضير الطلبات في الوقت الفعلي</p>
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={cn(
              'flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all shrink-0',
              filter === tab.key
                ? 'bg-primary text-white shadow-lg shadow-primary/25'
                : 'bg-dark-700 text-gray-400 hover:bg-dark-600 hover:text-white',
            )}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
            {counts[tab.key as keyof typeof counts] > 0 && (
              <span className="ml-1 rounded-full bg-white/20 px-2 py-0.5 text-xs">
                {counts[tab.key as keyof typeof counts]}
              </span>
            )}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((order) => (
          <OrderCard key={order.id} orderId={order.id} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-500">
            <ChefHat className="mb-3 h-16 w-16 opacity-20" />
            <p className="text-lg font-medium">لا توجد طلبات</p>
            <p className="text-sm">بانتظار طلبات جديدة من الكاشير</p>
          </div>
        )}
      </motion.div>
    </div>
  )
}
