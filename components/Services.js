import * as Si from "react-icons/si";
import * as Tb from "react-icons/tb";
import * as Vsc from "react-icons/vsc";
import { skills } from "../data/skills";
import SectionLabel from "./SectionLabel";

const iconSets = { ...Si, ...Tb, ...Vsc };
export default function Services() {
  return (
    <section id="skills" className="w-full bg-gray-50">
      <div className="flex justify-center px-4 py-20 sm:px-8 md:px-16 lg:px-24 xl:px-40"><div className="w-full max-w-[1280px]">
        <SectionLabel>Skills</SectionLabel>
        <h2 className="font-playfair mt-4 text-4xl font-bold tracking-[-0.02em] text-gray-900 sm:text-5xl">What I use</h2>

        <div className="mt-10 flex flex-col divide-y divide-gray-200 rounded-[1.25rem] border border-[#f1f1f1] bg-white">
          {skills.map((g) => (
            <div key={g.category} className="grid grid-cols-1 gap-3 px-5 py-5 md:grid-cols-[170px_1fr] md:px-6">
              <h3 className="pt-1.5 text-xs font-bold uppercase tracking-[0.12em] text-gray-500">{g.category}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => {
                  const Icon = s.icon ? iconSets[s.icon] : null;
                  return (
                    <li key={s.name} className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-800">
                      {Icon ? (
                        <Icon size={15} style={{ color: s.color }} aria-hidden="true" />
                      ) : (
                        <span className="text-[10px] font-bold text-[#0369a1]">{s.short || "•"}</span>
                      )}
                      {s.name}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div></div>
    </section>
  );
}
