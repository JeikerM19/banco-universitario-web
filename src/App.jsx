import { useLayoutEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import AboutPage from './pages/About/AboutPage'
import ContactPage from './pages/Contact/ContactPage'
import HomePage from './pages/Home/HomePage'
import ComingSoonPage from './pages/Placeholder/ComingSoonPage'
import NotFoundPage from './pages/Placeholder/NotFoundPage'
import ServicesPage from './pages/Services/ServicesPage'

function ScrollToTop() {
  const { pathname } = useLocation()

  // Evita que el navegador restaure la posición anterior al recorrer el historial.
  useLayoutEffect(() => {
    const previousMode = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    return () => {
      window.history.scrollRestoration = previousMode
    }
  }, [])

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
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
