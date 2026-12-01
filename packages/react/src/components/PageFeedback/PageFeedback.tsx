import { Link as AriaLink, Button as AriaButton } from 'react-aria-components';
import { clsx } from 'clsx';
import { RiArrowRightSLine, RiCheckboxCircleLine } from '@remixicon/react';
import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../Icon/Icon';
import { Button } from '../Button/Button';
import { Checkbox, CheckboxGroup } from '../FormControl/FormControl';
import { TextField } from '../TextField/TextField';
import { useCharCount, useStrings } from '../../i18n/strings';
import styles from './PageFeedback.module.css';

export type PageFeedbackState = 'question' | 'form' | 'thanks';

export interface PageFeedbackResult {
  helpful: boolean;
  /** Ids of the ticked reasons (only when not helpful). */
  reasons: string[];
  comment: string;
}

export interface PageFeedbackProps {
  /** Called on "نعم" and on submitting the form. May return a promise; the button shows a spinner meanwhile. */
  onSubmit?: (result: PageFeedbackResult) => void | Promise<void>;
  /** "الإبلاغ عن مشكلة" link. Hidden when neither is given. */
  reportHref?: string;
  onReport?: () => void;
  /** Reasons offered when the answer is "لا". Default: unclear, outdated, not found. */
  reasons?: { id: string; label: string }[];
  /** Max comment length. Default 500. */
  maxLength?: number;
  /** Figma: State. Start in a given state (mostly for documentation). Default `question`. */
  defaultState?: PageFeedbackState;
  className?: string;
}

/**
 * "هل كانت هذه الصفحة مفيدة؟" at the end of content pages. "لا" opens a short form, then a thank-you
 * message that screen readers announce. Focus moves with each step so keyboard users don't get lost.
 * Figma: `Page Feedback` (Question, Negative Form, Thanks).
 */
export function PageFeedback({ onSubmit, reportHref, onReport, reasons, maxLength = 500, defaultState = 'question', className }: PageFeedbackProps) {
  const t = useStrings();
  const chars = useCharCount();
  const [state, setState] = useState<PageFeedbackState>(defaultState);
  const [picked, setPicked] = useState<string[]>([]);
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);
  const focusRef = useRef<HTMLElement | null>(null);
  const moved = useRef(false);
  const noBtn = useRef<HTMLButtonElement>(null);
  const qid = useId();

  const list = reasons ?? [
    { id: 'unclear', label: t('feedbackUnclear') },
    { id: 'outdated', label: t('feedbackOutdated') },
    { id: 'not-found', label: t('feedbackNotFound') },
  ];

  // Move focus to the new step, but only after the user acted (not on first render)
  useEffect(() => {
    if (moved.current) focusRef.current?.focus();
  }, [state]);

  const send = async (r: PageFeedbackResult) => {
    setBusy(true);
    try {
      await onSubmit?.(r);
    } finally {
      setBusy(false);
    }
    moved.current = true;
    setState('thanks');
  };

  const report =
    reportHref || onReport ? (
      <AriaLink href={reportHref} onPress={onReport} className={styles.report}>
        {t('reportProblem')}
        <Icon icon={RiArrowRightSLine} size={16} flipInRtl className={styles.reportIcon} />
      </AriaLink>
    ) : null;

  if (state === 'thanks') {
    return (
      <div className={clsx(styles.box, styles.thanks, className)}>
        <Icon icon={RiCheckboxCircleLine} size={24} className={styles.success} />
        <p tabIndex={-1} ref={(el) => void (focusRef.current = el)} className={styles.thanksText}>
          {t('feedbackThanks')}
        </p>
      </div>
    );
  }

  if (state === 'form') {
    const left = maxLength - comment.length;
    return (
      <div className={clsx(styles.box, styles.form, className)}>
        <form
          className={styles.formInner}
          onSubmit={(e) => {
            e.preventDefault();
            void send({ helpful: false, reasons: picked, comment: comment.trim() });
          }}
        >
          <CheckboxGroup
            label={
              <span tabIndex={-1} ref={(el) => void (focusRef.current = el)} className={styles.formTitle}>
                {t('feedbackWhat')}
              </span>
            }
            value={picked}
            onChange={setPicked}
          >
            {list.map((r) => (
              <Checkbox key={r.id} value={r.id} label={r.label} />
            ))}
          </CheckboxGroup>
          <div className={styles.comment}>
            <TextField
              label={t('feedbackComments')}
              multiline
              rows={4}
              maxLength={maxLength}
              value={comment}
              onChange={setComment}
              placeholder={t('feedbackPlaceholder')}
              description={t('feedbackNoPersonal')}
            />
            <span className={styles.counter} data-low={left <= 20 || undefined} aria-live={left <= 20 ? 'polite' : 'off'}>
              {chars(left)}
            </span>
          </div>
          <div className={styles.actions}>
            <Button type="submit" size="sm" isPending={busy}>
              {t('submit')}
            </Button>
            <Button
              size="sm"
              color="gray"
              hierarchy="outlined"
              onPress={() => {
                moved.current = true;
                setState('question');
                requestAnimationFrame(() => noBtn.current?.focus());
              }}
            >
              {t('cancel')}
            </Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className={clsx(styles.box, styles.question, className)}>
      <div className={styles.ask}>
        <p id={qid} className={styles.questionText}>
          {t('feedbackQuestion')}
        </p>
        <div className={styles.answers} role="group" aria-labelledby={qid}>
          <AriaButton className={styles.answer} isDisabled={busy} onPress={() => void send({ helpful: true, reasons: [], comment: '' })}>
            {t('yes')}
          </AriaButton>
          <AriaButton
            ref={noBtn}
            className={styles.answer}
            onPress={() => {
              moved.current = true;
              setState('form');
            }}
          >
            {t('no')}
          </AriaButton>
        </div>
      </div>
      {report}
    </div>
  );
}
