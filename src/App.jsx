import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { SavedProvider } from './context/SavedContext.jsx'
import { LostFoundProvider } from './context/LostFoundContext.jsx'
import { TenantProvider } from './context/TenantContext.jsx'

import PublicLayout from './layouts/PublicLayout.jsx'
import AuthLayout from './layouts/AuthLayout.jsx'
import CustomerLayout from './layouts/CustomerLayout.jsx'
import AdminLayout from './layouts/AdminLayout.jsx'
import TenantLayout from './layouts/TenantLayout.jsx'
import RequireRole from './components/RequireRole.jsx'

const Landing = lazy(() => import('./pages/Landing.jsx'))
const Login = lazy(() => import('./pages/Login.jsx'))
const Register = lazy(() => import('./pages/Register.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

const CustomerHome = lazy(() => import('./pages/customer/CustomerHome.jsx'))
const StoreDirectory = lazy(() => import('./pages/customer/StoreDirectory.jsx'))
const RestaurantDirectory = lazy(() => import('./pages/customer/RestaurantDirectory.jsx'))
const MallMap = lazy(() => import('./pages/customer/MallMap.jsx'))
const Offers = lazy(() => import('./pages/customer/Offers.jsx'))
const Events = lazy(() => import('./pages/customer/Events.jsx'))
const Saved = lazy(() => import('./pages/customer/Saved.jsx'))
const Notifications = lazy(() => import('./pages/customer/Notifications.jsx'))
const LostFoundHome = lazy(() => import('./pages/customer/lostfound/LostFoundHome.jsx'))
const ReportLostItem = lazy(() => import('./pages/customer/lostfound/ReportLostItem.jsx'))

const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard.jsx'))
const AdminApplications = lazy(() => import('./pages/admin/AdminApplications.jsx'))
const AdminLostFound = lazy(() => import('./pages/admin/AdminLostFound.jsx'))
const AdminOperations = lazy(() => import('./pages/admin/AdminOperations.jsx'))

const TenantDashboard = lazy(() => import('./pages/tenant/TenantDashboard.jsx'))
const TenantApply = lazy(() => import('./pages/tenant/TenantApply.jsx'))

function PageFallback() {
  return (
    <div className="page-inner">
      <div className="skeleton" style={{ height: 220, marginBottom: 18 }} />
      <div className="grid-3">
        <div className="skeleton" style={{ height: 150 }} />
        <div className="skeleton" style={{ height: 150 }} />
        <div className="skeleton" style={{ height: 150 }} />
      </div>
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SavedProvider>
          <LostFoundProvider>
            <TenantProvider>
              <Suspense fallback={<PageFallback />}>
                <Routes>
                  {/* Public */}
                  <Route element={<PublicLayout />}>
                    <Route path="/" element={<Landing />} />
                  </Route>

                  <Route element={<AuthLayout />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/tenant/apply" element={<TenantApply />} />
                  </Route>

                  {/* Customer portal */}
                  <Route element={<CustomerLayout />}>
                    <Route path="/customer" element={<CustomerHome />} />
                    <Route path="/customer/stores" element={<StoreDirectory />} />
                    <Route path="/customer/restaurants" element={<RestaurantDirectory />} />
                    <Route path="/customer/map" element={<MallMap />} />
                    <Route path="/customer/offers" element={<Offers />} />
                    <Route path="/customer/events" element={<Events />} />
                    <Route path="/customer/saved" element={<Saved />} />
                    <Route path="/customer/notifications" element={<Notifications />} />
                    <Route path="/customer/lost-found" element={<LostFoundHome />} />
                    <Route path="/customer/lost-found/report" element={<ReportLostItem />} />
                  </Route>

                  {/* Admin portal (role-gated) */}
                  <Route
                    element={
                      <RequireRole role="admin">
                        <AdminLayout />
                      </RequireRole>
                    }
                  >
                    <Route path="/admin" element={<AdminDashboard />} />
                    <Route path="/admin/applications" element={<AdminApplications />} />
                    <Route path="/admin/lost-found" element={<AdminLostFound />} />
                    <Route path="/admin/operations" element={<AdminOperations />} />
                  </Route>

                  {/* Tenant portal (role-gated) */}
                  <Route
                    element={
                      <RequireRole role="tenant">
                        <TenantLayout />
                      </RequireRole>
                    }
                  >
                    <Route path="/tenant" element={<TenantDashboard />} />
                    <Route path="/tenant/offers" element={<TenantDashboard />} />
                  </Route>

                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </TenantProvider>
          </LostFoundProvider>
        </SavedProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
