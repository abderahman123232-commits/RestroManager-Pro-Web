import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { formatCurrency } from '@/lib/utils'
import { TrendingUp, ShoppingCart, Receipt, Clock } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string
  subtitle: string
  icon: React.ReactNode
  delay: number
}

function StatCard({ title, value, subtitle, icon, delay }: StatCardProps) {
  const [displayValue, setDisplayValue] = useState('0')

  useEffect(() => {
    const timeout = setTimeout(() => setDisplayValue(value), delay * 100)
  }, [value, delay])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.1 }}
      className="rounded-xl border border-dark-600 bg-dark-800 p-4"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="mt-1 animate-count-up text-2xl font-bold text-white">{displayValue}</p>
          <p className="mt-1 text-xs text-gray-600">{subtitle}</p>
        </div>
        <div className="rounded-lg bg-primary/20 p-3 text-primary">{icon}</div>
      </div>
    </motion.div>
  )
}

export function OverviewCards() {
  const { orders } = useStore()
  const served = orders.filter((o) => o.statusEn === 'served')
  const todayRevenue = served.reduce((sum, o) => sum + o.total, 0)
  const avgOrder = served.length > 0 ? Math.round(todayRevenue / served.length) : 0
  const peakHour = served.length > 0
    ? Math.max(...Array.from({ length: 24 }, (_, h) =>
        served.filter((o) => new Date(o.createdAt).getHours() === h).length
      ))
    : 0

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="إيرادات اليوم"
        value={formatCurrency(todayRevenue)}
        subtitle={`${served.length} طلب مكتمل`}
        icon={<TrendingUp className="h-6 w-6" />}
        delay={0}
      />
      <StatCard
        title="إجمالي الطلبات"
        value={String(orders.length)}
        subtitle={`${served.length} تم التقديم`}
        icon={<ShoppingCart className="h-6 w-6" />}
        delay={1}
      />
      <StatCard
        title="متوسط قيمة الطلب"
        value={formatCurrency(avgOrder)}
        subtitle="قيمة متوسطة لكل طلب"
        icon={<Receipt className="h-6 w-6" />}
        delay={2}
      />
      <StatCard
        title="ذروة الطلبات"
        value={`${peakHour} طلب`}
        subtitle="في الساعة"
        icon={<Clock className="h-6 w-6" />}
        delay={3}
      />
    </div>
  )
}
