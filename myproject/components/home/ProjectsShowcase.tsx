import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { projects, categoryMeta, byDateDesc, type ProjectCategory } from "@/content/projects";

const ORDER: { cat: ProjectCategory; blurb: string }[] = [
  { cat: "robotics", blurb: "Robots and hardware projects." },
  { cat: "webapp", blurb: "Web applications and websites." },
  { cat: "application", blurb: "Desktop software." },
];

export default function ProjectsShowcase() {
  return (
    <section id="projects" className="bg-ink pb-28 pt-20 text-zinc-100 sm:pb-32 sm:pt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">Projects</h2>
            <p className="mt-3 max-w-xl text-lg text-zinc-400">A selection of my work in robotics, AI and software.</p>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 self-start border-b border-white/30 py-2 text-[15px] font-medium text-zinc-100 transition hover:border-amber-300 hover:text-amber-300 sm:self-auto"
          >
            All projects <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <div className="mt-14 space-y-16">
          {ORDER.map(({ cat, blurb }) => {
            const list = projects.filter((p) => p.category === cat).sort((a, b) => Number(!!a.archived) - Number(!!b.archived) || byDateDesc(a, b));
            return (
              <div key={cat} className="border-t border-white/10 pt-8">
                <Reveal>
                  <div className="mb-7">
                    <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{categoryMeta[cat].label}</h3>
                    <p className="mt-1 text-zinc-500">{blurb}</p>
                  </div>
                </Reveal>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((p) => (
                    <ProjectCard key={p.slug} project={p} className="h-full" />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
