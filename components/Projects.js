import { projects } from "../data/projects";
import { FaGithub, FaYoutube } from "react-icons/fa";
import { HiExternalLink } from "react-icons/hi";
import SectionLabel from "./SectionLabel";

export default function Projects() {
  const featuredProjects = projects.filter((d) => d.featured);
  return (
    <div className="w-full overflow-x-clip bg-white text-gray-900">
      {/* PROJECTS */}
      <section id="projects" className="flex justify-center px-4 pt-24 sm:px-8 md:px-16 lg:px-24 xl:px-40">
        <div className="w-full max-w-[1280px]">
          <SectionLabel>Projects</SectionLabel>
          <h2 className="font-playfair mt-4 text-4xl font-bold tracking-[-0.02em] text-gray-900 sm:text-5xl">Some of my recent work</h2>
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2">
            {featuredProjects.map((p) => (
              <article key={p.id}>
                <a href={p.live || p.link} target="_blank" rel="noopener noreferrer" className="group block">
                  <div className="relative flex aspect-[16/11] items-center justify-center rounded-xl border border-[#f1f1f1] bg-gray-50 p-8 md:p-10">
                    {p.award && (
                      <span className="absolute left-4 top-4 z-10 rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-yellow-900 shadow-md">{p.award}</span>
                    )}
                    {p.image ? (
                      <img src={p.image} alt={`${p.name} screenshot`} className={`rounded-lg shadow-[0_4px_8px_rgba(0,0,0,0.1),0_6px_20px_rgba(0,0,0,0.08)] transition-transform duration-500 group-hover:-translate-y-1 ${p.imageFit === "full" ? "h-auto max-h-full w-full object-contain" : "h-full w-full object-cover"}`} />
                    ) : (
                      <span className="font-playfair text-4xl font-bold text-gray-900">{p.name}</span>
                    )}
                  </div>
                </a>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl font-bold">{p.name}</h3>
                  <div className="flex gap-3 text-gray-500">
                    {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on GitHub`} className="hover:text-gray-900"><FaGithub size={18} /></a>}
                    {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} live demo`} className="hover:text-gray-900"><HiExternalLink size={19} /></a>}
                    {p.youtube && <a href={p.youtube} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} video demo`} className="hover:text-gray-900"><FaYoutube size={19} /></a>}
                  </div>
                </div>
                <p className="mt-2 line-clamp-2 max-w-[36rem] text-[15px] leading-7 text-gray-600">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.technologies.slice(0, 4).map((t) => (
                    <span key={t} className="rounded-lg border border-gray-400 bg-white px-2 py-1 text-xs font-medium text-black">{t}</span>
                  ))}
                  <span className="rounded-lg border border-gray-400 bg-white px-2 py-1 text-xs font-medium text-black">{p.type === "team" ? "Team Project" : "Solo Project"}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
