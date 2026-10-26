import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

const navItems: readonly NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
] as const;

/**
 * Navbar Component
 * Fixed high-performance header with scroll-spy active section pill,
 * responsive mobile navigation menu, and smooth scrolling CTAs.
 */
const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeItem, setActiveItem] = useState<string>("Home");
  const isProgrammaticScrollRef = React.useRef<boolean>(false);
  const scrollTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const navigate = useNavigate();

  /**
   * Helper to scroll smoothly to elements respecting navbar offset
   */
  const scrollToTarget = (targetSelector: string) => {
    const element = document.querySelector(targetSelector) as HTMLElement | null;
    if (!element) return false;

    // Account for fixed navbar height so section content is never clipped
    const navbarHeight = 74;
    const targetY = Math.max(
      0,
      element.getBoundingClientRect().top + window.scrollY - navbarHeight,
    );

    // Use global Lenis instance if active, fallback to native smooth scroll
    const lenis = (
      window as unknown as {
        __lenis?: { scrollTo: (target: number, options?: object) => void };
      }
    ).__lenis;

    if (lenis) {
      lenis.scrollTo(targetY, { duration: 1.2 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
    return true;
  };

  // Scroll-spy observer to highlight the current section in view
  useEffect(() => {
    const handleScroll = () => {
      // Don't override active state while smooth programmatic click scrolling is in progress
      if (isProgrammaticScrollRef.current) return;

      const scrollY = window.scrollY;
      const navbarOffset = 130; // 130px buffer ensures timely pill transition

      const howItWorksEl = document.querySelector("#how-it-works") as HTMLElement | null;
      const pricingEl = document.querySelector("#pricing") as HTMLElement | null;

      if (!howItWorksEl || !pricingEl) return;

      // Calculate true document positions independent of offsetParent
      const howTop = howItWorksEl.getBoundingClientRect().top + scrollY;
      const pricingTop = pricingEl.getBoundingClientRect().top + scrollY;

      // Bottom-to-top detection ensures accurate active section highlight
      if (scrollY + navbarOffset >= pricingTop) {
        setActiveItem("Pricing");
      } else if (scrollY + navbarOffset >= howTop) {
        setActiveItem("How it works");
      } else {
        setActiveItem("Home");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check on mount

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  /**
   * Handle smooth navigation clicks
   */
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem,
  ) => {
    e.preventDefault();

    // Lock active state to clicked item immediately
    setActiveItem(item.label);
    isProgrammaticScrollRef.current = true;
    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    scrollTimeoutRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 1300);

    if (item.href.startsWith("#")) {
      scrollToTarget(item.href);
    }
    setMobileMenuOpen(false);
  };

  /**
   * Handle "Contact Us" CTA click
   */
  const handleContactClick = () => {
    const scrolled = scrollToTarget("#contact");
    if (!scrolled) {
      navigate("/contact");
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F6F7F4]/95 backdrop-blur-md transition-all duration-300 border-b border-[#E6EBE9]/60">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-8 md:px-16 lg:px-24 xl:px-36 py-2.5 sm:py-3 lg:py-3.5 flex justify-between items-center">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <motion.img
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            src="/logo.png"
            alt="22 Veg Logo"
            width={171}
            height={58}
            className="h-8 sm:h-9 md:h-10 w-auto object-contain transition-transform duration-300"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-2 p-1"
        >
          {navItems.map((item) => {
            const isActive = activeItem === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={`relative px-3.5 py-1.5 text-base font-['Cormorant_Garamond'] transition-colors duration-200 rounded-full select-none ${isActive
                    ? "font-semibold text-neutral-900"
                    : "font-normal text-neutral-600 hover:text-neutral-900"
                  }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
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
            type="button"
            whileHover={{ y: -1.5, backgroundColor: "rgba(1, 50, 32, 0.06)" }}
            whileTap={{ y: 0, scale: 0.99 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            onClick={handleContactClick}
            className="crisp-btn select-none px-5 py-2 rounded-full border-2 border-[#013220] text-[#013220] text-base sm:text-[17px] font-bold font-['Cormorant_Garamond'] tracking-wide transition-colors duration-200 cursor-pointer"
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
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden border-t border-[#E6EBE9] bg-[#F6F7F4] px-6 py-6 flex flex-col gap-4 shadow-xl"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`px-4 py-2.5 rounded-xl text-lg font-['Cormorant_Garamond'] ${activeItem === item.label
                      ? "bg-[#013220]/10 font-bold text-[#013220]"
                      : "text-neutral-600 hover:bg-black/5"
                    }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={handleContactClick}
              className="w-full mt-2 py-3 rounded-xl border-2 border-[#013220] text-[#013220] text-center font-bold text-lg font-['Cormorant_Garamond'] hover:bg-[#013220] hover:text-white transition-colors cursor-pointer"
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
