import { useState, useEffect } from 'react';
import { TYPEWRITER_TEXTS } from '../data/portfolioData';
import { T } from '../data/theme';

export default function Typewriter() {
  const [displayText, setDisplayText] = useState('');
  const [wordIndex, setWordIndex]     = useState(0);
  const [charIndex, setCharIndex]     = useState(0);
  const [isDeleting, setIsDeleting]   = useState(false);

  useEffect(() => {
    const currentWord = TYPEWRITER_TEXTS[wordIndex % TYPEWRITER_TEXTS.length];
    const speed = isDeleting ? 60 : 110;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentWord.slice(0, charIndex + 1));
        setCharIndex(c => c + 1);
        if (charIndex + 1 === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 1600);
        }
      } else {
        setDisplayText(currentWord.slice(0, charIndex - 1));
        setCharIndex(c => c - 1);
        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setWordIndex(w => w + 1);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, wordIndex]);

  return (
    <span style={{ color: T.accent }}>
      {displayText}
      <span style={{ animation: 'blink 1s step-end infinite', color: T.accent }}>|</span>
    </span>
  );
}
