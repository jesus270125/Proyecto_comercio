import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import BackendStatus from './components/BackendStatus/BackendStatus';
import Home from './pages/Home/Home';
const Experiences = lazy(() => import('./pages/Experiences/Experiences'));
const ExperienceDetail = lazy(() => import('./pages/ExperienceDetail/ExperienceDetail'));
const Accommodations = lazy(() => import('./pages/Accommodations/Accommodations'));
const AccommodationDetail = lazy(() => import('./pages/AccommodationDetail/AccommodationDetail'));
const Destinations = lazy(() => import('./pages/Destinations/Destinations'));
const Booking = lazy(() => import('./pages/Booking/Booking'));
const BookingConfirmation = lazy(() => import('./pages/BookingConfirmation/BookingConfirmation'));
const MercadoPagoReturn = lazy(() => import('./pages/BookingConfirmation/MercadoPagoPayment'));
const AdminLayout = lazy(() => import('./pages/Admin/AdminLayout'));
import './App.css';

/* Scroll to top on route change */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppRoutes() {
  return (
    <Routes>
      {/* ── Admin routes (own layout, no public navbar/footer) ── */}
      <Route path="/admin/*" element={<AdminLayout />} />

      {/* ── Public routes ── */}
      <Route path="/*" element={
        <>
          <ScrollToTop />
          <a className="skip-link" href="#main-content">Saltar al contenido principal</a>
          <Navbar />
          <main className="app-main" id="main-content" tabIndex="-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/destinos" element={<Destinations />} />
              <Route path="/experiencias" element={<Experiences />} />
              <Route path="/experiencias/:slug" element={<ExperienceDetail />} />
              <Route path="/hospedajes" element={<Accommodations />} />
              <Route path="/hospedajes/:slug" element={<AccommodationDetail />} />
              <Route path="/reservar" element={<Booking />} />
              <Route path="/confirmacion" element={<BookingConfirmation />} />
              <Route path="/estado-pago" element={<MercadoPagoReturn />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </>
      } />
    </Routes>
  );
}

function NotFound() {
  return (
    <div style={{ paddingTop: 'calc(var(--navbar-h) + 6rem)', textAlign: 'center', minHeight: '60vh' }}>
      <h1 style={{ fontSize: '3rem', fontWeight: 800 }}>404</h1>
      <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
        La página que buscas no existe.
      </p>
      <a href="/" className="btn btn-primary" style={{ marginTop: '2rem', display: 'inline-flex' }}>
        Volver al inicio
      </a>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <BackendStatus />
      <Suspense fallback={<div className="container" role="status" style={{ paddingTop: '8rem', minHeight: '60vh' }}>Cargando…</div>}>
        <AppRoutes />
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
