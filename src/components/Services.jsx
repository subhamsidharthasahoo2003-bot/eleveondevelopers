import { motion } from 'framer-motion';
import { Home, Compass, Building, TrendingUp, FileText, CheckCircle } from 'lucide-react';

export default function Services() {
  const serviceList = [
    {
      id: 1,
      icon: <Home className="text-amber-400" size={28} />,
      title: 'Residential Property Consulting',
      description: 'Assisting you in identifying and acquiring the perfect home that fits your lifestyle and budget preferences.',
      bullets: [
        'Apartments & Flats (Premium & Budget)',
        'Villas & Duplexes (Luxury & Row Houses)',
        'Independent Residential Houses',
        'Gated Community Projects with modern amenities'
      ]
    },
    {
      id: 2,
      icon: <Compass className="text-amber-400" size={28} />,
      title: 'Land & Plotting Solutions',
      description: 'Specialized land acquisition consultancy, securing premium lands for investment or residential construction.',
      bullets: [
        'Residential Plots in prime localities',
        'High-yielding Investment Plots',
        'Farm Land & Countryside Opportunities',
        'DTCP & BDA Approved layouts'
      ]
    },
    {
      id: 3,
      icon: <Building className="text-amber-400" size={28} />,
      title: 'Commercial Property Services',
      description: 'Facilitating commercial acquisitions, leasing, and expansion opportunities for businesses and corporate owners.',
      bullets: [
        'Modern Corporate Office Spaces',
        'Premium Retail Showrooms & Shops',
        'Commercial Land for warehouse/development',
        'High ROI pre-leased Commercial Properties'
      ]
    },
    {
      id: 4,
      icon: <TrendingUp className="text-amber-400" size={28} />,
      title: 'Property Investment Advisory',
      description: 'Strategic counseling for portfolio managers and individual investors seeking wealth creation through real estate.',
      bullets: [
        'Local Market Analysis & Trend Studies',
        'Developer & Project Credibility Evaluation',
        'Accurate ROI & Yield Assessment',
        'Long-Term Real Estate Asset Planning'
      ]
    },
    {
      id: 5,
      icon: <FileText className="text-amber-400" size={28} />,
      title: 'Documentation & Support',
      description: 'Comprehensive end-to-end assistance handling the legal compliance, verification, and funding pathways.',
      bullets: [
        'Property Verification & Title checks',
        'Legal Documentation Guidance',
        'Registration & Mutation Assistance',
        'Hassle-free Loan Coordination'
      ]
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#0F1422] relative">
      {/* Background accents */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19] to-[#0B0F19]/90 pointer-events-none"></div>
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-bold">Expert Solutions</span>
          <h2 className="text-3xl sm:text-5xl font-serif text-white mt-2 mb-4 leading-tight">
            Our Professional Real Estate Services
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-yellow-400 mx-auto"></div>
          <p className="text-sm sm:text-base text-gray-400 mt-4 leading-relaxed font-light">
            We simplify the complex property acquisition and investment journey, offering verified selections and legal security.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceList.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-8 rounded-3xl border border-white/5 bg-[#151C2C]/50 hover:border-amber-500/30 transition-all duration-300 flex flex-col justify-between group shadow-xl relative overflow-hidden ${
                serviceList.length === index + 1 && serviceList.length % 3 !== 0 
                  ? 'md:col-span-2 lg:col-span-1 md:max-w-xl md:mx-auto lg:max-w-none' 
                  : ''
              }`}
            >
              {/* Highlight Light */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-colors duration-300"></div>

              <div>
                {/* Icon Circle */}
                <div className="p-4 bg-amber-500/10 rounded-2xl w-fit border border-amber-500/15 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>

                {/* Service Title */}
                <h3 className="text-white font-serif font-bold text-xl mb-3 group-hover:text-amber-400 transition-colors duration-200">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Sub-services list */}
              <div className="border-t border-white/5 pt-4">
                <ul className="space-y-2.5">
                  {service.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex gap-2 items-start text-xs sm:text-sm text-gray-500 group-hover:text-gray-300 transition-colors">
                      <CheckCircle className="text-amber-500/50 mt-0.5 flex-shrink-0" size={13} />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
