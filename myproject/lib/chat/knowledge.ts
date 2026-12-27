import generated from "@/lib/generated/knowledge.json";
import { projects, categoryMeta } from "@/content/projects";
import { site } from "@/content/site";

export type Chunk = {
  id: string;
  title: string;
  text: string;
  source: string;
  href?: string;
};

/** Chunks derived from the same content the website renders, so the bot never drifts from the site. */
function siteChunks(): Chunk[] {
  const out: Chunk[] = projects.flatMap((p) => {
    const common = { href: `/projects/${p.slug}`, source: "content/projects.ts" };
    const date = new Date(p.date).toLocaleDateString("en-US", { month: "long", year: "numeric" });
    return [
      {
        ...common,
        id: `project:${p.slug}`,
        title: `Project: ${p.title}`,
        text: `${p.title} is a ${categoryMeta[p.category].label.toLowerCase()} project by Manav (${date}). ${p.description}${p.archived ? " This is an older project." : ""}`,
      },
      {
        ...common,
        id: `project:${p.slug}:features`,
        title: `Project features: ${p.title}`,
        text: `${p.title} features: ${p.highlights.join("; ")}.`,
      },
      {
        ...common,
        id: `project:${p.slug}:technology`,
        title: `Project technology: ${p.title}`,
        text: `${p.title} uses ${p.tech.join(", ")}.`,
      },
      {
        ...common,
        id: `project:${p.slug}:links`,
        title: `Project links: ${p.title}`,
        text: `${p.title} source code: ${p.repo}.${p.live ? ` Live site: ${p.live}.` : ""}`,
      },
      ...(p.award
        ? [{
            ...common,
            id: `project:${p.slug}:award`,
            title: `Project award: ${p.title}`,
            text: `${p.title} received ${p.award}.`,
          }]
        : []),
    ];
  });

  site.awards.forEach((a) => {
    const proj = projects.find((p) => p.slug === a.project);
    out.push({
      id: `site:award:${a.project}`,
      title: `Award: ${a.place} at ${a.event}${a.year ? ` ${a.year}` : ""}`,
      href: `/projects/${a.project}`,
      source: "content/site.ts",
      text: `Manav won ${a.place} at the ${a.event} competition${a.year ? ` (${a.year})` : ""} with ${proj?.title ?? a.project}. This is one of his competition wins and achievements.`,
    });
  });
  out.push({
    id: "site:contact",
    title: "Contact and social links",
    href: "/contacts",
    source: "content/site.ts",
    text: `Email: ${site.email}. Phone: ${site.phones.map((p) => `${p.carrier}: ${p.number}`).join(". ")}. ${site.socials.map((s) => `${s.name}: ${s.url}`).join(". ")}. Resume: ${site.resume}.`,
  });
  out.push({
    id: "site:pages",
    title: "Pages on this website",
    source: "content/site.ts",
    text: "Home (/), Projects (/projects), individual project pages (/projects/<slug>), the interactive 3D PID Lab (/lab), Blogs (/blogs), Contacts (/contacts), Resume (/resume.pdf).",
  });
  return out;
}

export const allChunks: Chunk[] = [...siteChunks(), ...(generated.chunks as Chunk[])];
