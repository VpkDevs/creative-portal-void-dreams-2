
import React, { useState, useEffect } from 'react';
import { AIApi, apiData, apiCategories, ApiCategory } from '@/data/apiData';
import ApiCard from './ApiCard';
import AnimateOnScroll from './AnimateOnScroll';
import NeumorphicCard from './NeumorphicCard';

const ApiDirectory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ApiCategory | 'All'>('All');
  const [filteredApis, setFilteredApis] = useState<AIApi[]>(apiData);
  const [hasFreeTrial, setHasFreeTrial] = useState<boolean | null>(null);

  useEffect(() => {
    let result = apiData;
    
    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(api => 
        api.name.toLowerCase().includes(term) || 
        api.description.toLowerCase().includes(term) ||
        api.tags.some(tag => tag.toLowerCase().includes(term))
      );
    }
    
    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter(api => api.category === selectedCategory);
    }
    
    // Filter by free trial
    if (hasFreeTrial !== null) {
      result = result.filter(api => api.hasFreeTrial === hasFreeTrial);
    }
    
    setFilteredApis(result);
  }, [searchTerm, selectedCategory, hasFreeTrial]);

  return (
    <section id="api-directory" className="py-20 px-4 relative">
      {/* Section background */}
      <div className="absolute inset-0 z-0 bg-vaporwave-darkPurple opacity-80"></div>
      <div className="absolute inset-0 z-0 grid-pattern opacity-10"></div>
      
      {/* Floating decorative elements */}
      <div className="absolute top-40 left-10 w-40 h-40 rounded-full bg-vaporwave-neonPink blur-[150px] opacity-20 animate-float"></div>
      <div className="absolute bottom-40 right-20 w-60 h-60 rounded-full bg-vaporwave-brightBlue blur-[120px] opacity-10 animate-float" style={{ animationDelay: '-3s' }}></div>
      
      <div className="container mx-auto relative z-10">
        <AnimateOnScroll animation="fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center font-cyber text-vaporwave-skyBlue neon-text">
            API Directory
          </h2>
        </AnimateOnScroll>
        
        {/* Search and filters */}
        <AnimateOnScroll animation="fade-in-up" delay={200}>
          <NeumorphicCard inset className="mb-12 p-6 mx-auto max-w-4xl">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label htmlFor="search" className="block text-sm font-medium mb-2 text-vaporwave-skyBlue">
                  Search APIs
                </label>
                <input
                  type="text"
                  id="search"
                  placeholder="Search by name, description, or tags..."
                  className="w-full p-3 bg-vaporwave-darkCharcoal text-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-vaporwave-brightBlue neumorphic-inset"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div>
                <label htmlFor="category" className="block text-sm font-medium mb-2 text-vaporwave-skyBlue">
                  Category
                </label>
                <select
                  id="category"
                  className="w-full p-3 bg-vaporwave-darkCharcoal text-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-vaporwave-brightBlue neumorphic-inset"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as ApiCategory | 'All')}
                >
                  <option value="All">All Categories</option>
                  {apiCategories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label htmlFor="freeTrial" className="block text-sm font-medium mb-2 text-vaporwave-skyBlue">
                  Free Trial
                </label>
                <select
                  id="freeTrial"
                  className="w-full p-3 bg-vaporwave-darkCharcoal text-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-vaporwave-brightBlue neumorphic-inset"
                  value={hasFreeTrial === null ? 'all' : hasFreeTrial ? 'yes' : 'no'}
                  onChange={(e) => {
                    if (e.target.value === 'all') setHasFreeTrial(null);
                    else setHasFreeTrial(e.target.value === 'yes');
                  }}
                >
                  <option value="all">Any</option>
                  <option value="yes">Has Free Trial</option>
                  <option value="no">No Free Trial</option>
                </select>
              </div>
            </div>
          </NeumorphicCard>
        </AnimateOnScroll>
        
        {/* Results count */}
        <AnimateOnScroll animation="fade-in-up" delay={300}>
          <div className="mb-6 text-center">
            <p className="text-gray-400">
              Found <span className="text-vaporwave-skyBlue font-bold">{filteredApis.length}</span> APIs
            </p>
          </div>
        </AnimateOnScroll>
        
        {/* API Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredApis.map((api, index) => (
            <AnimateOnScroll 
              key={api.id} 
              animation="fade-in-up" 
              delay={400 + (index % 8) * 100}
              threshold={0.1}
            >
              <ApiCard api={api} />
            </AnimateOnScroll>
          ))}
        </div>
        
        {filteredApis.length === 0 && (
          <AnimateOnScroll animation="fade-in-up" delay={400}>
            <div className="text-center py-12">
              <p className="text-xl text-gray-400">No APIs found matching your criteria.</p>
              <button 
                className="mt-4 px-6 py-2 bg-vaporwave-brightBlue text-black rounded-md"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                  setHasFreeTrial(null);
                }}
              >
                Reset Filters
              </button>
            </div>
          </AnimateOnScroll>
        )}
      </div>
    </section>
  );
};

export default ApiDirectory;
