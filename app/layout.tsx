
import './global.css';
import React from 'react';
import Script from 'next/script';
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/dropzone/styles.css';
import '@mantine/carousel/styles.css';
import { theme } from '@/core/themes';
import '@mantine/nprogress/styles.css';
import '@mantine/notifications/styles.css';
import { Analytics } from "@vercel/analytics/next";
import { Fraunces, Figtree } from 'next/font/google';
import { ClientLayout } from '@/core/components/layout/clientLayout';
import { ColorSchemeScript, mantineHtmlProps, MantineProvider } from '@mantine/core';


const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-fraunces',
});

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-figtree',
});

export const metadata = {
  title: "Girlified – Women's Health and Sustainability",
  description:
    "Girlified is dedicated to women's health and sustainability, developing plant-based solutions.",
};

export default function RootLayout({ children }: { children: any }) {
  return (
    <html lang="en" {...mantineHtmlProps} className={`${fraunces.variable} ${figtree.variable}`}>
      <head>
        <ColorSchemeScript />
        <Script id="gm-auth-failure" strategy="beforeInteractive">
          {`window.gm_authFailure=function(){};`}
        </Script>
        <link rel="shortcut icon" href="/favicon.ico" />
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, user-scalable=no"
        />
      </head>
      <body>
        <MantineProvider theme={theme}>
          <ClientLayout>{children}</ClientLayout>
        </MantineProvider>
        <Analytics />
      </body>
    </html>
  );
}
