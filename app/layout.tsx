import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Oswald, Manrope, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import Intro from "@/components/Intro";
import DesktopNav from "@/components/DesktopNav";
import MobileTabBar from "@/components/MobileTabBar";
import PlayerDock from "@/components/PlayerDock";
import { PlayerProvider } from "@/components/PlayerContext";
import { PageTransition } from "@/components/MotionPrimitives";
import StudioBackdrop from "@/components/StudioBackdrop";
import BroadcastLoader from "@/components/BroadcastLoader";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "G5POT LIVE — The Broadcast",
  description: "Unfiltered conversations. Real culture. Unscripted energy. Shows, events, exclusive content, merch, and live radio.",
  openGraph: { title: "G5POT LIVE — The Broadcast", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <MotionConfig reducedMotion="user">
          <PlayerProvider>
            <StudioBackdrop />
            <BroadcastLoader />
            <Intro />
            <DesktopNav />
            <main>
              <PageTransition>{children}</PageTransition>
            </main>
            <footer className="site-footer">
              <div>
                <p style={{ color: "var(--off)", fontWeight: 600 }}>G5POT LIVE</p>
                <p style={{ marginTop: "0.2rem" }}>[PLACEHOLDER footer details — configure in Admin]</p>
              </div>
              <div className="footer-links">
                <Link href="/episodes">Episodes</Link>
                <Link href="/events">Events</Link>
                <Link href="/live">Live</Link>
                <Link href="/shop">Shop</Link>
                <Link href="/about">Bookings</Link>
                <a href="https://youtube.com/@hhthepriest" target="_blank" rel="noreferrer">
                  YouTube @hhthepriest
                </a>
              </div>
            </footer>
            <PlayerDock />
            <MobileTabBar />
          </PlayerProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
