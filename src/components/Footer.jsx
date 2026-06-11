import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Building2, ChevronUp } from 'lucide-react';
import logoImg from '../assets/logo.jpg';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Areas of Operation', path: '/areas' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-[#070A12] border-t border-amber-500/10 text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Logo and About Column */}
          <div className="md:col-span-1 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img 
                src={logoImg} 
                className="w-9 h-9 object-cover rounded-lg border border-amber-500/30 filter drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]"
                alt="Eleveon Logo" 
              />
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-[0.15em] font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500">
                  ELEVEON
                </span>
                <span className="text-[8px] uppercase tracking-[0.35em] text-amber-400/80 font-sans">
                  DEVELOPERS
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mt-2">
              Established in 2021, Eleveon Developers is a professional real estate consulting and property advisory firm. We are committed to securing your future with confidence and transparency.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-white font-semibold text-base tracking-wider uppercase mb-5 font-serif border-l-2 border-amber-500 pl-3">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="hover:text-amber-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-white font-semibold text-base tracking-wider uppercase mb-5 font-serif border-l-2 border-amber-500 pl-3">
              Our Services
            </h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link to="/services" className="hover:text-amber-400 transition-colors">Residential Property Advisory</Link></li>
              <li><Link to="/services" className="hover:text-amber-400 transition-colors">Land & Plotting Solutions</Link></li>
              <li><Link to="/services" className="hover:text-amber-400 transition-colors">Commercial Real Estate</Link></li>
              <li><Link to="/services" className="hover:text-amber-400 transition-colors">Investment Planning & ROI</Link></li>
              <li><Link to="/services" className="hover:text-amber-400 transition-colors">Documentation & Loans</Link></li>
            </ul>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="text-white font-semibold text-base tracking-wider uppercase mb-5 font-serif border-l-2 border-amber-500 pl-3">
              Office Details
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3 items-start">
                <MapPin className="text-amber-500 flex-shrink-0 mt-0.5" size={16} />
                <span>
                  Communication Office Address:<br />
                  Eleveon Developers,<br />
                  12 of PS-08, Third Floor,<br />
                  Symphony Mall, Hanspal,<br />
                  Bhubaneswar, Odisha – 752101
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="text-amber-500 flex-shrink-0" size={16} />
                <a href="tel:8984014001" className="hover:text-amber-400 transition-colors">
                  +91-8984014001
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Building2 className="text-amber-500 flex-shrink-0" size={16} />
                <span className="text-gray-500">BDA & DTCP Approvals</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600 text-center md:text-left">
            &copy; {new Date().getFullYear()} Eleveon Developers. All Rights Reserved. Proprietor: Er. Ashish Kumar Sahoo.
          </p>
          <p className="text-xs text-gray-600 text-center md:text-left">Developed by <a href="https://www.trackepay.in/" target="_blank" rel="noopener noreferrer" className="text-amber-500/80 hover:text-amber-400 hover:underline transition-all">Trackepay</a></p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-600">Your Trusted Partner in Real Estate Investment</span>
            <button
              onClick={handleScrollToTop}
              className="p-2 rounded-full border border-amber-500/20 hover:border-amber-500 hover:text-amber-500 transition-all text-gray-500"
              title="Scroll to Top"
            >
              <ChevronUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
