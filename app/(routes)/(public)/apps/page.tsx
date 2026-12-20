'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Badge, Box, Container, Grid, Group, Stack, Text, Title } from '@mantine/core';
import { IPhoneMockup } from '@/core/components/apps/iphone_mockup';
import Link from 'next/link';

const ACCENT = '#FF007F';
const SURFACE = '#FBF6EE';
const INK = '#0C090B';
const MUTED = 'rgba(12, 9, 11, 0.68)';
const PINK_BORDER = 'rgba(255, 0, 127, 0.14)';
const STEP_INTERVAL_MS = 4000;

const storeButtons = [
  {
    icon: '/icons/icon_appstore.png',
    href: 'https://apps.apple.com/app/girlified/id6848576556',
    label: 'Download on the',
    store: 'App Store',
    alt: 'Download Girlified on the App Store',
  },
  {
    icon: '/icons/icon_playstore.png',
    label: 'Get it on',
    store: 'Google Play',
    alt: 'Get Girlified on Google Play',
  },
];

const features = [
  {
    step: '01',
    title: 'Get started',
    description:
      'Start with a short welcome to Girlified pads, made from banana fibre and cotton. Move through the introduction at your own pace, or skip ahead when you are ready to continue.',
    image: '/images/apps/onboarding.jpg',
    alt: 'Girlified app onboarding screen',
  },
  {
    step: '02',
    title: 'Track your orders',
    description:
      'Follow each order in one place. Every card shows the order number, pack count, pickup or delivery, and the latest status, so you can see whether your pads are ready, on the way, or already collected.',
    image: '/images/apps/orders.jpg',
    alt: 'Girlified app orders screen',
  },
  {
    step: '03',
    title: 'Create an order',
    description:
      'Build your order in a few clear steps. Choose a bag or a pack, set the quantity, and review the summary before you continue. Pay Later is available if you would rather receive your pads now and repay in small installments.',
    image: '/images/apps/create-order.jpg',
    alt: 'Girlified app create order screen',
  },
  {
    step: '04',
    title: 'Pay your way',
    description:
      'Choose how you want to pay and how you want to receive your pads. Use Pay Later and repay in small installments, or pay when you collect. Then select pickup or delivery and add the details needed to complete the order.',
    image: '/images/apps/payment.jpg',
    alt: 'Girlified app payment and fulfillment screen',
  },
];

const appMoments = [
  // {
  //   step: '01',
  //   title: 'A short welcome, then you are in',
  //   paragraphs: [
  //     'The app opens with a short introduction to the banana fibre and cotton pads. Skip ahead if you already know it.',
  //   ],
  // },
  {
    step: '01',
    title: 'Place an order without the back and forth',
    paragraphs: [
      'Choose a bag or a pack, set the quantity, and review the order before you confirm.',
    ],
  },
  {
    step: '02',
    title: 'Pay now, or pay when the pads arrive',
    paragraphs: [
      'Use Pay Later, and repay in small installments, or pay when the pads arrive. The choice stays on the order.',
    ],
  },
  {
    step: '03',
    title: 'Know where your pads are',
    paragraphs: [
      'Each order card shows the number, pack count, pickup or delivery, address, and latest status.',
    ],
  },
];

