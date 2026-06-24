import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useStore } from '@/store/useStore'
import { Users } from 'lucide-react'

const statusColors: Record<string, string> = {
  available: 'border-green-700 bg-green-900/30 text-green-400 hover:bg-green-900/50',
  occupied: 'border-red-700 bg-red-900/30 text-red-400 hover:bg-red-900/50',
  reserved: 'border-yellow-700 bg-yellow-900/30 text-yellow-400 hover:bg-yellow-900/50',
}

const statusLabels: Record<string, string> = {
  available: 'متاحة',
  occupied: 'مشغولة',
  reserved: 'محجوزة',
}

export function TableGrid() {
  const { tables, activeTable, setActiveTable } = useStore()

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
      {tables.map((table, i) => (
        <motion.button
          key={table.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.03 }}
          onClick={() => table.status === 'available' && setActiveTable(table.number)}
          disabled={table.status !== 'available'}
          className={cn(
            'flex flex-col items-center justify-center rounded-xl border-2 p-4 transition-all',
            statusColors[table.status],
            activeTable === table.number && 'ring-2 ring-primary ring-offset-2 ring-offset-dark-900',
            table.status !== 'available' && 'cursor-not-allowed opacity-70',
          )}
        >
          <span className="text-2xl font-bold">{table.number}</span>
          <div className="mt-1 flex items-center gap-1 text-xs">
            <Users className="h-3 w-3" />
            <span>{table.capacity}</span>
          </div>
          <span className="mt-1 text-xs">{statusLabels[table.status]}</span>
        </motion.button>
      ))}
    </div>
  )
}
