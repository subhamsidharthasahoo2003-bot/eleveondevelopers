import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, LayoutGrid, CheckCircle2, Loader2 } from 'lucide-react';
import projectPlotImg from '../assets/project_image_2.jpg'; // Gated community road
import projectPlotSapling from '../assets/project_image_0.jpg'; // Sapling in layout
import projectPlotInspection from '../assets/project_image_3.jpg'; // Site inspection
import projectPlotBench from '../assets/project_image_4.jpg'; // Bench layout
import projectApartmentImg from '../assets/project_apartment.png';

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const projectList = [
    {
      id: 1,
      name: 'Eleveon Gated Enclave',
      category: 'plots',
      location: 'Hanspal, Bhubaneswar',
      status: 'Completed',
      year: '2022',
      area: '12 Acres',
      type: 'Residential Plots',
      image: projectPlotImg,
      desc: 'Exclusive BDA/DTCP layout featuring blacktop roads, streetlights, drainage systems, and secured boundary walls.'
    },
    {
      id: 2,
      name: 'Royal Palms Duplexes',
      category: 'housing',
      location: 'Jatani, Bhubaneswar',
      status: 'Ongoing',
      year: '2024 - Present',
      area: '22 Premium Units',
      type: 'Luxury Villas & Duplexes',
      image: projectApartmentImg,
      desc: 'A premium gated community of 3 & 4 BHK independent villas, complete with a modular layout and modular kitchen fittings.'
    },
    {
      id: 3,
      name: 'Puri Road Meadows',
      category: 'plots',
      location: 'Puri Road Corridor, Pipili',
      status: 'Completed',
      year: '2023',
      area: '15 Acres',
      type: 'Investment Plots',
      image: projectPlotInspection,
      desc: 'High-growth investment land plots situated near the major transport corridors, offering rapid appreciation.'
    },
    {
      id: 4,
      name: 'Symphony Commercial Hub',
      category: 'commercial',
      location: 'Hanspal (Near Symphony Mall), Bhubaneswar',
      status: 'Ongoing',
      year: '2025 - Present',
      area: '45,000 Sq. Ft.',
      type: 'Retail & Office Spaces',
      image: projectPlotBench,
      desc: 'High-end commercial development offering retail showrooms, corporate offices, and investment property units.'
    },
    {
      id: 5,
      name: 'Eleveon Green Farms',
      category: 'plots',
      location: 'Pipili, Odisha',
      status: 'Completed',
      year: '2024',
      area: '8 Acres',
      type: 'Farm Land & Plots',
      image: projectPlotSapling,
      desc: 'Scenic farm lands divided into plotting assets, ideal for weekend cottages and agriculture investments.'
    },
    {
      id: 6,
      name: 'Hanspal Heights Apartments',
      category: 'housing',
      location: 'Hanspal, Bhubaneswar',
      status: 'Ongoing',
      year: '2024 - Present',
      area: '40 Units',
      type: 'Premium 3 BHK Flats',
      image: projectApartmentImg,
      desc: 'Modern apartment blocks with high-end fittings, state-of-the-art security, elevator amenities, and water purification.'
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projectList 
    : projectList.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 bg-[#0B0F19] relative">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-bold font-sans">Our Track Record</span>
          <h2 className="text-3xl sm:text-5xl font-serif text-white mt-2 mb-4 leading-tight">
            Successful Real Estate Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-yellow-400 mx-auto mb-6"></div>
          <p className="text-sm sm:text-base text-gray-400 leading-relaxed font-light">
            A showcase of our completed developments and ongoing consulting partnerships in Bhubaneswar and key investment zones from 2021 to the present day.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'plots', label: 'Residential & Investment Plots' },
            { id: 'housing', label: 'Villas & Apartments' },
            { id: 'commercial', label: 'Commercial Spaces' }
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === btn.id
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 shadow-lg shadow-amber-500/20 font-bold'
                  : 'bg-[#151C2C] text-gray-400 hover:text-white hover:bg-slate-800 border border-white/5'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="rounded-3xl border border-white/5 bg-[#151C2C]/50 hover:border-amber-500/20 transition-all duration-300 overflow-hidden flex flex-col justify-between group shadow-xl relative"
              >
                {/* Image & Badge overlay */}
                <div className="relative overflow-hidden aspect-[4/3] bg-slate-950">
                  <img 
                    src={project.image} 
                    alt={project.name} 
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151C2C] via-transparent to-transparent"></div>
                  
                  {/* Status Badge */}
                  <span className={`absolute top-4 right-4 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md ${
                    project.status === 'Completed'
                      ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/30'
                      : 'bg-amber-950/80 text-amber-400 border border-amber-500/30'
                  }`}>
                    {project.status === 'Completed' ? (
                      <CheckCircle2 size={12} className="animate-pulse" />
                    ) : (
                      <Loader2 size={12} className="animate-spin" />
                    )}
                    {project.status}
                  </span>

                  {/* Property Type Badge */}
                  <span className="absolute bottom-4 left-4 px-3 py-1 rounded-md text-xs font-medium bg-slate-900/95 text-amber-400 border border-amber-500/10">
                    {project.type}
                  </span>
                </div>

                {/* Info Content */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-white font-serif font-bold text-xl mb-2 group-hover:text-amber-400 transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed mb-4">
                      {project.desc}
                    </p>
                  </div>

                  <div className="border-t border-white/5 pt-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <MapPin size={14} className="text-amber-500/70" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-gray-500 pt-1">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-amber-500/70" />
                        <span>{project.year}</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-medium text-gray-400">
                        <LayoutGrid size={14} className="text-amber-500/70" />
                        <span>{project.area}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
