import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import { MusicProvider } from './context/MusicContext'

function RoutedApp() {
  const { pathname } = useLocation()

  return (
    <div className="theme-color-surface relative min-h-screen overflow-x-clip bg-slate-50 text-slate-800 transition-colors duration-[350ms] dark:bg-[#0b1120] dark:text-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-slate-50 via-slate-50 to-indigo-50/70 opacity-100 transition-opacity duration-[350ms] dark:opacity-0" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#0b1120] via-slate-900 to-indigo-950/35 opacity-0 transition-opacity duration-[350ms] dark:opacity-100" />
      <div className="relative z-10">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Navigate to="/#contact" replace />} />
        </Routes>
        {pathname === '/' && <Footer />}
        <BackToTop />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <MusicProvider>
        <RoutedApp />
      </MusicProvider>
    </BrowserRouter>
  )
}
