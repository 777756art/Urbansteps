import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/SiteChrome";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { isSupabaseConfigured } from "@/lib/supabase/isConfigured";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Urban Steps — Step Into Comfort & Style",
  description: "Premium footwear, minimal design. Leather, running, and everyday shoes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        {!isSupabaseConfigured && (
          <div className="bg-brand-blue/10 px-4 py-2 text-center text-sm text-brand-blue-dark">
            Demo mode: showing sample products. Connect a Supabase project in{" "}
            <code>.env.local</code> to enable sign up, cart, and checkout.
          </div>
        )}
        <SiteChrome header={<Header />} footer={<Footer />}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
