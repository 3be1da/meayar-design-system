import type { ReactNode } from 'react';
import {
  Alert,
  Avatar,
  Button,
  Checkbox,
  Divider,
  Link,
  MeayarProvider,
  Radio,
  RadioGroup,
  Spinner,
  Switch,
  Tag,
  TextField,
  Tooltip,
} from '@meayar/react';
import {
  RiArrowLeftLine,
  RiCheckboxCircleLine,
  RiTimeLine,
  RiCloseCircleLine,
  RiInformationLine,
  RiUserLine,
  RiQuestionLine,
  RiSendPlaneLine,
} from '@remixicon/react';
import { navigate, href } from '../site/router';
import { useSettings } from '../site/settings';
import { CopyButton } from '../site/Doc';
import s from './home.module.css';

export function Home() {
  const { previewDir, theme } = useSettings();
  return (
    <>
      <section className={s.hero}>
        <div className={s.heroInner}>
          <a className={s.pill} href={href('figma')}>
            <span className={s.pillDot} />
            الإصدار 0.4 — 47 مكوّناً و 750 توكن من فيجما
            <RiArrowLeftLine size={14} className={s.flip} />
          </a>
          <h1 className={s.title}>
            مكونات React
            <br />
            بمقاييس <span className={s.accent}>معيار</span>
          </h1>
          <p className={s.lead}>
            مكتبة مكونات عربية أولاً، مبنية من ملف فيجما مباشرة. انسخ المثال، غيّر النص، وستحصل على واجهة تعمل بالعربية والإنجليزية،
            بالوضعين الفاتح والداكن، ومع قارئ الشاشة.
          </p>
          <div className={s.ctas}>
            <Button size="lg" onPress={() => navigate('installation')}>
              ابدأ الآن
            </Button>
            <Button size="lg" hierarchy="outlined" color="gray" onPress={() => navigate('button')}>
              تصفّح المكونات
            </Button>
          </div>
          <div className={s.install} dir="ltr">
            <span className={s.prompt}>$</span>
            <code>pnpm add @meayar/react @meayar/tokens</code>
            <CopyButton text="pnpm add @meayar/react @meayar/tokens" className={s.installCopy} />
          </div>
        </div>
      </section>

      <section className={s.showcase} aria-label="أمثلة حية">
        <MeayarProvider locale={previewDir === 'rtl' ? 'ar-SY' : 'en-US'} theme={theme} className={s.board}>
          <div className={s.colA}>
            <Card title="طلب إصدار شهادة" sub="الخطوة 2 من 3 — بيانات مقدّم الطلب">
              <div className={s.form}>
                <TextField label="الاسم الكامل" defaultValue="سارة يوسف الحربي" iconStart={RiUserLine} isRequired />
                <TextField label="رقم الموبايل" type="tel" prefix="+963" defaultValue="944 123 456" />
                <RadioGroup label="نوع الهوية" defaultValue="national" orientation="horizontal">
                  <Radio value="national" label="بطاقة شخصية" />
                  <Radio value="passport" label="جواز سفر" />
                </RadioGroup>
                <Checkbox label="أقرّ بصحة البيانات" defaultSelected />
                <div className={s.formActions}>
                  <Button iconEnd={RiSendPlaneLine} flipIconsInRtl>
                    إرسال الطلب
                  </Button>
                  <Button hierarchy="link" color="gray">
                    حفظ كمسودة
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          <div className={s.colB}>
            <Alert variant="subtle" icon={RiInformationLine} className={s.alert}>
              تُعالج الطلبات خلال 3 أيام عمل.
            </Alert>

            <Card
              title="طلباتي"
              sub="آخر 30 يوماً"
              end={
                <Tooltip title="حالة الطلب" description="تتحدث تلقائياً عند مراجعة الطلب." delay={200}>
                  <Button hierarchy="link" color="gray" iconOnly iconStart={RiQuestionLine} aria-label="عن الحالات" size="sm" />
                </Tooltip>
              }
            >
              <ul className={s.requests}>
                {[
                  ['شهادة خبرة', '#4821', 'green', 'مكتمل', RiCheckboxCircleLine],
                  ['تجديد ترخيص', '#4790', 'yellow', 'قيد المراجعة', RiTimeLine],
                  ['تعديل بيانات', '#4733', 'red', 'مرفوض', RiCloseCircleLine],
                ].map(([t, id, c, label, I]) => (
                  <li key={id as string}>
                    <div>
                      <strong>{t as string}</strong>
                      <span className={s.reqId} dir="ltr">{id as string}</span>
                    </div>
                    <Tag color={c as 'green'} iconStart={I as typeof RiTimeLine}>
                      {label as string}
                    </Tag>
                  </li>
                ))}
              </ul>
              <Divider />
              <div className={s.cardFoot}>
                <Link href="#requests" size="sm">
                  عرض كل الطلبات
                </Link>
                <Spinner size="sm" label="مزامنة" />
              </div>
            </Card>

            <Card title="الفريق المسؤول">
              <div className={s.team}>
                <div className={s.avatars}>
                  <Avatar name="سارة يوسف" initials="سي" status="online" />
                  <Avatar name="Omar Khalid" />
                  <Avatar name="Huda Saad" status="online" />
                  <Avatar />
                </div>
                <Switch label="إشعارات" defaultSelected />
              </div>
            </Card>
          </div>
        </MeayarProvider>
        <p className={s.caption}>
          كل ما فوق مكونات حقيقية من المكتبة. جرّب زر «ع / EN» والوضع الداكن في الشريط العلوي.
        </p>
      </section>

      <section className={s.features}>
        <Feature title="عربية أولاً" body="الاتجاه من MeayarProvider، والتنسيقات منطقية. مكوّن واحد يعمل بالاتجاهين، والأرقام اللاتينية لا تنقلب." to="rtl" />
        <Feature title="مطابقة لفيجما" body="الخصائص بأسماء فيجما، ومتغيرات CSS بأسماء Dev Mode. إضافة تصدير تحدّث التوكنز بعد كل تعديل." to="figma" />
        <Feature title="متاحة للجميع" body="مبنية على React Aria: لوحة المفاتيح، والتركيز، وقارئ الشاشة بالعربية، واللمس — دون عمل إضافي." to="button" />
        <Feature title="خفيفة" body="CSS Modules ومتغيرات CSS فقط. لا Tailwind ولا CSS-in-JS. نحو 19 كيلوبايت JS للمكتبة كاملة." to="installation" />
      </section>
    </>
  );
}

function Card({ title, sub, end, children }: { title: string; sub?: string; end?: ReactNode; children: ReactNode }) {
  return (
    <div className={s.card}>
      <div className={s.cardHead}>
        <div>
          <h2 className={s.cardTitle}>{title}</h2>
          {sub && <p className={s.cardSub}>{sub}</p>}
        </div>
        {end}
      </div>
      {children}
    </div>
  );
}

function Feature({ title, body, to }: { title: string; body: string; to: string }) {
  return (
    <a href={href(to)} className={s.feature}>
      <h2>{title}</h2>
      <p>{body}</p>
    </a>
  );
}
