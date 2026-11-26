#!/usr/bin/env node
/**
 * Site & Simulator verification script for 21CSC201J DSA Study Hub & Visual Lab.
 * Checks:
 *  1. `node --check` on every .js file (data/*.js, app.js, lab.js)
 *  2. Balanced MathJax delimiters ($, $$, \(, \), \[, \]) in data/*.js strings and HTML text
 *  3. index.html, revision.html, styles.css, lab.css rules:
 *     - OLED #000000 default theme + Light mode support + shared 'dsa-theme'
 *     - min-width: 0 in CSS
 *     - @media responsive rules (including desktop 2-col layout)
 *     - zero emoji characters in headings/UI strings
 *     - zero purple gradients
 *     - valid relative script/link/href targets
 *     - MathJax v3 cdnjs inclusion
 *  4. Independent verification of lab.js simulator engines on PYQ presets
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const require = createRequire(import.meta.url);

const errors = [];

function checkFileExists(rel) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    errors.push(`Missing file: ${rel}`);
    return null;
  }
  return full;
}

// 1. node --check on all .js files
const jsFiles = [
  "data/papers_2023_2024.js",
  "data/papers_2025_2026.js",
  "data/analysis_data.js",
  "data/videos_data.js",
  "data/study_guide_data.js",
  "app.js",
  "lab.js",
];

for (const rel of jsFiles) {
  const full = checkFileExists(rel);
  if (!full) continue;
  try {
    execFileSync(process.execPath, ["--check", full], { stdio: "pipe" });
  } catch (err) {
    errors.push(`${rel}: node --check failed:\n${err.stderr?.toString() || err.message}`);
  }
}

// 2. Balanced MathJax delimiter checker
function checkBalancedMath(text, ctx) {
  if (typeof text !== "string" || !text) return;
  // Strip escaped \$ so literal currency or shell dollars do not trip inline math
  let s = text.replace(/\\\$/g, "__ESC_DOLLAR__");
  // Skip code blocks / pre blocks if HTML/Markdown
  s = s.replace(/<pre[\s\S]*?<\/pre>/gi, "").replace(/<code[\s\S]*?<\/code>/gi, "");

  // Check \( ... \) and \[ ... \]
  let parenDepth = 0;
  let brackDepth = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "\\" && i + 1 < s.length) {
      const next = s[i + 1];
      if (next === "(") {
        parenDepth++;
        if (parenDepth > 1) errors.push(`${ctx}: nested or unclosed \\( before index ${i}`);
        i++;
      } else if (next === ")") {
        parenDepth--;
        if (parenDepth < 0) {
          errors.push(`${ctx}: unmatched \\) at index ${i}`);
          parenDepth = 0;
        }
        i++;
      } else if (next === "[") {
        brackDepth++;
        if (brackDepth > 1) errors.push(`${ctx}: nested or unclosed \\[ before index ${i}`);
        i++;
      } else if (next === "]") {
        brackDepth--;
        if (brackDepth < 0) {
          errors.push(`${ctx}: unmatched \\] at index ${i}`);
          brackDepth = 0;
        }
        i++;
      }
    }
  }
  if (parenDepth !== 0) errors.push(`${ctx}: unclosed \\( delimiter`);
  if (brackDepth !== 0) errors.push(`${ctx}: unclosed \\[ delimiter`);

  // Check $$ ... $$ then single $ ... $
  const noDisplay = s.replace(/\$\$([\s\S]*?)\$\$/g, "");
  if (noDisplay.includes("$$")) {
    errors.push(`${ctx}: unclosed $$ delimiter`);
  }
  const singleDollars = [...noDisplay.matchAll(/\$/g)];
  if (singleDollars.length % 2 !== 0) {
    errors.push(`${ctx}: unbalanced single $ inline math delimiter (count=${singleDollars.length}) in snippet: ${text.slice(0, 120)}`);
  }
}

function walkStrings(val, pathLabel, fn) {
  if (typeof val === "string") {
    fn(val, pathLabel);
  } else if (Array.isArray(val)) {
    val.forEach((item, idx) => walkStrings(item, `${pathLabel}[${idx}]`, fn));
  } else if (val && typeof val === "object") {
    for (const [k, v] of Object.entries(val)) {
      walkStrings(v, `${pathLabel}.${k}`, fn);
    }
  }
}

// Emoji detector: flags actual emoji codepoints & presentation selectors while allowing plain text/math/Casio glyphs (✓, ✕, ⌟)
const EMOJI_REGEX = /[\u{1F000}-\u{1FAFF}\u231A\u231B\u23E9-\u23FA\u{2600}-\u{26FF}\u{2B50}\u{2B55}\uFE0F\u2705\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF]/u;

function checkNoEmojis(text, ctx) {
  if (typeof text !== "string") return;
  const m = text.match(EMOJI_REGEX);
  if (m) {
    errors.push(`${ctx}: disallowed emoji/symbol character ${JSON.stringify(m[0])} (U+${m[0].codePointAt(0).toString(16).toUpperCase()})`);
  }
}

// Load data/*.js into sandbox to inspect all strings
const dataSandbox = { window: {} };
for (const rel of jsFiles.filter((f) => f.startsWith("data/"))) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) continue;
  try {
    vm.runInNewContext(fs.readFileSync(full, "utf8"), dataSandbox, { filename: rel });
  } catch (e) {
    errors.push(`${rel}: runtime error during evaluation: ${e.message}`);
  }
}

for (const [k, v] of Object.entries(dataSandbox.window)) {
  walkStrings(v, `window.${k}`, (str, label) => {
    if (!label.endsWith(".diagramSvg") && !label.endsWith(".url")) {
      checkBalancedMath(str, label);
    }
    checkNoEmojis(str, label);
  });
}

// 3. HTML & CSS & JS UI checks
const htmlFiles = ["index.html", "revision.html"];
for (const rel of htmlFiles) {
  const full = checkFileExists(rel);
  if (!full) continue;
  const html = fs.readFileSync(full, "utf8");

  // Relative link validation
  const attrMatches = [...html.matchAll(/(?:src|href)\s*=\s*"([^"]+)"/gi)];
  for (const m of attrMatches) {
    const target = m[1].trim();
    if (/^(https?:|mailto:|tel:|javascript:|#|data:)/i.test(target)) continue;
    const clean = target.split("#")[0].split("?")[0];
    if (!clean) continue;
    const targetPath = path.join(ROOT, clean);
    if (!fs.existsSync(targetPath)) {
      errors.push(`${rel}: broken relative link/src "${target}"`);
    }
  }

  // MathJax cdnjs check
  if (!html.includes("mathjax/3.2.2") && !html.includes("mathjax")) {
    errors.push(`${rel}: missing MathJax v3 script tag`);
  }

  // Check visible text outside <script>, <style>, <svg> for balanced MathJax and no emojis
  const stripped = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<svg[\s\S]*?<\/svg>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");
  checkBalancedMath(stripped, rel);
  checkNoEmojis(stripped, rel);
}

const cssFiles = ["styles.css", "lab.css"];
const PURPLE_GRADIENT_RE = /linear-gradient[^;]*(#(?:7c3aed|8b5cf6|a855f7|9333ea|6d28d9|c084fc|a78bfa|6366f1|4f46e5)|purple|violet|indigo|fuchsia|magenta)/i;

for (const rel of cssFiles) {
  const full = checkFileExists(rel);
  if (!full) continue;
  const css = fs.readFileSync(full, "utf8");

  if (!/#000000\b|#000\b/.test(css)) {
    errors.push(`${rel}: missing OLED true-black #000000 theme background`);
  }
  if (!/light/i.test(css)) {
    errors.push(`${rel}: missing Light mode CSS rules`);
  }
  if (!/min-width\s*:\s*0/.test(css)) {
    errors.push(`${rel}: missing min-width: 0 for grid/flex children`);
  }
  if (!/@media\s*\(/.test(css)) {
    errors.push(`${rel}: missing responsive @media queries`);
  }
  if (PURPLE_GRADIENT_RE.test(css)) {
    errors.push(`${rel}: disallowed purple gradient detected`);
  }
}

for (const rel of ["app.js", "lab.js"]) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) continue;
  const src = fs.readFileSync(full, "utf8");
  checkNoEmojis(src, rel);
  if (!src.includes("dsa-theme")) {
    errors.push(`${rel}: expected shared localStorage theme key 'dsa-theme'`);
  }
  if (!src.includes("typesetPromise")) {
    errors.push(`${rel}: missing MathJax.typesetPromise call for dynamic content`);
  }
}

// 4. Verify lab.js simulator engines on ALL PYQ presets
const labPath = path.join(ROOT, "lab.js");
if (fs.existsSync(labPath)) {
  const labSrc = fs.readFileSync(labPath, "utf8");
  for (const kw of ["Dijkstra", "Kruskal", "Prim", "Circular", "AVL", "Postfix"]) {
    if (!new RegExp(kw, "i").test(labSrc)) {
      errors.push(`lab.js: missing simulator implementation keyword '${kw}'`);
    }
  }

  try {
    const lab = require(labPath);

    // 4a. Infix -> Postfix & Postfix Evaluation presets
    const expectedInfix = {
      jun2025: { mode: "infix2postfix", val: "AB+CD+*" },
      nov2025: { mode: "infix2postfix", val: "ABC*+DE*-F+" },
      jul2025_18: { mode: "infix2postfix", val: "ABC/DE+*+F-" },
      dec2023: { mode: "infix2postfix", val: "ABC*DEF^/G*-H*+" },
      nov2024: { mode: "eval", val: 16 },
      jul2025_26: { mode: "eval", val: -19 },
      jul2023: { mode: "eval", val: 90 },
    };
    for (const [id, exp] of Object.entries(expectedInfix)) {
      const p = lab.INFIX_PRESETS.find((x) => x.id === id);
      if (!p) {
        errors.push(`lab.js: missing INFIX_PRESETS '${id}'`);
        continue;
      }
      if (exp.mode === "infix2postfix") {
        const res = lab.runInfixToPostfix(p.expr);
        if (!res.ok || res.postfixCompact !== exp.val) {
          errors.push(`lab.js INFIX '${id}': expected ${exp.val}, got ${res.postfixCompact}`);
        }
      } else {
        const res = lab.runPostfixEval(p.expr);
        if (!res.ok || res.result !== exp.val) {
          errors.push(`lab.js EVAL '${id}': expected ${exp.val}, got ${res.result}`);
        }
      }
    }

    // 4b. Circular Queue presets
    const expectedCQ = {
      jun2026_q12: { front: 2, rear: 0 },
      jul2025_q26: { front: 4, rear: 3 },
      dec2023_q11: { front: 6, rear: 0 },
    };
    for (const [id, exp] of Object.entries(expectedCQ)) {
      const p = lab.CQUEUE_PRESETS.find((x) => x.id === id);
      if (!p) {
        errors.push(`lab.js: missing CQUEUE_PRESETS '${id}'`);
        continue;
      }
      const res = lab.runCircularQueue(p);
      if (!res.ok || res.finalFront !== exp.front || res.finalRear !== exp.rear) {
        errors.push(`lab.js CQUEUE '${id}': expected F=${exp.front},R=${exp.rear}, got F=${res.finalFront},R=${res.finalRear}`);
      }
    }

    // 4c. BST & AVL Tree presets
    const expectedTrees = {
      nov2024_q27: {
        mode: "avl",
        rots: 4,
        inorder: [11, 22, 33, 44, 55, 66, 77, 88],
        rootVal: 44,
      },
      jul2025_26_q24a: {
        mode: "avl",
        inorder: [3, 4, 5, 8, 10, 11, 15, 16, 19, 22, 25, 29, 31],
      },
      jul2025_18_q24a: {
        mode: "avl",
        rots: 2,
        inorder: [9, 18, 19, 27, 63, 81, 99, 108],
      },
      dec2023_q24: {
        mode: "bst",
        rots: 0,
        inorder: [10, 12, 16, 32, 34, 39, 45, 54, 56, 67, 78, 81, 89, 93],
      },
    };
    for (const [id, exp] of Object.entries(expectedTrees)) {
      const p = lab.TREE_PRESETS.find((x) => x.id === id);
      if (!p) {
        errors.push(`lab.js: missing TREE_PRESETS '${id}'`);
        continue;
      }
      const res = lab.runTreeSequence(p.keysText, exp.mode);
      if (!res.ok) {
        errors.push(`lab.js TREE '${id}': failed (${res.error})`);
        continue;
      }
      if (exp.rots !== undefined && res.rotationLog.length !== exp.rots) {
        errors.push(`lab.js TREE '${id}': expected ${exp.rots} rotations, got ${res.rotationLog.length}`);
      }
      if (JSON.stringify(res.finalTraversals.ino) !== JSON.stringify(exp.inorder)) {
        errors.push(`lab.js TREE '${id}': inorder mismatch (got ${JSON.stringify(res.finalTraversals.ino)})`);
      }
      if (exp.rootVal !== undefined) {
        const lastRoot = res.steps[res.steps.length - 1].root;
        if (!lastRoot || lastRoot.val !== exp.rootVal) {
          errors.push(`lab.js TREE '${id}': expected root ${exp.rootVal}, got ${lastRoot?.val}`);
        }
      }
    }

    // 4d. Hashing presets
    const expectedHash = {
      nov2025_q24a: [10, 1, 6, 13, 11],
      jun2026_q15: [null, null, 30, 10, 17, null, 20],
      may2023_q26: [17, 28, 20, 19, 10, 5, 15, 12, 33],
      may2024_q26: [9679, 4371, null, 1323, 6173, 4344, null, null, 1989, 4199],
      dec2023_q28: [39, 48, 19, null, null, 15, null, 77, 8, 69],
    };
    for (const [id, expTable] of Object.entries(expectedHash)) {
      const p = lab.HASH_PRESETS.find((x) => x.id === id);
      if (!p) {
        errors.push(`lab.js: missing HASH_PRESETS '${id}'`);
        continue;
      }
      const res = lab.runHashing(p);
      const last = res.steps[res.steps.length - 1];
      if (!res.ok || JSON.stringify(last.table) !== JSON.stringify(expTable)) {
        errors.push(`lab.js HASH '${id}': expected ${JSON.stringify(expTable)}, got ${JSON.stringify(last?.table)}`);
      }
    }

    // 4e. Graph Traversals & Topological Sort presets
    const expectedGraph = {
      jul2025_18_q25a: ["0", "1", "3", "4", "2", "6", "5", "7", "8"],
      jul2024_q25b: ["A", "G", "B", "C", "D", "E", "F"],
      nov2025_q25a: ["A", "B", "C", "D", "E", "F"],
      may2024_q18: ["A", "B", "C", "E", "D", "F"],
    };
    for (const [id, expOrder] of Object.entries(expectedGraph)) {
      const p = lab.GRAPH_PRESETS.find((x) => x.id === id);
      if (!p) {
        errors.push(`lab.js: missing GRAPH_PRESETS '${id}'`);
        continue;
      }
      const res = lab.runGraphTraversal(p, p.defaultAlgo || "bfs", p.defaultStart);
      const last = res.steps[res.steps.length - 1];
      if (!res.ok || JSON.stringify(last.order) !== JSON.stringify(expOrder)) {
        errors.push(`lab.js GRAPH '${id}': expected ${JSON.stringify(expOrder)}, got ${JSON.stringify(last?.order)}`);
      }
    }

    // 4f. MST (Kruskal / Prim) & Dijkstra presets
    const expectedMst = {
      nov2025_q27: { algo: "dijkstra", dist: { "0": 0, "1": 4, "2": 12, "3": 19, "4": 21, "5": 11, "6": 9, "7": 8, "8": 14 } },
      dec2023_q26: { algo: "dijkstra", dist: { A: 0, B: 2, D: 7, E: 8, F: 9, C: 12 } },
      may2023_q27: { algo: "dijkstra", dist: { A: 0, B: 3, D: 4, C: 9, E: 5 } },
      jul2024_q26: { algo: "dijkstra", dist: { A: 0, B: 2, H: 4, E: 5, C: 6, D: 8 } },
      nov2024_q24b: { algo: "kruskal", cost: 36 },
      jul2025_18_q25b: { algo: "prim", cost: 10 },
      may2024_q25b: { algo: "kruskal", cost: 9 },
    };
    for (const [id, exp] of Object.entries(expectedMst)) {
      const p = lab.MST_PRESETS.find((x) => x.id === id);
      if (!p) {
        errors.push(`lab.js: missing MST_PRESETS '${id}'`);
        continue;
      }
      const fn = exp.algo === "dijkstra" ? lab.runDijkstra : exp.algo === "kruskal" ? lab.runKruskal : lab.runPrim;
      const res = fn(p, p.start);
      const last = res.steps[res.steps.length - 1];
      if (!res.ok) {
        errors.push(`lab.js MST '${id}': execution failed`);
        continue;
      }
      if (exp.dist) {
        for (const [node, d] of Object.entries(exp.dist)) {
          if (last.dist[node] !== d) {
            errors.push(`lab.js DIJKSTRA '${id}' node ${node}: expected ${d}, got ${last.dist[node]}`);
          }
        }
      } else if (last.totalCost !== exp.cost) {
        errors.push(`lab.js ${exp.algo.toUpperCase()} '${id}': expected totalCost=${exp.cost}, got ${last.totalCost}`);
      }
    }
  } catch (err) {
    errors.push(`lab.js engine test crashed: ${err.message}`);
  }
}

// 5. Cross-check index.html & revision.html links, Pomodoro bar & unit colors
for (const rel of ["index.html", "revision.html"]) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) continue;
  const html = fs.readFileSync(full, "utf8");
  if (!/pomodoro/i.test(html)) {
    errors.push(`${rel}: missing Pomodoro timer widget`);
  }
}
const allCss = ["styles.css", "lab.css"]
  .map((f) => (fs.existsSync(path.join(ROOT, f)) ? fs.readFileSync(path.join(ROOT, f), "utf8") : ""))
  .join("\n");
for (const color of ["#38bdf8", "#34d399", "#fbbf24", "#fb7185", "#60a5fa"]) {
  if (!allCss.toLowerCase().includes(color)) {
    errors.push(`CSS: missing required unit accent color ${color}`);
  }
}

if (errors.length > 0) {
  console.error(`[FAIL] verify_site.mjs found ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log("[PASS] verify_site.mjs: JS syntax, MathJax delimiters, OLED/Light CSS, links, emoji/gradient rules, and all 30 lab.js PYQ simulator presets passed.");
