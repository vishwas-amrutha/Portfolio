import React from "react";

function inline(text: string, keyPrefix: string): React.ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).filter(Boolean);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={key} className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[0.9em] text-accent-foreground">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={key} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

export function Markdown({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let k = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (line.startsWith("```")) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) buf.push(lines[i++]);
      i++;
      blocks.push(
        <pre key={k++} className="my-6 overflow-x-auto rounded-xl border border-border bg-card p-4 font-mono text-sm leading-relaxed text-foreground">
          {buf.join("\n")}
        </pre>
      );
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        const cells = lines[i].split("|").slice(1, -1).map((c) => c.trim());
        if (!cells.every((c) => /^-+$/.test(c))) rows.push(cells);
        i++;
      }
      const [head, ...body] = rows;
      blocks.push(
        <div key={k++} className="my-6 overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-left text-sm">
            <thead><tr className="bg-secondary">{head.map((c, j) => <th key={j} className="px-4 py-3 font-semibold text-foreground">{inline(c, `th${k}-${j}`)}</th>)}</tr></thead>
            <tbody>{body.map((r, ri) => (
              <tr key={ri} className="border-t border-border">{r.map((c, j) => <td key={j} className="px-4 py-3 text-muted-foreground">{inline(c, `td${k}-${ri}-${j}`)}</td>)}</tr>
            ))}</tbody>
          </table>
        </div>
      );
      continue;
    }
    const heading = line.match(/^(#{2,3})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      blocks.push(level === 2
        ? <h2 key={k++} className="mt-12 mb-4 text-2xl font-bold text-foreground">{inline(heading[2], `h${k}`)}</h2>
        : <h3 key={k++} className="mt-8 mb-3 text-xl font-semibold text-foreground">{inline(heading[2], `h${k}`)}</h3>);
      i++; continue;
    }
    if (/^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
      const ordered = /^\d+\.\s+/.test(line);
      const items: string[] = [];
      while (i < lines.length && (/^[-*]\s+/.test(lines[i]) || /^\d+\.\s+/.test(lines[i]))) {
        items.push(lines[i].replace(/^([-*]|\d+\.)\s+/, ""));
        i++;
      }
      const cls = "my-4 space-y-2 pl-6 text-muted-foreground leading-relaxed " + (ordered ? "list-decimal" : "list-disc");
      const lis = items.map((it, j) => <li key={j}>{inline(it, `li${k}-${j}`)}</li>);
      blocks.push(ordered ? <ol key={k++} className={cls}>{lis}</ol> : <ul key={k++} className={cls}>{lis}</ul>);
      continue;
    }
    const buf = [line];
    i++;
    while (i < lines.length && lines[i].trim() && !/^(#{2,3}\s|```|\||[-*]\s|\d+\.\s)/.test(lines[i])) buf.push(lines[i++]);
    blocks.push(<p key={k++} className="my-4 leading-relaxed text-muted-foreground">{inline(buf.join(" "), `p${k}`)}</p>);
  }
  return <div>{blocks}</div>;
}
