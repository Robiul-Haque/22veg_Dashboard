import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
];

const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('Home');
  const navigate = useNavigate();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: { label: string; href: string }) => {
    setActiveItem(item.label);
    if (item.href.startsWith('#')) {
      const element = document.querySelector(item.href);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  const handleContactClick = () => {
    const contactElem = document.querySelector('#contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/contact');
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-all duration-300 border-b border-black/[0.04]">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-8 md:px-16 lg:px-24 xl:px-36 py-4 lg:py-6 flex justify-between items-center">

        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <motion.img
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            src="/logo.png"
            alt="22 Veg Logo"
            width={171}
            height={58}
            className="h-10 sm:h-12 md:h-14 w-auto object-contain transition-transform duration-300"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-2 p-1.5"
        >
          {navItems.map((item) => {
            const isActive = activeItem === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={`relative px-4 py-2 text-base font-['Cormorant_Garamond'] transition-colors duration-200 rounded-full select-none ${isActive
                    ? 'font-semibold text-neutral-900'
                    : 'font-normal text-neutral-600 hover:text-neutral-900'
                  }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-white rounded-full shadow-xs border border-gray-200 -z-10"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA - Contact Us */}
        <div className="hidden md:flex items-center">
          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: 'rgba(1, 50, 32, 0.04)' }}
            whileTap={{ scale: 0.97 }}
            onClick={handleContactClick}
            className="px-6 py-2.5 rounded-full border-2 border-[#013220] text-[#013220] text-lg font-bold font-['Cormorant_Garamond'] tracking-wide transition-all duration-200 cursor-pointer"
          >
            Contact Us
          </motion.button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#013220] rounded-lg hover:bg-neutral-100 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden border-t border-neutral-100 bg-white px-6 py-6 flex flex-col gap-4 shadow-xl"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`px-4 py-2.5 rounded-xl text-lg font-['Cormorant_Garamond'] ${activeItem === item.label
                      ? 'bg-neutral-100 font-bold text-neutral-900'
                      : 'text-neutral-600 hover:bg-neutral-50'
                    }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <button
              onClick={handleContactClick}
              className="w-full mt-2 py-3 rounded-xl border-2 border-[#013220] text-[#013220] text-center font-bold text-lg font-['Cormorant_Garamond'] hover:bg-[#013220] hover:text-white transition-colors"
            >
              Contact Us
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
