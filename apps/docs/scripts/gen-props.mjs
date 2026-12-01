// Reads the component source with react-docgen-typescript and writes the props tables
// shown on each component page. Runs before every dev/build, so docs never drift from code.
import { withCustomConfig } from 'react-docgen-typescript';
import { writeFileSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const pkg = join(here, '../../../packages/react');
const dir = join(pkg, 'src/components');

const files = readdirSync(dir)
  .filter((d) => statSync(join(dir, d)).isDirectory())
  .map((d) => join(dir, d, `${d}.tsx`));

const parser = withCustomConfig(join(pkg, 'tsconfig.json'), {
  shouldExtractLiteralValuesFromEnum: true,
  shouldRemoveUndefinedFromOptional: true,
  savePropValueAsString: true,
  // Keep our own props and the most useful React Aria ones; drop DOM/ARIA noise.
  propFilter: (prop) => {
    const from = prop.parent?.fileName ?? '';
    if (from.includes('packages/react/src')) return true;
    const keep = ['isDisabled', 'isRequired', 'isInvalid', 'isReadOnly', 'isPending', 'onPress', 'onChange', 'value', 'defaultValue',
      'isSelected', 'defaultSelected', 'isIndeterminate', 'href', 'type', 'name', 'autoFocus', 'validate', 'maxLength', 'inputMode',
      'orientation', 'aria-label', 'onRemove', 'onClose'];
    return keep.includes(prop.name) && !from.includes('@types/react');
  },
});

const out = {};
for (const doc of parser.parse(files)) {
  out[doc.displayName] = {
    description: doc.description,
    props: Object.values(doc.props)
      .map((p) => ({
        name: p.name,
        type: p.type?.raw ?? p.type?.name,
        values: p.type?.value?.map?.((v) => v.value) ?? null,
        default: p.defaultValue?.value ?? null,
        required: p.required,
        description: p.description,
      }))
      .sort((a, b) => Number(b.required) - Number(a.required)),
  };
}
mkdirSync(join(here, '../src/generated'), { recursive: true });
writeFileSync(join(here, '../src/generated/props.json'), JSON.stringify(out, null, 2));
console.log('props:', Object.keys(out).join(', '));
