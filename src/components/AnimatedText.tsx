import type { ReactNode } from 'react';
import SplitText from './SplitText';
import BlurText from './BlurText';
import TextType from './TextType';

/**
 * Site-wide text animations (react-bits), with the settings chosen for
 * Visual Hubz kept in one place:
 *  - AnimatedHeading → SplitText (letters rise in, lift on hover)
 *  - AnimatedSubtitle → BlurText (words un-blur from the top)
 *  - TypedLabel      → TextType (typewriter with underscore cursor)
 */

export function AnimatedHeading({
  text,
  children,
  as = 'h2',
  className = '',
  align = 'left',
}: {
  /** Plain text of the heading (used for splitting + accessibility). */
  text: string;
  /** Optional rich markup (coloured spans) — must read the same as `text`. */
  children?: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  align?: 'left' | 'center';
}) {
  return (
    <SplitText
      text={text}
      tag={as}
      className={className}
      effect="rise"
      splitType="chars"
      delay={50}
      duration={1.25}
      staggerFrom="start"
      trigger="view"
      hoverEffect="lift"
      loop={false}
      threshold={0.1}
      rootMargin="-100px"
      textAlign={align}
    >
      {children}
    </SplitText>
  );
}

export function AnimatedSubtitle({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  // 200ms per word reads well for short lines, but a 45-word paragraph would
  // take ~9s to un-blur. Cap the whole stagger at ~2.5s for long copy.
  const words = text.trim().split(/\s+/).length;
  const delay = Math.min(200, Math.round(2500 / Math.max(1, words)));
  return (
    <BlurText
      text={text}
      className={className}
      effect="blur"
      animateBy="words"
      direction="top"
      staggerFrom="start"
      trigger="view"
      delay={delay}
      stepDuration={0.35}
      blur={10}
      distance={50}
      loop={false}
      focusOnHover={false}
    />
  );
}

export function TypedLabel({
  text,
  className = '',
}: {
  text: string | string[];
  className?: string;
}) {
  return (
    <TextType
      as="span"
      text={text}
      className={className}
      typingSpeed={75}
      pauseDuration={1500}
      deletingSpeed={50}
      deleteMode="backspace"
      typeEffect="none"
      mistakes={0}
      cursorStyle="underscore"
      cursorGlide
      showCursor
      cursorColor="currentColor"
      prefixColor="currentColor"
      cursorBlinkDuration={0.5}
      cursorCharacter="_"
      prefix=""
      startOnVisible
    />
  );
}
