import { motion } from 'framer-motion';
import { Landmark, Train, Palmtree, MapPin, Sparkles, Building2, TrendingUp } from 'lucide-react';
import projectPlotImg from '../assets/project_image_2.jpg';
import projectPlotSapling from '../assets/project_image_0.jpg';
import projectPlotBench from '../assets/project_image_4.jpg';

export default function Areas() {
  const regions = [
    {
      name: 'Bhubaneswar',
      icon: <Landmark className="text-slate-950" size={18} />,
      desc: 'The administrative and IT capital of Odisha. Features high demand for premium flats, luxury villas, and commercial real estate.',
      potential: '9.8 / 10',
      growth: 'High-End Residential & Commercial IT Corridors',
      image: projectPlotImg
    },
    {
      name: 'Cuttack',
      icon: <Building2 className="text-slate-950" size={18} />,
      desc: 'Historic commercial nerve center. Rapidly developing outer rings with high density trading hubs and gated community plots.',
      potential: '8.9 / 10',
      growth: 'Commercial Land & Residential Extensions',
      image: projectPlotBench
    },
    {
      name: 'Khordha',
      icon: <TrendingUp className="text-slate-950" size={18} />,
      desc: 'Industrial expansion hotspot and administrative anchor. Massive road widening projects and affordable residential plotting schemes.',
      potential: '9.2 / 10',
      growth: 'Industrial Hub & Affordable Gated Plots',
      image: projectPlotImg
    },
    {
      name: 'Jatani',
      icon: <Train className="text-slate-950" size={18} />,
      desc: 'Home to IIT Bhubaneswar and NISER. Major educational junction with high rental yields and duplex housing ventures.',
      potential: '9.0 / 10',
      growth: 'Institutional Growth & Rental Villa Projects',
      image: projectPlotBench
    },
    {
      name: 'Pipili',
      icon: <Palmtree className="text-slate-950" size={18} />,
      desc: 'Gateway to heritage. Emerging market for peaceful farm lands, agro-tourism plots, and premium countryside holiday villas.',
      potential: '8.7 / 10',
      growth: 'Agricultural Estates & Countryside Farm Plots',
      image: projectPlotSapling
    },
    {
      name: 'Puri Road Corridor',
      icon: <MapPin className="text-slate-950" size={18} />,
      desc: 'A premium connectivity highway linking the capital to the spiritual capital. Extreme appreciation rates for residential layouts.',
      potential: '9.6 / 10',
      growth: 'High-Appreciation Corridors & Gated Layouts',
      image: projectPlotImg
    }
  ];

  return (
    <section id="areas" className="py-24 bg-[#0F1422] relative">
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-bold font-sans">Geographic Reach</span>
          <h2 className="text-3xl sm:text-5xl font-serif text-white mt-2 mb-4 leading-tight">
            Key Areas of Operation
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-yellow-400 mx-auto mb-6"></div>
          <p className="text-sm sm:text-base text-gray-400 leading-relaxed font-light">
            Eleveon Developers actively serves clients in the most strategic real estate expansion corridors of Odisha, ensuring high returns on investment.
          </p>
        </div>

        {/* Regions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regions.map((region, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-3xl border border-white/5 bg-[#151C2C]/50 hover:border-amber-500/20 transition-all duration-300 flex flex-col justify-between overflow-hidden group shadow-xl hover:shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
            >
              {/* Card Image Banner */}
              <div className="relative h-40 overflow-hidden bg-slate-950">
                <img 
                  src={region.image} 
                  alt={region.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151C2C] to-transparent"></div>
                
                {/* Icon overlaid inside image */}
                <div className="absolute bottom-4 left-4 p-2.5 bg-amber-500 text-slate-950 rounded-xl border border-amber-400 shadow-md">
                  {region.icon}
                </div>
              </div>

              {/* Card Body Info */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-white font-serif font-bold text-xl group-hover:text-amber-400 transition-colors">
                      {region.name}
                    </h3>
                    
                    {/* Rating Index badge */}
                    <div className="flex items-center gap-1">
                      <Sparkles size={11} className="text-amber-400 animate-pulse" />
                      <span className="text-xs font-bold font-serif text-amber-400">{region.potential}</span>
                    </div>
                  </div>

                  <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed mb-6">
                    {region.desc}
                  </p>
                </div>

                {/* Development Focus Card Info */}
                <div className="border-t border-white/5 pt-4 flex flex-col gap-1">
                  <span className="text-[9px] uppercase tracking-widest text-gray-500 font-semibold">Primary Asset Focus</span>
                  <span className="text-xs sm:text-sm text-gray-300 font-semibold font-sans">
                    {region.growth}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Callout box for Emerging Zones */}
        <div className="mt-12 p-8 rounded-3xl border border-amber-500/10 bg-gradient-to-r from-[#151C2C] to-[#101625] flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl hover:border-amber-500/20 transition-colors">
          <div className="max-w-2xl text-center md:text-left">
            <h3 className="text-white font-serif font-bold text-xl mb-2 flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="text-amber-400" size={18} />
              Emerging Investment Zones
            </h3>
            <p className="text-gray-400 text-sm font-light leading-relaxed">
              We closely evaluate new industrial bypasses, NH expansion corridors, and metro linkages across coastal and central Odisha to present you with early-stage, high-yield land opportunities.
            </p>
          </div>
          <a
            href="#contact"
            className="flex-shrink-0 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-semibold text-sm transition-all duration-300 shadow-md hover:-translate-y-0.5"
            onClick={(e) => {
              e.preventDefault();
              const element = document.getElementById('contact');
              if (element) {
                const offset = 80;
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = element.getBoundingClientRect().top;
                window.scrollTo({
                  top: elementRect - bodyRect - offset,
                  behavior: 'smooth'
                });
              }
            }}
          >
            Invest with Us Today
          </a>
        </div>

      </div>
    </section>
  );
}
