import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Services from "@/components/services";
import Footer from "@/components/footer";
import { LazyPortfolio, LazyProcess, LazyBrands, LazyContact, LazyPopup } from "@/components/HomeDeferredSections";
// import { LazyInstagram } from "@/components/HomeDeferredSections";

import { createPageMetadata, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = createPageMetadata(SITE_TITLE, SITE_DESCRIPTION, "/");

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex flex-col">
        <Hero />

        <LazyPortfolio />

        <Services />

        <section className="grid grid-cols-1 gap-px bg-slate-200 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-12" aria-label="How VersaNex builds for business growth">
          {["Discover your goals", "Design for conversion", "Build for speed and search"].map(item => <p key={item} className="bg-[#f8f9fa] px-5 py-6 text-center text-base font-medium text-slate-800 sm:px-6">{item}</p>)}
        </section>

        <LazyProcess />

        <LazyBrands />

        {/* <LazyInstagram /> */}

        <LazyContact />
        <section className="bg-[#141b26] px-6 py-16 text-center text-white sm:py-20">
          <h2 className="mx-auto max-w-3xl text-3xl font-medium tracking-tight sm:text-5xl">Need a Website That Actually Brings Customers?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/75">Tell us about your business. We&apos;ll send a clear plan, timeline and quote within 48 hours, plus a free check of how your current site shows up on Google and AI search.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="/contact" className="rounded-xl bg-[#f2ad08] px-6 py-3 font-medium text-[#141b26]">Start Your Project</a>
            <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/40 px-6 py-3 font-medium text-white">Chat on WhatsApp</a>
          </div>
        </section>
      </main>

      <LazyPopup />

      <Footer />
    </>
  );
}
