import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ApiDirectory from '@/components/ApiDirectory';
import FreeTrials from '@/components/FreeTrials';
import Footer from '@/components/Footer';

const Index = () => {
  // Force dark mode for the vaporwave aesthetic
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.body.style.backgroundColor = '#1A1F2C';
    
    return () => {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '';
    };
  }, []);

  return (
    <div className="min-h-screen bg-vaporwave-darkPurple text-white overflow-hidden">
      <Navbar />
      <Hero />
      <ApiDirectory />
      <FreeTrials />
      
      {/* About Section */}
      <section id="about" className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-vaporwave-darkPurple opacity-90"></div>
        <div className="absolute inset-0 grid-pattern opacity-10"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-vaporwave-neonPurple blur-[200px] opacity-20"></div>
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center font-cyber text-vaporwave-skyBlue neon-text">
              About The Project
            </h2>
            
            <div className="neumorphic p-8">
              <p className="text-gray-300 mb-6">
                The Free AI Hub is a non-git repository/aggregator of all free AI APIs that exist (at least that's the goal) as well as all AI free trials.
                Our mission is to make AI experimentation and development accessible to everyone.
              </p>
              
              <p className="text-gray-300 mb-6">
                We believe that access to AI technologies should be democratized. By gathering information about free AI resources in one place, 
                we aim to lower the barrier to entry for developers, researchers, and hobbyists alike.
              </p>
              
              <p className="text-gray-300">
                This project is community-driven and constantly evolving. If you know of a free AI API or trial that should be included, 
                please submit it through our form or reach out to us directly.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Index;
