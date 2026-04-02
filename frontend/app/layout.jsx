import './globals.css';
import '../styles/Navbar.css';
import '../styles/Footer.css';
import '../styles/Home.css';
import '../styles/About.css';
import '../styles/Services.css';
import '../styles/Testimonials.css';
import '../styles/Contact.css';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Providers from '../components/Providers';
import ThemeProvider from '../components/ThemeProvider';

export const metadata = {
  metadataBase: new URL('https://zenova.academy'),
  title: {
    default: 'Zenova — Learn Deeper. Perform Better. Grow with Confidence.',
    template: '%s | Zenova',
  },
  description:
    'Zenova offers personalised, one-on-one Maths & Science tutoring for Classes 1–10. NAPLAN certified tutor Nisha Khurana serves students in India and Australia.',
  keywords: [
    'maths tutor', 'science tutor', 'online tutoring India', 'NAPLAN tutor Australia',
    'CBSE tutoring', 'ICSE tutoring', 'personalized tutoring', 'Classes 1-10',
    'Nisha Khurana', 'Zenova',
  ],
  openGraph: {
    type: 'website',
    siteName: 'Zenova',
    locale: 'en_AU',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Zenova',
  url: 'https://zenova.academy',
  logo: 'https://zenova.academy/favicon.svg',
  description: 'Personalised Maths & Science tutoring for Classes 1–10 by NAPLAN certified tutor Nisha Khurana. Serving students in India and Australia.',
  email: 'hello@zenova.academy',
  founder: {
    '@type': 'Person',
    name: 'Nisha Khurana',
    jobTitle: 'Founder & Lead Tutor',
    knowsAbout: ['Mathematics', 'Science', 'NAPLAN', 'CBSE', 'ICSE'],
  },
  areaServed: ['India', 'Australia'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Tutoring Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'One-on-One Maths Tutoring' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'One-on-One Science Tutoring' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'NAPLAN Preparation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Exam Preparation' } },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Anti-flash: apply saved theme before React hydrates to prevent white flicker */}
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const s = localStorage.getItem('zenova-theme');
            const t = s ? JSON.parse(s).state?.theme : null;
            if (t) document.documentElement.setAttribute('data-theme', t);
          } catch(e) {}
        `}} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Providers>
          <ThemeProvider>
            <Navbar />
            {children}
            <Footer />
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
