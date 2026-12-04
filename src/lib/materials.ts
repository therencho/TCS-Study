import { content } from "./content";
import type { MaterialEntry } from "./items";

export const materials: MaterialEntry[] = content.materials ?? [];

export const MATERIAL_GROUPS: { kind: MaterialEntry["kind"]; title: string; blurb: string }[] = [
  { kind: "past-paper", title: "Past papers", blurb: "Previous exams. Try one under exam conditions: 180 minutes, no notes." },
  { kind: "sample-paper", title: "Sample papers", blurb: "Practice exams in the same format." },
  { kind: "other", title: "Miscellaneous", blurb: "Other useful material, such as notes on the oral exam." },
];

export function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
