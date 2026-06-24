import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { MainLayout } from '@/layouts/MainLayout'
import CashierPage from '@/pages/CashierPage'
import KitchenPage from '@/pages/KitchenPage'
import ManagerPage from '@/pages/ManagerPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<CashierPage />} />
          <Route path="/kitchen" element={<KitchenPage />} />
          <Route path="/manager" element={<ManagerPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
