import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileDown } from "lucide-react";
import { site } from "@/content/site";
import AskLuckyButton from "./AskLuckyButton";

export default function Hero() {
  return (
    <section className="bg-ink pb-24 pt-20 text-zinc-100 sm:pb-28 sm:pt-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl border border-white/10 bg-ink-2 lg:mx-0">
          <Image
            src="/images/glowboxpic.jpg"
            alt="Manav Acharya"
            width={720}
            height={720}
            priority
            sizes="(min-width: 1024px) 360px, 85vw"
            className="aspect-square w-full object-cover"
          />
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
            {site.role} · {site.location}
          </p>
          <h1 className="mt-4 font-display text-5xl font-bold tracking-tight text-zinc-50 sm:text-6xl lg:text-7xl">
            Manav Acharya
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300 sm:text-xl">
            I&apos;m a Computer Engineering student at {site.college.name}. I work on speech AI, computer vision and LLM applications, and enjoy taking projects from data and models through APIs, web apps, hardware, testing and deployment.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-md bg-amber-300 px-5 py-3 text-[15px] font-semibold text-black transition-colors hover:bg-amber-200"
            >
              View projects <ArrowRight className="size-4" />
            </Link>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-md border border-white/20 px-4 py-3 text-[15px] font-medium text-zinc-200 transition-colors hover:border-white/50 hover:text-white"
            >
              <FileDown className="size-4" /> Resume
            </a>
          </div>

          <AskLuckyButton />
        </div>
      </div>
    </section>
  );
}
