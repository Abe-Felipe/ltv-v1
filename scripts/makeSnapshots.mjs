#!/usr/bin/env node
/**
 * makeSnapshots.mjs
 * Gera REPO_SNAPSHOT_*.md com amostragem para arquivos grandes e paginação por linhas/bytes.
 *
 * Uso:
 *   node scripts/makeSnapshots.mjs
 *   node scripts/makeSnapshots.mjs --limit 1500 --head 800 --mid 300 --tail 600 --pageLines 180000 --pageBytes 3000000
 *   node scripts/makeSnapshots.mjs --include 'src/**' --exclude 'public/**' --outPrefix 'SNAPSHOT'
 */

import { execSync } from "node:child_process";
import { createWriteStream, statSync, readFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { join, relative } from "node:path";
import process from "node:process";

const DEFAULTS = {
  limit: 1500, // até N linhas: inclui arquivo inteiro
  head: 800, // linhas iniciais quando > limit
  mid: 300, // linhas centrais quando > limit
  tail: 600, // linhas finais quando > limit
  pageLines: 180_000, // máx. de linhas por snapshot
  pageBytes: 3_000_000, // máx. de bytes por snapshot
  outDir: ".", // onde salvar
  outPrefix: "REPO_SNAPSHOT",
  include: [], // globs simples (prefixos) p/ incluir
  exclude: [
    "node_modules/",
    ".next/",
    "dist/",
    "build/",
    "coverage/",
    ".git/",
    "tmp/",
    "public/*.png",
    "public/*.jpg",
    "public/*.jpeg",
    "public/*.gif",
    "public/*.svg",
    "*.map",
  ],
};

function parseArgs(argv) {
  const args = { ...DEFAULTS };
  for (let i = 2; i < argv.length; i++) {
    const [k, vRaw] = argv[i].split("=");
    const key = k.replace(/^--/, "");
    const v = vRaw ?? argv[i + 1];
    if (
      ["limit", "head", "mid", "tail", "pageLines", "pageBytes"].includes(key)
    ) {
      args[key] = Number(v);
      if (vRaw == null) i++;
    } else if (["outDir", "outPrefix"].includes(key)) {
      args[key] = v;
      if (vRaw == null) i++;
    } else if (key === "include") {
      args.include.push(v);
      if (vRaw == null) i++;
    } else if (key === "exclude") {
      args.exclude.push(v);
      if (vRaw == null) i++;
    }
  }
  return args;
}

function listGitFiles() {
  const out = execSync("git ls-files", { encoding: "utf8" });
  return out
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function matchesPattern(path, pattern) {
  // Suporte simples a: prefixo "dir/", sufixo "*.ext" em public/
  if (pattern.endsWith("/")) return path.startsWith(pattern);
  if (pattern.includes("*")) {
    const [base, ext] = pattern.split("*");
    if (base && !path.startsWith(base)) return false;
    if (ext && !path.endsWith(ext)) return false;
    return true;
  }
  return path === pattern || path.startsWith(pattern);
}

function shouldInclude(file, includes, excludes) {
  // Exclude ganha do include
  if (excludes.some((p) => matchesPattern(file, p))) return false;
  if (includes.length === 0) return true;
  return includes.some((p) => matchesPattern(file, p));
}

function countLines(text) {
  // conta quebras de linha
  return text === "" ? 0 : text.split("\n").length;
}

function sliceLines(text, start, end) {
  const lines = text.split("\n");
  // start/end 1-based inclusive
  const s = Math.max(1, start);
  const e = Math.min(lines.length, end);
  return lines.slice(s - 1, e).join("\n");
}

function middleWindowStart(total, mid) {
  const half = Math.floor(total / 2);
  const start = Math.max(1, half - Math.floor(mid / 2));
  return start;
}

function humanKB(bytes) {
  return (bytes / 1024).toFixed(1) + " KB";
}

function openPageWriters(baseDir, prefix) {
  let idx = 1;
  let current = {
    idx,
    stream: createWriteStream(join(baseDir, `${prefix}_${idx}.md`), {
      encoding: "utf8",
    }),
    lineCount: 0,
    byteCount: 0,
    filesCount: 0,
    indexEntries: [],
  };

  function rotate() {
    current.stream.end();
    idx += 1;
    current = {
      idx,
      stream: createWriteStream(join(baseDir, `${prefix}_${idx}.md`), {
        encoding: "utf8",
      }),
      lineCount: 0,
      byteCount: 0,
      filesCount: 0,
      indexEntries: [],
    };
    writeHeader(current);
  }

  function writeHeader(cur) {
    const header =
      `# ${prefix} ${cur.idx}\n\n` +
      `> Snapshot automático do repositório. Use este arquivo como **única fonte** para o Copilot.\n\n` +
      `## Índice\n\n`;
    cur.stream.write(header);
    cur.byteCount += Buffer.byteLength(header, "utf8");
    cur.lineCount += countLines(header);
  }

  function flushIndex(cur) {
    if (cur.indexEntries.length === 0) return;
    const idxText =
      cur.indexEntries.map((e) => `- [${e.title}](#${e.anchor})`).join("\n") +
      "\n\n---\n";
    cur.stream.write(idxText);
    cur.byteCount += Buffer.byteLength(idxText, "utf8");
    cur.lineCount += countLines(idxText);
  }

  function addSection(title, body) {
    const anchor = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    const heading = `\n\n### ${title}\n\n`;
    const content = body.endsWith("\n") ? body : body + "\n";
    current.indexEntries.push({ title, anchor });
    current.stream.write(heading + content);
    current.byteCount += Buffer.byteLength(heading + content, "utf8");
    current.lineCount += countLines(heading + content);
    current.filesCount += 1;
  }

  writeHeader(current);

  return {
    get current() {
      return current;
    },
    rotate,
    flushIndex,
    addSection,
  };
}

function main() {
  const args = parseArgs(process.argv);
  mkdirSync(args.outDir, { recursive: true });

  const files = listGitFiles()
    .filter((f) => f) // non-empty
    .filter((f) => shouldInclude(f, args.include, args.exclude));

  const writers = openPageWriters(args.outDir, args.outPrefix);

  for (const file of files) {
    let content = "";
    try {
      // binários grandes podem explodir memória; se for binário, pule
      const st = statSync(file);
      if (st.size > 20 * 1024 * 1024) {
        // >20MB: ignorar com aviso
        const body = `**IGNORADO (>${humanKB(st.size)}):** \`${file}\`\n`;
        writers.addSection(`FILE: ${file}`, body);
        continue;
      }
      content = readFileSync(file, "utf8");
    } catch (e) {
      const body = `**ERRO AO LER:** \`${file}\`\n\n\`\`\`\n${String(
        e
      )}\n\`\`\`\n`;
      writers.addSection(`FILE: ${file}`, body);
      continue;
    }

    const totalLines = countLines(content);
    let snippet = "";

    if (totalLines <= args.limit) {
      snippet += "```text\n";
      snippet += `----- FULL (<=${args.limit} lines) -----\n`;
      snippet += content;
      snippet += "\n```";
    } else {
      const headPart = sliceLines(content, 1, args.head);
      const midStart = middleWindowStart(totalLines, args.mid);
      const midEnd = midStart + args.mid - 1;
      const midPart = sliceLines(content, midStart, midEnd);
      const tailPart = sliceLines(
        content,
        totalLines - args.tail + 1,
        totalLines
      );
      snippet += "```text\n";
      snippet += `----- BEGIN (first ${args.head}) -----\n`;
      snippet += headPart + "\n";
      snippet += `----- MIDDLE (${midStart}..${midEnd}) -----\n`;
      snippet += midPart + "\n";
      snippet += `----- END (last ${args.tail}) -----\n`;
      snippet += tailPart + "\n";
      snippet += "```";
    }

    const rel = relative(process.cwd(), file);
    const sectionTitle = `FILE: ${rel}`;
    const chunk = `===== ${sectionTitle} =====\n\n${snippet}\n`;

    // paginação por linhas/bytes (se qualquer limite estourar, rotaciona antes de escrever)
    const linesToAdd =
      countLines(`\n\n### ${sectionTitle}\n\n`) + countLines(snippet) + 2;
    const bytesToAdd = Buffer.byteLength(
      `\n\n### ${sectionTitle}\n\n${snippet}\n`,
      "utf8"
    );

    if (
      writers.current.lineCount + linesToAdd > args.pageLines ||
      writers.current.byteCount + bytesToAdd > args.pageBytes
    ) {
      writers.flushIndex(writers.current);
      writers.rotate();
    }

    writers.addSection(sectionTitle, snippet);
  }

  writers.flushIndex(writers.current);

  // Sumário final no console
  console.log(
    `✅ Snapshots gerados em "${args.outDir}" com prefixo "${args.outPrefix}_#.md"`
  );
}

main();
