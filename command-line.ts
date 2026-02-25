export function parseCommandLine(cmd: string): [string, string[]] {
  const args: string[] = [];
  let current = "";
  let inQuote = false;
  let quoteChar = "";

  for (let i = 0; i < cmd.length; i++) {
    const char = cmd[i];

    if (char === "\\" && i + 1 < cmd.length) {
      current += cmd[++i];
      continue;
    }

    if ((char === '"' || char === "'") && !inQuote) {
      inQuote = true;
      quoteChar = char;
      continue;
    }

    if (char === quoteChar && inQuote) {
      inQuote = false;
      quoteChar = "";
      continue;
    }

    if (char === " " && !inQuote) {
      if (current) {
        args.push(current);
        current = "";
      }
      continue;
    }

    current += char;
  }

  if (current) {
    args.push(current);
  }

  if (args.length === 0) {
    return ["", []];
  }

  return [args[0], args.slice(1)];
}
