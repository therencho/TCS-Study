import Link from "next/link";
import { itemsOf, modules } from "@/lib/content";
import { materials } from "@/lib/materials";
import { DailyCard, ModuleProgress } from "@/components/Stats";
import { SignInNudge } from "@/components/auth/AccountButton";
import { authEnabledClient } from "@/lib/authConfig";

export default function Home() {
  const phase1 = modules.filter((m) => m.phase === 1);
  const phase2 = modules.filter((m) => m.phase === 2);
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12">
      {/* left column: what to do now (sticky on laptops) */}
      <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
        <p className="text-[0.95rem] leading-relaxed text-muted">
          Short, self-checking practice for Theoretical Computer Science I. Every answer is checked by a fixed key,
          with the slide reference and an explanation.
        </p>
        <DailyCard />
        {authEnabledClient() && <SignInNudge />}
        <Link
          href="/materials"
          className="flex items-center justify-between rounded-2xl border border-line bg-card px-5 py-4 transition hover:border-accent"
        >
          <span>
            <span className="block font-medium">Materials</span>
            <span className="text-sm text-muted">
              {materials.length > 0 ? `${materials.length} past and sample papers to download` : "Past and sample papers"}
            </span>
          </span>
          <span aria-hidden className="text-muted">→</span>
        </Link>
        <p className="hidden text-xs text-muted lg:block">
          Tip: press <kbd className="rounded border border-line px-1 font-mono">Enter</kbd> to check an answer and to go on.
        </p>
      </aside>

      {/* right column: all modules */}
      <div className="space-y-10">
        <section>
          <h2 className="mb-1 font-serif text-xl md:text-2xl">Phase 1 · Basics</h2>
          <p className="mb-4 text-sm text-muted">Definitions, statements, closure facts and the lecture algorithms.</p>
          <ul className="grid gap-3 md:grid-cols-2">
            {phase1.map((m) => {
              const n = itemsOf(m.id).length;
              const body = (
                <>
                  <div className="flex items-baseline gap-3">
                    <span className="w-8 shrink-0 font-mono text-xs text-muted">{m.code}</span>
                    <span className="min-w-0 flex-1 font-medium leading-snug">{m.title}</span>
                    <span className="shrink-0 text-xs text-muted">{n > 0 ? `${n} items` : "soon"}</span>
                  </div>
                  <div className="pl-11">
                    <div className="text-xs text-muted">{m.refs}</div>
                    <ModuleProgress moduleId={m.id} />
                  </div>
                </>
              );
              return (
                <li key={m.id}>
                  {n > 0 ? (
                    <Link
                      href={`/practice/${m.id}`}
                      className="block h-full rounded-xl border border-line bg-card px-4 py-3 transition hover:border-accent"
                    >
                      {body}
                    </Link>
                  ) : (
                    <div className="h-full rounded-xl border border-line bg-card px-4 py-3 opacity-55">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section>
          <h2 className="mb-1 font-serif text-xl md:text-2xl">Phase 2 · Advanced</h2>
          <p className="mb-4 text-sm text-muted">Reductions, rigorous proofs and constructions. Coming after Phase 1.</p>
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {phase2.map((m) => (
              <li key={m.id} className="rounded-xl border border-dashed border-line px-4 py-3 opacity-70">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-xs text-muted">{m.code}</span>
                  <span className="font-medium">{m.title}</span>
                </div>
                <div className="mt-0.5 text-xs text-muted">{m.blurb}</div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
