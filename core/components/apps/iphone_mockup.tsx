'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { Box } from '@mantine/core';

type IPhoneMockupProps = {
  alt: string;
  src?: string;
  videoSrc?: string;
  poster?: string;
  width?: number | string;
  priority?: boolean;
  children?: ReactNode;
};

export function IPhoneMockup({
  alt,
  src,
  videoSrc,
  poster,
  width = 280,
  priority = false,
  children,
}: IPhoneMockupProps) {
  return (
    <Box
      style={{
        position: 'relative',
        width,
        maxWidth: '100%',
        aspectRatio: '1206 / 2622',
        borderRadius: 42,
        padding: 10,
        background: 'linear-gradient(160deg, #2a2729 0%, #0C090B 48%, #1a1718 100%)',
        boxShadow: '0 28px 50px rgba(12, 9, 11, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.16)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <Box
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          borderRadius: 34,
          backgroundColor: '#ffffff',
        }}
      >
        {children ??
          (videoSrc ? (
            <video
              src={videoSrc}
              poster={poster}
              autoPlay
              muted
              loop
              playsInline
              aria-label={alt}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          ) : src ? (
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes="(max-width: 768px) 72vw, 340px"
              quality={90}
              style={{ objectFit: 'cover' }}
            />
          ) : null)}
      </Box>
    </Box>
  );
}
