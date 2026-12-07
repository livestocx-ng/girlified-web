'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { IconBrandWhatsapp } from '@tabler/icons-react';
import { motion } from 'framer-motion';
import { Box, Text } from '@mantine/core';

const WHATSAPP_ORDER_URL =
  'https://api.whatsapp.com/send?phone=+2348118178799&text=Hi+there%2C+I+would+like+to+order+some+Girlified+Sanitary+Pads';

const BUTTON_SIZE = 46;
const FLOAT_DURATION = 2.8;
const DARK_LUMINANCE = 0.45;
const MIN_ALPHA = 0.35;

const syncedFloat = {
  y: [0, -6, 0],
  transition: {
    duration: FLOAT_DURATION,
    repeat: Infinity,
    ease: 'easeInOut' as const,
  },
};

function parseAlpha(value: string | undefined): number {
  if (value === undefined) return 1;
  return value.endsWith('%') ? Number(value.slice(0, -1)) / 100 : Number(value);
}

/** Supports legacy `rgba(r, g, b, a)` and modern `rgb(r g b / a)`. */
function parseRgb(color: string): { r: number; g: number; b: number; a: number } | null {
  const modern = color.match(
    /rgba?\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\s*\)/
  );
  if (modern) {
    return {
      r: Number(modern[1]),
      g: Number(modern[2]),
      b: Number(modern[3]),
      a: parseAlpha(modern[4]),
    };
  }

  const legacy = color.match(
    /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+%?))?\s*\)/
  );
  if (!legacy) return null;
  return {
    r: Number(legacy[1]),
    g: Number(legacy[2]),
    b: Number(legacy[3]),
    a: parseAlpha(legacy[4]),
  };
}

const RGB_IN_GRADIENT =
  /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:(?:\s*\/\s*|\s*,\s*)([\d.]+%?))?\s*\)/g;

