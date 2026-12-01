// Builds MEAYAR design tokens from the Figma export in ../src into ../dist.
// No dependencies. Run: node scripts/build.mjs
//
// Outputs
//   dist/tokens.css      CSS custom properties (light default, [data-theme=dark], [data-font=ibm],
//                        responsive typography for Tablet/Mobile) + text style utility classes
//   dist/index.js/.d.ts  `vars` (CSS var references) and `values` (resolved values) for JS/TS
//   dist/tokens.dtcg.json  W3C Design Tokens format, for Style Dictionary / Tokens Studio

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => JSON.parse(readFileSync(join(root, 'src', f), 'utf8'));

const primitives = read('primitives.json');
const typography = read('typography.json');
const semantic = read('semantic.json');
const radius = read('component-radius.json');
const componentColors = read('component-colors.json');
const styles = read('styles.json');

// ---------------------------------------------------------------------------
// Accessibility overrides (audit 2026-10-28). These Figma values fail WCAG 2.1 AA contrast
// (1.4.3: 4.5:1 for text). Applied here until they are changed in Figma; listed in
// docs/audit-2026-10-28.md. Remove an entry once Figma is updated.
// ---------------------------------------------------------------------------
export const A11Y_OVERRIDES = {
  semanticDark: {
    'Background/brand': 'P:Color/Primary-SY/300', // white text 4.25 → 4.63
    'Background/brand-hover': 'P:Color/Primary-SY/400',
  },
  components: {
    'Input/Text/placeholder': 'P:Color/Neutral/500', // 2.28 → 5.17
    'Input/Text/text-left': 'P:Color/Neutral/500', // prefixes/suffixes 3.55 → 5.17
    'Stats/Text/description': 'P:Color/Neutral/500',
    'Tags/Text/blue-secondary-outlined': 'P:Color/Blue/600', // 3.91 → 5.33
    'Tags/Icon/blue-secondary-outlined': 'P:Color/Blue/600',
    'Tags/Text/gold-secondary-outlined': 'P:Color/Secondary-SY/700', // 3.13 → 4.88
    'Tags/Icon/gold-secondary-outlined': 'P:Color/Secondary-SY/700',
    'Tags/Background/green-filled': 'P:Color/Green/700', // white text 2.71 → 5.81
    'Tags/Background/blue-filled': 'P:Color/Blue/600', // white text 3.62 → 5.88
  },
};
for (const [n, ref] of Object.entries(A11Y_OVERRIDES.semanticDark)) semantic.vars[n][2] = ref;
for (const [n, ref] of Object.entries(A11Y_OVERRIDES.components)) componentColors.vars[n] = ref;

export const BREAKPOINTS = { tablet: 1023, mobile: 767 };
const FONT_FALLBACK = '"IBM Plex Sans Arabic", system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif';
const WEIGHTS = { Regular: 400, Medium: 500, Bold: 700 };

const kebab = (s) => s.trim().toLowerCase().replace(/[\s/]+/g, '-');

// --- CSS variable names (match the Code Syntax set in Figma Dev Mode) ---
const nameOf = {
  P: (n) => `--${kebab(n)}`,
  T: (n) => `--${kebab(n)}`,
  S: (n) => `--color-${kebab(n)}`,
  R: (n) => `--${kebab(n)}`,
  C: (n) => `--${kebab(n)}`,
};
const collections = { P: primitives.vars, T: typography.vars, S: semantic.vars, R: radius.vars, C: componentColors.vars };

function refVar(ref) {
  const [col, ...rest] = ref.split(':');
  const name = rest.join(':');
  if (!collections[col] || !(name in collections[col])) throw new Error(`Unresolved alias ${ref}`);
  return `var(${nameOf[col](name)})`;
}
const isRef = (v) => typeof v === 'string' && /^[PTSRC]:/.test(v);

function cssValue(type, name, v) {
  if (isRef(v)) return refVar(v);
  if (type === 'F') return v === 0 ? '0' : `${v}px`;
  if (type === 'S') {
    if (name.includes('Font Weight')) return String(WEIGHTS[v] ?? v);
    if (name.includes('Font Family')) return `"${v}", ${FONT_FALLBACK}`;
    return `"${v}"`;
  }
  return v; // colors
}

// --- Resolve to raw values (for JS + DTCG) ---
function resolve(ref, modeIndex = 0) {
  const [col, ...rest] = ref.split(':');
  const name = rest.join(':');
  const entry = collections[col][name];
  let v = Array.isArray(entry) ? entry[1 + Math.min(modeIndex, entry.length - 2)] : entry;
  return isRef(v) ? resolve(v, col === 'S' || col === 'T' ? 0 : modeIndex) : v;
}

