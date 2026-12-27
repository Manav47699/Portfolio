"use client";

import Image from "next/image";
import { openLucky } from "@/lib/lucky-events";

export default function AskLuckyButton() {
  return (
    <button
      onClick={() => openLucky()}
      className="mt-7 flex items-center gap-3 text-left text-sm text-zinc-400 transition-colors hover:text-zinc-100"
    >
      <Image src="/images/mascot.jpeg" alt="" width={36} height={36} className="size-9 rounded-lg object-cover" />
      Ask Lucky about my work
    </button>
  );
}
