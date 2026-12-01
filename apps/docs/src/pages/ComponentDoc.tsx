import type { ReactNode } from 'react';
import { Tag } from '@meayar/react';
import { RiFigmaLine, RiShieldCheckLine } from '@remixicon/react';
import { PageHeader, Preview, H2, H3, P, UL, CodeBlock, PropsTable, C } from '../site/Doc';
import componentColors from '@meayar/tokens/src/component-colors.json';
import s from './pages.module.css';

export interface ComponentDocProps {
  title: string;
  en: string;
  description: ReactNode;
  figma?: string;
  /** React Aria component this is built on, for the "Built on" link. */
  aria?: { name: string; url: string };
  demo: string;
  /** Preview height for demos with menus that open downwards. */
  demoMinHeight?: number;
  imports: string;
  usage: string;
  examples: { title: string; description?: ReactNode; name: string; align?: 'center' | 'start'; minHeight?: number }[];
  a11y: ReactNode[];
  props: string[];
  /** Prefix of Figma Component Colors, e.g. "Button/". */
  tokens?: string;
  children?: ReactNode;
}

const kebab = (n: string) => '--' + n.trim().toLowerCase().replace(/[\s/]+/g, '-');

export function ComponentDoc(d: ComponentDocProps) {
  const tokenNames = d.tokens
    ? Object.keys((componentColors as { vars: Record<string, string> }).vars).filter((n) => n.startsWith(d.tokens!))
    : [];
  return (
    <>
      <PageHeader
        title={d.title}
        en={d.en}
        description={d.description}
        meta={
          <>
            {d.figma && (
              <Tag size="lg" hierarchy="outlined" iconStart={RiFigmaLine}>
                Figma: {d.figma}
              </Tag>
            )}
            {d.aria && (
              <a href={d.aria.url} target="_blank" rel="noreferrer" className={s.metaLink}>
                <Tag size="lg" hierarchy="outlined" iconStart={RiShieldCheckLine}>
                  React Aria: {d.aria.name}
                </Tag>
              </a>
            )}
          </>
        }
      />
      <h2 className="sr-only">معاينة</h2>
      <Preview name={d.demo} minHeight={d.demoMinHeight} />

      <H2>الاستيراد</H2>
      <CodeBlock code={d.imports} />

      <H2>الاستخدام</H2>
      <CodeBlock code={d.usage} />

      {d.examples.length > 0 && <H2>أمثلة</H2>}
      {d.examples.map((e) => (
        <div key={e.name}>
          <H3>{e.title}</H3>
          {e.description && <P>{e.description}</P>}
          <Preview name={e.name} align={e.align} minHeight={e.minHeight} />
        </div>
      ))}

      {d.children}

      <H2>إمكانية الوصول</H2>
      <UL>
        {d.a11y.map((a, i) => (
          <li key={i}>{a}</li>
        ))}
      </UL>

      <H2>الخصائص</H2>
      {d.props.map((p) => (
        <div key={p}>
          {d.props.length > 1 && <H3>{p}</H3>}
          <PropsTable component={p} />
        </div>
      ))}

      {tokenNames.length > 0 && (
        <>
          <H2>التوكنز</H2>
          <P>
            ألوان المكوّن من مجموعة Component Colors في فيجما. غيّر أي متغير في CSS لتخصيص المكوّن دون لمس الكود، مثل{' '}
            <C>{`${kebab(tokenNames[0])}: …`}</C>.
          </P>
          <div className={s.tokenList} dir="ltr">
            {tokenNames.map((n) => (
              <div key={n} className={s.tokenRow}>
                <span className={s.swatchSm} style={{ background: `var(${kebab(n)})` }} />
                <code>{kebab(n)}</code>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}
