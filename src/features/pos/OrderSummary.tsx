import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { formatCurrency } from '@/lib/utils'
import { showToast } from '@/components/ui/toast'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'

export function OrderSummary() {
  const { activeTable, currentOrderItems, removeItemFromOrder, updateItemQuantity, clearCurrentOrder, submitOrder } = useStore()
  const [discount, setDiscount] = useState(0)
  const [note, setNote] = useState('')

  const subtotal = currentOrderItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const discountAmount = (subtotal * discount) / 100
  const total = subtotal - discountAmount

  const handleSubmit = () => {
    if (!activeTable) return
    submitOrder(activeTable, discountAmount)
    showToast(`تم إرسال الطلب إلى المطبخ`, 'success')
    setDiscount(0)
    setNote('')
  }

  return (
    <div className="flex h-full flex-col">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">
          طاولة رقم {activeTable}
        </h2>
        {currentOrderItems.length > 0 && (
          <button onClick={clearCurrentOrder} className="text-xs text-gray-500 hover:text-red-400">
            إلغاء
          </button>
        )}
      </div>

      <div className="flex-1 space-y-2 overflow-auto">
        <AnimatePresence>
          {currentOrderItems.map((item) => (
            <motion.div
              key={item.menuItemId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex items-center gap-3 rounded-lg border border-dark-600 bg-dark-700 p-3"
            >
              <div className="flex-1">
                <p className="text-sm font-medium text-white">{item.name}</p>
                <p className="text-xs text-gray-500">{formatCurrency(item.price)}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateItemQuantity(item.menuItemId, -1)}
                  className="flex h-7 w-7 items-center justify-center rounded bg-dark-500 text-gray-400 hover:bg-dark-400 hover:text-white"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-6 text-center text-sm font-bold text-white">{item.quantity}</span>
                <button
                  onClick={() => updateItemQuantity(item.menuItemId, 1)}
                  className="flex h-7 w-7 items-center justify-center rounded bg-dark-500 text-gray-400 hover:bg-dark-400 hover:text-white"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
              <p className="w-16 text-left text-sm font-bold text-primary">
                {formatCurrency(item.price * item.quantity)}
              </p>
              <button
                onClick={() => removeItemFromOrder(item.menuItemId)}
                className="text-gray-500 hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {currentOrderItems.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-gray-500">
            <ShoppingBag className="mb-2 h-12 w-12 opacity-30" />
            <p className="text-sm">الطلب فارغ</p>
            <p className="text-xs">اختر طاولة ثم أضف أصنافاً</p>
          </div>
        )}
      </div>

      {currentOrderItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 space-y-3 border-t border-dark-600 pt-4"
        >
          <Input
            placeholder="ملاحظات للطلب..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">خصم %</span>
            <input
              type="range"
              min="0"
              max="50"
              value={discount}
              onChange={(e) => setDiscount(Number(e.target.value))}
              className="flex-1 accent-primary"
            />
            <span className="w-10 text-left text-sm text-white">{discount}%</span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-xs text-gray-500">
              <span>قبل الخصم: {formatCurrency(subtotal)}</span>
              <span>الخصم: -{formatCurrency(discountAmount)}</span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-white">الإجمالي</span>
            <span className="text-xl font-bold text-primary">{formatCurrency(total)}</span>
          </div>

          <Button onClick={handleSubmit} size="xl" className="w-full">
            إرسال الطلب إلى المطبخ
          </Button>
        </motion.div>
      )}
    </div>
  )
}
