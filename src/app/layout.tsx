import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { Suspense } from "react";
import { MetaPixel } from "@/components/analytics/MetaPixel";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "NaturelLife | مكملات غذائية لدعم نمط حياة صحي",
  description: "مكملات غذائية بمكونات مختارة بعناية. اطلب الآن الدفع عند الاستلام.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="font-sans bg-gray-50/50 antialiased min-h-screen flex flex-col">
        <Suspense fallback={null}>
          <MetaPixel />
        </Suspense>
        <main className="flex-grow flex flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
