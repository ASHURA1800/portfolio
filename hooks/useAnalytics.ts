'use client';

import { useCallback } from 'react';
import type { AnalyticsEventType } from '@/types';

export function useAnalytics() {
  const track = useCallback(
    (eventType: AnalyticsEventType, metadata: Record<string, unknown> = {}) => {
      // Fire-and-forget — analytics must never break UX
      fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event_type: eventType, metadata }),
      }).catch(() => {});
    },
    []
  );

  /** Track a resume download and open the configured résumé URL */
  const trackResumeDownload = useCallback((url?: string | null) => {
    track('resume_download');
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  }, [track]);

  return { track, trackResumeDownload };
}
