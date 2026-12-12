'use client';

import { useState } from 'react';
import { fullHref } from '@/lib/utils';

interface Props {
  src?: string;
  alt: string;
  ratio?: '16-9' | '4-3' | '3-2' | '1-1' | '3-4';
  glyph?: string;
  label?: string;
  className?: string;
}

export default function ImageWithFallback({
  src, alt, ratio = '4-3', glyph = '✦', label, className = '',
}: Props) {
  const [failed, setFailed] = useState(false);
  const showFallback = !src || failed;

  return (
    <div className={`img-frame ratio-${ratio} ${className}`}>
      {showFallback ? (
        <div className="img-fallback" role="img" aria-label={alt}>
          <span className="glyph" aria-hidden="true">{glyph}</span>
          <span>{label || alt}</span>
          <span className="tiny" style={{ fontWeight: 400, opacity: 0.7 }}>图片待核实</span>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src.startsWith('/') ? fullHref(src) : src}
          alt={alt}
          className="img-cover"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
