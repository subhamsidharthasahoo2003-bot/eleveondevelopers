import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Building2, MapPin, CheckCircle } from 'lucide-react';
import Hero from '../components/Hero';
import founderImg from '../assets/founder_portrait.png';
import projectPlotImg from '../assets/project_image_2.jpg';
import projectApartmentImg from '../assets/project_apartment.png';

export default function Home() {
  return (
    <div>
      {/* Hero Section with statistical banner */}
      <Hero />

      {/* Overview/About Teaser Section */}
      <section className="py-20 bg-[#0F1422] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left image framing */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500 to-yellow-300 rounded-3xl blur-[15px] opacity-15"></div>
              <div className="relative rounded-3xl overflow-hidden border border-amber-500/10 shadow-2xl max-w-[320px] bg-[#151C2C] cursor-pointer">
                <img
                  src={founderImg}
                  alt="Er. Ashish Kumar Sahoo"
                  className="w-full h-auto object-cover object-top group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
                />
              </div>
            </div>
            {/* Right text layout */}
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-bold block">About Our Leadership</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-white leading-tight">
                Guided by Expertise & Integrity
              </h2>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light">
                Er. Ashish Kumar Sahoo is a dedicated Real Estate Consultant and Property Advisor with extensive experience in the housing and land development sector across Bhubaneswar and its surrounding areas.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                Operating Eleveon Developers since 2021 as an independent consulting firm, he collaborates with reputed developers to provide buyers with transparent, legal, and verified property investments.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors group"
                >
                  <span>Read Full Founder Profile & Message</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services block */}
      <section className="py-20 bg-[#0B0F19] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-bold block">Core Capabilities</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-white mt-1 leading-tight">
                What We Do
              </h2>
            </div>
            <Link
              to="/services"
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors group"
            >
              <span>View All Services</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Residential Property Consulting',
                desc: 'Acquire the perfect apartments, flats, or luxury duplex villas fitting your styling preferences and family needs.'
              },
              {
                title: 'Land & Plotting Solutions',
                desc: 'Find residential and investment plots with approved BDA/DTCP layouts and high-appreciation margins.'
              },
              {
                title: 'Documentation & Support',
                desc: 'Ensure peace of mind with expert legal verification, title clearance, property registration, and bank loan support.'
              }
            ].map((srv, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-white/5 bg-[#151C2C]/40 hover:border-amber-500/10 transition-colors flex flex-col justify-between h-56">
                <div>
                  <h3 className="text-white font-serif font-bold text-lg mb-2">{srv.title}</h3>
                  <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed">{srv.desc}</p>
                </div>
                <div className="text-xs text-gray-500 font-medium tracking-wider uppercase flex items-center gap-1.5 pt-4">
                  <CheckCircle size={12} className="text-amber-500" />
                  Verified Consultation
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Teaser */}
      <section className="py-20 bg-[#0F1422] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-bold block">Portfolio Highlight</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-white mt-1 leading-tight">
                Featured Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors group"
            >
              <span>Explore All Projects</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                name: 'Eleveon Gated Enclave',
                type: 'Residential Plots',
                loc: 'Hanspal, Bhubaneswar',
                status: 'Completed (2022)',
                image: projectPlotImg,
                desc: 'Premium gated community plots with ready electricity, street lighting, block boundaries, and 30-feet blacktop roads.'
              },
              {
                name: 'Royal Palms Duplexes',
                type: 'Villas & Duplexes',
                loc: 'Jatani, Bhubaneswar',
                status: 'Ongoing Project',
                image: projectApartmentImg,
                desc: 'A luxury residential enclave offering 3 BHK & 4 BHK independent duplex villas, perfect for families and investors.'
              }
            ].map((proj, idx) => (
              <div key={idx} className="rounded-3xl border border-white/5 bg-[#151C2C]/50 overflow-hidden flex flex-col sm:flex-row group hover:border-amber-500/10 transition-all duration-300">
                <div className="sm:w-2/5 relative h-48 sm:h-auto min-h-[160px] bg-slate-900 cursor-pointer">
                  <img
                    src={proj.image}
                    alt={proj.name}
                    className="w-full h-full object-cover  group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2 py-1 bg-slate-950 text-amber-400 text-[10px] font-semibold tracking-wider uppercase rounded">
                    {proj.type}
                  </span>
                </div>
                <div className="p-6 sm:w-3/5 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase text-amber-400 font-bold tracking-widest">{proj.status}</span>
                    <h3 className="text-white font-serif font-bold text-lg mt-1 mb-2 group-hover:text-amber-400 transition-colors">{proj.name}</h3>
                    <p className="text-gray-400 text-xs font-light leading-relaxed mb-4">{proj.desc}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 pt-2 border-t border-white/5">
                    <MapPin size={12} className="text-amber-500/70" />
                    <span>{proj.loc}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Banner Callout */}
      <section className="py-16 bg-gradient-to-r from-amber-500/10 via-transparent to-amber-500/10 border-t border-b border-amber-500/10 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <Sparkles className="text-amber-500 mx-auto mb-4 animate-pulse" size={32} />
          <h2 className="text-2xl sm:text-4xl font-serif text-white mb-3 leading-tight">
            Planning Your Next Real Estate Move?
          </h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto mb-8 font-light leading-relaxed">
            Get personalized land portfolio evaluations, BDA/DTCP legal check coordination, and verified residential lists directly.
          </p>
          <Link
            to="/contact"
            className="px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-bold hover:brightness-110 shadow-lg shadow-amber-500/10 transition-all text-sm tracking-wider uppercase inline-flex items-center gap-2"
          >
            <span>Book Free Advisor Session</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
