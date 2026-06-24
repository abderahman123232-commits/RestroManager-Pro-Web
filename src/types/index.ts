export type MenuCategory = 'وجبات رئيسية' | 'مقبلات' | 'مشروبات' | 'حلويات' | 'سلطات'

export interface MenuItem {
  id: string
  name: string
  nameEn: string
  price: number
  category: MenuCategory
  image?: string
  available: boolean
  description?: string
}

export type OrderStatus = 'جديد' | 'قيد التحضير' | 'جاهز' | 'تم التقديم'
export type OrderStatusEn = 'new' | 'preparing' | 'ready' | 'served'

export interface OrderItem {
  menuItemId: string
  name: string
  quantity: number
  price: number
  notes?: string
  status: OrderStatusEn
}

export interface Order {
  id: string
  tableNumber: number
  items: OrderItem[]
  total: number
  discount: number
  status: OrderStatus
  statusEn: OrderStatusEn
  createdAt: Date
  updatedAt: Date
  note?: string
}

export interface Table {
  id: number
  number: number
  capacity: number
  status: 'available' | 'occupied' | 'reserved'
  currentOrderId?: string
}

export interface DailyStats {
  date: string
  revenue: number
  orders: number
  averageOrderValue: number
  peakHour: number
}

export interface SalesData {
  labels: string[]
  values: number[]
}
