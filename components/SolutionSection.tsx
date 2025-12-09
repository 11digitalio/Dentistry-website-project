import React from 'react';
import { MessageSquare, PhoneIncoming, RefreshCw, BarChart3, Globe } from 'lucide-react';

const FeatureItem = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="flex gap-6 items-start">
    <div className="flex-shrink-0 w-14 h-14 bg-dental-cream rounded-2xl flex items-center justify-center text-dental-dark border border-stone-200">
      <Icon size={24} />
    </div>
    <div>
      <h4 className="text-xl font-bold text-dental-dark mb-2">{title}</h4>
      <p className="text-dental-muted leading-relaxed">{description}</p>
    </div>
  </div>
);

const SolutionSection: React.FC = () => {
  return (
    <section id="solution" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/2">
             <span className="text-dental-accent font-semibold tracking-wider uppercase text-sm mb-2 block">The Solution</span>
            <h2 className="text-4xl lg:text-5xl font-serif text-dental-dark mb-8">
              The Dental New-Patient Engine
            </h2>
            <p className="text-lg text-dental-muted mb-12">
              A done-for-you patient operations system designed specifically for owner-operated practices.
            </p>

            <div className="space-y-10">
              <FeatureItem 
                icon={PhoneIncoming}
                title="Rescues missed calls"
                description="Automatic texts and AI-driven conversations turn missed calls into booked appointments or warm leads instead of lost opportunities."
              />
              <FeatureItem 
                icon={Globe}
                title="Converts website visitors 24/7"
                description="An on-brand AI assistant that answers FAQs, captures lead details, and starts the booking process instantly."
              />
              <FeatureItem 
                icon={MessageSquare}
                title="Follows up until they book"
                description="Smart SMS/email follow-ups for people who enquire but don't schedule right away. No lead left behind."
              />
              <FeatureItem 
                icon={RefreshCw}
                title="Reduces no-shows & fills gaps"
                description="Reminder flows and 'we missed you' sequences that recover lost chair time automatically."
              />
               <FeatureItem 
                icon={BarChart3}
                title="Shows you the impact"
                description="Simple monthly summaries: leads rescued, appointments booked, estimated revenue saved."
              />
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            {/* Visual representation of the dashboard/phone UI */}
            <div className="relative bg-dental-dark rounded-[2.5rem] p-4 sm:p-8 shadow-2xl">
                {/* Mock Phone UI */}
                <div className="bg-white rounded-3xl overflow-hidden shadow-inner border-4 border-stone-800 max-w-sm mx-auto">
                    <div className="bg-stone-100 p-4 border-b border-stone-200 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                             <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                AI
                             </div>
                             <div>
                                 <p className="text-xs font-bold text-gray-800">Practice Assistant</p>
                                 <p className="text-[10px] text-gray-500">Active Now</p>
                             </div>
                        </div>
                    </div>
                    <div className="p-4 space-y-4 bg-gray-50 h-[400px] flex flex-col justify-end">
                        <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] self-start">
                            <p className="text-xs text-gray-600">Hi, I missed a call from this number. Are you accepting new patients?</p>
                        </div>
                        <div className="bg-dental-dark p-3 rounded-2xl rounded-tr-none shadow-sm max-w-[85%] self-end">
                            <p className="text-xs text-white">Hello! Yes, we are. I'm the automated assistant for Dr. Smith. Were you looking to book a check-up or do you have a specific concern?</p>
                        </div>
                        <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] self-start">
                            <p className="text-xs text-gray-600">I have a toothache that started yesterday.</p>
                        </div>
                        <div className="bg-dental-dark p-3 rounded-2xl rounded-tr-none shadow-sm max-w-[85%] self-end">
                            <p className="text-xs text-white">I'm sorry to hear that. We have an emergency slot open tomorrow at 10:00 AM. Would you like me to reserve that for you?</p>
                        </div>
                        <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] self-start">
                            <p className="text-xs text-gray-600">Yes please!</p>
                        </div>
                         <div className="text-center text-[10px] text-gray-400 mt-2">Appointment Confirmed • Added to PMS</div>
                    </div>
                </div>
            </div>
            
            {/* Decorative background elements */}
            <div className="absolute -z-10 top-10 -right-10 w-40 h-40 bg-dental-mint rounded-full opacity-50 blur-xl"></div>
            <div className="absolute -z-10 bottom-10 -left-10 w-60 h-60 bg-yellow-100 rounded-full opacity-50 blur-xl"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SolutionSection;