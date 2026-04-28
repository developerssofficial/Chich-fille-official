import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu as MenuIcon, MapPin, Award, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cart, setCartOpen } = useStore();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { name: 'Menu', path: '/menu', icon: <MenuIcon className="w-4 h-4" /> },
    { name: 'Locations', path: '/locations', icon: <MapPin className="w-4 h-4" /> },
    { name: 'Rewards', path: '/rewards', icon: <Award className="w-4 h-4" /> },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "bg-white shadow-md py-2" : "bg-cream/80 backdrop-blur-md py-4"
    )}>
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">C</div>
          <span className="font-serif text-2xl font-bold text-primary tracking-tight hidden sm:block">Chick-fil-A</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className={cn(
                "font-medium hover:text-primary transition-colors flex items-center space-x-1",
                location.pathname === link.path ? "text-primary" : "text-charcoal"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/order">
            <Button size="lg" className="rounded-full px-8 font-bold text-lg hover:scale-105 transition-transform">
              Order Now
            </Button>
          </Link>
          <button 
            onClick={() => setCartOpen(true)}
            className="relative p-2 text-charcoal hover:text-primary transition-colors"
          >
            <ShoppingBag className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="flex md:hidden items-center space-x-4">
          <button 
            onClick={() => setCartOpen(true)}
            className="relative p-2 text-charcoal"
          >
            <ShoppingBag className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-charcoal">
            {isMobileMenuOpen ? <X /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl md:hidden border-t"
          >
            <div className="flex flex-col p-4 space-y-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium p-2 border-b flex items-center space-x-3"
                >
                  {link.icon}
                  <span>{link.name}</span>
                </Link>
              ))}
              <Link to="/order" onClick={() => setIsMobileMenuOpen(false)}>
                <Button className="w-full rounded-full py-6 text-lg font-bold">Order Now</Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
