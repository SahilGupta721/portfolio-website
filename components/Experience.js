import { experience } from "../data/experience";
import SectionLabel from "./SectionLabel";

export default function Experience() {
  return (
    <section id="experience" className="mt-24 w-full bg-gradient-to-b from-gray-50 to-white">
      <div className="flex justify-center px-4 py-24 sm:px-8 md:px-16 lg:px-24 xl:px-40"><div className="w-full max-w-[1280px]">
        <SectionLabel>Experience</SectionLabel>
        <h2 className="font-playfair mt-4 text-4xl font-bold tracking-[-0.02em] text-gray-900 sm:text-5xl">Where I&apos;ve worked</h2>
        <p className="mt-3 text-lg text-gray-600">Teams I&apos;ve shipped with, from fintech to the public sector.</p>

        <ol className="mt-12 flex max-w-[52rem] flex-col gap-5">
          {experience.map((e) => (
            <li key={e.company} className="flex gap-5">
              {(() => {
                const tile = (
                  <div className={`flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-gray-200 text-sm font-bold transition-transform duration-200 ${e.url ? "hover:scale-105" : ""} ${e.logo ? "bg-white" : e.tile}`}>
                    {e.logo ? <img src={e.logo} alt={`${e.company} logo`} className={`h-full w-full ${e.logoFull ? "object-cover" : "object-contain p-2"}`} /> : e.initials}
                  </div>
                );
                return e.url ? (
                  <a href={e.url} target="_blank" rel="noopener noreferrer" aria-label={`${e.company} website`} className="shrink-0 self-start no-underline">{tile}</a>
                ) : tile;
              })()}
              <div className="flex-1 rounded-2xl border border-gray-200 bg-white px-6 py-5 transition-shadow duration-300 hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
                <h3 className="text-lg font-bold text-gray-900">{e.role}</h3>
                <p className="text-base text-gray-600">{e.company}</p>
                <p className="mt-1 text-sm text-gray-500">{e.dates}</p>
                {e.summary && <p className="mt-3 text-[15px] leading-7 text-gray-700">{e.summary}</p>}
                {e.points && (
                  <ul className="mt-3 flex flex-col gap-2 pl-5 text-[15px] leading-7 text-gray-700">
                    {e.points.map((pt) => <li key={pt} className="list-disc marker:text-[#e07b5b]">{pt}</li>)}
                  </ul>
                )}
                {e.tags && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {e.tags.map((t) => (
                      <span key={t} className="rounded-lg border border-gray-400 bg-white px-2 py-1 text-xs font-medium text-black">{t}</span>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div></div>
    </section>
  );
}
