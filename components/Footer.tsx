import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-12 border-t border-stone-100">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
           <span className="text-xl font-serif font-bold text-dental-dark">
            DentistryDashboard
          </span>
          <p className="text-dental-muted text-sm mt-2">© {new Date().getFullYear()} Patient Ops Automation. All rights reserved.</p>
        </div>
        
        <div className="flex gap-6 text-dental-muted text-sm">
          <a href="#" className="hover:text-dental-dark transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-dental-dark transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;