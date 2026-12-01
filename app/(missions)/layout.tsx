import type { Metadata, Viewport } from "next";
import { INITIAL_LANG_SCRIPT } from "@/components/shared/languages";
import "./missions.css";

export const metadata: Metadata = {
  title: "Sierra Leone Missions Abroad",
  description:
    "Find the Sierra Leone embassy, high commission or permanent mission that serves you, on an interactive globe.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function MissionsLayout({ children }: { children: React.ReactNode }) {
  return (
    // The inline script sets lang/dir before hydration.
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INITIAL_LANG_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
