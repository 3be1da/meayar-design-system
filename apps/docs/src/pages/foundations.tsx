import { useMemo, useState } from 'react';
import { Button as AriaButton, SearchField, Input } from 'react-aria-components';
import {
  RiAddLine,
  RiAlertLine,
  RiArrowDownLine,
  RiArrowDownSLine,
  RiArrowLeftLine,
  RiArrowLeftSLine,
  RiArrowRightLine,
  RiArrowRightSLine,
  RiArrowUpLine,
  RiAttachmentLine,
  RiBankLine,
  RiBarChartLine,
  RiBookmarkLine,
  RiBuilding2Line,
  RiCalendarLine,
  RiChat3Line,
  RiCheckLine,
  RiCheckboxCircleLine,
  RiCloseCircleLine,
  RiCloseLine,
  RiContrast2Line,
  RiDashboardLine,
  RiDeleteBinLine,
  RiDownloadLine,
  RiEditLine,
  RiErrorWarningLine,
  RiExternalLinkLine,
  RiEyeLine,
  RiEyeOffLine,
  RiFileCopyLine,
  RiFileExcel2Line,
  RiFilePdf2Line,
  RiFileTextLine,
  RiFileWord2Line,
  RiFilter3Line,
  RiFontSize2,
  RiGlobalLine,
  RiGovernmentLine,
  RiHeartLine,
  RiHome5Line,
  RiIdCardLine,
  RiInformationLine,
  RiLink,
  RiLockLine,
  RiLogoutBoxRLine,
  RiMailLine,
  RiMapPinLine,
  RiMenuLine,
  RiMoonLine,
  RiMoreLine,
  RiNotification3Line,
  RiPassportLine,
  RiPhoneLine,
  RiPrinterLine,
  RiQuestionLine,
  RiSearchLine,
  RiSettings3Line,
  RiShareLine,
  RiShieldCheckLine,
  RiStarLine,
  RiSubtractLine,
  RiSunLine,
  RiTeamLine,
  RiTimeLine,
  RiTranslate2,
  RiUploadCloud2Line,
  RiUser3Fill,
  RiUserLine,
  RiVolumeUpLine,
  RiWalletLine,
  RiWheelchairLine,
  RiZoomInLine,
  type RemixiconComponentType,
} from '@remixicon/react';
import { values } from '@meayar/tokens';
import primitives from '@meayar/tokens/src/primitives.json';
import semantic from '@meayar/tokens/src/semantic.json';
import componentColors from '@meayar/tokens/src/component-colors.json';
import { PageHeader, H2, H3, P, C, CodeBlock, Callout } from '../site/Doc';
import s from './pages.module.css';

const kebab = (n: string) => '--' + n.trim().toLowerCase().replace(/[\s/]+/g, '-');
const cssVar = (col: string, n: string) => (col === 'S' ? `--color-${kebab(n).slice(2)}` : kebab(n));

/** Copies a value and briefly shows "تم النسخ" on the element. */
function useCopy() {
  const [copied, setCopied] = useState('');
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* clipboard blocked: the value is still visible to select */
    }
    setCopied(text);
    setTimeout(() => setCopied((c) => (c === text ? '' : c)), 1200);
  };
  return { copied, copy };
}

/* ---------------- Colors ---------------- */

const pVars = (primitives as unknown as { vars: Record<string, [string, string | number, string | number]> }).vars;
const families = Array.from(
  new Set(
    Object.keys(pVars)
      .filter((n) => n.startsWith('Color/') && !n.startsWith('Color/Shadow') && !n.startsWith('Color/Base'))
      .map((n) => n.split('/')[1]),
  ),
);
const FAMILY_AR: Record<string, string> = {
  'Primary-SY': 'الأساسي — أخضر',
  'Secondary-SY': 'الثانوي — رملي',
  'Tertiary-SY': 'الثالث — عنابي',
  'Charcoal-SY': 'فحمي',
  Neutral: 'محايد',
  Gray: 'رمادي',
  Green: 'نجاح',
  Red: 'خطأ',
  Yellow: 'تحذير',
  Blue: 'معلومة',
};

