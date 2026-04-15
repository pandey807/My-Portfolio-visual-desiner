import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "/#home" },
  { name: "Portfolio", href: "/#portfolio" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-navy/90 backdrop-blur-md py-4 shadow-lg" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link
            to="/"
            className="group flex items-center justify-center w-12 h-12 rounded-full border-2 border-cyan-accent text-lg font-bold text-cyan-accent tracking-tighter hover:bg-cyan-accent transition-all duration-300"
          >
            <span className="group-hover:text-navy transition-colors">AP</span>
          </Link>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link, i) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {link.href.startsWith("/#") ? (
                <a
                  href={link.href}
                  className="text-sm font-medium text-off-white/70 hover:text-cyan-accent transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-accent transition-all group-hover:w-full" />
                </a>
              ) : (
                <Link
                  to={link.href}
                  className={`text-sm font-medium transition-colors relative group ${
                    location.pathname === link.href ? "text-cyan-accent" : "text-off-white/70 hover:text-cyan-accent"
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-cyan-accent transition-all group-hover:w-full ${location.pathname === link.href ? "w-full" : "w-0"}`} />
                </Link>
              )}
            </motion.div>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-off-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-navy-light border-b border-white/10 p-6 flex flex-col space-y-4"
        >
          {navLinks.map((link) => (
            link.href.startsWith("/#") ? (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-off-white/80 hover:text-cyan-accent"
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.name}
                to={link.href}
                className={`text-lg font-medium ${
                  location.pathname === link.href ? "text-cyan-accent" : "text-off-white/80 hover:text-cyan-accent"
                }`}
              >
                {link.name}
              </Link>
            )
          ))}
        </motion.div>
      )}
    </nav>
  );
}
