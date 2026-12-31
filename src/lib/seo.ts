import { Metadata } from 'next';

export const siteConfig = {
  name: 'Soham Nilesh Ghatol',
  title: 'Soham Ghatol | AI & Data Science Engineer & Full-Stack Developer',
  description:
    'Portfolio of Soham Nilesh Ghatol — AI & Data Science engineering student based in Pune, India with industry experience in Python, FastAPI, Flask, React, ERP development, and AI/ML integration.',
  url: 'https://sohamghatol.dev',
  ogImage: 'https://sohamghatol.dev/og-image.png',
  location: 'Pune, Maharashtra, India',
  email: 'sohamns206@gmail.com',
  phone: '+91 8530064873',
  social: {
    github: 'https://github.com/SohamGhatol',
    linkedin: 'https://www.linkedin.com/in/soham-ghatol-8579b936a',
  },
  skills: [
    'AI & Data Science',
    'Python',
    'C++',
    'FastAPI',
    'Flask',
    'Django',
    'LangChain',
    'React',
    'REST APIs',
    'SQLAlchemy',
    'PostgreSQL',
    'MySQL',
    'TensorFlow',
    'PyTorch',
    'OpenCV',
    'Docker',
  ],
};

export function constructMetadata({
  title = siteConfig.title,
  description = siteConfig.description,
  image = siteConfig.ogImage,
  noIndex = false,
}: {
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
} = {}): Metadata {
  return {
    title,
    description,
    keywords: [
      'Soham Ghatol',
      'Soham Nilesh Ghatol',
      'AI & Data Science Engineer',
      'Python Developer',
      'FastAPI Developer',
      'Flask & Django Developer',
      'LangChain Developer',
      'Full Stack Developer Pune',
      'ERP Developer',
      'MMCOE Pune',
      'NEURA Technical Head',
      'React Developer',
      'Machine Learning Portfolio',
    ],
    authors: [
      {
        name: 'Soham Nilesh Ghatol',
        url: 'https://github.com/SohamGhatol',
      },
    ],
    creator: 'Soham Nilesh Ghatol',
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: siteConfig.url,
      title,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
      creator: '@sohamghatol',
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
      },
    },
    icons: {
      icon: '/favicon.svg',
      shortcut: '/favicon.svg',
      apple: '/favicon.svg',
    },
    manifest: '/manifest.json',
  };
}

export function generatePersonJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Soham Nilesh Ghatol',
    givenName: 'Soham',
    familyName: 'Ghatol',
    jobTitle: 'AI & Data Science Engineer & Full-Stack Developer',
    url: siteConfig.url,
    sameAs: [siteConfig.social.github, siteConfig.social.linkedin],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      addressCountry: 'India',
    },
    email: siteConfig.email,
    telephone: siteConfig.phone,
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: "Marathwada Mitra Mandal's College of Engineering, Pune",
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Government Polytechnic, Arvi',
      },
    ],
    knowsAbout: siteConfig.skills,
  };
}
