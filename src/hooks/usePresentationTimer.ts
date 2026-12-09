import { useEffect, useRef, useState } from 'react';

function formatElapsed(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds]
    .map((unit) => String(unit).padStart(2, '0'))
    .join(':');
}

/**
 * Accurate wall-clock presentation timer.
 * Starts when the presentation mounts and never resets on language switch or scrolling.
 */
export function usePresentationTimer(): string {
  const startTimeRef = useRef<number>(Date.now());
  const [elapsedText, setElapsedText] = useState<string>('00:00:00');

  useEffect(() => {
    const update = () => {
      setElapsedText(formatElapsed(Date.now() - startTimeRef.current));
    };

    update();
    const intervalId = window.setInterval(update, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return elapsedText;
}
