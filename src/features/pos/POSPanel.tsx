import { useStore } from '@/store/useStore'
import { TableGrid } from './TableGrid'
import { MenuBrowser } from './MenuBrowser'
import { OrderSummary } from './OrderSummary'
import { motion } from 'framer-motion'

export function POSPanel() {
  const { activeTable, currentOrderItems } = useStore()

  return (
    <div className="flex h-[calc(100vh-64px)] flex-col gap-4 p-4 lg:flex-row lg:gap-6 lg:p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="lg:w-2/3"
      >
        <div className="mb-4">
          <h2 className="text-xl font-bold text-white">
            {activeTable ? `الطاولة ${activeTable}` : 'اختر طاولة'}
          </h2>
          <p className="text-sm text-gray-500">
            {activeTable ? 'تصفح القائمة وأضف الأصناف' : 'اختر طاولة لبدء الطلب'}
          </p>
        </div>

        {!activeTable ? (
          <TableGrid />
        ) : (
          <MenuBrowser />
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="lg:w-1/3"
      >
        <div className="sticky top-4 flex h-[calc(100vh-120px)] flex-col rounded-xl border border-dark-600 bg-dark-800 p-4">
          {activeTable || currentOrderItems.length > 0 ? (
            <OrderSummary />
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-gray-500">
              <p>اختر طاولة لبدء الطلب</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
