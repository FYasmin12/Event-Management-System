import { Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import SiteLayout from './components/layout/SiteLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import ServiceDetailPage from './pages/ServiceDetailPage.jsx'
import VendorsPage from './pages/VendorsPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import AdminDashboard from './pages/admin/EventAdminPage.jsx'
import AdminSignupPage from './pages/admin/AdminSignupPage.jsx'
import ContentPage from './pages/ContentPage.jsx'

export default function App() {
  return <Suspense fallback={<div className="event-loading">A little moment…</div>}><Routes>
    <Route path="admin" element={<AdminDashboard />} />
    <Route path="admin/signup" element={<AdminSignupPage />} />
    <Route element={<SiteLayout />}>
    <Route index element={<HomePage />} />
    <Route path="services" element={<ServicesPage />} />
    <Route path="services/:serviceId" element={<ServiceDetailPage />} />
    <Route path="vendors" element={<VendorsPage />} />
    <Route path="contact" element={<ContactPage />} />
    <Route path="about" element={<AboutPage />} />
    <Route path="gallery" element={<GalleryPage />} />
    <Route path="p/:slug" element={<ContentPage />} />
    <Route path="*" element={<HomePage />} />
  </Route></Routes></Suspense>
}
