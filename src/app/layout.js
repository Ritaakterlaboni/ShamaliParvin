import { Manrope, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingBrandLink from "@/components/FloatingBrandLink";
import BrandLogo from "@/components/BrandLogo";
import { SITE_META } from "@/data/portfolio";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope-local",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair-display",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://shamaliparvin.com"),
  title: {
    default: `${SITE_META.name} — ${SITE_META.role}`,
    template: `%s | ${SITE_META.name}`,
  },
  description: SITE_META.tagline,
  icons: {
    icon: "/images/logo/logo.png",
    apple: "/images/logo/logo.png",
  },
  keywords: [
    "Shamali Parvin",
    "Digital Marketing Expert",
    "AI-Powered SEO",
    "Google Ads Specialist",
    "Social Media Marketing",
    "Shopify Store Development",
    "Web Analytics",
    "Server-Side Tracking",
    "Meta Conversion API",
  ],
  authors: [{ name: SITE_META.name }],
  creator: SITE_META.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shamaliparvin.com",
    siteName: `${SITE_META.name} — Digital Marketing`,
    title: `${SITE_META.name} — ${SITE_META.role}`,
    description: SITE_META.tagline,
    images: [
      {
        url: "/images/hero/hero-1.png",
        width: 1600,
        height: 1000,
        alt: `${SITE_META.name} Digital Marketing Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_META.name} — ${SITE_META.role}`,
    description: SITE_META.tagline,
    images: ["/images/hero/hero-1.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var key = 'shamali-parvin-theme';
    var saved = localStorage.getItem(key);
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = saved === 'dark' || saved === 'light' ? saved : (prefersDark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${manrope.variable} ${playfairDisplay.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased selection:bg-[#C85A32] selection:text-white">
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingBrandLink>
            <BrandLogo size={36} />
          </FloatingBrandLink>
        </ThemeProvider>
      </body>
    </html>
  );
}