// --- Build CSS ---
const decl = (k, v) => `  ${k}: ${v};`;
const blocks = [];

// :root — defaults
const rootLines = [];
rootLines.push('  /* Primitives */');
for (const [n, [t, v]] of Object.entries(primitives.vars)) rootLines.push(decl(nameOf.P(n), cssValue(t, n, v)));
rootLines.push('', '  /* Typography — Desktop */');
for (const [n, [t, v]] of Object.entries(typography.vars)) rootLines.push(decl(nameOf.T(n), cssValue(t, n, v)));
rootLines.push('', '  /* Semantic — Light */');
for (const [n, [t, v]] of Object.entries(semantic.vars)) rootLines.push(decl(nameOf.S(n), cssValue(t, n, v)));
rootLines.push('', '  /* Component Radius */');
for (const [n, [t, v]] of Object.entries(radius.vars)) rootLines.push(decl(nameOf.R(n), cssValue(t, n, v)));
blocks.push(`:root {\n${rootLines.join('\n')}\n}`);

// Tokens that alias other tokens are re-declared on every themed scope, because CSS resolves
// var() where a custom property is declared. This lets data-theme / data-font work on any
// sub-tree (a card, a story, a preview), not only on <html>.
const aliasLines = ['  /* Component Colors */'];
for (const [n, v] of Object.entries(componentColors.vars)) aliasLines.push(decl(nameOf.C(n), refVar(v)));
aliasLines.push('', '  /* Effects */');
for (const [n, layers] of Object.entries(styles.effects)) {
  const ordered = n.startsWith('focus') ? [...layers].reverse() : layers; // inner white ring paints on top
  const value = ordered.map(([x, y, b, s, c]) => `${x}px ${y}px ${b}px ${s}px ${refVar('P:' + c)}`).join(', ');
  aliasLines.push(decl(`--shadow-${n}`, value));
}
aliasLines.push('', '  /* Font family shortcut */');
aliasLines.push(decl('--font-family', 'var(--typography-raw-font-family-font-family)'));
blocks.push(`:root,\n[data-theme],\n[data-font] {\n${aliasLines.join('\n')}\n}`);


