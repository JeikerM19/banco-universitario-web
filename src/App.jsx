import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import AboutPage from './pages/About/AboutPage'
import ContactPage from './pages/Contact/ContactPage'
import HomePage from './pages/Home/HomePage'
import ComingSoonPage from './pages/Placeholder/ComingSoonPage'
import NotFoundPage from './pages/Placeholder/NotFoundPage'
import ServicesPage from './pages/Services/ServicesPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="servicios" element={<ServicesPage />} />
          <Route path="nosotros" element={<AboutPage />} />
          <Route path="contacto" element={<ContactPage />} />
        </Route>
        <Route path="/login" element={<ComingSoonPage />} />
        <Route path="/registro" element={<ComingSoonPage />} />
        <Route path="/recuperar-contrasena" element={<ComingSoonPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
