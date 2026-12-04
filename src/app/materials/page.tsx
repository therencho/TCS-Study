import type { Metadata } from "next";
import { formatSize, materials, MATERIAL_GROUPS } from "@/lib/materials";
import type { MaterialEntry } from "@/lib/items";

export const metadata: Metadata = {
  title: "Materials",
  description: "Past and sample papers for Theoretical Computer Science I.",
};

export default function MaterialsPage() {
  const groups = MATERIAL_GROUPS.map((g) => ({ ...g, list: materials.filter((m) => m.kind === g.kind) })).filter(
    (g) => g.list.length > 0,
  );

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <header className="space-y-2">
        <h1 className="font-serif text-2xl md:text-3xl">Materials</h1>
        <p className="max-w-2xl text-[0.95rem] leading-relaxed text-muted">
          Past and sample papers as PDFs. Open them in the browser or download them to work offline.
        </p>
        <p className="max-w-2xl rounded-lg border border-line bg-warn-soft px-3 py-2 text-sm">
          The past papers are unofficial English translations of the German originals, made by students for
          students. If something looks off, please{" "}
          <a
            href="https://github.com/therencho/TCS-Study/issues"
            target="_blank"
            rel="noopener"
            className="font-medium text-accent underline underline-offset-4"
          >
            let me know
          </a>
          .
        </p>
      </header>

      {groups.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line px-6 py-14 text-center">
          <p className="font-serif text-xl">Papers are on their way</p>
          <p className="mt-1 text-sm text-muted">Past and sample papers will appear here soon.</p>
        </div>
      ) : (
        groups.map((g) => (
          <section key={g.kind} aria-labelledby={`h-${g.kind}`} className="space-y-4">
            <div>
              <h2 id={`h-${g.kind}`} className="font-serif text-xl md:text-2xl">
                {g.title}
              </h2>
              {g.blurb && <p className="text-sm text-muted">{g.blurb}</p>}
            </div>
            <ul className="grid gap-3 md:grid-cols-2">
              {g.list.map((m) => (
                <MaterialCard key={m.id} m={m} />
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}

function MaterialCard({ m }: { m: MaterialEntry }) {
  return (
    <li className="flex flex-col gap-3 rounded-xl border border-line bg-card p-4">
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className="grid h-10 w-9 shrink-0 place-items-center rounded-md bg-bad-soft text-[0.65rem] font-semibold tracking-wide text-bad"
        >
          PDF
        </span>
        <div className="min-w-0 flex-1">
          <div className="font-medium leading-snug">{m.title}</div>
          <div className="mt-0.5 text-xs text-muted">
            {[m.term, formatSize(m.size), m.solutions ? "with solutions" : null].filter(Boolean).join(" · ")}
          </div>
          {m.note && <p className="mt-1 text-sm text-muted">{m.note}</p>}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <a
          href={`/${m.file}`}
          target="_blank"
          rel="noopener"
          className="grid h-9 place-items-center rounded-lg border border-line px-3 text-sm"
        >
          Open
        </a>
        <a
          href={`/${m.file}`}
          download
          className="grid h-9 place-items-center rounded-lg bg-ink px-3 text-sm font-medium text-paper"
        >
          Download
        </a>
        {m.solutions && (
          <a
            href={`/${m.solutions}`}
            download
            className="grid h-9 place-items-center rounded-lg border border-line px-3 text-sm"
          >
            Solutions{m.solutionsSize ? ` · ${formatSize(m.solutionsSize)}` : ""}
          </a>
        )}
      </div>
    </li>
  );
}
