import { Hero } from "@/components/hero";
import { ProjectShowcase } from "@/components/project-showcase";
import { CareerSection } from "@/components/career-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { SectionLock } from "@/components/section-lock";

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectShowcase />
      <CareerSection />
      <ContactSection />
      <Footer />
      <SectionLock />
    </>
  );
}
