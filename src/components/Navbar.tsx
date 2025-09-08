
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  return (
    <nav 
      className={cn(
        'fixed w-full z-50 transition-all duration-300',
        isScrolled ? 'bg-vaporwave-darkPurple/90 backdrop-blur-sm shadow-neon py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <div className="h-10 w-10 rounded-lg bg-vaporwave-brightBlue text-black flex items-center justify-center mr-3 font-bold text-xl neon-glow">
              AI
            </div>
            <span className="text-2xl font-cyber text-vaporwave-skyBlue neon-text">Free AI Hub</span>
          </a>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="#" 
              className="text-gray-200 hover:text-vaporwave-brightBlue transition-colors"
            >
              Home
            </a>
            <a 
              href="#api-directory" 
              className="text-gray-200 hover:text-vaporwave-brightBlue transition-colors"
            >
              API Directory
            </a>
            <a 
              href="#free-trials" 
              className="text-gray-200 hover:text-vaporwave-brightBlue transition-colors"
            >
              Free Trials
            </a>
            <a 
              href="#about" 
              className="text-gray-200 hover:text-vaporwave-brightBlue transition-colors"
            >
              About
            </a>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-200 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        
        {/* Mobile Menu */}
        <div className={cn(
          'md:hidden transition-all duration-300 overflow-hidden',
          isMobileMenuOpen ? 'max-h-60 opacity-100 mt-4' : 'max-h-0 opacity-0'
        )}>
          <div className="bg-vaporwave-darkCharcoal rounded-lg p-4 shadow-neon-strong flex flex-col space-y-4">
            <a 
              href="#" 
              className="text-gray-200 hover:text-vaporwave-brightBlue transition-colors py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </a>
            <a 
              href="#api-directory" 
              className="text-gray-200 hover:text-vaporwave-brightBlue transition-colors py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              API Directory
            </a>
            <a 
              href="#free-trials" 
              className="text-gray-200 hover:text-vaporwave-brightBlue transition-colors py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Free Trials
            </a>
            <a 
              href="#about" 
              className="text-gray-200 hover:text-vaporwave-brightBlue transition-colors py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
