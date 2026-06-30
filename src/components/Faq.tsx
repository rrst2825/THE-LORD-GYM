import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqItems = [
  {
    id: 'faq-1',
    question: "Where is The Lord's Gym located in Sachin, Surat?",
    answer: "We are located on the 3rd Floor, Radhika Complex, directly opposite L D High School, Raj Nagar, Sachin, Surat, Gujarat 394230. Our location is extremely accessible with ample parking."
  },
  {
    id: 'faq-2',
    question: "Why do reviews mention the 'lowest fees' in the area?",
    answer: "We operate on a direct-to-community value model. By focusing on elite machinery, functional space, and professional coaching rather than expensive corporate marketing, we pass all savings down to you. We offer the absolute lowest fees structure in Sachin for equivalent premium gear."
  },
  {
    id: 'faq-3',
    question: "Are there certified personal mentors or floor instructors?",
    answer: "Yes! Unlike typical commercial gyms that charge high hourly personal training rates just to watch you, our experienced gym instructors are active on the floor daily to guide your postures, suggest diet formulas, and correct any dangerous lift angles."
  },
  {
    id: 'faq-4',
    question: "What are the daily operating timings of the gym?",
    answer: "We open early at 5:00 AM for early birds and close at 10:00 PM. This gives you absolute flexibility to work out before your factory shift, corporate job, or late in the evening."
  },
  {
    id: 'faq-5',
    question: "What types of workout equipment do you host?",
    answer: "We feature a full line of heavy biomechanic machines, high-tensile resistance pulldowns, a powerlifting squad compound cage, heavy leg-press/hack-squats, professional benches, a massive range of dumbbells, and dedicated cardio runner units."
  },
  {
    id: 'faq-6',
    question: "Do you offer tailored diet plans and macros tracking?",
    answer: "Yes, personalized basic diet formulations based on your fitness targets (lean muscle gain, fat loss, body recomposition) are designed for our active members by our expert mentors."
  }
];

export default function Faq() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-32 border-b border-white/[0.05] bg-[#040404] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-24 space-y-4">
          <span className="text-xs tracking-[0.4em] uppercase text-[#dfb15b] font-semibold block">
            INTELLECTUAL CALIBRATION
          </span>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight uppercase text-white">
            FREQUENTLY ASKED <br />
            <span className="font-serif italic capitalize tracking-normal text-[#dfb15b]">QUESTIONS</span>
          </h2>
          <p className="text-sm text-neutral-400 font-light leading-relaxed max-w-lg">
            Got queries? We provide transparent answers about membership, training paradigms, location details, and fees structure.
          </p>
        </div>

        {/* FAQ list with smooth glassmorphic accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqItems.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white/[0.01] border border-white/[0.03] hover:border-[#dfb15b]/15 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full text-left p-6 flex justify-between items-center gap-6"
                >
                  <span className="text-sm md:text-base font-bold uppercase tracking-wide text-white group-hover:text-[#dfb15b]">
                    {item.question}
                  </span>
                  <div className={`p-1.5 rounded-full bg-white/[0.02] border border-white/5 text-[#dfb15b] transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-[#dfb15b]/10 text-[#dfb15b]' : ''
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-white/[0.02] text-xs md:text-sm text-neutral-400 leading-relaxed font-light">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Micro contact helper under FAQ */}
        <div className="mt-16 text-center">
          <p className="text-xs text-neutral-500 font-light tracking-wide">
            Still have an unanswered question? Call us directly at{' '}
            <a href="tel:08469469871" className="text-[#dfb15b] hover:underline font-mono">
              084694 69871
            </a>{' '}
            or WhatsApp our main desk.
          </p>
        </div>

      </div>
    </section>
  );
}
