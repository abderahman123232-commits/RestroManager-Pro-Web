import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Order, OrderItem, MenuItem, Table, OrderStatusEn } from '@/types'
import { generateId } from '@/lib/utils'
import { tables as defaultTables } from '@/data/tables'
import { menuItems as defaultMenu } from '@/data/menu'

interface OrderState {
  orders: Order[]
  tables: Table[]
  menuItems: MenuItem[]
  activeTable: number | null
  currentOrderItems: OrderItem[]
  selectedCategory: string

  setActiveTable: (tableId: number | null) => void
  addItemToOrder: (item: MenuItem) => void
  removeItemFromOrder: (menuItemId: string) => void
  updateItemQuantity: (menuItemId: string, delta: number) => void
  setItemNote: (menuItemId: string, note: string) => void
  setSelectedCategory: (cat: string) => void
  clearCurrentOrder: () => void
  submitOrder: (tableNumber: number, discount?: number) => void
  updateOrderStatus: (orderId: string, status: OrderStatusEn, itemId?: string) => void
  addMenuItem: (item: MenuItem) => void
  updateMenuItem: (id: string, data: Partial<MenuItem>) => void
  removeMenuItem: (id: string) => void
  toggleItemAvailability: (id: string) => void
  getOrderById: (id: string) => Order | undefined
  getTableByNumber: (num: number) => Table | undefined
}

export const useStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      tables: defaultTables,
      menuItems: defaultMenu,
      activeTable: null,
      currentOrderItems: [],
      selectedCategory: 'الكل',

      setActiveTable: (tableId) => set({ activeTable: tableId }),

      setSelectedCategory: (cat) => set({ selectedCategory: cat }),

      addItemToOrder: (item) => {
        const { currentOrderItems } = get()
        const existing = currentOrderItems.find((i) => i.menuItemId === item.id)
        if (existing) {
          set({
            currentOrderItems: currentOrderItems.map((i) =>
              i.menuItemId === item.id ? { ...i, quantity: i.quantity + 1 } : i,
            ),
          })
        } else {
          set({
            currentOrderItems: [
              ...currentOrderItems,
              {
                menuItemId: item.id,
                name: item.name,
                quantity: 1,
                price: item.price,
                status: 'new',
              },
            ],
          })
        }
      },

      removeItemFromOrder: (menuItemId) => {
        set({
          currentOrderItems: get().currentOrderItems.filter((i) => i.menuItemId !== menuItemId),
        })
      },

      updateItemQuantity: (menuItemId, delta) => {
        set({
          currentOrderItems: get().currentOrderItems
            .map((i) =>
              i.menuItemId === menuItemId ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i,
            )
            .filter((i) => i.quantity > 0),
        })
      },

      setItemNote: (menuItemId, note) => {
        set({
          currentOrderItems: get().currentOrderItems.map((i) =>
            i.menuItemId === menuItemId ? { ...i, notes: note } : i,
          ),
        })
      },

      clearCurrentOrder: () =>
        set({ currentOrderItems: [], activeTable: null }),

      submitOrder: (tableNumber, discount = 0) => {
        const { currentOrderItems, orders, tables } = get()
        if (currentOrderItems.length === 0) return

        const total = currentOrderItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
        const order: Order = {
          id: generateId(),
          tableNumber,
          items: currentOrderItems.map((i) => ({ ...i, status: 'new' as OrderStatusEn })),
          total,
          discount,
          status: 'جديد',
          statusEn: 'new',
          createdAt: new Date(),
          updatedAt: new Date(),
        }

        set({
          orders: [order, ...orders],
          tables: tables.map((t) =>
            t.number === tableNumber ? { ...t, status: 'occupied' as const, currentOrderId: order.id } : t,
          ),
          currentOrderItems: [],
          activeTable: null,
        })
      },

      updateOrderStatus: (orderId, status, itemId) => {
        const { orders } = get()
        if (itemId) {
          set({
            orders: orders.map((o) =>
              o.id === orderId
                ? {
                    ...o,
                    items: o.items.map((i) =>
                      i.menuItemId === itemId ? { ...i, status } : i,
                    ),
                    updatedAt: new Date(),
                  }
                : o,
            ),
          })
        } else {
          const statusMap: Record<OrderStatusEn, Order['status']> = {
            new: 'جديد',
            preparing: 'قيد التحضير',
            ready: 'جاهز',
            served: 'تم التقديم',
          }
          set({
            orders: orders.map((o) =>
              o.id === orderId
                ? {
                    ...o,
                    status: statusMap[status],
                    statusEn: status,
                    items: o.items.map((i) => ({ ...i, status })),
                    updatedAt: new Date(),
                  }
                : o,
            ),
          })
          if (status === 'served') {
            const order = orders.find((o) => o.id === orderId)
            if (order) {
              set({
                tables: get().tables.map((t) =>
                  t.number === order.tableNumber
                    ? { ...t, status: 'available' as const, currentOrderId: undefined }
                    : t,
                ),
              })
            }
          }
        }
      },

      addMenuItem: (item) =>
        set({ menuItems: [...get().menuItems, item] }),

      updateMenuItem: (id, data) =>
        set({
          menuItems: get().menuItems.map((m) => (m.id === id ? { ...m, ...data } : m)),
        }),

      removeMenuItem: (id) =>
        set({ menuItems: get().menuItems.filter((m) => m.id !== id) }),

      toggleItemAvailability: (id) =>
        set({
          menuItems: get().menuItems.map((m) =>
            m.id === id ? { ...m, available: !m.available } : m,
          ),
        }),

      getOrderById: (id) => get().orders.find((o) => o.id === id),

      getTableByNumber: (num) => get().tables.find((t) => t.number === num),
    }),
    {
      name: 'restromanager-storage',
      partialize: (state) => ({
        orders: state.orders,
        tables: state.tables,
        menuItems: state.menuItems,
      }),
    },
  ),
)
