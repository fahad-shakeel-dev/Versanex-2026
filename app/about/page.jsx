import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import FocusScrollSection from "@/components/about/FocusScrollSection"
import ProcessSection from "@/components/about/ProcessSection"
import AboutSection from "@/components/about/AboutSection"
import LetsBuildSection from "@/components/about/LetsBuildSection"
import { siteConfig } from "@/lib/siteConfig"

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#f4f4f4] text-[#111111] py-16 md:py-20 font-sans">
        {/* Fixed Width Centered Container */}
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative">
          {/* Grid Lines Background restricted to fixed width */}
          <div className="absolute inset-0 pointer-events-none px-6 lg:px-12">
            <div className="w-full h-full grid grid-cols-4 sm:grid-cols-6 md:grid-cols-12">
              <div className="col-span-1 border-r border-gray-200/80 h-full"></div>
              <div className="col-span-1 border-r border-gray-200/80 h-full"></div>
              <div className="col-span-1 border-r border-gray-200/80 h-full"></div>
              <div className="col-span-1 border-r border-gray-200/80 h-full"></div>
              <div className="hidden sm:block col-span-1 border-r border-gray-200/80 h-full"></div>
              <div className="hidden sm:block col-span-1 border-r border-gray-200/80 h-full"></div>
              <div className="hidden md:block col-span-1 border-r border-gray-200/80 h-full"></div>
              <div className="hidden md:block col-span-1 border-r border-gray-200/80 h-full"></div>
              <div className="hidden md:block col-span-1 border-r border-gray-200/80 h-full"></div>
              <div className="hidden md:block col-span-1 border-r border-gray-200/80 h-full"></div>
              <div className="hidden md:block col-span-1 border-r border-gray-200/80 h-full"></div>
              <div className="hidden md:block col-span-1 h-full"></div>
            </div>
          </div>

          {/* Content Section */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-start gap-8 md:gap-0 py-6">
            {/* LEFT COLUMN: Title & Metrics */}
            <div className="md:col-span-5 pr-0 md:pr-10">
              <div>
                <h1 className="text-5xl sm:text-6xl md:text-[4.2rem] font-medium tracking-tight text-black leading-none">
                  About us
                </h1>
              </div>
            </div>

            {/* RIGHT COLUMN: Mission Statement */}
            <div className="md:col-span-7 pl-0 md:pl-8 lg:pl-12 pt-0 md:pt-14">
              <h2 className="text-[10px] font-semibold tracking-wider text-gray-600 uppercase block mb-4">
                ABOUT VERSANEX
              </h2>

              <p className="text-2xl sm:text-3xl lg:text-[2.15rem] font-medium leading-[1.25] tracking-tight">
                <span className="text-black font-semibold">
                  {siteConfig.description}
                </span>{" "}
                <span className="text-gray-500 font-normal">
                  We work with clients in the UK, US, Gulf and Pakistan across AI Visibility, Website Fixes, Website Design &amp; Development, and Custom Software.
                </span>
              </p>
            </div>
          </div>
        </div>
      </main>
      <FocusScrollSection />
      <ProcessSection />
      <AboutSection />
      <LetsBuildSection />
      <Footer />
    </>
  )
}
