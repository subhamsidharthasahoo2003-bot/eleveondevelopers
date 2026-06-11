import { Link } from 'react-router-dom';
import Projects from '../components/Projects';

export default function ProjectsPage() {
  return (
    <div className="pt-20">
      {/* Page Header */}
      <div className="bg-[#0F1422] border-b border-amber-500/10 py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 via-transparent to-amber-500/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <div className="text-xs uppercase tracking-[0.3em] text-amber-500 font-bold mb-2">
            Completed & Ongoing Developments
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif text-white font-bold leading-tight">
            Our Successful Projects
          </h1>
          <div className="text-xs text-gray-500 mt-2 font-mono flex justify-center sm:justify-start gap-2">
            <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-amber-400">Projects</span>
          </div>
        </div>
      </div>

      {/* Primary Projects Component */}
      <Projects />
    </div>
  );
}
