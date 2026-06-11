import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Award, MapPin, Users } from 'lucide-react';
import heroMansion from '../assets/hero_mansion.png';
import logoImg from '../assets/logo.jpg';

export default function Hero() {
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  const stats = [
    { icon: <Award className="text-amber-400" size={24} />, count: '2021', label: 'Established' },
    { icon: <ShieldCheck className="text-amber-400" size={24} />, count: '100%', label: 'Verified Properties' },
    { icon: <Users className="text-amber-400" size={24} />, count: '1000+', label: 'Happy Clients' },
    { icon: <MapPin className="text-amber-400" size={24} />, count: '6+', label: 'Prime Regions' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between pt-24 pb-12 overflow-hidden bg-[#0B0F19]">
      {/* Background Image with Dark & Gold Overlay Gradients */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroMansion} 
          alt="Luxury Real Estate" 
          className="w-full h-full object-cover object-center opacity-40 scale-105 animate-[pulse_10s_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/80 to-[#0B0F19]/60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19] via-transparent to-[#0B0F19]"></div>
        {/* Decorative Gold Radial Light */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-grow flex items-center justify-center text-center mt-8 md:mt-0">
        <div className="max-w-4xl flex flex-col items-center">
          {/* Logo Emblem animation */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8 font-sans"
          >
            <div className="relative w-24 h-24 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">
              <img 
                src={logoImg} 
                className="w-full h-full object-cover rounded-2xl border border-amber-500/30 shadow-lg hover:rotate-3 transition-transform duration-500" 
                alt="Eleveon Brand Emblem" 
              />
            </div>
            
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-[0.18em] font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-100 to-amber-600 mb-1">
              ELEVEON
            </h1>
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.6em] text-amber-400/90 font-semibold mb-6">
              DEVELOPERS
            </p>
            <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto"></div>
          </motion.div>

          {/* Heading and Taglines */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <h2 className="text-xl sm:text-3xl text-gray-300 font-sans tracking-wide max-w-2xl mb-4 font-light leading-relaxed">
              Your Trusted Partner in <span className="text-amber-400 font-normal">Real Estate Investment</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-400 max-w-xl mb-8 font-light leading-relaxed">
              Assisting homebuyers, land developers, and property investors in making secure and high-yielding decisions in Bhubaneswar and surroundings since 2021.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full"
          >
            <button
              onClick={() => handleScrollTo('projects')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-slate-950 font-bold tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] hover:-translate-y-1"
            >
              Explore Successful Projects
            </button>
            <button
              onClick={() => handleScrollTo('contact')}
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-amber-500/40 text-amber-400 hover:text-slate-950 hover:bg-gradient-to-r hover:from-amber-500 hover:to-yellow-500 hover:border-transparent font-medium tracking-wide transition-all duration-300 shadow-md hover:-translate-y-1"
            >
              Get Free Consultation
            </button>
          </motion.div>
        </div>
      </div>

      {/* Floating Stats Banner at Bottom */}
      <div className="relative z-10 w-full mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 rounded-2xl glass-panel-gold shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 via-transparent to-amber-500/5"></div>
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row items-center gap-3 justify-center text-center sm:text-left py-2 border-r border-amber-500/10 last:border-0">
                <div className="p-3 bg-amber-500/10 rounded-xl flex-shrink-0 border border-amber-500/10">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold font-serif text-white tracking-tight">
                    {stat.count}
                  </div>
                  <div className="text-xs text-gray-400 uppercase tracking-widest font-sans">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