const resolveP = (ref: string) => {
  const name = ref.replace(/^P:/, '');
  return pVars[name]?.[1] as string;
};

export function ColorsPage() {
  const { copied, copy } = useCopy();
  const [q, setQ] = useState('');
  const sVars = (semantic as unknown as { vars: Record<string, [string, string, string]> }).vars;
  const cVars = (componentColors as { vars: Record<string, string> }).vars;

  const groups = useMemo(() => {
    const out: Record<string, string[]> = {};
    const n = q.trim().toLowerCase();
    for (const name of Object.keys(cVars)) {
      if (n && !name.toLowerCase().includes(n) && !kebab(name).includes(n)) continue;
      const g = name.split('/')[0];
      (out[g] ??= []).push(name);
    }
    return out;
  }, [q, cVars]);

  return (
    <>
      <PageHeader
        title="الألوان"
        en="Colors"
        description="ثلاث طبقات من فيجما: Primitives للقيم الخام، و Semantic للأدوار بالوضعين، و Component Colors لكل مكوّن. اضغط أي لون لنسخ اسم متغيره."
      />
      <Callout title="القاعدة">
        <p>
          في كود التطبيق استخدم طبقة Semantic، مثل <C>var(--color-text-primary)</C>. ألوان Primitives للمكتبة نفسها وليست للشاشات.
        </p>
      </Callout>

      <H2>Semantic</H2>
      <P>35 دوراً، لكل دور قيمة في الوضع الفاتح وأخرى في الداكن.</P>
      {['Text', 'Background', 'Border', 'Icon'].map((group) => (
        <div key={group}>
          <H3>{group}</H3>
          <div className={s.semTable} dir="ltr">
            <div className={s.semHead}>
              <span>Token</span>
              <span>Light</span>
              <span>Dark</span>
            </div>
            {Object.entries(sVars)
              .filter(([n]) => n.startsWith(group + '/'))
              .map(([n, [, l, d]]) => {
                const v = cssVar('S', n);
                return (
                  <AriaButton key={n} className={s.semRow} onPress={() => copy(`var(${v})`)}>
                    <span className="sr-only">نسخ </span>
                    <code className={s.semName}>{copied === `var(${v})` ? 'تم النسخ ✓' : v}</code>
                    <span className={s.semCell}>
                      <span className={s.swatchSm} style={{ background: resolveP(l) }} />
                      <span>{l.replace('P:Color/', '')}</span>
                    </span>
                    <span className={s.semCell}>
                      <span className={s.swatchSm} style={{ background: resolveP(d) }} />
                      <span>{d.replace('P:Color/', '')}</span>
                    </span>
                  </AriaButton>
                );
              })}
          </div>
        </div>
      ))}

      <H2>Primitives</H2>
      <P>
        القيم الخام. الدرجة 0 الأفتح و 900 الأغمق. الأساسي <C>Primary-SY/400</C> هو لون العلامة <C>#094239</C>.
      </P>
      <div className={s.palettes}>
        {families.map((f) => (
          <div key={f} className={s.palette}>
            <div className={s.paletteHead}>
              <strong>{FAMILY_AR[f] ?? f}</strong>
              <code dir="ltr">{f}</code>
            </div>
            <div className={s.swatches} dir="ltr">
              {Object.entries(pVars)
                .filter(([n]) => n.startsWith(`Color/${f}/`))
                .map(([n, [, hex]]) => {
                  const step = n.split('/')[2];
                  const v = kebab(n);
                  return (
                    <AriaButton key={n} className={s.swatch} onPress={() => copy(`var(${v})`)} aria-label={`${f} ${step} ${hex}`}>
                      <span className={s.swatchColor} style={{ background: String(hex) }} />
                      <span className={s.swatchStep}>{copied === `var(${v})` ? '✓' : step}</span>
                      <span className={s.swatchHex}>{String(hex).toUpperCase()}</span>
                    </AriaButton>
                  );
                })}
            </div>
          </div>
        ))}
      </div>

      <H2>Component Colors</H2>
      <P>
        465 لوناً لكل مكوّن، مربوطة بالطبقتين السابقتين. ابحث باسم المكوّن أو المتغير.
      </P>
      <SearchField aria-label="ابحث في ألوان المكونات" value={q} onChange={setQ} className={s.search}>
        <RiSearchLine size={16} aria-hidden />
        <Input placeholder="button، input-border، toast…" className={s.searchInput} />
      </SearchField>
      <div className={s.compGroups}>
        {Object.entries(groups).map(([g, names]) => (
          <details key={g} className={s.compGroup} open={!!q}>
            <summary>
              <span>{g}</span>
              <span className={s.count}>{names.length}</span>
            </summary>
            <div className={s.tokenList} dir="ltr">
              {names.map((n) => (
                <AriaButton key={n} className={s.tokenRowBtn} onPress={() => copy(`var(${kebab(n)})`)}>
                  <span className={s.swatchSm} style={{ background: `var(${kebab(n)})` }} />
                  <code>{copied === `var(${kebab(n)})` ? 'تم النسخ ✓' : kebab(n)}</code>
                  <span className={s.alias}>{cVars[n].replace(/^[PSC]:(Color\/)?/, '')}</span>
                </AriaButton>
              ))}
            </div>
          </details>
        ))}
        {!Object.keys(groups).length && <p className={s.empty}>لا يوجد لون يطابق «{q}».</p>}
      </div>
    </>
  );
}

