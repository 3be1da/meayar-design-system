// MEAYAR Token Export — writes the same JSON files that live in packages/tokens/src.
// Run in "Foundations - MEAYAR": Plugins → Development → Import plugin from manifest… → choose this folder.

const COLLECTIONS = {
  Primitives: 'primitives.json',
  Typography: 'typography.json',
  Semantic: 'semantic.json',
  'Component Radius': 'component-radius.json',
  'Component Colors': 'component-colors.json',
};
const PREFIX = { Primitives: 'P', Typography: 'T', Semantic: 'S', 'Component Radius': 'R', 'Component Colors': 'C' };

const hex = (c) => {
  const h = (x) => Math.round(x * 255).toString(16).padStart(2, '0');
  return '#' + h(c.r) + h(c.g) + h(c.b) + (c.a !== undefined && c.a < 1 ? h(c.a) : '');
};

async function run() {
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const vars = await figma.variables.getLocalVariablesAsync();
  const byId = Object.fromEntries(vars.map((v) => [v.id, v]));
  const colById = Object.fromEntries(collections.map((c) => [c.id, c]));

  const value = (v) => {
    if (v && typeof v === 'object' && v.type === 'VARIABLE_ALIAS') {
      const t = byId[v.id];
      if (!t) return 'MISSING';
      return PREFIX[colById[t.variableCollectionId].name] + ':' + t.name;
    }
    if (v && typeof v === 'object' && 'r' in v) return hex(v);
    return v;
  };
  const type = (v) => (v.resolvedType === 'COLOR' ? 'C' : v.resolvedType === 'FLOAT' ? 'F' : 'S');

  const files = {};
  for (const c of collections) {
    const file = COLLECTIONS[c.name];
    if (!file) continue;
    const out = c.name === 'Component Colors' ? { vars: {} } : { modes: c.modes.map((m) => m.name), vars: {} };
    for (const id of c.variableIds) {
      const v = byId[id];
      if (c.name === 'Component Colors') out.vars[v.name] = value(v.valuesByMode[c.modes[0].modeId]);
      else out.vars[v.name] = [type(v), ...c.modes.map((m) => value(v.valuesByMode[m.modeId]))];
    }
    files[file] = JSON.stringify(out, null, 2) + '\n';
  }

  // Effect styles → styles.json "effects"
  const effects = {};
  for (const s of await figma.getLocalEffectStylesAsync()) {
    const key = s.name.replace(/^Shadow\//, '').replace('Focused/Brand', 'focus-brand').replace('Focused/Neutral', 'focus-neutral');
    effects[key] = s.effects
      .filter((e) => e.type === 'DROP_SHADOW')
      .map((e) => [e.offset.x, e.offset.y, e.radius, e.spread || 0, e.boundVariables && e.boundVariables.color ? byId[e.boundVariables.color.id].name : hex(e.color)]);
  }
  const styles = {
    $description: 'Figma Text Styles and Effect Styles.',
    text: {
      sizes: ['heading-xl', 'heading-lg', 'heading-md', 'heading-sm', 'heading-xs', 'heading-2xs', 'text-xl', 'text-lg', 'text-md', 'text-sm', 'text-xs', 'text-2xs'],
      weights: { regular: 400, medium: 500, bold: 700 },
    },
    effects,
  };
  files['styles.json'] = JSON.stringify(styles, null, 2) + '\n';

  figma.showUI(__html__, { width: 420, height: 260 });
  figma.ui.postMessage({ files });
}

run().catch((e) => figma.closePlugin('Export failed: ' + e.message));
figma.ui.onmessage = (m) => m === 'close' && figma.closePlugin();
