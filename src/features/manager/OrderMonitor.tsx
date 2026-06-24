import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { formatCurrency, formatTime } from '@/lib/utils'
import { Search, Eye } from 'lucide-react'
import { cn } from '@/lib/utils'

const statusFilters = [
  { key: 'all', label: 'الكل' },
  { key: 'new', label: 'جديد' },
  { key: 'preparing', label: 'قيد التحضير' },
  { key: 'ready', label: 'جاهز' },
  { key: 'served', label: 'مكتمل' },
]

const statusBadge: Record<string, { variant: 'danger' | 'warning' | 'success' | 'info' | 'default'; label: string }> = {
  new: { variant: 'danger', label: 'جديد' },
  preparing: { variant: 'warning', label: 'قيد التحضير' },
  ready: { variant: 'success', label: 'جاهز' },
  served: { variant: 'info', label: 'مكتمل' },
}

export function OrderMonitor() {
  const { orders } = useStore()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filtered = orders.filter((o) => {
    if (filter !== 'all' && o.statusEn !== filter) return false
    if (search && !o.id.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2 overflow-x-auto">
          {statusFilters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                'shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                filter === f.key
                  ? 'bg-primary text-white'
                  : 'bg-dark-700 text-gray-400 hover:text-white',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
          <Input
            placeholder="بحث برقم الطلب..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pr-9"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-dark-600">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-dark-600 bg-dark-800">
              <th className="px-4 py-3 text-right text-gray-400">رقم الطلب</th>
              <th className="px-4 py-3 text-right text-gray-400">طاولة</th>
              <th className="px-4 py-3 text-right text-gray-400">الأصناف</th>
              <th className="px-4 py-3 text-right text-gray-400">الإجمالي</th>
              <th className="px-4 py-3 text-right text-gray-400">الحالة</th>
              <th className="px-4 py-3 text-right text-gray-400">الوقت</th>
              <th className="px-4 py-3 text-right text-gray-400"></th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {filtered.map((order) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="border-b border-dark-700 hover:bg-dark-800/50"
                >
                  <td className="px-4 py-3 font-mono text-xs text-gray-400">{order.id}</td>
                  <td className="px-4 py-3 font-bold text-white">{order.tableNumber}</td>
                  <td className="px-4 py-3">
                    <span className="text-gray-300">{order.items.length} صنف</span>
                  </td>
                  <td className="px-4 py-3 font-bold text-primary">{formatCurrency(order.total)}</td>
                  <td className="px-4 py-3">
                    <Badge variant={statusBadge[order.statusEn]?.variant}>{statusBadge[order.statusEn]?.label}</Badge>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500">{formatTime(new Date(order.createdAt))}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
                      className="text-gray-500 hover:text-white"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="py-12 text-center text-gray-500">
                  لا توجد طلبات
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
