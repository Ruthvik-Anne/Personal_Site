// Terminal profile for `curl`. Pure ES module, no dependencies, no I/O.
// Used by build.js (static file) and worker/index.js (animated stream).
// Content is hand-copied from the public site; keep it in step with index.html.

export const SITE = "https://ruthvik-anne.github.io/Personal_Site/";
export const WIDTH = 64; // total columns including the box border

const ESC = "\x1b[";
const RESET = ESC + "0m";
const CU = ESC + "38;2;201;135;106m"; // copper accent
const DIM = ESC + "2m";
const BOLD = ESC + "1m";
const GREY = ESC + "38;5;245m";

// Visible width: strip ANSI escapes, count code points.
export const strip = (s) => s.replace(/\x1b\[[0-9;?]*[A-Za-z]/g, "");
export const vis = (s) => [...strip(s)].length;

function pad(s, w) {
  return s + " ".repeat(Math.max(0, w - vis(s)));
}

function build(color = true, compact = false) {
  if (compact) return buildCompact(color);
  const c = (code, s) => (color ? code + s + RESET : s);
  const inner = WIDTH - 4; // "│ " + text + " │"
  const out = [];
  const row = (s = "") => out.push(c(CU, "│") + " " + pad(s, inner) + " " + c(CU, "│"));
  const rule = (label) => {
    const l = label ? ` ${label} ` : "";
    const fill = "─".repeat(WIDTH - 2 - vis(l) - 1);
    out.push(c(CU, "├─") + (label ? c(BOLD, l) : "") + c(CU, fill + (label ? "" : "─") + "┤"));
  };
  const kv = (k, v) => row(c(GREY, k.padEnd(9)) + v);

  out.push(c(CU, "╭" + "─".repeat(WIDTH - 2) + "╮"));
  row();
  const logo = [
    "█▀█ ▄▀█",
    "█▀▄ █▀█",
  ];
  row(c(CU, logo[0]) + "   " + c(BOLD, "Ruthvik Anne"));
  row(c(CU, logo[1]) + "   " + "Software developer · Systems architect · Student");
  row();
  kv("where", "Vijayawada, India");
  kv("studying", "B.Tech CSE, 2025–2029");
  kv("open to", "internships, research collaborations, product work");
  rule("numbers");
  kv("commits", "782");
  kv("PRs", "156 merged of 252 opened");
  kv("code", "250K+ lines in checkouts (incl. teammates)");
  kv("repos", "36");
  row(c(DIM, "counted 13 Nov 2026; static, will go stale"));
  rule("selected work");
  kv("AWAN", "sovereign, air-gapped AI platform (active)");
  kv("NEXUS", "multi-agent AI system (active)");
  kv("Armo", "AI-assisted OS for legal advocates (MVP design)");
  kv("Dawn", "runtime substrate (specs & contracts)");
  kv("Kernel-C", "training datasets for kernel-level C (live)");
  kv("PyPI", "prompt-complexity-analyzer (published)");
  rule("stack");
  row("C# · TypeScript · Python · Next.js · FastAPI · PostgreSQL");
  row("Systems architecture · Security · Causal inference");
  rule("find me");
  kv("web", SITE.replace("https://", ""));
  kv("github", "github.com/Ruthvik-Anne");
  kv("hf", "huggingface.co/ruthvikanne");
  kv("email", "anneruthvik9@gmail.com");
  row();
  row(c(DIM, "curl -L " + SITE.replace("https://", "") + "me"));
  out.push(c(CU, "╰" + "─".repeat(WIDTH - 2) + "╯"));
  return out;
}

/** Whole card as one string (for the static file). */
export function staticText({ color = true } = {}) {
  return build(color).join("\n") + "\n";
}

/** Card as lines, for animated streaming. */
export function lines({ color = true } = {}) {
  return build(color);
}

// 20-line variant for the in-page curl trailer (fits an 80x24 terminal with the prompt).
function buildCompact(color) {
  const c = (code, s) => (color ? code + s + RESET : s);
  const inner = WIDTH - 4;
  const out = [];
  const row = (s = "") => out.push(c(CU, "│") + " " + pad(s, inner) + " " + c(CU, "│"));
  const rule = (label) => {
    const l = ` ${label} `;
    out.push(c(CU, "├─") + c(BOLD, l) + c(CU, "─".repeat(WIDTH - 2 - vis(l) - 1) + "┤"));
  };
  const kv = (k, v) => row(c(GREY, k.padEnd(9)) + v);
  out.push(c(CU, "╭" + "─".repeat(WIDTH - 2) + "╮"));
  row(c(CU, "█▀█ ▄▀█") + "   " + c(BOLD, "Ruthvik Anne"));
  row(c(CU, "█▀▄ █▀█") + "   " + "Software developer · Systems architect · Student");
  row("Vijayawada, India · B.Tech CSE, 2025–2029");
  row("Open to internships, research collaborations, product work");
  rule("numbers");
  row("782 commits · 156 PRs merged (252 opened) · 36 repos");
  row(c(DIM, "250K+ lines in checkouts incl. teammates; counted 13 Nov 2026"));
  rule("selected work");
  kv("AWAN", "sovereign, air-gapped AI platform (active)");
  kv("NEXUS", "multi-agent AI system (active)");
  kv("Armo", "AI-assisted OS for legal advocates (MVP design)");
  kv("Dawn", "runtime substrate (specs & contracts)");
  rule("stack");
  row("C# · TypeScript · Python · Next.js · FastAPI · PostgreSQL");
  rule("find me");
  kv("web", SITE.replace("https://", ""));
  row("github.com/Ruthvik-Anne · huggingface.co/ruthvikanne");
  kv("email", "anneruthvik9@gmail.com");
  out.push(c(CU, "╰" + "─".repeat(WIDTH - 2) + "╯"));
  return out;
}

/** Compact card as a string (for the HTML curl trailer). */
export function compactText({ color = true } = {}) {
  return build(color, true).join("\n") + "\n";
}
