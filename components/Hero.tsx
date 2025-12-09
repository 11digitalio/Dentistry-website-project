import React from 'react';
import { ArrowRight, Star, Plus } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Decorative Plus Signs */}
      <div className="absolute top-24 left-10 text-dental-dark opacity-20 animate-pulse">
        <Plus size={32} />
      </div>
      <div className="absolute top-1/3 right-12 text-dental-dark opacity-20">
        <Plus size={24} />
      </div>
      <div className="absolute bottom-20 left-1/4 text-dental-dark opacity-20">
        <Plus size={40} />
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <div className="lg:w-1/2 relative z-10">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6 border border-stone-100">
              <span className="flex text-yellow-500">
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
              </span>
              <span className="text-xs font-semibold tracking-wide text-dental-muted uppercase">
                Patient Ops Automation
              </span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-serif font-medium text-dental-dark leading-[1.1] mb-6">
              Stop losing patients to <span className="italic text-dental-accent">missed calls</span>.
            </h1>
            
            <p className="text-lg lg:text-xl text-dental-muted mb-10 max-w-lg leading-relaxed">
              I build AI-powered patient ops systems for dental practices so every lead gets answered, followed up, and booked automatically.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#audit" 
                className="bg-dental-dark text-white px-8 py-4 rounded-full font-medium text-lg flex items-center justify-center gap-2 hover:bg-opacity-90 transition-transform hover:-translate-y-1 shadow-lg shadow-stone-300"
              >
                Request an Audit <ArrowRight size={20} />
              </a>
              <a 
                href="#process" 
                className="bg-white border border-stone-200 text-dental-dark px-8 py-4 rounded-full font-medium text-lg flex items-center justify-center hover:bg-stone-50 transition-colors"
              >
                How it works
              </a>
            </div>
          </div>

          {/* Image/Visual Content */}
          <div className="lg:w-1/2 relative">
            <div className="relative">
              {/* Main Image */}
              <div className="rounded-t-[10rem] rounded-b-[3rem] overflow-hidden shadow-2xl relative z-10 border-4 border-white h-[500px] w-full object-cover bg-stone-200">
                <img 
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1974&auto=format&fit=crop" 
                  alt="Happy dental patient" 
                  className="w-full h-full object-cover"
                />
                
                {/* Floating Badge 1 */}
                <div className="absolute bottom-8 left-8 bg-dental-cream/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg max-w-[200px] border border-white">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-xs font-bold text-dental-dark uppercase tracking-wider">Status</span>
                  </div>
                  <p className="text-sm font-medium text-dental-dark">"I'd like to book a cleaning for next Tuesday."</p>
                </div>

                {/* Floating Badge 2 */}
                <div className="absolute top-12 right-4 bg-dental-dark text-white p-4 rounded-2xl shadow-lg border border-stone-700">
                  <p className="text-2xl font-serif font-bold">+38%</p>
                  <p className="text-xs text-stone-300 uppercase tracking-wide">Patient Recovery</p>
                  <div className="absolute -top-1 -right-1">
                    <Plus size={20} className="text-white" />
                  </div>
                </div>
              </div>

              {/* Background Blob */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-dental-mint to-white rounded-full opacity-60 blur-3xl"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;