
import React from 'react';
import ThreeScene from './ThreeScene';
import GlitchText from './GlitchText';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden min-h-[90vh] flex flex-col items-center justify-center px-4 pt-12 pb-24">
      {/* Background animation */}
      <div className="absolute inset-0 z-0 opacity-40">
        <ThreeScene className="w-full h-full" />
      </div>
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 z-0 grid-pattern opacity-20"></div>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 font-cyber text-white">
          <span className="block text-vaporwave-skyBlue neon-text animate-pulse-glow">
            <GlitchText text="Free AI" glitchInterval={5000} />
          </span>
          <span className="block">
            <GlitchText text="Trials & API Hub" onHover={true} />
          </span>
        </h1>
        
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-gray-300">
          The ultimate repository of free AI APIs, trials, and resources. 
          Discover, experiment, and build without limits.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#api-directory" 
            className="px-8 py-3 rounded-md font-bold bg-vaporwave-brightBlue text-black hover:bg-vaporwave-skyBlue transition-colors shadow-harsh hover:shadow-neon"
          >
            Explore APIs
          </a>
          <a 
            href="#free-trials" 
            className="px-8 py-3 rounded-md font-bold border-2 border-vaporwave-brightBlue text-vaporwave-skyBlue hover:bg-vaporwave-darkCharcoal transition-colors neon-border"
          >
            Free Trials
          </a>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute bottom-10 left-10 w-32 h-32 rounded-full bg-vaporwave-neonPurple blur-[100px] opacity-30 animate-float"></div>
      <div className="absolute top-20 right-10 w-40 h-40 rounded-full bg-vaporwave-brightBlue blur-[120px] opacity-20 animate-float" style={{ animationDelay: '-2s' }}></div>
    </div>
  );
};

export default Hero;
