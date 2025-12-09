import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-dental-cream/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-serif font-bold text-dental-dark">
            DentistryDashboard
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#problem" className="text-dental-text hover:text-dental-accent font-medium transition-colors">The Problem</a>
          <a href="#solution" className="text-dental-text hover:text-dental-accent font-medium transition-colors">Solution</a>
          <a href="#process" className="text-dental-text hover:text-dental-accent font-medium transition-colors">How it Works</a>
          <a 
            href="#audit" 
            className="bg-dental-dark text-white px-6 py-2.5 rounded-full font-medium hover:bg-opacity-90 transition-all hover:scale-105"
          >
            Request Audit
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-dental-dark"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-dental-cream border-t border-gray-100 p-6 flex flex-col gap-4 md:hidden shadow-lg">
          <a href="#problem" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">The Problem</a>
          <a href="#solution" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">Solution</a>
          <a href="#process" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">How it Works</a>
          <a 
            href="#audit" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="bg-dental-dark text-white text-center px-6 py-3 rounded-full font-medium"
          >
            Request Audit
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;