/* ---------------- Typography ---------------- */

const SIZES = ['heading-xl', 'heading-lg', 'heading-md', 'heading-sm', 'heading-xs', 'heading-2xs', 'text-xl', 'text-lg', 'text-md', 'text-sm', 'text-xs', 'text-2xs'];
type TypoValues = Record<'desktop' | 'tablet' | 'mobile', Record<'Font Size' | 'Line Height', Record<'Heading' | 'Text', Record<string, number>>>>;

export function TypographyPage() {
  const typo = values.typography as unknown as TypoValues;
  return (
    <>
      <PageHeader
        title="الخطوط"
        en="Typography"
        description="12 حجماً × 3 أوزان = 36 نمطاً في فيجما. الأحجام تتغير تلقائياً بين الشاشات الكبيرة والتابلت والجوال."
      />
      <H2>العائلة</H2>
      <div className={s.fontCards}>
        <div className={s.fontCard}>
          <span className={s.fontSample} style={{ fontFamily: '"itf Qomra Arabic", "IBM Plex Sans Arabic"' }}>
            أبجد هوز
          </span>
          <strong>itf Qomra Arabic</strong>
          <span className={s.muted}>الخط الأساسي — يتطلب رخصة ويب</span>
        </div>
        <div className={s.fontCard}>
          <span className={s.fontSample} style={{ fontFamily: '"IBM Plex Sans Arabic"' }}>
            أبجد هوز
          </span>
          <strong>IBM Plex Sans Arabic</strong>
          <span className={s.muted}>الوضع البديل — رخصة مفتوحة</span>
        </div>
      </div>
      <H2>المقاسات</H2>
      <P>
        استخدم كلاسات <C>.ds-text-md-medium</C> و<C>.ds-heading-xl-bold</C>… من <C>@meayar/tokens/text-styles.css</C>، أو المتغيرات مباشرة.
      </P>
      <div className={s.typeScale}>
        {SIZES.map((size) => {
          const g = size.startsWith('heading') ? 'Heading' : 'Text';
          const fs = (m: keyof TypoValues) => typo[m]['Font Size'][g][size];
          const lh = (m: keyof TypoValues) => typo[m]['Line Height'][g][size];
          return (
            <div key={size} className={s.typeRow}>
              <div className={s.typeMeta} dir="ltr">
                <code>{size}</code>
                <span>
                  {fs('desktop')}/{lh('desktop')} · {fs('tablet')}/{lh('tablet')} · {fs('mobile')}/{lh('mobile')}
                </span>
              </div>
              <div className={`ds-${size}-medium ${s.typeSample}`}>نظام تصميم واحد للخدمات الرقمية</div>
            </div>
          );
        })}
      </div>
      <P>الأرقام: حجم الخط / ارتفاع السطر بالبكسل في Desktop · Tablet · Mobile.</P>
      <H2>الأوزان</H2>
      <div className={s.weights}>
        {[
          ['Regular', 400],
          ['Medium', 500],
          ['Bold', 700],
        ].map(([n, w]) => (
          <div key={n} className={s.weight}>
            <span style={{ fontWeight: w as number }} className={s.weightSample}>
              معيار
            </span>
            <code dir="ltr">
              {n} · {w}
            </code>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------------- Spacing & Radius ---------------- */

export function SpacingPage() {
  const spacing = Object.entries(pVars).filter(([n]) => n.startsWith('Spacing/'));
  const radius = Object.entries(pVars).filter(([n]) => n.startsWith('Radius/'));
  const { copied, copy } = useCopy();
  return (
    <>
      <PageHeader title="المسافات والزوايا" en="Spacing & Radius" description="مقياس المسافات مبني على 4 بكسل، مع قيم وسيطة 2 و 6 و 10 للتفاصيل الصغيرة." />
      <H2>المسافات</H2>
      <div className={s.scale} dir="ltr">
        {spacing.map(([n, [, v]]) => (
          <AriaButton key={n} className={s.scaleRow} onPress={() => copy(`var(${kebab(n)})`)}>
            <code className={s.scaleName}>{copied === `var(${kebab(n)})` ? 'تم النسخ ✓' : kebab(n)}</code>
            <span className={s.scaleVal}>{v}px</span>
            <span className={s.bar} style={{ width: Number(v) }} />
          </AriaButton>
        ))}
      </div>
      <H2>الزوايا</H2>
      <div className={s.radii}>
        {radius.map(([n, [, v]]) => (
          <AriaButton key={n} className={s.radius} onPress={() => copy(`var(${kebab(n)})`)}>
            <span className={s.radiusBox} style={{ borderRadius: Number(v) }} />
            <code dir="ltr">{copied === `var(${kebab(n)})` ? '✓' : `${n.split('-').pop()}`}</code>
          </AriaButton>
        ))}
      </div>
      <P>
        الأزرار والحقول لها توكنز خاصة في مجموعة Component Radius، مثل <C>--button-radius-6</C> و<C>--input-radius-6</C>.
      </P>
    </>
  );
}

/* ---------------- Shadows ---------------- */

export function ShadowsPage() {
  const { copied, copy } = useCopy();
  const names = ['shadow-100', 'shadow-200', 'shadow-300', 'shadow-400', 'shadow-500', 'shadow-600', 'shadow-700', 'shadow-800'];
  return (
    <>
      <PageHeader title="الظلال" en="Shadows" description="8 مستويات للارتفاع، وحلقتا تركيز. كل ظل طبقتان، ولونه من توكنز الظلال في Primitives." />
      <H2>الارتفاع</H2>
      <div className={s.shadows}>
        {names.map((n) => (
          <AriaButton key={n} className={s.shadowCard} style={{ boxShadow: `var(--shadow-${n})` }} onPress={() => copy(`var(--shadow-${n})`)}>
            <code dir="ltr">{copied === `var(--shadow-${n})` ? 'تم النسخ ✓' : `--shadow-${n}`}</code>
          </AriaButton>
        ))}
      </div>
      <P>القوائم المنسدلة والتلميحات تستخدم 400، والنوافذ المنبثقة 700.</P>
      <H2>حلقات التركيز</H2>
      <div className={s.shadows}>
        {['focus-brand', 'focus-neutral'].map((n) => (
          <div key={n} className={s.shadowCard} style={{ boxShadow: `var(--shadow-${n})` }}>
            <code dir="ltr">--shadow-{n}</code>
          </div>
        ))}
      </div>
      <CodeBlock lang="css" code={`.card:focus-visible {\n  outline: none;\n  box-shadow: var(--shadow-focus-brand);\n}`} />
    </>
  );
}

/* ---------------- Icons ---------------- */

// Named imports keep the bundle small: importing the whole set would add several MB.
const ICONS: Record<string, RemixiconComponentType> = {
  RiHome5Line, RiSearchLine, RiMenuLine, RiCloseLine, RiAddLine, RiSubtractLine, RiCheckLine, RiMoreLine, RiArrowRightLine, RiArrowLeftLine, RiArrowUpLine, RiArrowDownLine, RiArrowRightSLine, RiArrowLeftSLine, RiArrowDownSLine, RiExternalLinkLine, RiUserLine, RiUser3Fill, RiTeamLine, RiBuilding2Line, RiGovernmentLine, RiBankLine, RiIdCardLine, RiPassportLine, RiFileTextLine, RiFilePdf2Line, RiFileWord2Line, RiFileExcel2Line, RiUploadCloud2Line, RiDownloadLine, RiAttachmentLine, RiPrinterLine, RiCalendarLine, RiTimeLine, RiMapPinLine, RiPhoneLine, RiMailLine, RiGlobalLine, RiTranslate2, RiLink, RiInformationLine, RiErrorWarningLine, RiAlertLine, RiCheckboxCircleLine, RiCloseCircleLine, RiQuestionLine, RiShieldCheckLine, RiLockLine, RiEyeLine, RiEyeOffLine, RiEditLine, RiDeleteBinLine, RiFileCopyLine, RiShareLine, RiFilter3Line, RiSettings3Line, RiNotification3Line, RiChat3Line, RiStarLine, RiHeartLine, RiBookmarkLine, RiLogoutBoxRLine, RiSunLine, RiMoonLine, RiWheelchairLine, RiFontSize2, RiContrast2Line, RiZoomInLine, RiVolumeUpLine, RiWalletLine, RiBarChartLine, RiDashboardLine,
};
const DIRECTIONAL = new Set(['RiArrowRightLine', 'RiArrowLeftLine', 'RiArrowRightSLine', 'RiArrowLeftSLine', 'RiExternalLinkLine', 'RiLogoutBoxRLine']);

export function IconsPage() {
  const [q, setQ] = useState('');
  const { copied, copy } = useCopy();
  const list = Object.keys(ICONS).filter((n) => n.toLowerCase().includes(q.trim().toLowerCase().replace(/[\s-]/g, '')));
  return (
    <>
      <PageHeader
        title="الأيقونات"
        en="Icons"
        description="مكتبة الأيقونات في فيجما هي Remix Icon (أكثر من 3000 أيقونة). هذه مختارات شائعة في الخدمات الحكومية؛ اضغط أي أيقونة لنسخ اسمها."
      />
      <CodeBlock code={`import { RiDownloadLine } from '@remixicon/react';\n\n<Button iconStart={RiDownloadLine}>تحميل</Button>`} />
      <SearchField aria-label="ابحث في الأيقونات" value={q} onChange={setQ} className={s.search}>
        <RiSearchLine size={16} aria-hidden />
        <Input placeholder="arrow، file، user…" className={s.searchInput} />
      </SearchField>
      <div className={s.icons}>
        {list.map((n) => {
          const I = ICONS[n];
          return (
            <AriaButton key={n} className={s.iconCell} onPress={() => copy(n)}>
              <span className="sr-only">نسخ </span>
              <I size={22} className={DIRECTIONAL.has(n) ? s.flip : undefined} />
              <span dir="ltr">{copied === n ? 'تم النسخ ✓' : n.replace(/^Ri/, '')}</span>
            </AriaButton>
          );
        })}
      </div>
      <P>
        الأيقونات الاتجاهية (معلّمة بالانعكاس هنا) تحتاج <C>flipInRtl</C>. للبحث في المكتبة كاملة:{' '}
        <a href="https://remixicon.com" target="_blank" rel="noreferrer">
          remixicon.com
        </a>
        .
      </P>
    </>
  );
}