function InsideTheApp() {
  return (
    <Stack gap="clamp(56px, 6vw, 80px)">
      <Grid gutter={{ base: 28, md: 72 }} align="flex-start">
        <Grid.Col span={{ base: 12, md: 5 }}>
          <Stack gap="md">
            <Text
              size="sm"
              fw={700}
              tt="uppercase"
              style={{ letterSpacing: '0.12em', color: ACCENT }}
            >
              Inside the app
            </Text>
            <Title
              order={2}
              style={{
                fontFamily: 'var(--font-fraunces), serif',
                fontSize: 'clamp(1.8rem, 3.6vw, 2.8rem)',
                fontWeight: 700,
                letterSpacing: '-1px',
                color: INK,
              }}
            >
              The app is where the order lives.
            </Title>
          </Stack>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 7 }}>
          <Stack gap="md" maw={620}>
            <Text size="lg" style={{ lineHeight: 1.8, color: INK }}>
              Open the app, place your order, choose how to pay, and check back until the pads are
              ready or on the way.
            </Text>
            <Text size="md" style={{ lineHeight: 1.8, color: MUTED }}>
              You can review the quantity and the pickup or delivery address before you confirm.
            </Text>
          </Stack>
        </Grid.Col>
      </Grid>

      <Stack gap={0}>
        {appMoments.map((moment, index) => (
          <Box
            key={moment.step}
            py={{ base: 28, sm: 36 }}
            style={{
              borderTop: '1px solid rgba(12, 9, 11, 0.08)',
              borderBottom:
                index === appMoments.length - 1 ? '1px solid rgba(12, 9, 11, 0.08)' : undefined,
            }}
          >
            <Grid gutter={{ base: 16, md: 48 }} align="flex-start">
              <Grid.Col span={{ base: 12, md: 5 }}>
                <Group gap="md" align="baseline" wrap="nowrap">
                  <Text
                    size="sm"
                    fw={700}
                    style={{ letterSpacing: '0.14em', color: ACCENT, flexShrink: 0 }}
                  >
                    {moment.step}
                  </Text>
                  <Title
                    order={3}
                    style={{
                      fontFamily: 'var(--font-fraunces), serif',
                      fontSize: 'clamp(1.35rem, 2.2vw, 1.7rem)',
                      fontWeight: 700,
                      letterSpacing: '-0.5px',
                      color: INK,
                    }}
                  >
                    {moment.title}
                  </Title>
                </Group>
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 7 }}>
                <Stack gap="sm" maw={620}>
                  {moment.paragraphs.map((paragraph) => (
                    <Text key={paragraph} size="md" style={{ lineHeight: 1.8, color: MUTED }}>
                      {paragraph}
                    </Text>
                  ))}
                </Stack>
              </Grid.Col>
            </Grid>
          </Box>
        ))}
      </Stack>
    </Stack>
  );
}

const storeButtonStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  padding: '10px 14px',
  height: 50,
  minWidth: 144,
  borderRadius: 10,
  border: '1px solid rgba(12, 9, 11, 0.1)',
  backgroundColor: '#0C090B',
  cursor: 'pointer',
  textDecoration: 'none',
} as const;

function StoreButtonContent({ button }: { button: (typeof storeButtons)[number] }) {
  return (
    <>
      <Image src={button.icon} alt="" width={30} height={30} style={{ objectFit: 'contain' }} />
      <Stack gap={-20} style={{ lineHeight: 0, textAlign: 'left' }}>
        <Text size="8px" c="gray.5" fw={500} style={{ letterSpacing: '0.1px' }}>
          {button.label}
        </Text>
        <Text size="xs" c="white" fw={700} style={{ letterSpacing: '-0.1px' }}>
          {button.store}
        </Text>
      </Stack>
    </>
  );
}

function StoreButtons() {
  return (
    <Group gap="sm" wrap="wrap">
      {storeButtons.map((button) =>
        button.href ? (
          <Link
            key={button.store}
            href={button.href}
            target='_blank'
            aria-label={button.alt}
            style={storeButtonStyle}
          >
            <StoreButtonContent button={button} />
          </Link>
        ) : (
          <Box
            key={button.store}
            component="button"
            type="button"
            aria-label={button.alt}
            style={storeButtonStyle}
          >
            <StoreButtonContent button={button} />
          </Box>
        )
      )}
    </Group>
  );
}

