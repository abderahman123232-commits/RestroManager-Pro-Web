import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatCurrency, formatTime } from '@/lib/utils'
import { showToast } from '@/components/ui/toast'
import { Clock, ChefHat, Check, Bell } from 'lucide-react'
import { useEffect, useState } from 'react'

interface Props {
  orderId: string
}

const statusBadge: Record<string, { label: string; variant: 'warning' | 'danger' | 'success' }> = {
  new: { label: 'جديد', variant: 'danger' },
  preparing: { label: 'قيد التحضير', variant: 'warning' },
  ready: { label: 'جاهز', variant: 'success' },
}

const itemStatusColors: Record<string, string> = {
  new: 'border-red-700',
  preparing: 'border-yellow-700',
  ready: 'border-green-700',
}

export function OrderCard({ orderId }: Props) {
  const { orders, updateOrderStatus } = useStore()
  const order = orders.find((o) => o.id === orderId)
  const [isNew, setIsNew] = useState(true)

  useEffect(() => {
    if (isNew) {
      const timer = setTimeout(() => setIsNew(false), 5000)
      return () => clearTimeout(timer)
    }
  }, [isNew])

  if (!order) return null

  const allReady = order.items.every((i) => i.status === 'ready')
  const allPreparing = order.items.every((i) => i.status === 'preparing')
  const currentStatus = order.statusEn

  const handleNextStatus = () => {
    if (currentStatus === 'new') {
      updateOrderStatus(orderId, 'preparing')
      showToast('تم بدء تحضير الطلب', 'info')
    } else if (currentStatus === 'preparing') {
      updateOrderStatus(orderId, 'ready')
      showToast('الطلب جاهز للتقديم', 'success')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      layout
      className={`rounded-xl border bg-dark-800 p-4 shadow-lg ${
        order.statusEn === 'new' ? 'animate-new-order border-red-700' : 'border-dark-600'
      }`}
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-white">طاولة {order.tableNumber}</span>
          <Badge variant={statusBadge[order.statusEn].variant}>
            {statusBadge[order.statusEn].label}
          </Badge>
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <Clock className="h-3 w-3" />
          <span>{formatTime(new Date(order.createdAt))}</span>
        </div>
      </div>

      <div className="mb-3 space-y-2">
        {order.items.map((item) => (
          <div
            key={item.menuItemId}
            className={`flex items-center justify-between rounded-lg border p-2 text-sm transition-colors ${
              itemStatusColors[item.status]
            } ${item.status === 'ready' ? 'bg-green-900/20' : 'bg-dark-700'}`}
          >
            <div className="flex items-center gap-2">
              {item.status === 'ready' ? (
                <Check className="h-4 w-4 text-green-400" />
              ) : (
                <span className="text-gray-500">{item.quantity}x</span>
              )}
              <span className={item.status === 'ready' ? 'text-green-300 line-through' : 'text-white'}>
                {item.name}
              </span>
            </div>
            {item.status !== 'ready' && (
              <button
                onClick={() => updateOrderStatus(orderId, item.status === 'new' ? 'preparing' : 'ready', item.menuItemId)}
                className="rounded px-2 py-1 text-xs bg-dark-500 text-gray-400 hover:bg-dark-400 hover:text-white"
              >
                {item.status === 'new' ? 'تحضير' : 'جاهز'}
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        {currentStatus !== 'ready' && (
          <Button onClick={handleNextStatus} size="sm" className="flex-1">
            {currentStatus === 'new' ? (
              <><ChefHat className="ml-1 h-4 w-4" /> بدء التحضير</>
            ) : (
              <><Check className="ml-1 h-4 w-4" /> تجهيز الكل</>
            )}
          </Button>
        )}
        {currentStatus === 'ready' && (
          <Button
            onClick={() => {
              updateOrderStatus(orderId, 'served')
              showToast('تم تقديم الطلب', 'success')
            }}
            size="sm"
            variant="default"
            className="flex-1"
          >
            <Bell className="ml-1 h-4 w-4" /> تم التقديم
          </Button>
        )}
      </div>
    </motion.div>
  )
}

// We need to add success variant to button... let's handle it
