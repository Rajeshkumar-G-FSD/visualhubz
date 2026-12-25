import { useEffect, useState } from 'react';
import { ResilientImage } from './ResilientImage';

/** Image that tries a second URL before showing the branded placeholder. */
export function SmartImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  fallbackTitle,
}: {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setAttempt(0);
    setLoaded(false);
  }, [src, fallbackSrc]);

  const current = attempt === 0 ? src : attempt === 1 ? fallbackSrc : undefined;
  if (!current) {
    return <ResilientImage src="" alt={alt} fallbackTitle={fallbackTitle} className={className} />;
  }
  return (
    <img
      src={current}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setAttempt((n) => n + 1)}
      // Pulse while loading (Drive can take a few seconds to answer).
      className={`${className} ${loaded ? '' : 'animate-pulse bg-surface-container-high'}`}
    />
  );
}
