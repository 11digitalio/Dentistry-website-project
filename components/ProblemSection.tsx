import React from 'react';
import { PhoneMissed, CalendarX, Clock, Plus } from 'lucide-react';

const ProblemSection: React.FC = () => {
  return (
    <section id="problem" className="py-20 lg:py-32 bg-white rounded-t-[3rem] -mt-10 relative z-20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-serif text-dental-dark mb-6">
            Your marketing works. <br />
            <span className="text-dental-muted italic">Your front desk is overwhelmed.</span>
          </h2>
          <p className="text-lg text-dental-muted">
            Most practices already spend thousands a month on marketing, but inefficiencies are quietly killing your production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1: Missed Calls - Mimicking the "80%" card from reference */}
          <div className="bg-dental-mint rounded-3xl p-8 lg:p-10 relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute top-6 right-6 text-dental-dark opacity-50">
                <Plus size={24} />
            </div>
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 text-dental-dark shadow-sm">
                <PhoneMissed size={24} />
            </div>
            <h3 className="text-5xl lg:text-6xl font-serif font-medium text-dental-dark mb-4">
              38%
            </h3>
            <p className="font-semibold text-dental-dark text-lg mb-2">Of calls go unanswered</p>
            <p className="text-dental-muted text-sm leading-relaxed">
              When the front desk is busy with a patient, the phone rings out. That's a new patient lost to the competitor down the street.
            </p>
          </div>

          {/* Card 2: No Shows - Mimicking the "40%" Dark Card from reference */}
          <div className="bg-dental-dark rounded-3xl p-8 lg:p-10 relative overflow-hidden text-white group hover:shadow-xl transition-all duration-300 transform md:translate-y-8">
            <div className="absolute top-6 right-6 text-white opacity-50">
                <Plus size={24} />
            </div>
            <div className="w-12 h-12 bg-stone-700 rounded-full flex items-center justify-center mb-6 text-white shadow-sm">
                <CalendarX size={24} />
            </div>
            <h3 className="text-4xl lg:text-5xl font-serif font-medium mb-4">
              Silent Killer
            </h3>
            <p className="font-semibold text-stone-200 text-lg mb-2">No-shows & late cancels</p>
            <p className="text-stone-400 text-sm leading-relaxed">
              Manual confirmation calls are outdated. Without smart automation, gaps in your schedule don't get filled in time.
            </p>
          </div>

          {/* Card 3: Overwhelmed Staff */}
          <div className="bg-dental-cream rounded-3xl p-8 lg:p-10 relative overflow-hidden group hover:shadow-lg transition-all duration-300 border border-stone-100">
             <div className="absolute top-6 right-6 text-dental-dark opacity-50">
                <Plus size={24} />
            </div>
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 text-dental-dark shadow-sm">
                <Clock size={24} />
            </div>
            <h3 className="text-4xl font-serif font-medium text-dental-dark mb-4">
              The Juggle
            </h3>
            <p className="font-semibold text-dental-dark text-lg mb-2">Staff Burnout</p>
            <p className="text-dental-muted text-sm leading-relaxed">
              Front desks are juggling phones, patients in front of them, and paperwork. The result? Your chairs aren’t as full as they should be.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;