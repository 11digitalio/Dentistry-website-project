import React from 'react';

const Step = ({ number, title, duration, description }: { number: string, title: string, duration?: string, description: string }) => (
  <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start relative pb-16 last:pb-0">
    {/* Line connector */}
    <div className="absolute left-8 top-16 bottom-0 w-px bg-stone-300 md:left-[2.25rem] last:hidden"></div>
    
    <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 bg-dental-dark text-white rounded-full flex items-center justify-center text-2xl font-serif font-bold relative z-10 border-4 border-dental-cream">
      {number}
    </div>
    
    <div className="pt-2">
      <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-3">
        <h3 className="text-2xl md:text-3xl font-serif text-dental-dark">{title}</h3>
        {duration && <span className="text-sm font-bold text-dental-accent bg-dental-mint px-3 py-1 rounded-full">{duration}</span>}
      </div>
      <p className="text-lg text-dental-muted max-w-xl">{description}</p>
    </div>
  </div>
);

const HowItWorks: React.FC = () => {
  return (
    <section id="process" className="py-20 lg:py-32 bg-dental-cream">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3">
            <h2 className="text-4xl lg:text-5xl font-serif text-dental-dark mb-6 sticky top-32">
              How it works
            </h2>
          </div>
          
          <div className="lg:w-2/3">
            <div className="space-y-4">
              <Step 
                number="01"
                title="Audit"
                duration="Free"
                description="I review your current site, forms, and call flow and show you exactly where you're leaking leads."
              />
              <Step 
                number="02"
                title="Build"
                duration="30-45 Days"
                description="I design and implement your AI assistant, missed-call flows, and follow-up automations tailored to your practice voice."
              />
              <Step 
                number="03"
                title="Optimize"
                duration="Ongoing"
                description="We refine the system based on real conversations and booking results to constantly improve conversion rates."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;