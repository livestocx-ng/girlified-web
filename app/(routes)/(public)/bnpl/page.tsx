'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  IconBrandWhatsapp,
  IconDeviceMobile,
  IconPackage,
  IconReceipt,
  IconUserCheck,
} from '@tabler/icons-react';
import { motion } from 'framer-motion';
import {
  Anchor,
  Box,
  Container,
  Grid,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import LocationSearch from '@/core/components/home/location_search';
import LocationsMapSection from '@/core/components/home/locations_map_section';

const ACCENT = '#FF007F';
const ACCENT_SOFT = 'rgba(255, 0, 127, 0.08)';
const ACCENT_BORDER = 'rgba(255, 0, 127, 0.16)';
const SLATE = '#0C090B';
const SURFACE = '#FBF6EE';
const INK = '#0C090B';
const MUTED = 'rgba(12, 9, 11, 0.68)';
const WHATSAPP_GREEN = '#25D366';

const WHATSAPP_BNPL_URL =
  'https://api.whatsapp.com/send?phone=+2347026666764&text=' +
  encodeURIComponent(
    "Hi Girlified, I'd like to get started with Buy Now, Pay Later for sanitary pads."
  );

const howItWorks = [
  {
    step: '01',
    title: 'Register',
    description:
      'Sign up through USSD, SMS, or WhatsApp using your National Identification Number (NIN).',
    icon: IconUserCheck,
  },
  {
    step: '02',
    title: 'Receive',
    description:
      'Get pads immediately from a community retail partner near you, no smartphone required.',
    icon: IconPackage,
  },
  {
    step: '03',
    title: 'Repay',
    description:
      'Pay later in small installments while our credit engine tracks eligibility and repayment.',
    icon: IconReceipt,
  },
];

const tosItems = [
  {
    title: 'Eligibility',
    body: "Access is available to qualifying users verified with Nigeria's National Identification Number (NIN), subject to Girlified's credit eligibility rules.",
  },
  {
    title: 'Access channels',
    body: 'You may register and request products through USSD, SMS, or WhatsApp so the service remains available with or without internet access.',
  },
  {
    title: 'Orders & fulfillment',
    body: 'Orders are fulfilled by community retail partners in your area. Products are released after eligibility confirmation through our platform.',
  },
  {
    title: 'Repayment',
    body: 'By receiving products under Buy Now, Pay Later, you agree to repay in the agreed installments. Late or missed repayments may affect future eligibility.',
  },
  {
    title: 'Credit assessment',
    body: 'We use a data-driven credit profiling system to automate eligibility assessment and repayment tracking, helping manage risk while expanding access.',
  },
];

const BodyText = ({ children }: { children: React.ReactNode }) => (
  <Text size="md" style={{ lineHeight: 1.8, color: MUTED }}>
    {children}
  </Text>
);

const BnplPage = () => {
  return (
    <Box style={{ minHeight: '100vh', backgroundColor: SURFACE, overflowX: 'hidden' }}>
      {/* Hero — 100vh */}
      <Box
        component="section"
        style={{
          position: 'relative',
          height: '100vh',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'flex-start',
          overflow: 'visible',
          zIndex: 2,
        }}
      >
        <Box style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
          <motion.div
            aria-hidden
            animate={{ scale: [1.04, 1.1, 1.04] }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              position: 'absolute',
              // Oversized so zoom animates inside a larger bitmap (less soft upscale)
              inset: '-8%',
              willChange: 'transform',
            }}
          >
            <Image
              quality={90}
              src="/images/bnpl/bnpl-hero2.jpg"
              alt="Young woman in a community store dialing a USSD code on a feature phone"
              fill
              priority
              // Tall mobile cover needs height-driven pixels; 100vw alone under-fetches
              sizes="(max-width: 768px) 2560px, (max-width: 1200px) 100vw, 1920px"
              style={{ objectFit: 'cover', objectPosition: 'center 25%' }}
            />
          </motion.div>
          <Box
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(12, 9, 11, 0.1) 0%, rgba(12, 9, 11, 0.5) 45%, rgba(12, 9, 11, 0.75) 100%)',
              pointerEvents: 'none',
            }}
          />
        </Box>

        <Container
          size="xl"
          pb={{ base: 140, sm: 120 }}
          style={{ position: 'relative', width: '100%', zIndex: 3 }}
        >
          <Grid gutter={{ base: 28, md: 40 }} align="flex-end">
            <Grid.Col span={{ base: 12, md: 7 }}>
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
              >
                <Stack gap="md" maw={720} ta="left">
                <Box visibleFrom="md">
                    <motion.div
                      initial={{ opacity: 0, y: 28, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
                    >
                      <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{
                          duration: 3.6,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: 0.9,
                        }}
                      >
                        <Box
                          style={{
                            position: 'relative',
                            width: 'clamp(90px, 18vw, 130px)',
                            aspectRatio: '1024 / 1536',
                            filter: 'drop-shadow(0 18px 28px rgba(0, 0, 0, 0.4))',
                            transform: 'rotate(1deg)',
                            transformOrigin: 'center bottom',
                          }}
                        >
                          <Image
                            src="/images/bnpl/bnpl-phone-mockup1.png"
                            alt="Feature phone showing Girlified USSD code *347*488#"
                            fill
                            priority
                            sizes="130px"
                            style={{ objectFit: 'contain' }}
                          />
                        </Box>
                      </motion.div>
                    </motion.div>
                  </Box>

                  <Title
                    order={1}
                    style={{
                      fontFamily: 'var(--font-fraunces), serif',
                      fontSize: 'clamp(2rem, 5vw, 3.25rem)',
                      fontWeight: 700,
                      letterSpacing: '-0.5px',
                      lineHeight: 1.1,
                      color: 'white',
                    }}
                  >
                    Buy Now, Pay Later
                  </Title>

                  <Text size="lg" c="rgba(255,255,255,0.82)" maw={580} style={{ lineHeight: 1.55 }}>
                    Affordable access to essential menstrual products through Buy-Now-Pay-Later,
                    powered by AI and a last-mile community distribution network.
                  </Text>

                  <Text
                    size="sm"
                    fw={600}
                    tt="uppercase"
                    style={{ letterSpacing: '0.1em', color: 'rgba(255,255,255,0.65)' }}
                  >
                    USSD · SMS · WhatsApp
                  </Text>

                  <Box
                    component="a"
                    href={WHATSAPP_BNPL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with Girlified on WhatsApp about Buy Now, Pay Later"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 10,
                      alignSelf: 'flex-start',
                      marginTop: 8,
                      padding: '14px 28px',
                      backgroundColor: WHATSAPP_GREEN,
                      borderRadius: 100,
                      color: 'white',
                      fontWeight: 700,
                      fontSize: 15,
                      letterSpacing: '-0.2px',
                      textDecoration: 'none',
                      boxShadow: '0 4px 20px rgba(37, 211, 102, 0.45)',
                      transition: 'transform 0.2s, box-shadow 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 6px 28px rgba(37, 211, 102, 0.55)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(37, 211, 102, 0.45)';
                    }}
                  >
                    <IconBrandWhatsapp size={22} stroke={1.6} />
                    Chat on WhatsApp
                  </Box>
                </Stack>
              </motion.div>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 5 }}>
              <motion.div
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.12 }}
              >
                <Stack gap="lg" align="center">
                  

                  <Box style={{ width: '100%' }}>
                    <LocationSearch />
                  </Box>
                </Stack>
              </motion.div>
            </Grid.Col>
          </Grid>
        </Container>
      </Box>

      <LocationsMapSection />

      {/* BNPL feature */}
      <Box component="section" style={{ backgroundColor: SURFACE }}>
        <Container size="lg" py={{ base: 56, sm: 80 }}>
          <Stack gap={48}>
            <Grid gutter={{ base: 32, md: 48 }} align="flex-start">
              <Grid.Col span={{ base: 12, md: 5 }}>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45 }}
                >
                  <Stack gap="sm">
                    <Group gap="xs">
                      {/* <IconDeviceMobile size={18} color={ACCENT} /> */}
                      <Text
                        fw={700}
                        size="sm"
                        c={ACCENT}
                        tt="uppercase"
                        style={{ letterSpacing: '0.1em' }}
                      >
                        The feature
                      </Text>
                    </Group>
                    <Title
                      order={2}
                      style={{
                        fontFamily: 'var(--font-fraunces), serif',
                        fontSize: 'clamp(1.55rem, 3vw, 2.15rem)',
                        fontWeight: 700,
                        letterSpacing: '-0.4px',
                        lineHeight: 1.2,
                        color: INK,
                      }}
                    >
                      Sanitary Pads when you need them, even when money is tight
                    </Title>
                  </Stack>
                </motion.div>
              </Grid.Col>

              <Grid.Col span={{ base: 12, md: 7 }}>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                >
                  <Stack gap="lg">
                    <BodyText>
                      Periods do not wait for payday. Girlified Buy Now, Pay Later helps women and
                      girls in Nigeria get sanitary pads when they need them, then repay in small,
                      manageable installments.
                    </BodyText>
                    <BodyText>
                      Sign up on USSD, SMS, or WhatsApp with your National Identification Number
                      (NIN), no smartphone or internet required. A nearby community retailer
                      fulfills your order, while our credit system checks eligibility and tracks
                      repayment in the background.
                    </BodyText>
                    <BodyText>
                      The model supports local shops instead of cutting them out. To date, it has
                      impacted over 70,000 women and girls, with over 2 million sanitary pads sold.
                    </BodyText>
                  </Stack>
                </motion.div>
              </Grid.Col>
            </Grid>

            {/* How it works */}
            <Box
              style={{
                backgroundColor: 'white',
                border: `1px solid ${ACCENT_BORDER}`,
                borderRadius: 16,
                padding: '28px 24px',
              }}
            >
              <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="xl">
                {howItWorks.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.step}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-30px' }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                    >
                      <Stack gap="sm">
                        <Group gap="sm">
                          <Box
                            style={{
                              width: 40,
                              height: 40,
                              borderRadius: 10,
                              backgroundColor: ACCENT_SOFT,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Icon size={20} color={ACCENT} />
                          </Box>
                          <Text
                            size="xs"
                            fw={800}
                            c={ACCENT}
                            style={{
                              fontFamily: 'var(--font-fraunces), serif',
                              fontSize: '1.25rem',
                              letterSpacing: '-0.5px',
                            }}
                          >
                            {item.step}
                          </Text>
                        </Group>
                        <Text fw={800} size="lg" c={INK}>
                          {item.title}
                        </Text>
                        <Text size="sm" c={MUTED} style={{ lineHeight: 1.65 }}>
                          {item.description}
                        </Text>
                      </Stack>
                    </motion.div>
                  );
                })}
              </SimpleGrid>
            </Box>
          </Stack>
        </Container>
      </Box>

      {/* Terms of Service */}
      <Box component="section" style={{ borderTop: `1px solid ${ACCENT_BORDER}` }}>
        <Container size="md" py={{ base: 56, sm: 80 }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
          >
            <Stack gap={36}>
              <Stack gap="sm">
                <Title
                  order={2}
                  style={{
                    fontFamily: 'var(--font-fraunces), serif',
                    fontSize: 'clamp(1.55rem, 3vw, 2.1rem)',
                    fontWeight: 700,
                    letterSpacing: '-0.4px',
                    lineHeight: 1.2,
                    color: INK,
                  }}
                >
                  Terms of Service
                </Title>
                <BodyText>
                  A brief summary of how Girlified Buy Now, Pay Later works. This is not a
                  substitute for our full legal terms.
                </BodyText>
              </Stack>

              <Stack gap={0}>
                {tosItems.map((item, i) => (
                  <Box
                    key={item.title}
                    py="lg"
                    style={{
                      borderTop: `1px solid ${ACCENT_BORDER}`,
                      borderBottom:
                        i === tosItems.length - 1 ? `1px solid ${ACCENT_BORDER}` : undefined,
                    }}
                  >
                    <Stack gap={6}>
                      <Text fw={800} size="md" c={INK}>
                        {item.title}
                      </Text>
                      <Text size="sm" c={MUTED} style={{ lineHeight: 1.7 }}>
                        {item.body}
                      </Text>
                    </Stack>
                  </Box>
                ))}
              </Stack>

              <Box
                p="lg"
                style={{
                  backgroundColor: SLATE,
                  borderRadius: 14,
                  color: 'white',
                }}
              >
                <Text size="sm" style={{ lineHeight: 1.7, color: 'rgba(255,255,255,0.8)' }}>
                  This page summarizes BNPL-specific terms. Use of Girlified services is also
                  governed by our full{' '}
                  <Anchor
                    component={Link}
                    href="/terms-of-service"
                    underline="always"
                    style={{ color: '#FFB3D4', fontWeight: 600 }}
                  >
                    Terms of Service
                  </Anchor>{' '}
                  and{' '}
                  <Anchor
                    component={Link}
                    href="/privacy-policy"
                    underline="always"
                    style={{ color: '#FFB3D4', fontWeight: 600 }}
                  >
                    Privacy Policy
                  </Anchor>
                  .
                </Text>
              </Box>
            </Stack>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default BnplPage;