function luminance(r: number, g: number, b: number): number {
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

function isDarkColor(rgb: { r: number; g: number; b: number; a: number }, minAlpha = MIN_ALPHA) {
  if (rgb.a < minAlpha) return false;
  return luminance(rgb.r, rgb.g, rgb.b) < DARK_LUMINANCE;
}

/** Detect dark gradient overlays (e.g. blog hero scrims) from background-image. */
function gradientSuggestsDark(backgroundImage: string): boolean {
  if (!backgroundImage || backgroundImage === 'none') return false;
  if (!/gradient\(/i.test(backgroundImage)) return false;

  let darkWeight = 0;
  let lightWeight = 0;

  RGB_IN_GRADIENT.lastIndex = 0;
  let match: RegExpExecArray | null = RGB_IN_GRADIENT.exec(backgroundImage);
  while (match) {
    const a = parseAlpha(match[4]);
    const lum = luminance(Number(match[1]), Number(match[2]), Number(match[3]));
    if (lum < DARK_LUMINANCE) darkWeight += a;
    else lightWeight += a;
    match = RGB_IN_GRADIENT.exec(backgroundImage);
  }

  return darkWeight >= 0.4 && darkWeight >= lightWeight;
}

function objectPositionOffset(
  position: string,
  axis: 'x' | 'y',
  containerSize: number,
  contentSize: number
): number {
  const parts = position.trim().split(/\s+/);
  const token = axis === 'x' ? parts[0] ?? '50%' : parts[1] ?? parts[0] ?? '50%';

  if (token === 'left' || token === 'top') return 0;
  if (token === 'right' || token === 'bottom') return containerSize - contentSize;
  if (token === 'center') return (containerSize - contentSize) / 2;

  if (token.endsWith('%')) {
    const pct = Number(token.slice(0, -1)) / 100;
    return (containerSize - contentSize) * pct;
  }

  const px = Number.parseFloat(token);
  return Number.isFinite(px) ? px : (containerSize - contentSize) / 2;
}

/** Sample a same-origin <img> pixel under the label (supports object-fit cover/contain). */
function sampleImageIsDark(img: HTMLImageElement, clientX: number, clientY: number): boolean | null {
  if (!img.complete || img.naturalWidth === 0 || img.naturalHeight === 0) return null;

  const rect = img.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;

  const style = getComputedStyle(img);
  const fit = style.objectFit || 'fill';
  const position = style.objectPosition || '50% 50%';
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;

  let scaleX = rect.width / nw;
  let scaleY = rect.height / nh;
  let offsetX = 0;
  let offsetY = 0;

  if (fit === 'cover') {
    const scale = Math.max(rect.width / nw, rect.height / nh);
    scaleX = scale;
    scaleY = scale;
    const displayedW = nw * scale;
    const displayedH = nh * scale;
    offsetX = objectPositionOffset(position, 'x', rect.width, displayedW);
    offsetY = objectPositionOffset(position, 'y', rect.height, displayedH);
  } else if (fit === 'contain') {
    const scale = Math.min(rect.width / nw, rect.height / nh);
    scaleX = scale;
    scaleY = scale;
    const displayedW = nw * scale;
    const displayedH = nh * scale;
    offsetX = objectPositionOffset(position, 'x', rect.width, displayedW);
    offsetY = objectPositionOffset(position, 'y', rect.height, displayedH);
  }

  const localX = clientX - rect.left - offsetX;
  const localY = clientY - rect.top - offsetY;
  const sx = Math.floor(localX / scaleX);
  const sy = Math.floor(localY / scaleY);

  if (sx < 0 || sy < 0 || sx >= nw || sy >= nh) return null;

  try {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, sx, sy, 1, 1, 0, 0, 1, 1);
    const pixel = ctx.getImageData(0, 0, 1, 1).data;
    return luminance(pixel[0], pixel[1], pixel[2]) < DARK_LUMINANCE;
  } catch {
    // Cross-origin / tainted canvas — treat large photos as dark for readability
    return rect.width * rect.height > window.innerWidth * window.innerHeight * 0.25;
  }
}

function pointInRect(x: number, y: number, rect: DOMRect): boolean {
  return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
}

/**
 * elementsFromPoint skips pointer-events:none nodes (e.g. blog hero scrims).
 * Re-include those covering overlays from the same parents so dark gradients are visible.
 */
function elementsCoveringPoint(sampleX: number, sampleY: number): HTMLElement[] {
  const hit = document.elementsFromPoint(sampleX, sampleY);
  const result: HTMLElement[] = [];
  const seen = new Set<HTMLElement>();

  const add = (el: HTMLElement | null | undefined) => {
    if (!el || seen.has(el) || el.closest('[data-whatsapp-float]')) return;
    seen.add(el);
    result.push(el);
  };

  for (const el of hit) {
    if (el instanceof HTMLElement) add(el);
  }

  for (const el of hit) {
    let parent: HTMLElement | null = el instanceof HTMLElement ? el : el.parentElement;
    // Walk a few ancestors — hero overlays sit as siblings of the <img> inside the section
    for (let depth = 0; parent && depth < 4; depth += 1) {
      for (const child of Array.from(parent.children)) {
        if (!(child instanceof HTMLElement)) continue;
        const style = getComputedStyle(child);
        if (style.pointerEvents !== 'none') continue;
        if (style.visibility === 'hidden' || style.display === 'none') continue;
        if (!pointInRect(sampleX, sampleY, child.getBoundingClientRect())) continue;
        add(child);
      }
      parent = parent.parentElement;
    }
  }

  return result;
}

function isDarkBackgroundBehind(sampleX: number, sampleY: number): boolean {
  const stack = elementsCoveringPoint(sampleX, sampleY);

  // Prefer overlays/gradients before raw image samples — a light banner under a dark
  // scrim should still count as dark for label contrast.
  for (const el of stack) {
    const style = getComputedStyle(el);
    const bg = parseRgb(style.backgroundColor);
    if (bg && isDarkColor(bg)) return true;
    if (gradientSuggestsDark(style.backgroundImage)) return true;
  }

  for (const el of stack) {
    if (!(el instanceof HTMLImageElement)) continue;
    if (sampleImageIsDark(el, sampleX, sampleY) === true) return true;
  }

  return false;
}

function labelIsOverDarkBackground(label: HTMLElement): boolean {
  const rect = label.getBoundingClientRect();
  const points: Array<[number, number]> = [
    [rect.left + rect.width / 2, rect.top + rect.height / 2],
    [rect.left + rect.width * 0.25, rect.top + rect.height / 2],
    [rect.left + rect.width * 0.75, rect.top + rect.height / 2],
  ];

  return points.some(([x, y]) => isDarkBackgroundBehind(x, y));
}

export function WhatsAppFloatingButton() {
  const pathname = usePathname();
  const [liftAmount, setLiftAmount] = useState(0);
  const [textOnDark, setTextOnDark] = useState(false);

  useEffect(() => {
    let animationFrameId = 0;
    let pollId = 0;

    const updateOffset = () => {
      const footer = document.getElementById('app-footer') || document.querySelector('footer');
      if (!footer) {
        setLiftAmount(0);
      } else {
        const rect = footer.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const overlap = windowHeight - rect.top;
        setLiftAmount(overlap > 0 ? overlap : 0);
      }

      const label = document.querySelector('[data-whatsapp-float-label]');
      if (label instanceof HTMLElement) {
        setTextOnDark(labelIsOverDarkBackground(label));
      }
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(updateOffset);
    };

    const footerElement = document.getElementById('app-footer') || document.querySelector('footer');

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    updateOffset();
    // Keep re-checking while content/images settle or route sections change under the button
    pollId = window.setInterval(updateOffset, 200);

    let observer: IntersectionObserver | null = null;
    if (footerElement && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(() => {
        scheduleUpdate();
      });
      observer.observe(footerElement);
    }

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      cancelAnimationFrame(animationFrameId);
      window.clearInterval(pollId);
      if (observer) {
        observer.disconnect();
      }
    };
  }, [pathname]);

  if (pathname === '/bnpl' || pathname?.startsWith('/bnpl/')) {
    return null;
  }

  return (
    <motion.div
      data-whatsapp-float
      animate={{
        y: -liftAmount,
        scale: liftAmount > 0 ? 1.04 : 1,
      }}
      transition={{
        y: { type: 'spring', stiffness: 350, damping: 28 },
        scale: { duration: 0.25, ease: 'easeOut' },
      }}
      style={{
        position: 'fixed',
        bottom: 'max(24px, env(safe-area-inset-bottom, 0px))',
        right: 'max(24px, env(safe-area-inset-right, 0px))',
        zIndex: 20,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
      }}
    >
      <Text
        data-whatsapp-float-label
        size="xs"
        fw={600}
        style={{
          color: textOnDark ? '#FFFFFF' : '#0C090B',
          transition: 'color 0.2s ease',
          textAlign: 'center',
        }}
      >
        Send us a whatsapp message
      </Text>

      <Box style={{ position: 'relative', width: BUTTON_SIZE, height: BUTTON_SIZE }}>
        {[0, 1].map((index) => (
          <motion.span
            key={index}
            aria-hidden
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              backgroundColor: '#25D366',
              pointerEvents: 'none',
            }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: 'easeOut',
              delay: index * 1.2,
            }}
          />
        ))}

        <motion.a
          href={WHATSAPP_ORDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order Girlified Sanitary Pads on WhatsApp"
          animate={syncedFloat}
          whileHover={{
            scale: 1.08,
            boxShadow: '0 8px 28px rgba(37, 211, 102, 0.55)',
          }}
          whileTap={{ scale: 0.94 }}
          style={{
            position: 'relative',
            zIndex: 1,
            width: BUTTON_SIZE,
            height: BUTTON_SIZE,
            borderRadius: '50%',
            backgroundColor: '#25D366',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(37, 211, 102, 0.45)',
            textDecoration: 'none',
          }}
        >
          <motion.span
            style={{ display: 'flex' }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{
              duration: FLOAT_DURATION,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <IconBrandWhatsapp size={26} stroke={1.5} />
          </motion.span>
        </motion.a>
      </Box>
    </motion.div>
  );
}
