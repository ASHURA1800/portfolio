import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import "./pokemon-theme.css";
import { ThemeProvider, themeInitScript } from "@/components/providers/ThemeProvider";
import { getProfile } from "@/lib/content";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

// Cache the rendered pages for a minute, like the other data-driven pages,
// so the DB lookup in generateMetadata does not run on every request.
export const revalidate = 60;

// The tab title follows the profile name from the database, so renaming the
// profile in the admin panel updates it. getProfile() never throws — on a DB
// failure it returns an empty profile and the fallback name is used.
export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    title: `${profile.name || "ASHURA1800"} · Portfolio`,
    description: "Software Engineer · Creator · Building products by day, making content by night.",
    icons: {
      icon: "/favicon.png",
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7ac07a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`} suppressHydrationWarning>
      <body className="antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}