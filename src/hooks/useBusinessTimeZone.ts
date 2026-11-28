import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { DEFAULT_TIME_ZONE, resolveTimeZone } from '../lib/businessTime';

/**
 * The business time zone for "today" in the dashboard, read from business_settings.
 * null = the stored time zone is invalid (callers fall back to the device date).
 */
export function useBusinessTimeZone(): string | null {
  const [zone, setZone] = useState<string | null>(DEFAULT_TIME_ZONE);
  useEffect(() => {
    let cancelled = false;
    supabase
      .from('business_settings')
      .select('*')
      .limit(1)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!cancelled && !error) setZone(resolveTimeZone(data as { time_zone?: string | null } | null));
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return zone;
}
