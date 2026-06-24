import { useState } from 'react'
import { cn } from '@/lib/utils'
import { OverviewCards } from './OverviewCards'
import { SalesChart } from './SalesChart'
import { BestSellers } from './BestSellers'
import { OrderMonitor } from './OrderMonitor'
import { MenuManagement } from './MenuManagement'
import { LayoutDashboard, ShoppingCart, ClipboardList } from 'lucide-react'

const tabs = [
  { key: 'overview', label: 'نظرة عامة', icon: LayoutDashboard },
  { key: 'orders', label: 'الطلبات', icon: ShoppingCart },
  { key: 'menu', label: 'القائمة', icon: ClipboardList },
]

export function ManagerPanel() {
  const [tab, setTab] = useState('overview')

  return (
    <div className="p-4 lg:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">لوحة تحكم المدير</h1>
        <p className="text-sm text-gray-500">تحليلات وإدارة المطعم</p>
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              'flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all shrink-0',
              tab === t.key
                ? 'bg-primary text-white shadow-lg shadow-primary/25'
                : 'bg-dark-700 text-gray-400 hover:bg-dark-600 hover:text-white',
            )}
          >
            <t.icon className="h-4 w-4" />
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="space-y-6">
          <OverviewCards />
          <div className="grid gap-6 lg:grid-cols-2">
            <SalesChart />
            <BestSellers />
          </div>
        </div>
      )}

      {tab === 'orders' && <OrderMonitor />}
      {tab === 'menu' && <MenuManagement />}
    </div>
  )
}
