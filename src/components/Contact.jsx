import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MapPin, CheckCircle, Mail, Send, AlertCircle, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    interest: 'plots',
    message: ''
  });

  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validations
    if (!formData.name || !formData.phone) {
      setStatus({
        submitting: false,
        success: false,
        error: 'Please fill in your name and phone number.'
      });
      return;
    }

    setStatus({ submitting: true, success: false, error: null });

    // Mock API Submission timer
    setTimeout(() => {
      setStatus({
        submitting: false,
        success: true,
        error: null
      });
      
      // Clear form
      setFormData({
        name: '',
        phone: '',
        email: '',
        interest: 'plots',
        message: ''
      });

      // Auto dismiss success state after 5 seconds
      setTimeout(() => {
        setStatus(prev => ({ ...prev, success: false }));
      }, 5000);

    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-[#0B0F19] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-bold font-sans">Contact Us</span>
          <h2 className="text-3xl sm:text-5xl font-serif text-white mt-2 mb-4 leading-tight">
            Schedule a Consultation
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-500 to-yellow-400 mx-auto mb-6"></div>
          <p className="text-sm sm:text-base text-gray-400 leading-relaxed font-light">
            Connect with our advisor Er. Ashish Kumar Sahoo to discuss plot investments, apartment listings, or BDA/DTCP legal verifications.
          </p>
        </div>

        {/* Form and Details Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Side: Office Info Card */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 rounded-3xl border border-white/5 bg-[#151C2C]/50 shadow-2xl relative overflow-hidden group">
            {/* Background design line */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-b from-amber-500/10 to-transparent rounded-bl-full pointer-events-none"></div>

            <div>
              <span className="text-xs uppercase tracking-widest text-amber-500 font-bold mb-6 block font-sans">Office Location & Details</span>
              
              <div className="space-y-8">
                {/* Location Box */}
                <div className="flex gap-4 items-start">
                  <div className="p-3.5 bg-amber-500/10 rounded-2xl border border-amber-500/15 text-amber-500">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h4 className="text-white font-serif font-bold text-lg mb-1">Communication Office Address</h4>
                    <p className="text-sm text-gray-400 leading-relaxed font-light">
                      Eleveon Developers<br />
                      12 of PS-08, Third Floor,<br />
                      Symphony Mall, Hanspal,<br />
                      Bhubaneswar, Odisha – 752101
                    </p>
                  </div>
                </div>

                {/* Phone Box */}
                <div className="flex gap-4 items-start">
                  <div className="p-3.5 bg-amber-500/10 rounded-2xl border border-amber-500/15 text-amber-500">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h4 className="text-white font-serif font-bold text-lg mb-1">Direct Advisor Contact</h4>
                    <a 
                      href="tel:8658870124" 
                      className="text-amber-400 hover:text-amber-300 font-semibold text-lg flex items-center gap-1.5 transition-colors"
                    >
                      +91-8658870124
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                    <p className="text-xs text-gray-500 mt-1 font-light">Available for Calls & WhatsApp meetings (9 AM - 8 PM)</p>
                  </div>
                </div>

                {/* Details Callout */}
                <div className="flex gap-4 items-start">
                  <div className="p-3.5 bg-amber-500/10 rounded-2xl border border-amber-500/15 text-amber-500">
                    <Mail size={22} />
                  </div>
                  <div>
                    <h4 className="text-white font-serif font-bold text-lg mb-1">Proprietorship Inquiry</h4>
                    <p className="text-sm text-gray-400 leading-relaxed font-light">
                      Reach Er. Ashish Kumar Sahoo directly for legal document evaluations and investment joint venture proposals.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Interactive Google Maps Embed */}
            <div className="mt-8 rounded-2xl overflow-hidden h-48 border border-amber-500/20 shadow-[0_0_15px_rgba(212,175,55,0.15)] relative">
              <iframe
                title="Eleveon Developers Office Location"
                src="https://maps.google.com/maps?q=Symphony%20Mall,%20Hanspal,%20Bhubaneswar,%20Odisha%20752101&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              ></iframe>
            </div>

          </div>

          {/* Right Side: Interactive Form */}
          <div className="lg:col-span-7 p-8 rounded-3xl border border-white/5 bg-[#151C2C]/50 shadow-2xl relative">
            
            <h3 className="text-white font-serif font-bold text-xl mb-6 border-b border-white/5 pb-4">
              Get Free Property Advisory
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Dual inputs: Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                    Your Full Name <span className="text-amber-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                    Phone Number <span className="text-amber-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Enter phone number"
                    className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email (optional)"
                  className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              {/* Asset Interest Selector */}
              <div>
                <label htmlFor="interest" className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                  What kind of property are you interested in?
                </label>
                <select
                  id="interest"
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors cursor-pointer"
                >
                  <option value="plots">Residential / Investment Plots</option>
                  <option value="apartments">Apartments / Flats</option>
                  <option value="villas">Villas & Duplexes</option>
                  <option value="commercial">Commercial Land / Offices</option>
                  <option value="advisory">Legal Verification & Advisory</option>
                </select>
              </div>

              {/* Message Details */}
              <div>
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                  Requirement Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your budget, preferred location, or specific questions..."
                  className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors resize-none"
                ></textarea>
              </div>

              {/* Submitting / Toast alerts handler */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status.submitting}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-bold hover:brightness-110 disabled:opacity-50 transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  {status.submitting ? (
                    <>
                      <Loader2 className="animate-spin" size={16} />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Send Inquiry Request</span>
                    </>
                  )}
                </button>
              </div>

              {/* Feedback Message Displays */}
              <AnimatePresence>
                {status.error && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 rounded-xl bg-rose-950/50 border border-rose-500/20 text-rose-400 text-sm flex gap-2 items-center"
                  >
                    <AlertCircle size={16} />
                    <span>{status.error}</span>
                  </motion.div>
                )}

                {status.success && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 rounded-xl bg-emerald-950/50 border border-emerald-500/20 text-emerald-400 text-sm flex gap-2 items-center"
                  >
                    <CheckCircle size={16} className="animate-bounce" />
                    <span>Inquiry submitted successfully! Er. Ashish Kumar Sahoo or our advisor team will contact you shortly.</span>
                  </motion.div>
                )}
              </AnimatePresence>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

// Inline Loader animation icon
function Loader2({ className, size }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`lucide lucide-loader-2 ${className}`}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}
