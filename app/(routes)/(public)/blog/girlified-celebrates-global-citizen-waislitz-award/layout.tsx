import type { Metadata } from 'next';

const title =
  'Girlified Celebrates Global Citizen Waislitz Award with Menstrual Health Outreach in Vom, Plateau State';
const description =
  'In celebration of the Global Citizen Waislitz Award, Girlified partnered with Naza Agape Foundation to deliver menstrual health education and sanitary pad distribution to 247 young women and girls in Vom, Plateau State, Nigeria.';
const url = 'https://girlified.co/blog/girlified-celebrates-global-citizen-waislitz-award';
const heroImage = 'https://girlified.co/images/blog/girlified-x-global-citizen/hero.jpg';

const ogImages = [
  {
    url: heroImage,
    secureUrl: heroImage,
    width: 1200,
    height: 630,
    alt: 'Girlified Global Citizen Waislitz Award menstrual health outreach in Vom, Plateau State',
  },
];

export const metadata: Metadata = {
  title: `Girlified - ${title}`,
  description,
  keywords: [
    'Girlified',
    'Global Citizen',
    'Waislitz Foundation',
    'Waislitz Award',
    'Menstrual Health',
    'Period Poverty',
    'Vom',
    'Plateau State',
    'Nigeria',
    'Naza Agape Foundation',
    'Sanitary Pads',
    'Women Health Education',
    'Oghenekevwe William Emadago',
  ],
  openGraph: {
    title,
    description,
    url,
    siteName: 'Girlified',
    type: 'article',
    publishedTime: '2026-12-03',
    images: ogImages,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@girlified',
    creator: '@girlified',
    title,
    description,
    images: ogImages,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
