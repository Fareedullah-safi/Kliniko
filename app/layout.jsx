import { KlinikoLanguageProvider } from "@/app/Components/Admin/Kliniko/KlinikoLanguageProvider";
import WowAnimation from "@/app/Components/WowAnimation";
import "@/app/globals.css";
import { Mona_Sans, Noto_Sans_Arabic } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "sonner";

const monaSans = Mona_Sans({
  subsets: ["latin"],
  variable: "--font-mona",
  display: "swap",
});

const arabicFont = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const SITE_URL = "https://laberiashospital.com";

// ⭐ 1. MASTER SEO METADATA
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Laberias Hospital | Modern Healthcare, Surgery & 24/7 Emergency Care",
    template: "%s | Laberias Hospital",
  },
  description:
    "Laberias Hospital is a premier multi-specialty medical center providing 24/7 emergency care, advanced surgical procedures, modern diagnostic imaging, cardiology, maternity, and specialized patient healthcare.",
  applicationName: "Laberias Hospital",
  keywords: [
    "Laberias Hospital",
    "Best Hospital Near Me",
    "24/7 Emergency Hospital",
    "Specialist Doctors",
    "Surgery Center",
    "Cardiology Clinic",
    "Maternity and Child Care",
    "Pediatrics",
    "Orthopedic Surgery",
    "Modern Diagnostic Lab",
    "ICU Critical Care",
    "Medical Consultation",
    "Hospital Appointments Online",
  ],
  authors: [{ name: "Laberias Hospital Medical Board", url: SITE_URL }],
  creator: "Laberias Hospital",
  publisher: "Laberias Hospital",
  category: "Medical & Health",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      "en": `${SITE_URL}`,
      "ar": `${SITE_URL}/ar`,
    },
  },
  openGraph: {
    title: "Laberias Hospital | Excellence in Healthcare & Patient Care",
    description:
      "24/7 Emergency Care, World-Class Medical Specialists, Modern ICU & Surgical Theaters. Book appointments and access health services.",
    url: SITE_URL,
    siteName: "Laberias Hospital",
    locale: "en_US",
    alternateLocale: ["ar_SA"],
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Laberias Hospital - Modern Healthcare Center",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Laberias Hospital | Modern Medical Care & 24/7 Emergency",
    description:
      "Advanced surgical procedures, diagnostics, and 24/7 compassionate emergency healthcare.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.svg"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1D8B8A" },
    { media: "(prefers-color-scheme: dark)", color: "#0C1E21" },
  ],
  manifest: "/manifest.json",
};

// ⭐ 2. GOOGLE STRUCTURED DATA SCHEMA (JSON-LD)
const hospitalStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Hospital",
      "@id": `${SITE_URL}/#hospital`,
      name: "Laberias Hospital",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/favicon.svg`,
        width: "512",
        height: "512",
      },
      image: `${SITE_URL}/og-image.jpg`,
      description:
        "Premier multi-specialty hospital and healthcare institution offering 24/7 emergency response, modern surgical units, and world-class outpatient care.",
      telephone: "+1-800-555-0199", // Update with your actual hospital phone
      emergencyTelephone: "+1-800-555-0911", // Update with emergency line
      priceRange: "$$",
      isAcceptingNewPatients: true,
      hasMap: "https://maps.google.com",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      ],
      medicalSpecialty: [
        "Cardiovascular",
        "Emergency",
        "Neurology",
        "Oncology",
        "Pediatric",
        "Surgical",
        "Gynecologic",
        "Obstetric",
        "Orthopedic",
        "Pathology",
        "Radiology",
      ],
      availableService: [
        { "@type": "MedicalProcedure", name: "24/7 Trauma & Emergency Medicine" },
        { "@type": "MedicalProcedure", name: "Minimally Invasive Surgery" },
        { "@type": "MedicalProcedure", name: "Advanced Diagnostic Radiology (MRI/CT)" },
        { "@type": "MedicalProcedure", name: "Cardiology & Heart Care" },
        { "@type": "MedicalProcedure", name: "Maternity & Pediatric Intensive Care" },
      ],
      potentialAction: {
        "@type": "ReserveAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/#appointment`,
          inLanguage: ["en", "ar"],
          actionPlatform: [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform",
          ],
        },
        result: {
          "@type": "Reservation",
          name: "Medical Consultation / Doctor Appointment",
        },
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Laberias Hospital",
      publisher: { "@id": `${SITE_URL}/#hospital` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        
        {/* Inject Google Medical Rich Snippet Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(hospitalStructuredData),
          }}
        />
      </head>

      <body
        className={`${monaSans.variable} ${arabicFont.variable}`}
        suppressHydrationWarning
      >
        <NextTopLoader
          color="#1D8B8A"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 12px #1D8B8A, 0 0 6px #1D8B8A"
        />

        <WowAnimation />

        <KlinikoLanguageProvider>{children}</KlinikoLanguageProvider>

        <Toaster
          position="top-right"
          richColors
          duration={3000}
          pauseWhenPageIsHidden
          toastOptions={{
            style: {
              fontFamily: "var(--font-mona), sans-serif",
              cursor: "pointer",
            },
            classNames: {
              toast:
                "rounded-2xl border-2 border-[#1D8B8A]/50 bg-[var(--surface,#0C1E21)] text-[var(--foreground,#FFFFFF)] shadow-2xl shadow-[#1D8B8A]/20 backdrop-blur-md transition-all text-sm font-medium hover:border-[#1D8B8A] hover:bg-[#1D8B8A]/5 hover:scale-[1.02] active:scale-[0.98]",
              title: "font-semibold text-base text-[var(--foreground)]",
              description: "text-xs text-[var(--muted)] mt-0.5",
              actionButton:
                "bg-[#1D8B8A] hover:bg-[#167575] text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors shadow-sm",
              cancelButton:
                "bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--foreground)] text-xs font-medium px-3 py-1.5 rounded-xl transition-colors",
              success:
                "!border-[#1D8B8A]/60 !bg-[#1D8B8A]/15 !text-[#35B5B5] !shadow-[#1D8B8A]/30",
              error:
                "!border-red-500/60 !bg-red-500/15 !text-red-400 !shadow-red-500/30",
              warning:
                "!border-amber-500/60 !bg-amber-500/15 !text-amber-400 !shadow-amber-500/30",
              info: "!border-[#1D8B8A]/60 !bg-[#1D8B8A]/15 !text-[#35B5B5] !shadow-[#1D8B8A]/30",
            },
          }}
        />
      </body>
    </html>
  );
}