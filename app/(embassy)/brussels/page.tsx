import type { Metadata } from "next";
import { Accreditations } from "@/components/brussels/Accreditations";
import { Ambassador } from "@/components/brussels/Ambassador";
import { Contact } from "@/components/brussels/Contact";
import { BrusselsLangProvider } from "@/components/brussels/i18n";
import { News } from "@/components/brussels/News";
import { Consular } from "@/components/embassy/Consular";
import { Diaspora } from "@/components/embassy/Diaspora";
import { Footer } from "@/components/embassy/Footer";
import { DraftBar, Header } from "@/components/embassy/Header";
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
      <Header sections={["about", "consular", "invest", "diaspora", "news", "contact"]} />
      <main id="top">
        <Hero variant="brussels" />
        <Accreditations />
        <Ambassador />
        <Consular notice="consular.notice" />
        <Invest />
        <Diaspora />
        <News />
        <Contact />
      </main>
      <Footer address="Avenue de Tervueren 410, 1150 Brussels" />
      <Motion />
    </BrusselsLangProvider>
  );
}