// Dark theme
// Legacy Component Colors alias Primitives directly (audit item 5), so they can't follow Light/Dark.
// Until they are re-aliased in Figma, dark mode remaps each one to the Semantic role it plays.
// Light mode is untouched, so it stays identical to Figma.
function darkRoleFor(name, primRef) {
  const [, role] = name.split('/'); // Text | Icon | Background | Border | Color
  const p = primRef.replace(/^P:Color\//, '');
  const [family, stepRaw] = p.split('/');
  const step = Number(stepRaw);
  const isWhite = p === 'Base/white';
  const isBlack = p === 'Base/black';
  const brand = family === 'Primary-SY';
  // Status hues on text/icons: use the lighter Semantic status text in dark
  const STATUS = { Red: 'S:Text/error', Green: 'S:Text/success', Yellow: 'S:Text/warning', Blue: 'S:Text/info', 'Secondary-SY': 'P:Color/Secondary-SY/300' };
  if ((role === 'Text' || role === 'Icon') && STATUS[family]) return step >= 400 ? STATUS[family] : role === 'Text' ? 'S:Text/disabled' : 'S:Icon/disabled';
  if (family === 'Tertiary-SY') return null;
  if (role === 'Border' && STATUS[family]) return null; // colored outlines read on both themes
  if (brand && role === 'Background' && step >= 200) return /hover/.test(name) ? 'S:Background/brand-hover' : 'S:Background/brand';
  switch (role) {
    case 'Text':
      if (isWhite) return null; // text on filled/brand surfaces
      if (isBlack || (family === 'Neutral' && step >= 600) || (family === 'Gray' && step >= 600)) return 'S:Text/primary';
      if (brand) return 'S:Text/brand';
      if (step >= 400) return 'S:Text/tertiary';
      return 'S:Text/disabled';
    case 'Icon':
      if (isWhite) return null;
      if (isBlack || step >= 700) return 'S:Icon/primary';
      if (brand) return step <= 25 ? null : 'S:Icon/brand';
      if (step >= 400) return 'S:Icon/secondary';
      return 'S:Icon/disabled';
    case 'Background':
      if (isWhite) return 'S:Background/surface';
      if (isBlack) return 'S:Background/inverse';
      if (brand) return step <= 25 ? 'S:Background/brand-subtle' : null;
      if ((family === 'Neutral' || family === 'Gray') && step <= 50) return 'S:Background/subtle';
      if ((family === 'Neutral' || family === 'Gray') && step <= 200) return 'S:Background/muted';
      if (family === 'Red' && step <= 50) return 'S:Background/error-subtle';
      if (family === 'Green' && step <= 50) return 'S:Background/success-subtle';
      if (family === 'Yellow' && step <= 50) return 'S:Background/warning-subtle';
      if (family === 'Blue' && step <= 50) return 'S:Background/info-subtle';
      if (family === 'Secondary-SY' && step <= 50) return 'S:Background/muted';
      return null;
    case 'Border':
      if (isWhite) return 'S:Background/surface'; // avatar rings etc. blend with the surface
      if (isBlack) return 'S:Border/strong';
      if (brand) return 'S:Border/brand';
      if (step <= 100) return 'S:Border/subtle';
      if (step <= 300) return 'S:Border/default';
      return 'S:Border/strong';
    default:
      return null;
  }
}
const darkComponentLines = [];
for (const [n, v] of Object.entries(componentColors.vars)) {
  if (!v.startsWith('P:')) continue;
  if (n.startsWith('Official Banner/')) continue; // always dark green, in both themes
  const role = darkRoleFor(n, v);
  if (role) darkComponentLines.push(decl(nameOf.C(n), refVar(role)));
}

const darkLines = [
  ...Object.entries(semantic.vars).map(([n, [t, , d]]) => decl(nameOf.S(n), cssValue(t, n, d))),
  '',
  '  /* Legacy Component Colors → Semantic roles (dark only; see build.mjs) */',
  ...darkComponentLines,
];
blocks.push(`/* Dark theme: <html data-theme="dark"> */\n[data-theme="dark"] {\n  color-scheme: dark;\n${darkLines.join('\n')}\n}`);
blocks.push(`/* Follow OS setting: <html data-theme="system"> (or "auto") */\n@media (prefers-color-scheme: dark) {\n  :is([data-theme="system"], [data-theme="auto"]) {\n    color-scheme: dark;\n${darkLines.map((l) => '  ' + l).join('\n')}\n  }\n}`);

// Alternate font mode (Primitives mode "IBM Arabic")
const fontLines = Object.entries(primitives.vars)
  .filter(([n, [t, a, b]]) => a !== b && n.includes('Font Family'))
  .map(([n, [t, , b]]) => decl(nameOf.P(n), cssValue(t, n, b)));
blocks.push(`/* Alternate font: <html data-font="ibm"> */\n[data-font="ibm"] {\n${fontLines.join('\n')}\n}`);
// Default font mode, so a nested <MeayarProvider font="qomra"> can switch back inside an IBM parent
const qomraLines = Object.entries(primitives.vars)
  .filter(([n, [t, a, b]]) => a !== b && n.includes('Font Family'))
  .map(([n, [t, a]]) => decl(nameOf.P(n), cssValue(t, n, a)));
blocks.push(`[data-font="qomra"] {\n${qomraLines.join('\n')}\n}`);

// Responsive typography
for (const [i, bp] of [[1, BREAKPOINTS.tablet], [2, BREAKPOINTS.mobile]]) {
  const lines = Object.entries(typography.vars)
    .filter(([, vals]) => vals[1 + i] !== vals[1])
    .map(([n, vals]) => '  ' + decl(nameOf.T(n), cssValue(vals[0], n, vals[1 + i])));
  blocks.push(`/* Typography — ${typography.modes[i]} */\n@media (max-width: ${bp}px) {\n  :root {\n${lines.join('\n')}\n  }\n}`);
}

// Text style utility classes: .ds-text-md-regular, .ds-heading-xl-bold …
const textCss = [];
for (const size of styles.text.sizes) {
  const [group] = size.split('-');
  const g = group === 'heading' ? 'Heading' : 'Text';
  for (const [w, num] of Object.entries(styles.text.weights)) {
    textCss.push(
      `.ds-${size}-${w} {\n  font-family: var(--font-family);\n  font-size: var(--font-size-${g.toLowerCase()}-${size});\n  line-height: var(--line-height-${g.toLowerCase()}-${size});\n  font-weight: ${num};\n  letter-spacing: 0;\n}`,
    );
  }
}

const header = `/* MEAYAR Design Tokens — generated from Figma "Foundations - MEAYAR". Do not edit by hand. */\n`;
const css = header + blocks.join('\n\n') + '\n';
const textStyles = header + textCss.join('\n') + '\n';

// --- JS map ---
const setPath = (obj, path, val) => {
  const keys = path.split('/').map((k) => k.trim());
  let o = obj;
  keys.slice(0, -1).forEach((k) => (o = o[k] ??= {}));
  o[keys.at(-1)] = val;
};
const vars = { primitives: {}, typography: {}, semantic: {}, radius: {}, components: {}, shadow: {} };
const values = { primitives: {}, semantic: { light: {}, dark: {} }, typography: { desktop: {}, tablet: {}, mobile: {} } };
for (const n of Object.keys(primitives.vars)) {
  setPath(vars.primitives, n, `var(${nameOf.P(n)})`);
  setPath(values.primitives, n, primitives.vars[n][1]);
}
for (const n of Object.keys(typography.vars)) {
  setPath(vars.typography, n, `var(${nameOf.T(n)})`);
  ['desktop', 'tablet', 'mobile'].forEach((m, i) => {
    const v = typography.vars[n][1 + i];
    setPath(values.typography[m], n, isRef(v) ? resolve(v) : v);
  });
}
for (const n of Object.keys(semantic.vars)) {
  setPath(vars.semantic, n, `var(${nameOf.S(n)})`);
  setPath(values.semantic.light, n, resolve(semantic.vars[n][1]));
  setPath(values.semantic.dark, n, resolve(semantic.vars[n][2]));
}
for (const n of Object.keys(radius.vars)) setPath(vars.radius, n, `var(${nameOf.R(n)})`);
for (const n of Object.keys(componentColors.vars)) setPath(vars.components, n, `var(${nameOf.C(n)})`);
for (const n of Object.keys(styles.effects)) vars.shadow[n] = `var(--shadow-${n})`;

const js = `// Generated — do not edit.\nexport const vars = ${JSON.stringify(vars, null, 2)};\nexport const values = ${JSON.stringify(values, null, 2)};\nexport const breakpoints = ${JSON.stringify(BREAKPOINTS)};\n`;
const dts = `// Generated — do not edit.\nexport declare const vars: ${JSON.stringify(vars, null, 2).replace(/"var\([^"]+\)"/g, 'string')};\nexport declare const values: ${JSON.stringify(values, null, 2).replace(/: "[^"]*"/g, ': string').replace(/: -?\d+(\.\d+)?/g, ': number')};\nexport declare const breakpoints: { tablet: number; mobile: number };\n`;

// --- DTCG ---
const dtcg = {};
const dtcgType = (t, n) => (t === 'C' ? 'color' : t === 'F' ? 'dimension' : n.includes('Family') ? 'fontFamily' : n.includes('Weight') ? 'fontWeight' : 'string');
const dtcgRef = (ref) => {
  const [col, ...rest] = ref.split(':');
  const prefix = { P: 'primitives', T: 'typography', S: 'semantic', R: 'radius', C: 'components' }[col];
  return `{${prefix}.${rest.join(':').split('/').map((k) => k.trim()).join('.')}}`;
};
const dtcgVal = (t, n, v) => (isRef(v) ? dtcgRef(v) : t === 'F' ? `${v}px` : t === 'S' && n.includes('Weight') ? WEIGHTS[v] : v);
const put = (top, n, token) => setPath((dtcg[top] ??= {}), n, token);
for (const [n, [t, a, b]] of Object.entries(primitives.vars))
  put('primitives', n, { $type: dtcgType(t, n), $value: dtcgVal(t, n, a), ...(a !== b ? { $extensions: { 'com.figma.modes': { 'IBM Arabic': dtcgVal(t, n, b) } } } : {}) });
for (const [n, [t, d, tb, m]] of Object.entries(typography.vars))
  put('typography', n, { $type: 'dimension', $value: dtcgVal(t, n, d), $extensions: { 'com.figma.modes': { Tablet: dtcgVal(t, n, tb), Mobile: dtcgVal(t, n, m) } } });
for (const [n, [t, l, d]] of Object.entries(semantic.vars))
  put('semantic', n, { $type: 'color', $value: dtcgRef(l), $extensions: { 'com.figma.modes': { Dark: dtcgRef(d) } } });
for (const [n, [t, v]] of Object.entries(radius.vars)) put('radius', n, { $type: 'dimension', $value: dtcgRef(v) });
for (const [n, v] of Object.entries(componentColors.vars)) put('components', n, { $type: 'color', $value: dtcgRef(v) });

// --- Write ---
const dist = join(root, 'dist');
mkdirSync(dist, { recursive: true });
writeFileSync(join(dist, 'tokens.css'), css);
writeFileSync(join(dist, 'text-styles.css'), textStyles);
writeFileSync(join(dist, 'index.js'), js);
writeFileSync(join(dist, 'index.d.ts'), dts);
writeFileSync(join(dist, 'tokens.dtcg.json'), JSON.stringify(dtcg, null, 2));

const counts = {
  primitives: Object.keys(primitives.vars).length,
  typography: Object.keys(typography.vars).length,
  semantic: Object.keys(semantic.vars).length,
  radius: Object.keys(radius.vars).length,
  componentColors: Object.keys(componentColors.vars).length,
  effects: Object.keys(styles.effects).length,
  textStyles: textCss.length,
};
console.log('Built tokens:', counts);
