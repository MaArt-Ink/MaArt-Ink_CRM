// src/app/router.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from '@/widgets/AppLayout'

function ComingSoon({ name }) {
  return (
    <div className="text-xl font-medium text-gray-700">
      {name} — coming soon
    </div>
  )
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<ComingSoon name="Dashboard" />} />
          <Route path="/customers" element={<ComingSoon name="Customers" />} />
          <Route path="/sales"     element={<ComingSoon name="Sales" />} />
          <Route path="/inventory" element={<ComingSoon name="Inventory" />} />
          <Route path="/finance"   element={<ComingSoon name="Finance" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}