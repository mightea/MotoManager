/** A changelog as plain text: lines starting with a dash are points, all others paragraphs. */
export type ChangelogBlock = { kind: "text"; text: string } | { kind: "list"; items: string[] };

export function parseChangelog(notes: string | null): ChangelogBlock[] {
  const blocks: ChangelogBlock[] = [];
  for (const raw of (notes ?? "").split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const item = /^[-*•]\s+(.+)$/.exec(line)?.[1];
    const last = blocks.at(-1);
    if (item === undefined) blocks.push({ kind: "text", text: line });
    else if (last?.kind === "list") last.items.push(item);
    else blocks.push({ kind: "list", items: [item] });
  }
  return blocks;
}
