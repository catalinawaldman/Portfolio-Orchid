import { useState, useEffect } from 'react';

const phrases = [
  'Full-Stack Developer',
  'Creative Technologist',
  '3D Web Artist',
  'UI/UX Engineer',
];

export default function TypewriterText() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = phrases[phraseIndex];
    let timeout;

    if (!deleting && displayed.length < phrase.length) {
      timeout = setTimeout(() => setDisplayed(phrase.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === phrase.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setPhraseIndex((i) => (i + 1) % phrases.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, phraseIndex]);

  return (
    <p style={{ color: 'var(--rose)', fontFamily: 'var(--font-sans)', fontSize: '1.15rem', letterSpacing: '0.12em' }}>
      {displayed}
      <span className="cursor-blink" />
    </p>
  );
}
