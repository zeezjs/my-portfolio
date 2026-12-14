import { useEffect, useState } from 'react';
import { WRITING_LAUNCH_AT, WRITING_NEW_UNTIL } from '../data/portfolioData.js';

export function getWritingStatus(now = Date.now()) {
  if (now < Date.parse(WRITING_LAUNCH_AT)) return 'upcoming';
  if (now < Date.parse(WRITING_NEW_UNTIL)) return 'new';
  return 'open';
}

export function useWritingStatus() {
  const [status, setStatus] = useState(() => getWritingStatus());

  useEffect(() => {
    const nextTransition = status === 'upcoming'
      ? Date.parse(WRITING_LAUNCH_AT)
      : status === 'new'
        ? Date.parse(WRITING_NEW_UNTIL)
        : null;
    if (!nextTransition) return undefined;

    const refreshStatus = () => setStatus(getWritingStatus());
    const timer = window.setTimeout(
      refreshStatus,
      Math.max(0, nextTransition - Date.now()) + 50,
    );
    window.addEventListener('focus', refreshStatus);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('focus', refreshStatus);
    };
  }, [status]);

  return status;
}
