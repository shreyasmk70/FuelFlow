import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Sidebar from './components/Sidebar';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import PetrolPumps from './pages/PetrolPumps';
import Owners from './pages/Owners';
import Tankers from './pages/Tankers';
import Employees from './pages/Employees';
import Customers from './pages/Customers';
import Invoices from './pages/Invoices';
import Sales from './pages/Sales';
import QueryRunner from './pages/QueryRunner';
import AdminLogin from './pages/AdminLogin';
import AnimatedPage from './components/AnimatedPage';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const isLandingPage = location.pathname === '/';

  if (isLandingPage) {
    return (
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </AnimatePresence>
    );
  }

  return (
    <div className="app-layout">
      {/* Mobile hamburger */}
      <button
        className="mobile-menu-btn"
        onClick={() => setSidebarOpen(true)}
        id="mobile-menu-btn"
        aria-label="Open menu"
      >
        ☰
      </button>

      {/* Sidebar overlay for mobile */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'active' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="main-content">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/dashboard" element={<AnimatedPage><Dashboard /></AnimatedPage>} />
            <Route path="/petrolpumps" element={<AnimatedPage><PetrolPumps /></AnimatedPage>} />
            <Route path="/owners" element={<AnimatedPage><Owners /></AnimatedPage>} />
            <Route path="/tankers" element={<AnimatedPage><Tankers /></AnimatedPage>} />
            <Route path="/employees" element={<AnimatedPage><Employees /></AnimatedPage>} />
            <Route path="/customers" element={<AnimatedPage><Customers /></AnimatedPage>} />
            <Route path="/invoices" element={<AnimatedPage><Invoices /></AnimatedPage>} />
            <Route path="/sales" element={<AnimatedPage><Sales /></AnimatedPage>} />
            <Route path="/query" element={<AnimatedPage><QueryRunner /></AnimatedPage>} />
            <Route path="/admin-login" element={<AnimatedPage><AdminLogin /></AnimatedPage>} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
