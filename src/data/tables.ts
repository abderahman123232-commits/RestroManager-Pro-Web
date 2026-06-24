import type { Table } from '@/types'

export const tables: Table[] = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  number: i + 1,
  capacity: i < 4 ? 2 : i < 8 ? 4 : 6,
  status: 'available',
}))
