import "./globals.css";

// Commented out due to network restrictions in build environment
// import { Noto_Sans } from "next/font/google";
// const notoSans = Noto_Sans({
//   subsets: ["latin"],
//   weight: ["400", "700"],
// });

export const metadata = {
  title: "Louis Deng - Student & Indie Developer",
  description: "Student and indie developer passionate about technology, literature, music, and traveling. Experienced in iOS, macOS, Android development, and AI.",
  keywords: ["Louis Deng", "Developer", "Computer Science", "AI", "iOS Development", "Software Engineer", "Student"],
  authors: [{ name: "Louis Deng" }],
  creator: "Louis Deng",
  metadataBase: new URL('https://aeilot.top/'),
  alternates: {
    canonical: 'https://aeilot.top/',
  },

  // Open Graph
  openGraph: {
    title: "Louis Deng - Student & Indie Developer",
    description: "Student and indie developer passionate about technology, literature, music, and traveling.",
    url: 'https://aeilot.top/',
    siteName: "Louis Deng",
    images: [
      {
        url: '/avatar.png',
        width: 400,
        height: 400,
        alt: 'Louis Deng',
      }
    ],
    locale: 'en_US',
    type: 'website',
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: "Louis Deng - Student & Indie Developer",
    description: "Student and indie developer passionate about technology, literature, music, and traveling.",
    creator: '@aeilotd',
    images: ['/avatar.png'],
  },

  // Additional meta tags
  viewport: {
    width: 'device-width',
    initialScale: 1,
  },
  themeColor: '#000000',

  // Icons
  icons: {
    icon: '/favicon.ico',
    apple: '/avatar.png',
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Louis Deng",
  url: "https://aeilot.top/",
  description: "A Computer Science student and an indie developer.",
  sameAs: [
    "https://github.com/aeilot",
    "https://x.com/aeilot",
    "https://www.instagram.com/aeilotd/",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://cdn.jsdelivr.net/npm/remixicon@4.9.1/fonts/remixicon.css"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>

      <body>
        {children}
      </body>
    </html>
  );
}
