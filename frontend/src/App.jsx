import { Routes, Route, Outlet } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import { useLang } from './i18n.jsx'
import Dashboard from './pages/Dashboard.jsx'
import DashboardOverview from './components/dashboard/DashboardOverview.jsx'
import DashboardSoon from './components/dashboard/DashboardSoon.jsx'
import LiveOrders from './components/dashboard/LiveOrders.jsx'
import MenuManagement from './components/dashboard/menu/MenuManagement.jsx'
import TablesManagement from './components/dashboard/tables/TablesManagement.jsx'
import RestaurantSettings from './components/dashboard/RestaurantSettings.jsx'
import PublicMenu from './pages/PublicMenu.jsx'

const Site = () => (<><Navbar /><main><Outlet /></main><Footer /></>)

export default function App() {
  const { t } = useLang()
  const soon = (i) => <DashboardSoon title={t('dash.links')[i]} />
  return (
    <Routes>
      <Route element={<Site />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
      <Route path="/r/:slug/t/:code" element={<PublicMenu />} />
      <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<DashboardOverview />} />
        <Route path="orders" element={<LiveOrders />} />
        <Route path="menu" element={<MenuManagement />} />
        <Route path="tables" element={<TablesManagement />} />
        <Route path="reports" element={soon(4)} />
        <Route path="settings" element={<RestaurantSettings />} />
      </Route>
      <Route path="*" element={<div className="container py-5"><h1>{t('nf')}</h1></div>} />
    </Routes>
  )
}
