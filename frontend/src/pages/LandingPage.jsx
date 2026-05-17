import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import AnimatedPage from '../components/AnimatedPage';
import './LandingPage.css';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <AnimatedPage>
      <div className="landing-container">
        {/* Abstract animated background shapes */}
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
        <div className="bg-shape shape-3"></div>

        <nav className="landing-nav">
          <div className="landing-logo">
            <span className="logo-emoji">⛽</span>
            <span className="logo-text">FuelFlow</span>
          </div>
          <div className="nav-actions">
            <button className="nav-btn-secondary" onClick={() => navigate('/dashboard')}>
              Dashboard
            </button>
            <button className="nav-btn-primary" onClick={() => navigate('/admin-login')}>
              Admin Login
            </button>
          </div>
        </nav>

        <main className="hero-section">
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="hero-title">
                Next-Generation<br />
                <span className="text-gradient">Energy Management</span>
              </h1>
            </motion.div>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Streamline your petrol pump operations with our ultra-responsive, liquid-smooth management system. Monitor sales, inventory, and employees in real-time.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <button className="btn-glow" onClick={() => navigate('/dashboard')}>
                Explore Dashboard
                <span className="arrow-icon">→</span>
              </button>
              <button className="btn-outline" onClick={() => navigate('/admin-login')}>
                Admin Access
              </button>
            </motion.div>

            <motion.div
              className="hero-stats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="stat-item">
                <h3>99.9%</h3>
                <p>Uptime</p>
              </div>
              <div className="stat-item">
                <h3>10x</h3>
                <p>Faster Operations</p>
              </div>
              <div className="stat-item">
                <h3>24/7</h3>
                <p>Live Tracking</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1542396601-dca920e65d92?q=80&w=2000"
                alt="Futuristic Energy Station"
                className="floating-image"
              />
              <div className="image-glow"></div>
            </div>
            
            {/* Floating UI Elements */}
            <motion.div 
              className="floating-card card-1"
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <div className="card-icon">📊</div>
              <div className="card-text">
                <h4>Sales Update</h4>
                <p>+12.5% today</p>
              </div>
            </motion.div>

            <motion.div 
              className="floating-card card-2"
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            >
              <div className="card-icon">🚛</div>
              <div className="card-text">
                <h4>Incoming Tanker</h4>
                <p>Arriving in 15m</p>
              </div>
            </motion.div>
          </motion.div>
        </main>
      </div>
    </AnimatedPage>
  );
}

export default LandingPage;
