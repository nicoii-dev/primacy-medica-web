import Link from "next/link";
import { Phone, MessageSquare } from "lucide-react";

import { branches } from "@/data/clinic";

export function MobileCallBar() {
  const defaultBranch = branches[0];

  return (
    <div className="mobile-call-bar fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/96 p-3 shadow-[0_-4px_20px_rgba(15,23,42,0.06)] backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3">
        <a
          href={`tel:${defaultBranch.phoneTel}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-input bg-background px-4 text-base font-medium text-foreground"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call {defaultBranch.shortName}
        </a>
        <Link
          href="/inquire"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-4 text-base font-medium text-primary-foreground"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          Inquire
        </Link>
      </div>
    </div>
  );
}
