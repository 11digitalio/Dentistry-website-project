import React from 'react';
import { Check, ArrowRight } from 'lucide-react';

const PricingCTA: React.FC = () => {
  return (
    <section id="audit" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="bg-dental-dark rounded-[3rem] p-8 md:p-16 relative overflow-hidden text-white shadow-2xl">
          {/* Decorative Sparkles */}
          <div className="absolute top-10 right-10 text-white/20 animate-pulse">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
               <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            {/* Left Side: Pitch */}
            <div className="lg:w-1/2 flex flex-col justify-center">
              <h2 className="text-4xl lg:text-5xl font-serif font-medium mb-6">
                Most practices lose more in one month from missed calls than this system costs.
              </h2>
              <p className="text-stone-300 text-lg mb-8 leading-relaxed">
                Stop the leak. Automate your front desk's busiest tasks and fill your chairs effortlessly.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                    <Check size={18} />
                  </div>
                  <span className="text-lg">Setup from <span className="font-bold text-white">$1,500</span> (Pilot Pricing)</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                    <Check size={18} />
                  </div>
                  <span className="text-lg">Optimization from <span className="font-bold text-white">$300/month</span></span>
                </div>
              </div>
            </div>

            {/* Right Side: Form/Action */}
            <div className="lg:w-1/2 bg-white/10 backdrop-blur-md rounded-3xl p-8 lg:p-12 border border-white/10">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">Request an Audit</h3>
                <p className="text-stone-300 text-sm">
                  Send me your website and I'll record a quick video showing where you're losing patients and how the system would fix it.
                </p>
              </div>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="website" className="block text-sm font-medium text-stone-300 mb-1">Practice Website</label>
                  <input 
                    type="url" 
                    id="website"
                    placeholder="www.yourpractice.com" 
                    className="w-full bg-stone-800 border border-stone-600 rounded-xl px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:border-green-400 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-stone-300 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    id="email"
                    placeholder="doctor@example.com" 
                    className="w-full bg-stone-800 border border-stone-600 rounded-xl px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:border-green-400 transition-colors"
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-white text-dental-dark font-bold text-lg py-4 rounded-xl hover:bg-stone-200 transition-colors flex items-center justify-center gap-2 mt-4"
                >
                  Get My Free Video Audit <ArrowRight size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingCTA;