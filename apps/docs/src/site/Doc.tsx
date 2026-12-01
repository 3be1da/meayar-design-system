import { useMemo, useState, type ReactNode } from 'react';
import { Button as AriaButton, Tab, TabList, TabPanel, Tabs } from 'react-aria-components';
import { highlight } from 'sugar-high';
import { RiCheckLine, RiFileCopyLine, RiLink, RiInformationLine, RiAlertLine, RiLightbulbLine } from '@remixicon/react';
import { MeayarProvider } from '@meayar/react';
import { clsx } from 'clsx';
import { useSettings } from './settings';
import { EXAMPLES } from '../examples/registry';
import props from '../generated/props.json';
import s from './doc.module.css';

/* ---------------- Text ---------------- */

export function PageHeader({ title, en, description, meta }: { title: string; en?: string; description: ReactNode; meta?: ReactNode }) {
  return (
    <header className={s.pageHeader}>
      <div className={s.titleRow}>
        <h1 className={s.h1}>{title}</h1>
        {en && <span className={s.en} dir="ltr">{en}</span>}
      </div>
      <p className={s.lead}>{description}</p>
      {meta && <div className={s.meta}>{meta}</div>}
    </header>
  );
}

const slugify = (t: string) =>
  'h-' +
  t
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '');

export function H2({ children, id }: { children: ReactNode; id?: string }) {
  const hid = id ?? slugify(String(children));
  return (
    <h2 id={hid} className={s.h2}>
      {children}
      <AnchorLink id={hid} />
    </h2>
  );
}

export function H3({ children, id }: { children: ReactNode; id?: string }) {
  const hid = id ?? slugify(String(children));
  return (
    <h3 id={hid} className={s.h3}>
      {children}
    </h3>
  );
}

function AnchorLink({ id }: { id: string }) {
  return (
    <a
      href={`#${id}`}
      className={s.anchor}
      aria-label="رابط هذا القسم"
      onClick={(e) => {
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }}
    >
      <RiLink size={16} />
    </a>
  );
}

export const P = ({ children }: { children: ReactNode }) => <p className={s.p}>{children}</p>;
export const C = ({ children }: { children: ReactNode }) => (
  <code className={s.code} dir="ltr">
    {children}
  </code>
);
export const UL = ({ children }: { children: ReactNode }) => <ul className={s.ul}>{children}</ul>;

export function Callout({ type = 'info', title, children }: { type?: 'info' | 'warning' | 'tip'; title?: string; children: ReactNode }) {
  const Icon = type === 'warning' ? RiAlertLine : type === 'tip' ? RiLightbulbLine : RiInformationLine;
  return (
    <div className={s.callout} data-type={type}>
      <Icon size={18} className={s.calloutIcon} aria-hidden />
      <div>
        {title && <p className={s.calloutTitle}>{title}</p>}
        <div className={s.calloutBody}>{children}</div>
      </div>
    </div>
  );
}

export function Steps({ children }: { children: ReactNode }) {
  return <div className={s.steps}>{children}</div>;
}
export function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={s.step}>
      <h2 className={s.stepTitle} id={slugify(title)} data-toc={title}>
        {title}
      </h2>
      {children}
    </div>
  );
}

