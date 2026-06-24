import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useStore } from '@/store/useStore'
import { categories } from '@/data/menu'

export function MenuBrowser() {
  const { menuItems, selectedCategory, setSelectedCategory, addItemToOrder, activeTable } = useStore()

  const filtered = selectedCategory === 'الكل'
    ? menuItems
    : menuItems.filter((m) => m.category === selectedCategory)

  return (
    <div>
      <div className="mb-4 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedCategory('الكل')}
          className={cn(
            'shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
            selectedCategory === 'الكل'
              ? 'bg-primary text-white'
              : 'bg-dark-600 text-gray-400 hover:text-white',
          )}
        >
          الكل
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              'shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
              selectedCategory === cat
                ? 'bg-primary text-white'
                : 'bg-dark-600 text-gray-400 hover:text-white',
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {filtered.map((item, i) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.02 }}
            onClick={() => {
              if (!activeTable) return
              addItemToOrder(item)
            }}
            disabled={!item.available || !activeTable}
            className={cn(
              'flex flex-col items-center justify-center rounded-xl border p-3 text-center transition-all',
              item.available && activeTable
                ? 'border-dark-500 bg-dark-700 hover:border-primary hover:bg-dark-600'
                : 'border-dark-600 bg-dark-800 opacity-40',
            )}
          >
            <span className="text-sm font-medium text-white">{item.name}</span>
            <span className="mt-1 text-xs text-gray-500">{item.nameEn}</span>
            <span className="mt-2 rounded-full bg-primary/20 px-2 py-0.5 text-xs font-bold text-primary">
              {item.price} ر.س
            </span>
          </motion.button>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-8 text-center text-gray-500">
            لا توجد أصناف في هذه الفئة
          </div>
        )}
      </div>
    </div>
  )
}
