import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, PhoneCall, AlertCircle } from 'lucide-react';

export default function InquiryForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    program: 'strength',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setError('Please fill out both Name and Phone number.');
      return;
    }
    
    setError('');
    setLoading(true);

    // Simulate luxury API response
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', phone: '', program: 'strength', message: '' });
    }, 1500);
  };

  return (
    <section id="inquiry" className="py-32 border-b border-white/[0.05] bg-[#070707] relative overflow-hidden">
      <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-[#dfb15b]/[0.01] rounded-full filter blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Form Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs tracking-[0.4em] uppercase text-[#dfb15b] font-semibold block">
                SECURE YOUR MEMORANDUM
              </span>
              <h2 className="text-4xl md:text-6xl font-light tracking-tight uppercase text-white">
                REQUEST AN <br />
                <span className="font-serif italic capitalize tracking-normal text-[#dfb15b]">ELITE SPOT</span>
              </h2>
              <p className="text-sm text-neutral-400 font-light leading-relaxed max-w-md">
                We maintain comfortable density levels to guard training safety and equipment availability. Fill out this brief form to reserve your free initial postural evaluation session.
              </p>
            </div>

            {/* Direct WhatsApp Callout */}
            <div className="bg-white/[0.01] border border-white/[0.03] p-6 rounded-2xl flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-500">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono block">
                  FASTEST CONNECT
                </span>
                <a 
                  href="https://wa.me/918469469871?text=Hi%2C%20I%20am%20interested%20in%20The%20Lord%27s%20Gym%20Sachin" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-white uppercase tracking-wider hover:text-[#dfb15b] transition-colors"
                >
                  Direct WhatsApp Chat &rarr;
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#0e0e0e] border border-white/10 p-8 md:p-12 rounded-[2rem] relative">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-mono block">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your full name"
                          className="w-full bg-white/[0.02] border border-white/10 focus:border-[#dfb15b]/30 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition-colors"
                        />
                      </div>

                      {/* Phone input */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-mono block">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="084694 69871"
                          className="w-full bg-white/[0.02] border border-white/10 focus:border-[#dfb15b]/30 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Program Selector */}
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-mono block">
                        Core Objective / Program
                      </label>
                      <select
                        value={formData.program}
                        onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                        className="w-full bg-[#141414] border border-white/10 focus:border-[#dfb15b]/30 rounded-xl px-4 py-3 text-sm text-white outline-none transition-colors appearance-none"
                      >
                        <option value="strength">Elite Strength Armor (Hypertrophy)</option>
                        <option value="cardio">Kinetic Conditioning (Fat Loss)</option>
                        <option value="mentorship">Diet & Posture Mentorship</option>
                        <option value="other">General Physical Fitness</option>
                      </select>
                    </div>

                    {/* Message input */}
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-mono block">
                        Message / Custom Requests
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Any injuries, experience, or specific training needs?"
                        className="w-full bg-white/[0.02] border border-white/10 focus:border-[#dfb15b]/30 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition-colors resize-none"
                      />
                    </div>

                    {/* Error display */}
                    {error && (
                      <div className="flex items-center gap-2 text-xs text-red-400 bg-red-400/5 border border-red-400/20 p-3 rounded-xl">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-[#dfb15b] hover:bg-[#e6c178] disabled:opacity-50 text-black font-bold uppercase tracking-widest text-xs py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>{loading ? 'Transmitting blueprint...' : 'Send Inquiry Protocol'}</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12 space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#dfb15b]/10 border border-[#dfb15b]/30 flex items-center justify-center text-[#dfb15b] mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="text-2xl font-light uppercase tracking-wide text-white">
                        Inquiry Received
                      </h3>
                      <p className="text-sm text-neutral-400 font-light max-w-sm mx-auto leading-relaxed">
                        Your slot reservation is logged. A certified Lord&apos;s Gym instructor will call or WhatsApp you shortly.
                      </p>
                    </div>

                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs uppercase tracking-widest text-[#dfb15b] hover:underline font-mono"
                    >
                      Submit Another Inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
