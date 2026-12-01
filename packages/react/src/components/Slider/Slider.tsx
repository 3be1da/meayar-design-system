import {
  Slider as AriaSlider,
  type SliderProps as AriaSliderProps,
  Label,
  SliderOutput,
  SliderTrack,
  SliderThumb,
} from 'react-aria-components';
import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import styles from './Slider.module.css';

export interface SliderProps<T extends number | number[] = number | number[]> extends Omit<AriaSliderProps<T>, 'className' | 'children'> {
  /** Figma: Header label. */
  label?: ReactNode;
  /** Show the current value next to the label. Default true. */
  showValue?: boolean;
  /** Figma: Range labels. Text under each end of the track, e.g. ["0", "1M ل.س"]. */
  rangeLabels?: [ReactNode, ReactNode];
  /** Names for the two thumbs of a range slider, e.g. ['أقل سعر', 'أعلى سعر']. */
  thumbLabels?: [string, string];
  className?: string;
}

/**
 * Pick a number or a range by dragging. Pass an array as `defaultValue` for a range
 * (Figma: Type = Range). Arrow keys follow the reading direction; Home/End jump to the ends.
 * Format the value with `formatOptions`, e.g. `{ style: 'currency', currency: 'SYP' }`. Figma: `Slider`.
 */
export function Slider<T extends number | number[]>({ label, showValue = true, rangeLabels, thumbLabels, className, ...rest }: SliderProps<T>) {
  return (
    <AriaSlider {...rest} className={clsx(styles.slider, className)}>
      {(label || showValue) && (
        <div className={styles.header}>
          {label && <Label className={styles.label}>{label}</Label>}
          {showValue && (
            <SliderOutput className={styles.output}>
              {({ state }) => state.values.map((_, i) => state.getThumbValueLabel(i)).join(' – ')}
            </SliderOutput>
          )}
        </div>
      )}
      <SliderTrack className={styles.track}>
        {({ state }) => (
          <>
            <span className={styles.rail} />
            <span
              className={styles.fill}
              style={
                state.values.length > 1
                  ? { insetInlineStart: `${state.getThumbPercent(0) * 100}%`, width: `${(state.getThumbPercent(1) - state.getThumbPercent(0)) * 100}%` }
                  : { insetInlineStart: -10, width: `calc(${state.getThumbPercent(0) * 100}% + 10px)` }
              }
            />
            {state.values.map((_, i) => (
              <SliderThumb key={i} index={i} aria-label={thumbLabels?.[i]} className={styles.thumb} />
            ))}
          </>
        )}
      </SliderTrack>
      {rangeLabels && (
        <div className={styles.range} aria-hidden="true">
          <span>{rangeLabels[0]}</span>
          <span>{rangeLabels[1]}</span>
        </div>
      )}
    </AriaSlider>
  );
}