function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const active = features[activeIndex];

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotionPreference = () => setReduceMotion(media.matches);

    syncMotionPreference();
    media.addEventListener('change', syncMotionPreference);
    return () => media.removeEventListener('change', syncMotionPreference);
  }, []);

  useEffect(() => {
    if (reduceMotion || paused) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % features.length);
    }, STEP_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [activeIndex, paused, reduceMotion]);

  const pauseProps = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: (event: React.FocusEvent<HTMLDivElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
        setPaused(false);
      }
    },
  };

  const stepList = (
    <Stack gap={0} role="group" aria-label="How Girlified works steps" maw={520}>
      {features.map((feature, index) => {
        const isActive = index === activeIndex;
        const connectorComplete = activeIndex > index;

        return (
          <Box key={feature.step}>
            <Box
              component="button"
              type="button"
              aria-pressed={isActive}
              aria-label={`Step ${feature.step}: ${feature.title}`}
              onClick={() => setActiveIndex(index)}
              style={{
                display: 'grid',
                gridTemplateColumns: '52px minmax(0, 1fr)',
                columnGap: 18,
                width: '100%',
                padding: isActive ? '18px 18px 18px 12px' : '14px 18px 14px 12px',
                border: 'none',
                borderRadius: 18,
                background: isActive ? 'rgba(255, 0, 127, 0.06)' : 'transparent',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'background 180ms ease',
              }}
              onFocus={(event) => {
                if (event.currentTarget.matches(':focus-visible')) {
                  event.currentTarget.style.outline = `2px solid ${ACCENT}`;
                  event.currentTarget.style.outlineOffset = '3px';
                }
              }}
              onBlur={(event) => {
                event.currentTarget.style.outline = 'none';
              }}
            >
              <Text
                component="span"
                fw={700}
                style={{
                  letterSpacing: '0.14em',
                  color: isActive ? ACCENT : MUTED,
                  fontSize: 14,
                  paddingTop: 4,
                }}
              >
                {feature.step}
              </Text>
              <Stack gap={8} style={{ minWidth: 0 }}>
                <Title
                  order={3}
                  style={{
                    fontFamily: 'var(--font-fraunces), serif',
                    fontSize: isActive ? 'clamp(1.35rem, 2.4vw, 1.7rem)' : '1.15rem',
                    fontWeight: 700,
                    letterSpacing: '-0.4px',
                    color: isActive ? INK : 'rgba(12, 9, 11, 0.62)',
                  }}
                >
                  {feature.title}
                </Title>
                {isActive ? (
                  <Text size="md" style={{ lineHeight: 1.7, color: MUTED }}>
                    {feature.description}
                  </Text>
                ) : null}
              </Stack>
            </Box>
            {index < features.length - 1 ? (
              <Box
                aria-hidden
                style={{
                  width: 2,
                  height: 22,
                  marginLeft: 37,
                  borderRadius: 999,
                  background: connectorComplete ? ACCENT : 'rgba(12, 9, 11, 0.16)',
                  transition: 'background 160ms ease',
                }}
              />
            ) : null}
          </Box>
        );
      })}
    </Stack>
  );

  const phone = (width: string, sizes: string) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55 }}
      style={{ display: 'flex', justifyContent: 'center' }}
    >
      <IPhoneMockup alt={active.alt} width={width}>
        {features.map((feature, index) => {
          const isActive = index === activeIndex;

          return (
            <Box
              key={feature.step}
              aria-hidden={!isActive}
              style={{
                position: 'absolute',
                inset: 0,
                opacity: isActive ? 1 : 0,
                transition: reduceMotion ? 'none' : 'opacity 220ms ease',
                zIndex: isActive ? 1 : 0,
                pointerEvents: 'none',
              }}
            >
              <Image
                src={feature.image}
                alt={isActive ? feature.alt : ''}
                fill
                priority={index === 0}
                sizes={sizes}
                quality={90}
                style={{ objectFit: 'cover' }}
              />
            </Box>
          );
        })}
      </IPhoneMockup>
    </motion.div>
  );

  return (
    <Stack gap="clamp(36px, 8vw, 100px)">
      <Stack gap="md" maw={620}>
        <Text size="sm" fw={700} tt="uppercase" style={{ letterSpacing: '0.12em', color: ACCENT }}>
          How it works
        </Text>
        <Title
          order={2}
          style={{
            fontFamily: 'var(--font-fraunces), serif',
            fontSize: 'clamp(1.7rem, 3.4vw, 2.6rem)',
            fontWeight: 700,
            letterSpacing: '-1px',
            color: INK,
          }}
        >
          From first open to pads in hand.
        </Title>
      </Stack>

      <Stack gap={36} pb={72} hiddenFrom="md" {...pauseProps} aria-live="polite">
        {phone('min(220px, 58vw)', '220px')}
        {stepList}
      </Stack>

      <Grid gutter={{ base: 40, md: 72 }} align="center" visibleFrom="md">
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Box {...pauseProps} aria-live="polite">
            {stepList}
          </Box>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 6 }}>
          {phone('min(300px, 70vw)', '(max-width: 768px) 70vw, 320px')}
        </Grid.Col>
      </Grid>
    </Stack>
  );
}

