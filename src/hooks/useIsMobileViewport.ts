import { useEffect, useState } from 'react';
import { DeviceMode } from '../types';

const MOBILE_MEDIA_QUERY = '(max-width: 767px)';

export function useIsMobileViewport(deviceMode: DeviceMode = 'desktop'): boolean {
  const [isNarrowViewport, setIsNarrowViewport] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(MOBILE_MEDIA_QUERY).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const media = window.matchMedia(MOBILE_MEDIA_QUERY);
    const update = () => setIsNarrowViewport(media.matches);
    update();

    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', update);
      return () => media.removeEventListener('change', update);
    }
    media.addListener(update);
    return () => media.removeListener(update);
  }, []);

  return deviceMode === 'mobile' || isNarrowViewport;
}
