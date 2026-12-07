import React, { useState } from 'react';

type ElasticTextProps = {
  text: string;
  /** Seconds before the first letter starts its entrance. */
  delay?: number;
  /** Seconds between each letter's entrance. */
  stagger?: number;
  className?: string;
};

/**
 * Letters bounce in with an elastic squash-and-stretch, and wobble like
 * rubber when hovered.
 *
 * Latin text is animated letter by letter. Khmer is animated as one piece,
 * because splitting it apart breaks how its subscript and vowel marks join.
 */
const isComplexScript = (text: string) => /[ក-៿]/.test(text);

const Letter: React.FC<{ char: string; delay: number }> = ({ char, delay }) => {
  const [wobble, setWobble] = useState(false);

  if (char === ' ') return <span className="inline-block">&nbsp;</span>;

  return (
    <span
      className="elastic-in inline-block"
      style={{ animationDelay: `${delay}s` }}
      onAnimationEnd={(e) => {
        // Once the entrance finishes, drop it so hover wobble can run freely.
        e.currentTarget.classList.remove('elastic-in');
      }}
    >
      <span
        className={`inline-block ${wobble ? 'elastic-wobble' : ''}`}
        onMouseEnter={() => setWobble(true)}
        onAnimationEnd={(e) => {
          e.stopPropagation();
          setWobble(false);
        }}
      >
        {char}
      </span>
    </span>
  );
};

export const ElasticText: React.FC<ElasticTextProps> = ({ text, delay = 0, stagger = 0.05, className = '' }) => {
  if (isComplexScript(text)) {
    return (
      <span className={className}>
        <Letter char={text} delay={delay} />
      </span>
    );
  }

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">
        {Array.from(text).map((char, i) => (
          <Letter key={`${char}-${i}`} char={char} delay={delay + i * stagger} />
        ))}
      </span>
    </span>
  );
};

export default ElasticText;