function FloatingPhone({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
      style={{ display: 'flex', justifyContent: 'center' }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 3.6,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay + 0.7,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

const AppsPage = () => {
  return (
    <Box style={{ minHeight: '100vh', backgroundColor: SURFACE, overflowX: 'hidden' }}>
      <Box
        pos="absolute"
        inset={0}
        style={{
          backgroundImage: `linear-gradient(${PINK_BORDER} 1px, transparent 1px),
            linear-gradient(90deg, ${PINK_BORDER} 1px, transparent 1px)`,
          backgroundSize: '56px 56px',
          pointerEvents: 'none',
          opacity: 0.45,
        }}
      />

      <Container
        size="xl"
        pt={{ base: 132, sm: 156 }}
        pb={{ base: 88, sm: 120 }}
        style={{ position: 'relative' }}
      >
        <Stack gap="clamp(120px, 12vw, 176px)">
          <Grid gutter={{ base: 40, md: 64 }} align="center">
            <Grid.Col span={{ base: 12, md: 6 }}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Stack gap="lg" maw={560}>
                  {/* <Badge
                    size="lg"
                    radius="xl"
                    style={{
                      background: 'rgba(255, 0, 127, 0.08)',
                      color: ACCENT,
                      border: '1px solid rgba(255, 0, 127, 0.15)',
                      fontWeight: 700,
                      letterSpacing: '1px',
                      alignSelf: 'flex-start',
                    }}
                  >
                    GIRLIFIED APPS
                  </Badge> */}
                  <Title
                    order={1}
                    style={{
                      fontFamily: 'var(--font-fraunces), serif',
                      fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                      fontWeight: 700,
                      letterSpacing: '-1.5px',
                      lineHeight: 1.08,
                      color: INK,
                    }}
                  >
                    Girlified, on your phone.
                  </Title>
                  <Text size="lg" style={{ lineHeight: 1.7, color: MUTED }}>
                    Order pads, track pickup and delivery, and pay later or on delivery from the
                    Girlified app for iPhone and Android.
                  </Text>
                  <Text
                    size="sm"
                    fw={600}
                    tt="uppercase"
                    style={{ letterSpacing: '0.1em', color: 'rgba(12, 9, 11, 0.5)' }}
                  >
                    iOS · Android
                  </Text>
                  <StoreButtons />
                </Stack>
              </motion.div>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 6 }}>
              <FloatingPhone>
                <Box hiddenFrom="md">
                  <IPhoneMockup
                    src="/images/apps/orders.jpg"
                    alt="Girlified app showing order tracking"
                    width="min(220px, 62vw)"
                    priority
                  />
                </Box>
                <Box visibleFrom="md">
                  <IPhoneMockup
                    src="/images/apps/orders.jpg"
                    alt="Girlified app showing order tracking"
                    width="min(280px, 72vw)"
                    priority
                  />
                </Box>
              </FloatingPhone>
            </Grid.Col>
          </Grid>

          <InsideTheApp />

          {/* <HowItWorks /> */}

          {/* <Grid gutter={{ base: 36, md: 64 }} align="center">
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Stack gap="sm" maw={480}>
                <Text
                  size="sm"
                  fw={700}
                  tt="uppercase"
                  style={{ letterSpacing: '0.12em', color: ACCENT }}
                >
                  Watch the app
                </Text>
                <Title
                  order={2}
                  style={{
                    fontFamily: 'var(--font-fraunces), serif',
                    fontSize: 'clamp(1.8rem, 3.4vw, 2.6rem)',
                    fontWeight: 700,
                    letterSpacing: '-1px',
                    color: INK,
                  }}
                >
                  See the full walkthrough.
                </Title>
                <Text size="md" style={{ lineHeight: 1.75, color: MUTED }}>
                  Watch how Girlified moves from onboarding to orders, Pay Later, pickup, and
                  delivery.
                </Text>
              </Stack>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 6 }}>
              <FloatingPhone>
                <IPhoneMockup
                  videoSrc="/images/apps/girlified-app-demo.mp4"
                  poster="/images/apps/splash.jpg"
                  alt="Girlified app demo video"
                  width="min(260px, 70vw)"
                />
              </FloatingPhone>
            </Grid.Col>
          </Grid> */}

          {/* <Box
            style={{
              borderRadius: 28,
              padding: 'clamp(28px, 5vw, 48px)',
              background: 'linear-gradient(135deg, #0C090B 10%, #3a1024 58%, #FF007F 140%)',
              color: 'white',
            }}
          >
            <Stack gap="md" maw={560}>
              <Title
                order={2}
                style={{
                  fontFamily: 'var(--font-fraunces), serif',
                  fontSize: 'clamp(1.8rem, 3.4vw, 2.5rem)',
                  fontWeight: 700,
                  letterSpacing: '-1px',
                  color: 'white',
                }}
              >
                Get the Girlified app.
              </Title>
              <Text size="md" style={{ lineHeight: 1.7, color: 'rgba(255,255,255,0.78)' }}>
                Available for iPhone and Android.
              </Text>
              <StoreButtons />
            </Stack>
          </Box> */}
        </Stack>
      </Container>
    </Box>
  );
};

export default AppsPage;
