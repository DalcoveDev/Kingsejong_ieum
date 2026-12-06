export type DiffToken = {
  value: string;
  type: "same" | "add" | "remove";
};

function tokenize(text: string) {
  return text.split(/(\s+)/).filter((token) => token.length > 0);
}

/**
 * Word-level diff using a longest-common-subsequence table.
 * Whitespace is preserved as tokens so the rendered sentence reads naturally.
 */
export function diffWords(before: string, after: string): DiffToken[] {
  const a = tokenize(before);
  const b = tokenize(after);
  const rows = a.length + 1;
  const cols = b.length + 1;
  const table: number[][] = Array.from({ length: rows }, () => Array(cols).fill(0));

  for (let i = a.length - 1; i >= 0; i -= 1) {
    for (let j = b.length - 1; j >= 0; j -= 1) {
      table[i][j] =
        a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }

  const tokens: DiffToken[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      tokens.push({ value: a[i], type: "same" });
      i += 1;
      j += 1;
    } else if (table[i + 1][j] >= table[i][j + 1]) {
      tokens.push({ value: a[i], type: "remove" });
      i += 1;
    } else {
      tokens.push({ value: b[j], type: "add" });
      j += 1;
    }
  }
  while (i < a.length) {
    tokens.push({ value: a[i], type: "remove" });
    i += 1;
  }
  while (j < b.length) {
    tokens.push({ value: b[j], type: "add" });
    j += 1;
  }
  return tokens;
}

export function diffCount(before: string, after: string) {
  return diffWords(before, after).filter((token) => token.type !== "same" && token.value.trim()).length;
}
