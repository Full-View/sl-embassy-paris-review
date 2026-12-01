import type { Metadata, Viewport } from "next";
import { INITIAL_LANG_SCRIPT } from "@/components/shared/languages";
import "./embassy.css";

export const metadata: Metadata = {
  title: "Embassy of the Republic of Sierra Leone",
  description:
    "Embassies of the Republic of Sierra Leone: consular services, news, trade, investment and diaspora information.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function ParisLayout({ children }: { children: React.ReactNode }) {
  return (
    // The inline script sets lang/dir before hydration (shared with the homepage, so the choice carries over).
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INITIAL_LANG_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
