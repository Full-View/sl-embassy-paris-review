import type { Metadata } from "next";
import { Accreditations } from "@/components/brussels/Accreditations";
import { Ambassador } from "@/components/brussels/Ambassador";
import { BrusselsLangProvider } from "@/components/brussels/i18n";
import { News } from "@/components/brussels/News";
import { Consular } from "@/components/embassy/Consular";
import { ContactCta } from "@/components/embassy/ContactCta";
import { Diaspora } from "@/components/embassy/Diaspora";
import { Footer } from "@/components/embassy/Footer";
import { DraftBar, Header } from "@/components/embassy/Header";
import { BRUSSELS_NAV } from "@/components/brussels/nav";
import { Hero } from "@/components/embassy/Hero";
import { Invest } from "@/components/embassy/Invest";
import { Motion } from "@/components/embassy/Motion";

export const metadata: Metadata = {
  // Replaced in the browser with the title in the visitor's language.
  title: "Embassy of the Republic of Sierra Leone in Brussels",
  description:
    "Draft website of the Embassy of the Republic of Sierra Leone in Brussels and Mission to the European Union.",
};

export default function BrusselsPage() {
  return (
    <BrusselsLangProvider>
      <DraftBar />
      <Header base="/brussels" sections={BRUSSELS_NAV} />
      <main id="top">
        <Hero variant="brussels" />
        <Accreditations />
        <Ambassador />
        <Consular notice="consular.notice" />
        <Invest contactHref="/brussels/contact" />
        <Diaspora embassy="brussels" />
        <News />
        <ContactCta href="/brussels/contact" />
      </main>
      <Footer address="Avenue de Tervueren 410, 1150 Brussels" />
      <Motion />
    </BrusselsLangProvider>
  );
}
