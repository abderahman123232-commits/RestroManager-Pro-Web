import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Store, ChefHat, BarChart3, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { to: '/', label: 'الكاشير', icon: Store },
  { to: '/kitchen', label: 'المطبخ', icon: ChefHat },
  { to: '/manager', label: 'المدير', icon: BarChart3 },
]

export function Sidebar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed right-4 top-3 z-40 flex items-center gap-2 rounded-lg bg-dark-800 p-2 text-white lg:hidden border border-dark-600"
      >
        <Menu className="h-6 w-6" />
      </button>

      <nav className="hidden h-screen w-64 flex-col border-l border-dark-600 bg-dark-800 p-4 lg:flex">
        <div className="mb-8 flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Store className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">RestroManager</h1>
            <p className="text-xs text-gray-500">Pro</p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all',
                  isActive
                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
                    : 'text-gray-400 hover:bg-dark-600 hover:text-white',
                )
              }
            >
              <link.icon className="h-5 w-5" />
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="mt-auto border-t border-dark-600 pt-4">
          <p className="text-xs text-gray-500 text-center">ALRDEV &copy; 2026</p>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.nav
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: 300 }}
              className="absolute left-0 top-0 h-full w-72 border-l border-dark-600 bg-dark-800 p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                    <Store className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-lg font-bold text-white">RestroManager</span>
                </div>
                <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-white">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all',
                        isActive
                          ? 'bg-primary text-white'
                          : 'text-gray-400 hover:bg-dark-600 hover:text-white',
                      )
                    }
                  >
                    <link.icon className="h-5 w-5" />
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
