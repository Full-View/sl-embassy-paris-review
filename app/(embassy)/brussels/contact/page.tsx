import type { Metadata } from "next";
import { BrusselsLangProvider } from "@/components/brussels/i18n";
import { ContactPage, type ContactConfig } from "@/components/embassy/ContactPage";
import { Footer } from "@/components/embassy/Footer";
import { DraftBar, Header } from "@/components/embassy/Header";
import { Motion } from "@/components/embassy/Motion";
import { BRUSSELS_NAV } from "@/components/brussels/nav";

export const metadata: Metadata = {
  // Replaced in the browser with the title in the visitor's language.
  title: "Contact · Embassy of the Republic of Sierra Leone in Brussels",
  description: "Address, telephone, email and consular hours of the Embassy of Sierra Leone in Brussels.",
};

const config: ContactConfig = {
  embassy: "brussels",
  base: "/brussels",
  addressLines: ["Avenue de Tervueren 410", "1150 Brussels, Belgium"],
  // OpenStreetMap's "Ambassade de Sierra Leone" entry at this address.
  coords: [50.8275241, 4.4450833],
  phone: { display: "+32 2 771 00 53", tel: "+3227710053" },
  emails: [
    { address: "info@be.slembassy.gov.sl", tbcKey: "contact.emailTbc" },
    { address: "ambassador@sierraleoneembassy.brussels", labelKey: "contact.ambOffice" },
  ],
  hoursLabelKey: "contact.hours",
  hoursKey: "contact.hoursValue",
  socials: ["facebook", "x", "instagram", "linkedin", "youtube"],
  noteKey: "contact.honorary",
  noteTbcKey: "contact.honoraryTbc",
};

export default function BrusselsContactPage() {
  return (
    <BrusselsLangProvider titleKey="nav.contact">
      <DraftBar />
      <Header base="/brussels" sections={BRUSSELS_NAV} current="contact" />
      <main id="top">
        <ContactPage config={config} />
      </main>
      <Footer address="Avenue de Tervueren 410, 1150 Brussels" />
      <Motion />
    </BrusselsLangProvider>
  );
}
