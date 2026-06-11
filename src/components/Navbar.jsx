import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import logoImg from '../assets/logo.jpg';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Areas', path: '/areas' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#0B0F19]/90 backdrop-blur-md border-b border-amber-500/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' 
        : 'bg-transparent border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <img 
                src={logoImg} 
                className="w-10 h-10 object-cover rounded-lg border border-amber-500/30 filter drop-shadow-[0_0_8px_rgba(212,175,55,0.4)] group-hover:scale-105 transition-transform duration-300"
                alt="Eleveon Logo" 
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-[0.15em] font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 group-hover:brightness-110 transition-all duration-300">
                  ELEVEON
                </span>
                <span className="text-[9px] uppercase tracking-[0.35em] text-amber-400/80 font-sans">
                  DEVELOPERS
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) => 
                  `text-sm font-medium tracking-wide transition-colors duration-300 relative py-2 group ${
                    isActive 
                      ? 'text-amber-400 font-semibold' 
                      : 'text-gray-300 hover:text-amber-400'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}></span>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Call to Action Button */}
          <div className="hidden md:flex items-center">
            <Link
              to="/contact"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-amber-500/40 text-amber-400 hover:text-slate-950 hover:bg-gradient-to-r hover:from-amber-500 hover:to-yellow-500 hover:border-transparent transition-all duration-300 text-sm font-medium shadow-[0_0_15px_rgba(212,175,55,0.1)] hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:-translate-y-0.5"
            >
              <Phone size={14} />
              <span>Free Consultation</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-amber-400 hover:bg-slate-900/50 focus:outline-none transition-colors duration-300"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div className={`md:hidden absolute top-20 left-0 w-full bg-[#0B0F19]/95 backdrop-blur-xl border-b border-amber-500/10 transition-all duration-300 transform ${
        isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible pointer-events-none'
      }`}>
        <div className="px-4 pt-2 pb-6 space-y-3 sm:px-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => 
                `block px-3 py-3 rounded-md text-base font-medium transition-colors border-b border-white/5 ${
                  isActive ? 'text-amber-400 bg-amber-500/5' : 'text-gray-300 hover:text-amber-400'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <div className="pt-4 px-3">
            <a
              href="tel:8658870124"
              className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-semibold shadow-lg hover:brightness-110 transition-all text-center"
            >
              <Phone size={16} />
              <span>Call Us: 8658870124</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
