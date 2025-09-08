
import React from 'react';
import { AIApi } from '@/data/apiData';
import { cn } from '@/lib/utils';
import NeumorphicCard from './NeumorphicCard';

interface ApiCardProps {
  api: AIApi;
  className?: string;
}

const ApiCard: React.FC<ApiCardProps> = ({ api, className }) => {
  return (
    <NeumorphicCard
      className={cn(
        'group h-full overflow-hidden transition-all duration-500 hover:translate-y-[-5px]',
        'card-hover',
        className
      )}
      neonGlow
    >
      <div className="absolute top-0 right-0 p-2">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-vaporwave-darkCharcoal text-vaporwave-skyBlue neon-text">
          {api.category}
        </span>
      </div>

      <h3 className="text-xl font-bold mb-2 font-cyber text-vaporwave-skyBlue neon-text group-hover:glitch">
        {api.name}
      </h3>
      
      <p className="text-sm mb-4 text-gray-300">{api.description}</p>
      
      <div className="mb-4">
        <h4 className="text-sm font-bold mb-1 text-vaporwave-brightBlue">Free Features:</h4>
        <ul className="list-disc pl-5 text-xs space-y-1">
          {api.freeFeatures.map((feature, index) => (
            <li key={index} className="text-gray-300">{feature}</li>
          ))}
        </ul>
      </div>
      
      {api.paidFeatures && api.paidFeatures.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-bold mb-1 text-vaporwave-neonPink">Paid Features:</h4>
          <ul className="list-disc pl-5 text-xs space-y-1">
            {api.paidFeatures.map((feature, index) => (
              <li key={index} className="text-gray-300">{feature}</li>
            ))}
          </ul>
        </div>
      )}
      
      <div className="flex items-center mb-3">
        <span className="text-xs font-bold mr-2 text-vaporwave-brightBlue">Trial:</span>
        <span className="text-xs">
          {api.hasFreeTrial ? (
            api.trialDuration ? api.trialDuration : 'Available'
          ) : (
            'No free trial'
          )}
        </span>
      </div>
      
      <div className="flex flex-wrap gap-1 mt-4">
        {api.tags.map((tag) => (
          <span 
            key={tag}
            className="px-2 py-1 text-[10px] rounded-full bg-vaporwave-darkCharcoal text-vaporwave-brightBlue"
          >
            #{tag}
          </span>
        ))}
      </div>
      
      <div className="mt-4 flex justify-between items-center">
        <div className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <span 
              key={i} 
              className={cn(
                "text-xs mr-0.5",
                i < api.popularity ? "text-vaporwave-brightBlue" : "text-vaporwave-neutralGray"
              )}
            >
              ★
            </span>
          ))}
        </div>
        
        <a 
          href={api.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-3 py-1 text-xs rounded bg-vaporwave-darkCharcoal text-vaporwave-skyBlue neon-text hover:bg-vaporwave-charcoal transition-colors duration-300"
        >
          Visit →
        </a>
      </div>
    </NeumorphicCard>
  );
};

export default ApiCard;
