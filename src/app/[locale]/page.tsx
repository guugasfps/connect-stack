import { setRequestLocale } from "next-intl/server";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Problem } from "@/components/landing/Problem";
import { Method } from "@/components/landing/Method";
import { Packages } from "@/components/landing/Packages";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Values } from "@/components/landing/Values";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="flex-1">
      <Header />
      <Hero />
      <Problem />
      <Method />
      <Packages />
      <HowItWorks />
      <Values />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
