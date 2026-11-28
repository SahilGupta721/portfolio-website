import { FaGithub, FaYoutube, FaLinkedin } from "react-icons/fa";
import { HiExternalLink, HiArrowRight } from "react-icons/hi";
import SectionLabel from "./SectionLabel";

export default function Home() {

  return (
    <div className="w-full overflow-x-clip bg-white text-gray-900">
      {/* HERO */}
      <section className="flex justify-center px-4 pt-4 sm:px-8 md:px-16 lg:px-24 xl:px-40">
        <div className="grid w-full max-w-[1280px] grid-cols-1 overflow-hidden rounded-2xl border border-gray-200 lg:grid-cols-2">
          <div className="relative min-h-[380px] lg:min-h-[560px]">
            <img src="/sahil_ph.jpg" alt="Sahil Gupta in Toronto" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="relative flex flex-col justify-center gap-6 overflow-hidden px-6 py-12 md:px-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[rgba(216,125,107,0.1)] blur-[3rem]" />
            <div className="relative"><SectionLabel>Software Developer · Toronto</SectionLabel></div>
            <h1 className="font-playfair relative text-4xl font-bold leading-tight tracking-[-0.02em] sm:text-5xl lg:text-[3.5rem]">
              I build web apps with AI inside them, and I like seeing them used.
            </h1>
            <p className="relative max-w-[32rem] text-lg leading-8 text-gray-600">
              Right now I&apos;m a developer intern at Savi Finance. I&apos;ve won three hackathons, including
              MLH&apos;s Best Use of Gemini at Hack the 6ix, and I graduate from Centennial in December 2026.
            </p>
            <div className="relative flex flex-wrap items-center gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-2xl bg-gray-900 px-6 py-3.5 text-base font-semibold text-white no-underline shadow-[0_10px_15px_rgba(0,0,0,0.1)] transition-all duration-200 hover:scale-105">
                View my work <HiArrowRight />
              </a>
            </div>
            <div className="relative flex items-center gap-4 border-t border-gray-200 pt-6">
              <img src="/linkedin-qr.png" alt="QR code linking to Sahil's LinkedIn profile" className="h-20 w-20 rounded-lg border border-gray-200 bg-white p-1" />
              <div className="text-sm text-gray-600">
                <p className="flex items-center gap-2 font-semibold text-gray-900"><FaLinkedin /> Scan to connect on LinkedIn</p>
                <p className="mt-1">or visit <a href="https://github.com/SahilGupta721" target="_blank" rel="noopener noreferrer" className="font-semibold text-gray-900 hover:text-[#c76b51]">GitHub</a></p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
