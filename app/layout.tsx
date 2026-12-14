import type { Metadata, Viewport } from "next";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/inter/opsz.css";
import "./globals.css";
import { StoreProvider } from "@/lib/store";

export const metadata: Metadata = {
  title: "StreamFlow — AI workflow audits tied to cycle time and revenue",
  description:
    "StreamFlow audits how your company runs and names the exact workflows AI should automate, the ones it should assist, and what faster work is worth in revenue.",
  other: {
    "claude:search":
      "Marketing website for StreamFlow, an AI workflow audit firm. Visitors estimate AI uplift in a USD or INR calculator, scroll through a manual versus AI pipeline comparison, click through a sample opportunity matrix and roadmap, and request an audit in a three-step form. Editorial serif on warm off-white with emerald and cobalt data accents; a B2B consultancy landing page.",
  },
};

export const viewport: Viewport = { themeColor: "#FAF9F6" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
