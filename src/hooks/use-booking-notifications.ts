"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { BOOKING_NOTIFY_POLL_MS } from "@/lib/constants";

export const BOOKING_NOTIFICATIONS_CHANGED = "barber-bookings-changed";

interface NotificationsResponse {
  readonly pendingCount: number;
}

interface UseBookingNotificationsResult {
  readonly pendingCount: number;
  readonly toast: string | null;
  readonly dismissToast: () => void;
}

export function notifyBookingNotificationsChanged(): void {
  window.dispatchEvent(new Event(BOOKING_NOTIFICATIONS_CHANGED));
}

export function useBookingNotifications(): UseBookingNotificationsResult {
  const router = useRouter();
  const [pendingCount, setPendingCount] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const knownCount = useRef<number | null>(null);

  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    let cancelled = false;

    const poll = async (announceIncrease: boolean) => {
      try {
        const res = await fetch("/api/dashboard/bookings/notifications");
        if (!res.ok || cancelled) return;
        const data = (await res.json()) as NotificationsResponse;
        const count = data.pendingCount;

        if (
          announceIncrease &&
          knownCount.current !== null &&
          count > knownCount.current
        ) {
          const added = count - knownCount.current;
          setToast(
            added === 1
              ? "Նոր ամրագրում է ստացվել"
              : `${added} նոր ամրագրում է ստացվել`,
          );
          router.refresh();
        }

        knownCount.current = count;
        if (!cancelled) setPendingCount(count);
      } catch {
        // Ignore transient network errors while polling.
      }
    };

    void poll(true);
    const timer = window.setInterval(() => {
      void poll(true);
    }, BOOKING_NOTIFY_POLL_MS);

    const onLocalChange = () => {
      void poll(false);
    };
    window.addEventListener(BOOKING_NOTIFICATIONS_CHANGED, onLocalChange);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      window.removeEventListener(BOOKING_NOTIFICATIONS_CHANGED, onLocalChange);
    };
  }, [router]);

  return { pendingCount, toast, dismissToast };
}
