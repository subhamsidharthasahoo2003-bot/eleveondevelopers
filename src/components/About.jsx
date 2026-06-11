import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, Eye, Quote, CheckCircle2 } from 'lucide-react';
import founderImg from '../assets/founder_portrait.png';
import realFounderImg from '../assets/project_image_1.jpg';

export default function About() {
  const [activeTab, setActiveTab] = useState('company');

  const missionPoints = [
    'Help clients make informed property investment decisions.',
    'Provide access to verified housing and plotting projects.',
    'Ensure transparency throughout the buying process.',
    'Deliver personalized real estate consulting services.',
    'Build long-term trust with customers and business partners.',
  ];

  return (
    <section id="about" className="py-24 bg-[#0B0F19] relative overflow-hidden">
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-bold">Discover Eleveon</span>
          <h2 className="text-3xl sm:text-5xl font-serif text-white mt-2 mb-4 leading-tight">
            Our Legacy, Your Prosperity
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-yellow-400 mx-auto"></div>
        </div>

        {/* Company & Founder Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left: Interactive Info Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Tabs Selector */}
            <div className="flex gap-4 border-b border-white/5 pb-2">
              <button
                onClick={() => setActiveTab('company')}
                className={`pb-4 text-base font-medium tracking-wide transition-all border-b-2 relative ${
                  activeTab === 'company' 
                    ? 'text-amber-400 border-amber-500' 
                    : 'text-gray-400 border-transparent hover:text-white'
                }`}
              >
                Company Profile
              </button>
              <button
                onClick={() => setActiveTab('founder')}
                className={`pb-4 text-base font-medium tracking-wide transition-all border-b-2 relative ${
                  activeTab === 'founder' 
                    ? 'text-amber-400 border-amber-500' 
                    : 'text-gray-400 border-transparent hover:text-white'
                }`}
              >
                About the Founder
              </button>
            </div>

            {/* Tab Contents */}
            <div className="min-h-[260px] flex flex-col justify-center">
              {activeTab === 'company' ? (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-4 text-gray-300 leading-relaxed text-sm sm:text-base font-light"
                >
                  <p className="font-medium text-amber-400 text-lg sm:text-xl font-serif">
                    Your Trusted Partner in Real Estate Investment
                  </p>
                  <p>
                    Eleveon Developers is a professional real estate consulting and property advisory firm dedicated to helping individuals and businesses find the right property solutions. Established in 2021, the firm specializes in residential properties, plotting projects, apartments, villas, commercial spaces, and investment opportunities in and around Bhubaneswar, Odisha.
                  </p>
                  <p>
                    As an independent property consultant, Eleveon Developers works in association with multiple reputed developers and housing projects, providing clients with a wide range of verified property options under one roof. Our goal is to simplify the property buying and investment process by offering reliable guidance, market insights, project comparisons, and end-to-end support.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-4 text-gray-300 leading-relaxed text-sm sm:text-base font-light"
                >
                  <p className="font-medium text-amber-400 text-lg sm:text-xl font-serif">
                    Er. Ashish Kumar Sahoo <span className="text-xs font-sans text-gray-400 font-normal uppercase tracking-widest block sm:inline sm:ml-2">(Proprietor)</span>
                  </p>
                  <p>
                    Er. Ashish Kumar Sahoo is a dedicated Real Estate Consultant and Property Advisor with extensive experience in the housing and land development sector. As the Proprietor of Eleveon Developers, he has been actively assisting homebuyers, investors, and property owners in making informed real estate decisions across Bhubaneswar and its surrounding areas.
                  </p>
                  <p>
                    With a strong understanding of the local real estate market, legal documentation, project evaluation, and investment planning, he has successfully guided numerous clients in identifying suitable residential, commercial, and plotting opportunities. Since 2021, he has operated Eleveon Developers as an independent property consulting firm, building long-term relationships through trust.
                  </p>
                </motion.div>
              )}
            </div>

            {/* General Commitment Callout */}
            <div className="p-4 rounded-xl border border-amber-500/10 bg-[#151C2C]/50 flex gap-4 items-start">
              <ShieldCheck className="text-amber-500 mt-1 flex-shrink-0" size={24} />
              <div>
                <h4 className="text-white font-semibold text-sm">Our Commitment</h4>
                <p className="text-xs text-gray-400 mt-1">
                  We believe that purchasing a property is one of the most important financial decisions in a person's life. Therefore, we focus on providing honest advice, reliable information, and professional support to ensure every client makes the right investment choice.
                </p>
              </div>
            </div>

          </div>

          {/* Right: Picture Column with Quote & Glow */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[360px] group">
              {/* Outer Glowing Border */}
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500 to-yellow-300 rounded-3xl blur-[15px] opacity-25 group-hover:opacity-40 transition-opacity duration-500"></div>
              
              {/* Picture Frame */}
              <div className="relative rounded-3xl overflow-hidden border border-amber-500/20 bg-[#151C2C] shadow-2xl">
                {activeTab === 'company' ? (
                  <img 
                    src={realFounderImg} 
                    alt="Eleveon Developers Client Consultation" 
                    className="w-full h-[280px] object-cover object-center filter grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
                  />
                ) : (
                  <img 
                    src={founderImg} 
                    alt="Er. Ashish Kumar Sahoo Portrait" 
                    className="w-full h-auto object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
                  />
                )}
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black via-black/70 to-transparent text-center">
                  <h3 className="text-white font-serif text-base font-semibold">
                    {activeTab === 'company' ? 'Consultation & Deals' : 'Er. Ashish Kumar Sahoo'}
                  </h3>
                  <p className="text-amber-400 text-xs tracking-wider uppercase">
                    {activeTab === 'company' ? 'Client Handover' : 'Proprietor, Eleveon Developers'}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Leadership Message & Mission/Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch mt-12">
          
          {/* Left Card: Leadership Message Quote */}
          <div className="p-8 rounded-3xl border border-amber-500/15 bg-gradient-to-b from-[#151C2C] to-[#0E1422] flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-amber-500/30 transition-all duration-300">
            <div className="absolute top-4 right-4 text-amber-500/10 pointer-events-none">
              <Quote size={100} />
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-amber-500 font-bold mb-4 block">Leadership Message</span>
              <p className="text-gray-300 text-base italic leading-relaxed font-light mb-6">
                "Real estate is not just about buying land or a home; it is about securing your future and building long-term value. At Eleveon Developers, we are committed to helping our clients find the right opportunities with confidence, transparency, and peace of mind."
              </p>
            </div>
            <div className="border-t border-white/5 pt-4 flex justify-between items-center">
              <div>
                <h4 className="text-white font-serif font-bold text-base">— Er. Ashish Kumar Sahoo</h4>
                <p className="text-gray-500 text-xs uppercase tracking-wider">Proprietor, Eleveon Developers</p>
              </div>
              <div className="text-amber-400/80 font-serif italic text-sm font-semibold opacity-70">
                Est. 2021
              </div>
            </div>
          </div>

          {/* Right Card: Vision and Mission Combo */}
          <div className="flex flex-col gap-6 justify-between">
            {/* Vision Panel */}
            <div className="p-6 rounded-2xl border border-white/5 bg-[#151C2C]/50 hover:border-amber-500/10 transition-colors flex gap-4">
              <div className="p-3 bg-amber-500/10 rounded-xl h-fit border border-amber-500/10 text-amber-500">
                <Eye size={22} />
              </div>
              <div>
                <h3 className="text-white font-serif font-semibold text-lg mb-2">Our Vision</h3>
                <p className="text-sm text-gray-400 leading-relaxed font-light">
                  To become one of the most trusted and customer-centric real estate consulting firms in Odisha by delivering transparent, ethical, and value-driven property solutions.
                </p>
              </div>
            </div>

            {/* Mission Panel */}
            <div className="p-6 rounded-2xl border border-white/5 bg-[#151C2C]/50 hover:border-amber-500/10 transition-colors flex gap-4 flex-grow">
              <div className="p-3 bg-amber-500/10 rounded-xl h-fit border border-amber-500/10 text-amber-500">
                <Target size={22} />
              </div>
              <div>
                <h3 className="text-white font-serif font-semibold text-lg mb-3">Our Mission</h3>
                <ul className="space-y-2 text-sm text-gray-400 font-light">
                  {missionPoints.map((point, idx) => (
                    <li key={idx} className="flex gap-2 items-start">
                      <CheckCircle2 className="text-amber-500 flex-shrink-0 mt-0.5" size={14} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
