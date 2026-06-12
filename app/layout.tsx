import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://maintenancecaloriecalculator.vercel.app"),
  title: "CalorieCalc – Maintenance Calorie Calculator",
  description:
    "Use our maintenance calorie calculator to estimate your daily calorie needs with the Mifflin–St Jeor formula and learn how to use your results.",
  keywords: [
    "maintenance calorie calculator",
    "calorie calculator",
    "tdee calculator",
    "weight maintenance",
    "healthy nutrition",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "CalorieCalc – Maintenance Calorie Calculator",
    description:
      "Calculate your maintenance calories and discover practical nutrition guidance for losing, maintaining, or gaining weight.",
    url: "/",
    siteName: "CalorieCalc",
    type: "website",
    images: [
      {
        url: "/main.png",
        width: 1200,
        height: 630,
        alt: "CalorieCalc maintenance calorie calculator preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CalorieCalc – Maintenance Calorie Calculator",
    description:
      "Estimate your maintenance calories and get smart nutrition guidance with one simple calculator.",
    images: ["/main.png"],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="fsuB0os2zhe1ez8vT85opTjmU4nqLdUZA4BLA1qBeTI" />
      </head>
      <body>{children}</body>
    </html>
  );
}
