import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Box, Button, Container, Group, Stack, Text, Title } from '@mantine/core';

export const metadata: Metadata = {
  title: 'Girlified - Page not found',
  description: 'The page you are looking for could not be found on Girlified.',
  robots: {
    index: false,
    follow: true,
  },
};

const ACCENT = '#FF007F';

const helpfulLinks = [
  { href: '/our-story', label: 'Our Story' },
  { href: '/blog', label: 'Blog' },
  { href: '/bnpl', label: 'Buy Now, Pay Later' },
  { href: '/smart-pad', label: 'Smart Pad' },
  { href: '/contact-us', label: 'Contact' },
];

export default function NotFound() {
  return (
    <Box
      component="section"
      data-not-found
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      <Box
        style={{
          position: 'absolute',
          inset: 0,
          // transform: 'scale(1.5)',
          transformOrigin: '86% 48%',
        }}
      >
        <Image
          src="/images/product/image_research_2.jpg"
          alt="Researcher inspecting banana plants used in Girlified product research"
          fill
          priority
          sizes="100vw"
          style={{
            objectFit: 'cover',
            objectPosition: '86% 48%',
          }}
        />
      </Box>
      <Box
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(12, 9, 11, 0.45) 0%, rgba(12, 9, 11, 0.55) 45%, rgba(12, 9, 11, 0.78) 100%)',
          pointerEvents: 'none',
        }}
      />

      <Container
        size="md"
        pt={{ base: 120, sm: 140 }}
        pb={{ base: 56, sm: 80 }}
        style={{ position: 'relative', zIndex: 2 }}
      >
        <Stack gap="xl" maw={640} mx="auto" ta="center" align="center">
          {/* <Text fw={800} size="sm" tt="uppercase" c={ACCENT} style={{ letterSpacing: '0.14em' }}>
            404
          </Text> */}

          <Title
            order={1}
            style={{
              fontFamily: 'var(--font-fraunces), serif',
              fontSize: 'clamp(2rem, 5vw, 3.25rem)',
              fontWeight: 700,
              letterSpacing: '-0.5px',
              lineHeight: 1.12,
              color: 'white',
            }}
          >
            This page isn&apos;t here
          </Title>

          <Text size="lg" c="rgba(255,255,255,0.82)" maw={480} style={{ lineHeight: 1.65 }}>
            The link may be outdated, or the page may have moved. Pick one of the
            destinations below.
          </Text>

          <Group justify="center" gap="sm" mt="sm">
            <Button
              component={Link}
              href="/"
              radius="xl"
              size="md"
              style={{
                backgroundColor: ACCENT,
                color: 'white',
                fontWeight: 700,
                paddingInline: 28,
              }}
            >
              Back to home
            </Button>
            <Button
              component={Link}
              href="/blog"
              radius="xl"
              size="md"
              variant="outline"
              style={{
                borderColor: 'rgba(255, 255, 255, 0.55)',
                color: 'white',
                fontWeight: 700,
                paddingInline: 28,
                backgroundColor: 'rgba(12, 9, 11, 0.2)',
              }}
            >
              Visit our blog
            </Button>
          </Group>

          {/* <Group justify="center" gap="md" mt="md">
            {helpfulLinks.map((link) => (
              <Text
                key={link.href}
                component={Link}
                href={link.href}
                size="sm"
                fw={600}
                style={{
                  color: '#FFB3D4',
                  textDecoration: 'none',
                }}
              >
                {link.label}
              </Text>
            ))}
          </Group> */}
        </Stack>
      </Container>
    </Box>
  );
}
