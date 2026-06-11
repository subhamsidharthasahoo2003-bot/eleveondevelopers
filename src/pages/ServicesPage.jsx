import { Link } from 'react-router-dom';
import Services from '../components/Services';
import { ShieldAlert, CheckSquare, Search, Landmark, ShieldCheck } from 'lucide-react';

export default function ServicesPage() {
  const steps = [
    {
      num: '01',
      icon: <Search className="text-amber-400" size={20} />,
      title: 'Consultation & Comparison',
      desc: 'Understand your requirements (budget, plot vs villa, specific areas) and present matching pre-verified properties.'
    },
    {
      num: '02',
      icon: <CheckSquare className="text-amber-400" size={20} />,
      title: 'Site Visit & Evaluation',
      desc: 'Arrange physical layouts tours in Hanspal, Jatani, etc., showing demarcation parameters and neighbor indicators.'
    },
    {
      num: '03',
      icon: <ShieldAlert className="text-amber-400" size={20} />,
      title: 'Title Checking & Legals',
      desc: 'Coordinate with property legal checkers to verify registry papers, mutations, and BDA/DTCP compliance structures.'
    },
    {
      num: '04',
      icon: <Landmark className="text-amber-400" size={20} />,
      title: 'Loan & Registration',
      desc: 'Assist with coordinate banks for funding approvals and complete mutations/registrations at the registrar office.'
    }
  ];

  return (
    <div className="pt-20">
      {/* Page Header */}
      <div className="bg-[#0F1422] border-b border-amber-500/10 py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 via-transparent to-amber-500/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <div className="text-xs uppercase tracking-[0.3em] text-amber-500 font-bold mb-2">
            Advisory Capabilities
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif text-white font-bold leading-tight">
            Our Services & Solutions
          </h1>
          <div className="text-xs text-gray-500 mt-2 font-mono flex justify-center sm:justify-start gap-2">
            <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-amber-400">Services</span>
          </div>
        </div>
      </div>

      {/* Primary Services Grid Component */}
      <Services />

      {/* Advisory Workflow Section */}
      <section className="py-20 bg-[#0B0F19] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-bold">Standard Flow</span>
            <h2 className="text-2xl sm:text-4xl font-serif text-white mt-1 mb-3">
              How We Simplify Buying
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-amber-500 to-yellow-400 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-white/5 bg-[#151C2C]/50 relative group">
                <span className="absolute top-4 right-4 text-3xl font-bold font-serif text-amber-500/10 group-hover:text-amber-500/20 transition-colors">
                  {step.num}
                </span>
                <div className="p-3 bg-amber-500/10 rounded-xl w-fit border border-amber-500/10 mb-4 text-amber-500">
                  {step.icon}
                </div>
                <h3 className="text-white font-serif font-bold text-base mb-2">{step.title}</h3>
                <p className="text-gray-400 text-xs font-light leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 rounded-2xl border border-emerald-500/10 bg-emerald-950/20 max-w-3xl mx-auto flex items-center gap-4 text-emerald-400 text-sm">
            <ShieldCheck size={28} className="flex-shrink-0" />
            <p className="font-light">
              <strong>100% Transparency Rule:</strong> We do not charge hidden broker fees from buyers for direct partnerships. All project pricing tables match the developer cards directly.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
