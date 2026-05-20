import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/animation/SmoothScrollProvider";
import { PageTransition } from "@/components/animation/PageTransition";
import { AudioPlayer } from "@/components/music/AudioPlayer";
import { SoundCloudBridge } from "@/components/music/SoundCloudBridge";
import { buildMetadata, SITE_CONFIG } from "@/lib/seo";
import { musicGroupSchema, webSiteSchema } from "@/lib/schema";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF4F2" },
    { media: "(prefers-color-scheme: dark)", color: "#111214" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = buildMetadata({
  title: "Pop-Rock Indonesia",
  description: SITE_CONFIG.description,
  path: "/",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${inter.variable} ${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(musicGroupSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema()) }}
        />
      </head>
      <body className="font-sans bg-paper text-ink antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                var attr = "fdprocessedid";
                function clean(root) {
                  if (!root || root.nodeType !== 1) return;
                  if (root.hasAttribute && root.hasAttribute(attr)) root.removeAttribute(attr);
                  if (!root.querySelectorAll) return;
                  root.querySelectorAll("[" + attr + "]").forEach(function (node) {
                    node.removeAttribute(attr);
                  });
                }
                clean(document.documentElement);
                var observer = new MutationObserver(function (records) {
                  records.forEach(function (record) {
                    if (record.type === "attributes" && record.attributeName === attr) {
                      record.target.removeAttribute(attr);
                      return;
                    }
                    record.addedNodes.forEach(clean);
                  });
                });
                observer.observe(document.documentElement, {
                  attributes: true,
                  attributeFilter: [attr],
                  childList: true,
                  subtree: true
                });
                window.addEventListener("load", function () {
                  clean(document.documentElement);
                  setTimeout(function () {
                    clean(document.documentElement);
                    observer.disconnect();
                  }, 3000);
                });
              })();
            `,
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-brand focus:text-white focus:px-4 focus:py-2 focus:rounded"
        >
          Lewati ke konten utama
        </a>
        <SmoothScrollProvider>
          <Navbar />
          <main id="main">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <AudioPlayer />
          <SoundCloudBridge />
        </SmoothScrollProvider>
        <Analytics />
      </body>
    </html>
  );
}
