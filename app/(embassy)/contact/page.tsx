import type { Metadata } from "next";
import { ContactPage, type ContactConfig } from "@/components/embassy/ContactPage";
import { Footer } from "@/components/embassy/Footer";
import { DraftBar, Header } from "@/components/embassy/Header";
import { Motion } from "@/components/embassy/Motion";
import { ParisLangProvider } from "@/components/paris/i18n";
import { PARIS_NAV } from "@/components/paris/nav";

export const metadata: Metadata = {
  // Replaced in the browser with the title in the visitor's language.
  title: "Contact · Embassy of the Republic of Sierra Leone in France",
  description: "Address, telephone, email and opening hours of the Embassy of Sierra Leone in Paris.",
};

const config: ContactConfig = {
  embassy: "paris",
  base: "/",
  addressLines: ["7 ter rue Léonard de Vinci", "75116 Paris, France"],
  // From the French national address base (BAN), "7T Rue Léonard de Vinci 75116 Paris".
  coords: [48.87123, 2.286474],
  // Phone, Gmail address and hours were found online (PagesJaunes; French Foreign Ministry directory) and are
  // shown with a "to confirm" note until the Embassy confirms them.
  phone: { display: "+33 1 42 73 56 13", tel: "+33142735613" },
  phoneTbcKey: "contact.phoneTbc",
  emails: [
    { address: "head.chancery@fr.slembassy.gov.sl", tbcKey: "contact.emailTbc" },
    { address: "slembassyinfrance@gmail.com", labelKey: "contact.general" },
  ],
  hoursLabelKey: "contact.hours",
  hours: [
    { dayKey: "contact.days.monThu", times: ["10:00–13:00", "14:00–16:00"] },
    { dayKey: "contact.days.fri", times: ["09:30–12:00"] },
    { dayKey: "contact.days.weekend" },
  ],
  closedKey: "contact.closed",
  hoursTbcKey: "contact.hoursTbc",
  people: [{ labelKey: "contact.head", nameKey: "contact.headName", roleKey: "contact.headRole" }],
  socials: ["facebook", "x", "instagram", "linkedin", "whatsapp", "youtube"],
};

export default function ParisContactPage() {
  return (
    <ParisLangProvider titleKey="nav.contact">
      <DraftBar />
      <Header base="/" sections={PARIS_NAV} current="contact" />
      <main id="top">
        <ContactPage config={config} />
      </main>
      <Footer address="7 ter rue Léonard de Vinci, 75116 Paris" />
      <Motion />
    </ParisLangProvider>
  );
}
