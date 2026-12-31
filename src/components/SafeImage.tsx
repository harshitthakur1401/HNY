import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  ...props
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#3A0F34] via-[#22092B] to-[#16091F] text-[#DDE3E8]/80 p-4 text-center ${className}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(234,170,0,0.2),transparent_70%)]" />
        <Heart className="w-8 h-8 text-[#FFB6D5] mb-2 animate-pulse" />
        <Sparkles className="w-4 h-4 text-[#EAAA00] mb-1" />
        <span className="font-serif-luxury text-sm tracking-wide text-[#DDE3E8]">
          {fallbackLabel || alt || 'Our Precious Memory'}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#3A0F34]/80 to-[#16091F]/90" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...props}
      />
    </div>
  );
};
