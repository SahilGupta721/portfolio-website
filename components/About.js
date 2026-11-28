import Services from "./Services";
import SectionLabel from "./SectionLabel";

export default function About() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      <section id="about" className="flex justify-center px-4 py-24 sm:px-8 md:px-16 lg:px-24 xl:px-40">
        <div className="grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_2fr]">
          <img src="/sahil_photo.png" alt="Sahil Gupta" className="mx-auto w-56 lg:mx-0 lg:w-64" />
          <div className="max-w-[44rem]">
            <SectionLabel>About Me</SectionLabel>
            <h2 className="font-playfair mt-4 text-4xl font-bold tracking-[-0.02em] text-gray-900 sm:text-5xl">Give me a problem and a deadline</h2>
            <p className="mt-6 text-base leading-7 text-gray-600">
              That&apos;s when I do my best work. At Savi Finance, I build the tools that let AI agents manage
              customer accounts, from strengthening the MCP layer to shipping features for real users. At
              Electrium Mobility, I build the React components behind their website revamp, working through code
              reviews and pair programming. Before that, I worked in privacy and compliance at Centennial College
              and as a project support analyst with the Government of Ontario.
            </p>
            <p className="mt-4 text-base leading-7 text-gray-600">
              Outside of work, I love hackathons. I&apos;ve won four, including MLH&apos;s Best Use of Gemini at
              Hack the 6ix, and I founded CentennialHacks to bring that energy to my own college. I graduate from
              Centennial College in December 2026 and I&apos;m always looking for the next problem worth taking on.
            </p>
          </div>
        </div>
      </section>

      <Services />

      <div className="relative w-full overflow-x-clip px-4 pb-16 pt-20 sm:px-8 md:px-16 lg:px-24 xl:px-40">
        <div className="relative mx-auto w-full max-w-[1280px]">
          <div id="contact" className="relative overflow-hidden rounded-[1.875rem] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-6 py-20 shadow-[0_25px_50px_rgba(0,0,0,0.25)] sm:px-8 md:px-12 lg:px-16">
            <div className="relative z-[1] flex flex-col justify-between gap-10 md:flex-row md:items-end">
              <div>
                <h2 className="font-playfair text-4xl font-bold text-white sm:text-5xl">Let&apos;s talk.</h2>
                <p className="mt-4 max-w-[34rem] text-base leading-7 text-gray-300">
                  Hiring for a software developer role, or want to team up at a hackathon? Email is the fastest way to reach me.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a href="mailto:sahilgupta70500@gmail.com" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-8 py-3.5 text-base font-semibold text-gray-900 no-underline shadow-[0_10px_15px_rgba(0,0,0,0.1)] transition-all duration-200 hover:scale-105">
                    Email me <span aria-hidden="true">→</span>
                  </a>
                  <a href="https://linkedin.com/in/sahilgupta123" target="_blank" rel="noopener noreferrer" className="font-semibold text-white no-underline hover:text-gray-200">LinkedIn →</a>
                  <a href="https://github.com/sahilgupta721" target="_blank" rel="noopener noreferrer" className="font-semibold text-white no-underline hover:text-gray-200">GitHub →</a>
                </div>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-20 -top-20 z-0 h-80 w-80 rounded-full bg-[rgba(216,125,107,0.1)] blur-[3rem]" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 z-0 h-80 w-80 rounded-full bg-[rgba(38,164,221,0.1)] blur-[3rem]" />
        </div>
      </div>
    </div>
  );
}
