
import React from 'react';
import { apiData } from '@/data/apiData';
import NeumorphicCard from './NeumorphicCard';
import AnimateOnScroll from './AnimateOnScroll';

const FreeTrials: React.FC = () => {
  // Filter APIs with free trials
  const freeTrialApis = apiData.filter(api => api.hasFreeTrial);
  
  return (
    <section id="free-trials" className="py-20 px-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-vaporwave-darkPurple to-vaporwave-darkCharcoal"></div>
      <div className="absolute inset-0 grid-pattern opacity-10"></div>
      
      {/* Decorative elements */}
      <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-vaporwave-neonPurple blur-[100px] opacity-30 animate-float"></div>
      <div className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full bg-vaporwave-brightBlue blur-[120px] opacity-20 animate-float" style={{ animationDelay: '-4s' }}></div>
      
      <div className="container mx-auto relative z-10">
        <AnimateOnScroll animation="fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center font-cyber text-vaporwave-skyBlue neon-text">
            Free AI Trials
          </h2>
          
          <p className="text-center text-gray-300 max-w-2xl mx-auto mb-12">
            Explore these free AI trials to experiment with cutting-edge models without upfront costs.
            Start building and testing immediately with these generous free tiers.
          </p>
        </AnimateOnScroll>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {freeTrialApis.slice(0, 6).map((api, index) => (
            <AnimateOnScroll 
              key={api.id} 
              animation={index % 2 === 0 ? 'slide-in-left' : 'slide-in-right'} 
              delay={300 + index * 100}
            >
              <NeumorphicCard className="flex flex-col h-full" harshShadow>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold font-cyber text-vaporwave-skyBlue neon-text">
                    {api.name}
                  </h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-vaporwave-darkCharcoal text-vaporwave-skyBlue">
                    {api.category}
                  </span>
                </div>
                
                <p className="text-sm mb-4 text-gray-300">{api.description}</p>
                
                <div className="bg-vaporwave-darkCharcoal rounded-md p-4 mb-4">
                  <h4 className="text-sm font-bold mb-2 text-vaporwave-brightBlue">Free Trial Details:</h4>
                  <p className="text-sm text-gray-300">
                    {api.trialDuration || 'Limited free access available'}
                  </p>
                </div>
                
                <div className="mt-auto">
                  <a 
                    href={api.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block w-full py-3 text-center font-bold rounded-md bg-vaporwave-brightBlue text-black hover:bg-vaporwave-skyBlue transition-colors shadow-harsh"
                  >
                    Get Started
                  </a>
                </div>
              </NeumorphicCard>
            </AnimateOnScroll>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a 
            href="#api-directory" 
            className="inline-block px-8 py-3 rounded-md font-bold text-vaporwave-skyBlue border-2 border-vaporwave-brightBlue hover:bg-vaporwave-darkCharcoal transition-colors neon-border"
          >
            View All APIs
          </a>
        </div>
      </div>
    </section>
  );
};

export default FreeTrials;
