import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/store/useStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Dialog } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { showToast } from '@/components/ui/toast'
import { categories } from '@/data/menu'
import { generateId } from '@/lib/utils'
import { Plus, Pencil, Trash2, Power } from 'lucide-react'
import type { MenuItem, MenuCategory } from '@/types'

const categoryOptions = categories.map((c) => ({ value: c, label: c }))

const emptyItem = {
  name: '',
  nameEn: '',
  price: 0,
  category: 'وجبات رئيسية' as MenuCategory,
}

export function MenuManagement() {
  const { menuItems, addMenuItem, updateMenuItem, removeMenuItem, toggleItemAvailability } = useStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<{ name: string; nameEn: string; price: number; category: MenuCategory }>(emptyItem)
  const [catFilter, setCatFilter] = useState('الكل')

  const filtered = catFilter === 'الكل'
    ? menuItems
    : menuItems.filter((m) => m.category === catFilter)

  const openAdd = () => {
    setEditingId(null)
    setForm(emptyItem)
    setDialogOpen(true)
  }

  const openEdit = (item: MenuItem) => {
    setEditingId(item.id)
    setForm({ name: item.name, nameEn: item.nameEn, price: item.price, category: item.category })
    setDialogOpen(true)
  }

  const handleSave = () => {
    if (!form.name || !form.nameEn || form.price <= 0) {
      showToast('يرجى تعبئة جميع الحقول', 'error')
      return
    }
    if (editingId) {
      updateMenuItem(editingId, form)
      showToast('تم تحديث الصنف', 'success')
    } else {
      addMenuItem({ id: generateId(), ...form, available: true })
      showToast('تم إضافة الصنف', 'success')
    }
    setDialogOpen(false)
  }

  const handleDelete = (id: string, name: string) => {
    removeMenuItem(id)
    showToast(`تم حذف ${name}`, 'error')
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex gap-2 overflow-x-auto">
          <button
            onClick={() => setCatFilter('الكل')}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              catFilter === 'الكل' ? 'bg-primary text-white' : 'bg-dark-700 text-gray-400 hover:text-white'
            }`}
          >
            الكل
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCatFilter(c)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                catFilter === c ? 'bg-primary text-white' : 'bg-dark-700 text-gray-400 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <Button onClick={openAdd} size="sm">
          <Plus className="ml-1 h-4 w-4" /> إضافة صنف
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-between rounded-xl border border-dark-600 bg-dark-800 p-4"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className={`text-sm font-bold text-white ${!item.available && 'line-through opacity-50'}`}>
                  {item.name}
                </span>
                <span className="text-xs text-gray-600">{item.nameEn}</span>
              </div>
              <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                <Badge variant="default">{item.category}</Badge>
                <span className="font-bold text-primary">{item.price} ر.س</span>
              </div>
            </div>
            <div className="flex gap-1">
              <button
                onClick={() => toggleItemAvailability(item.id)}
                className={`rounded-lg p-2 transition-colors ${
                  item.available ? 'text-green-500 hover:bg-green-900/30' : 'text-gray-600 hover:bg-dark-600'
                }`}
              >
                <Power className="h-4 w-4" />
              </button>
              <button
                onClick={() => openEdit(item)}
                className="rounded-lg p-2 text-gray-400 hover:bg-dark-600 hover:text-white"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleDelete(item.id, item.name)}
                className="rounded-lg p-2 text-gray-400 hover:bg-red-900/30 hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-500">
            لا توجد أصناف في هذه الفئة
          </div>
        )}
      </div>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title={editingId ? 'تعديل صنف' : 'إضافة صنف جديد'}>
        <div className="space-y-4">
          <Input label="اسم الصنف (عربي)" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input label="اسم الصنف (إنجليزي)" value={form.nameEn} onChange={(e) => setForm({ ...form, nameEn: e.target.value })} />
          <Input label="السعر (ر.س)" type="number" min="0" value={form.price || ''} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
          <Select
            label="التصنيف"
            options={categoryOptions}
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value as MenuCategory })}
          />
          <div className="flex gap-2 pt-2">
            <Button onClick={handleSave} className="flex-1">
              {editingId ? 'حفظ التعديلات' : 'إضافة'}
            </Button>
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="flex-1">
              إلغاء
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  )
}
