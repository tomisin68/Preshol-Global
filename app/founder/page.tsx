import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Founder from '@/components/Founder';
import Footer from '@/components/Footer';
import ScrollRevealInit from '@/components/ScrollRevealInit';

const TITLE = 'About the Founder | David Ademide Adebanjo — Preshol Global';
const DESCRIPTION =
  'David Ademide Adebanjo is the Founder and Executive Director of Preshol Global — a Nigerian public health advocate, mental health educator, UN SDGs Ambassador, youth development leader, and social entrepreneur.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'David Ademide Adebanjo',
    'David Adebanjo',
    'Preshol Global founder',
    'Executive Director Preshol Global',
    'UN SDG Ambassador Nigeria',
    'Youth Creative Consortium',
    'mental health advocate Nigeria',
    'social entrepreneur Africa',
  ],
  alternates: { canonical: '/founder' },
  openGraph: {
    type: 'profile',
    url: 'https://www.presholGlobal.org/founder',
    title: TITLE,
    description: DESCRIPTION,
    siteName: 'Preshol Global',
    images: [
      {
        url: '/preshol-founder.jpeg',
        width: 828,
        height: 938,
        alt: 'David Ademide Adebanjo, Founder and Executive Director of Preshol Global',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/preshol-founder.jpeg'],
  },
};

export default function FounderPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Founder />
      </main>
      <Footer />
      <ScrollRevealInit />
    </>
  );
}
