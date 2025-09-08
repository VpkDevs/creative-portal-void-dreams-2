
import React from 'react';
import { cn } from '@/lib/utils';

interface NeumorphicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  inset?: boolean;
  neonGlow?: boolean;
  harshShadow?: boolean;
  children: React.ReactNode;
}

const NeumorphicCard: React.FC<NeumorphicCardProps> = ({
  className,
  inset = false,
  neonGlow = false,
  harshShadow = false,
  children,
  ...props
}) => {
  return (
    <div
      className={cn(
        'relative p-6 rounded-xl transition-all duration-300',
        inset ? 'neumorphic-inset' : 'neumorphic',
        neonGlow && 'neon-glow',
        harshShadow && 'harsh-shadow',
        'hover:scale-[1.02]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default NeumorphicCard;
