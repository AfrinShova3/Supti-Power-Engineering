import { useState } from 'react';
import { Factory, Zap } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  variant?: 'generator' | 'facility';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  variant = 'generator',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-light-primary to-light-primary-container text-light-on-primary p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-sm bg-light-tertiary/40 border border-light-tertiary flex items-center justify-center text-industrial-orange">
          {variant === 'facility' ? (
            <Factory className="w-6 h-6" aria-hidden="true" />
          ) : (
            <Zap className="w-6 h-6" aria-hidden="true" />
          )}
        </div>
        <span className="font-headline text-sm font-semibold text-light-on-primary-container max-w-xs">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
