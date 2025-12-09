import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const AudienceSection: React.FC = () => {
  return (
    <section className="py-20 bg-dental-cream">
      <div className="container mx-auto px-6">
        <div className="bg-dental-mint rounded-[3rem] p-10 lg:p-20 relative overflow-hidden">
          {/* Decorative */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-20 rounded-bl-full pointer-events-none"></div>

          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-serif text-dental-dark mb-12">
              Who this is for
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/50 backdrop-blur-sm p-8 rounded-3xl border border-white hover:bg-white transition-colors duration-300">
                <div className="text-dental-accent mb-4 flex justify-center">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-xl font-bold text-dental-dark mb-3">Owner Dentists</h3>
                <p className="text-dental-muted">With 1–3 locations looking to streamline operations without hiring more admin staff.</p>
              </div>

              <div className="bg-white/50 backdrop-blur-sm p-8 rounded-3xl border border-white hover:bg-white transition-colors duration-300">
                 <div className="text-dental-accent mb-4 flex justify-center">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-xl font-bold text-dental-dark mb-3">Growing Practices</h3>
                <p className="text-dental-muted">Doing $700k–$2M/year who are already spending money on marketing but leaking leads.</p>
              </div>

              <div className="bg-white/50 backdrop-blur-sm p-8 rounded-3xl border border-white hover:bg-white transition-colors duration-300">
                 <div className="text-dental-accent mb-4 flex justify-center">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-xl font-bold text-dental-dark mb-3">Busy Teams</h3>
                <p className="text-dental-muted">Teams who feel their front desk is always "behind" and struggling to keep up with phone volume.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AudienceSection;