import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/layout/CartDrawer';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { Rewards } from './pages/Rewards';
import { Locations } from './pages/Locations';
import { Order } from './pages/Order';
import { ComingSoon } from './pages/ComingSoon';
import { AnimatePresence } from 'motion/react';
import { ExitIntentModal } from './components/layout/ExitIntentModal';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-20">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/rewards" element={<Rewards />} />
              <Route path="/locations" element={<Locations />} />
              <Route path="/order" element={<Order />} />
              <Route path="/about" element={<ComingSoon title="Our Story" />} />
              <Route path="/catering" element={<ComingSoon title="Catering" />} />
              <Route path="/careers" element={<ComingSoon title="Careers" />} />
              <Route path="/contact" element={<ComingSoon title="Contact Us" />} />
              <Route path="/app" element={<ComingSoon title="Download the App" />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
        <CartDrawer />
        <ExitIntentModal />
      </div>
    </Router>
  );
}
