import React from 'react';

type SlideRevealTextProps = {
  text: string;
  /** Seconds before this line starts. */
  delay?: number;
  className?: string;
};

/**
 * Sliding text reveal: each line slides in from the left as a wipe uncovers
 * it. Whole lines are revealed (not single letters), so Khmer vowels and
 * subscripts stay joined.
 */
export const SlideRevealText: React.FC<SlideRevealTextProps> = ({ text, delay = 0, className = '' }) => (
  <span className={className}>
    <span className="slide-reveal" style={{ '--reveal-delay': `${delay}s` } as React.CSSProperties}>
      <span className="slide-reveal-text">{text}</span>
    </span>
  </span>
);

export default SlideRevealText;
