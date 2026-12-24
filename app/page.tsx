import { ContactSection } from "@/components/ContactSection";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Introduction } from "@/components/Introduction";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <Introduction />
        <EnquiryForm />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
