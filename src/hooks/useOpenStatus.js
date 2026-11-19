import { useEffect, useState } from 'react';
import { business, hours } from '../data/businessInfo.js';
import { getOpenStatus } from '../utils/hours.js';

/** Returns null until mounted, then the live open/closed status (refreshed every minute). */
export function useOpenStatus() {
  const [status, setStatus] = useState(null);
  useEffect(() => {
    const tick = () => setStatus(getOpenStatus(new Date(), hours, business.timeZone));
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);
  return status;
}