export function DataTable({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <div className={s.tableWrap}>
      <table className={s.table}>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------- Code ---------------- */

export function CopyButton({ text, className, label = 'نسخ' }: { text: string; className?: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <AriaButton
      className={clsx(s.copy, className)}
      aria-label={done ? 'تم النسخ' : label}
      onPress={async () => {
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          try {
            document.execCommand('copy');
          } catch {
            /* ignore */
          }
          ta.remove();
        }
        setDone(true);
        setTimeout(() => setDone(false), 1400);
      }}
    >
      {done ? <RiCheckLine size={15} /> : <RiFileCopyLine size={15} />}
    </AriaButton>
  );
}

export function CodeBlock({ code, title, lang = 'tsx', className }: { code: string; title?: string; lang?: string; className?: string }) {
  const html = useMemo(() => (lang === 'bash' || lang === 'css' ? escapeHtml(code) : highlight(code)), [code, lang]);
  return (
    <div className={clsx(s.codeBlock, className)} dir="ltr">
      {title && (
        <div className={s.codeTitle}>
          <span>{title}</span>
        </div>
      )}
      <CopyButton text={code} className={s.codeCopy} />
      <pre className={s.pre} data-lang={lang} tabIndex={0}>
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  );
}

const escapeHtml = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** pnpm / npm / yarn tabs for an install command. */
export function InstallCommand({ pkgs }: { pkgs: string }) {
  const cmds = { pnpm: `pnpm add ${pkgs}`, npm: `npm install ${pkgs}`, yarn: `yarn add ${pkgs}` };
  return (
    <Tabs className={s.install}>
      <TabList aria-label="مدير الحزم" className={s.installTabs}>
        {Object.keys(cmds).map((k) => (
          <Tab key={k} id={k} className={s.installTab}>
            {k}
          </Tab>
        ))}
      </TabList>
      {Object.entries(cmds).map(([k, c]) => (
        <TabPanel key={k} id={k}>
          <CodeBlock code={c} lang="bash" className={s.flushTop} />
        </TabPanel>
      ))}
    </Tabs>
  );
}

/* ---------------- Live preview ---------------- */

/**
 * A live example with Preview / Code tabs. The code shown is the example file itself,
 * so what you copy is exactly what renders.
 */
export function Preview({ name, align = 'center', minHeight = 220 }: { name: string; align?: 'center' | 'start'; minHeight?: number }) {
  const ex = EXAMPLES[name];
  const { previewDir, theme } = useSettings();
  if (!ex) return <p className={s.p}>Missing example: {name}</p>;
  const { Component, source } = ex;
  return (
    <Tabs className={s.preview}>
      <div className={s.previewBar}>
        <TabList aria-label="معاينة أو كود" className={s.previewTabs}>
          <Tab id="preview" className={s.previewTab}>
            معاينة
          </Tab>
          <Tab id="code" className={s.previewTab}>
            الكود
          </Tab>
        </TabList>
        <span className={s.previewDir} dir="ltr">
          {previewDir.toUpperCase()}
        </span>
      </div>
      <TabPanel id="preview" className={s.previewPanel}>
        <MeayarProvider
          locale={previewDir === 'rtl' ? 'ar-SY' : 'en-US'}
          theme={theme}
          className={s.stage}
          data-align={align}
          style={{ minHeight }}
        >
          <Component />
        </MeayarProvider>
      </TabPanel>
      <TabPanel id="code" className={s.codePanel}>
        <CodeBlock code={source.trim()} className={s.flushTop} />
      </TabPanel>
    </Tabs>
  );
}

/* ---------------- Props ---------------- */

type PropDoc = { name: string; type: string; values: string[] | null; default: string | null; required: boolean; description: string };

export function PropsTable({ component }: { component: keyof typeof props | string }) {
  const doc = (props as Record<string, { props: PropDoc[] }>)[component];
  if (!doc) return null;
  return (
    <div className={s.tableWrap} dir="ltr">
      <table className={clsx(s.table, s.propsTable)}>
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Default</th>
          </tr>
        </thead>
        <tbody>
          {doc.props
            .filter((p) => p.name !== 'className')
            .map((p) => (
              <tr key={p.name}>
                <td>
                  <code className={s.propName}>
                    {p.name}
                    {p.required && <span className={s.req}>*</span>}
                  </code>
                </td>
                <td>
                  <code className={s.propType}>{p.values?.length ? p.values.join(' | ') : p.type}</code>
                  {p.description && <div className={s.propDesc}>{p.description.replace(/`/g, '')}</div>}
                </td>
                <td>{p.default ? <code className={s.propDefault}>{p.default}</code> : <span className={s.dash}>—</span>}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
