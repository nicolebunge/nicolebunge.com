import type { Metadata } from 'next';

import { Source_Sans_3 } from 'next/font/google';

import { Layout } from '@/components';

import './globals.css';

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-source-sans',
});
const metadata: Metadata = {
  description:
    'Schauspielerin & Theaterpädagogin. Schauspielerin am Berliner Kriminal Theater, sowie am Theater aus dem Koffer. Dozentin an der Reduta Schauspielschule Berlin.',
  openGraph: {
    description:
      'Schauspielerin & Theaterpädagogin. Schauspielerin am Berliner Kriminal Theater, sowie am Theater aus dem Koffer. Dozentin an der Reduta Schauspielschule Berlin.',
    title: 'Nicole Bunge',
    type: 'website',
  },
  title: 'Nicole Bunge',
  twitter: {
    card: 'summary',
    creator: '@BungeNicole',
    description:
      'Schauspielerin & Theaterpädagogin. Schauspielerin am Berliner Kriminal Theater, sowie am Theater aus dem Koffer. Dozentin an der Reduta Schauspielschule Berlin.',
    title: 'Nicole Bunge',
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

function RootLayout(props: Readonly<RootLayoutProps>) {
  const { children } = props;

  return (
    <html lang="de">
      <body className={sourceSans.variable}>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}

export { metadata };
export default RootLayout;
