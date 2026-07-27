"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { BookingNotifyToast } from "@/components/dashboard/barber/BookingNotifyToast";
import type { NavItem } from "@/components/dashboard/Sidebar";
import { useBookingNotifications } from "@/hooks/use-booking-notifications";

const BOOKINGS_HREF = "/dashboard/barber";

interface BarberDashboardShellProps {
  readonly items: readonly NavItem[];
  readonly children: ReactNode;
}

export function BarberDashboardShell({
  items,
  children,
}: BarberDashboardShellProps) {
  const router = useRouter();
  const [subtitle, setSubtitle] = useState("");
  const { pendingCount, toast, dismissToast } = useBookingNotifications();

  const navItems = useMemo(
    () =>
      items.map((item) =>
        item.href === BOOKINGS_HREF
          ? { ...item, badge: pendingCount > 0 ? pendingCount : undefined }
          : item,
      ),
    [items, pendingCount],
  );

  useEffect(() => {
    for (const item of navItems) {
      router.prefetch(item.href);
    }
  }, [navItems, router]);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/auth/session")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { displayName?: string; email?: string } | null) => {
        if (cancelled || !data) return;
        setSubtitle(data.displayName || data.email || "");
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <DashboardShell title="Վարսավիր" subtitle={subtitle} items={navItems}>
      {toast ? (
        <BookingNotifyToast message={toast} onDismiss={dismissToast} />
      ) : null}
      {children}
    </DashboardShell>
  );
}
