
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface GlitchTextProps {
  text: string;
  className?: string;
  glitchInterval?: number;
  glitchDuration?: number;
  onHover?: boolean;
}

const GlitchText: React.FC<GlitchTextProps> = ({
  text,
  className,
  glitchInterval = 3000,
  glitchDuration = 200,
  onHover = false
}) => {
  const [isGlitching, setIsGlitching] = useState(false);
  const [displayText, setDisplayText] = useState(text);
  const [hovered, setHovered] = useState(false);
  
  // Characters to use for glitch effect
  const glitchChars = '!<>-_\\/[]{}—=+*^?#________';
  
  const applyGlitchEffect = React.useCallback(() => {
    setIsGlitching(true);
    
    let iterations = 0;
    const maxIterations = 10;
    const interval = setInterval(() => {
      // Create glitched text by replacing random characters
      setDisplayText(prev => 
        prev
          .split('')
          .map(() => {
            // Randomly decide whether to replace this character
            if (Math.random() < 0.3) {
              return glitchChars[Math.floor(Math.random() * glitchChars.length)];
            }
            return text[Math.floor(Math.random() * text.length)];
          })
          .join('')
      );
      
      // After a few iterations, restore original text
      if (iterations >= maxIterations) {
        clearInterval(interval);
        setDisplayText(text);
        setIsGlitching(false);
      }
      
      iterations++;
    }, glitchDuration / maxIterations);
    
    return () => clearInterval(interval);
  }, [glitchDuration, text]);
  
  useEffect(() => {
    if (onHover) return;
    
    // Start a timer for periodic glitching
    const timer = setInterval(() => {
      applyGlitchEffect();
    }, glitchInterval);
    
    return () => clearInterval(timer);
  }, [text, glitchInterval, onHover, applyGlitchEffect]);
  
  useEffect(() => {
    if (onHover && hovered) {
      applyGlitchEffect();
    }
  }, [hovered, onHover, applyGlitchEffect]);
  
  return (
    <span 
      className={cn(
        'inline-block relative',
        isGlitching && 'animate-glitch',
        className
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {displayText}
      
      {isGlitching && (
        <>
          <span className="absolute top-0 left-0 -translate-x-[2px] translate-y-[2px] opacity-50 text-vaporwave-neonPink">
            {displayText}
          </span>
          <span className="absolute top-0 left-0 translate-x-[2px] -translate-y-[2px] opacity-50 text-vaporwave-skyBlue">
            {displayText}
          </span>
        </>
      )}
    </span>
  );
};

export default GlitchText;
