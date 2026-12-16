
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'

import { AppShell } from './components/layout/AppShell'
import { DashboardPage } from './pages/DashboardPage'
import { EquipmentPage } from './pages/EquipmentPage'

import { PlaceholderPage } from './pages/PlaceholderPage'

import { EquipmentDetailsPage } from './pages/EquipmentDetailsPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />

          <Route path="equipment" element={<EquipmentPage />} />
          <Route
            path="equipment/:id"
            element={<EquipmentDetailsPage />}
          />

          <Route path="digital-twins" element={<PlaceholderPage />} />
          <Route path="monitoring" element={<PlaceholderPage />} />
          <Route path="analytics" element={<PlaceholderPage />} />
          <Route path="settings" element={<PlaceholderPage />} />
          <Route path="about" element={<PlaceholderPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
