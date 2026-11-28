export function normalizeNotionDividers(markdown: string): string {
  let fence: { marker: string; length: number } | undefined;

  return markdown
    .split("\n")
    .map((line) => {
      const match = new RegExp(/^ {0,3}(`{3,}|~{3,})(.*)$/).exec(line);
      if (match) {
        const marker = match[1][0];
        if (!fence) {
          fence = { marker, length: match[1].length };
        } else if (
          marker === fence.marker &&
          match[1].length >= fence.length &&
          !match[2].trim()
        ) {
          fence = undefined;
        }
        return line;
      }

      return !fence && /^ {0,3}-{3,}\s*$/.test(line) ? "***" : line;
    })
    .join("\n");
}
