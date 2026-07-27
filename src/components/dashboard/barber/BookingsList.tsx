"use client";

import { useState } from "react";
import { DeleteRowButton } from "@/components/admin/DeleteRowButton";
import { useServiceLabels } from "@/components/services/ServiceLabelsProvider";
import { formatDateTime } from "@/lib/datetime";
import { formatDuration } from "@/lib/services";
import { type BookingDto } from "@/lib/dashboard/bookings";
import { notifyBookingNotificationsChanged } from "@/hooks/use-booking-notifications";
import { cn } from "@/lib/cn";

export type { BookingDto } from "@/lib/dashboard/bookings";

const STATUS_LABEL: Record<"accepted" | "rejected", string> = {
  accepted: "Հաստատված",
  rejected: "Չեղարված",
};

const STATUS_STYLE: Record<"accepted" | "rejected", string> = {
  accepted: "bg-green-500/15 text-green-400",
  rejected: "bg-red-500/15 text-red-400",
};

interface BookingsListProps {
  readonly bookings: readonly BookingDto[];
  readonly onBookingsChange?: (bookings: readonly BookingDto[]) => void;
}

export function BookingsList({ bookings, onBookingsChange }: BookingsListProps) {
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const [bulkDeleting, setBulkDeleting] = useState(false);

  const removeBooking = (id: string) => {
    setSelectedIds((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    onBookingsChange?.(bookings.filter((booking) => booking.id !== id));
  };

  const removeBookings = (ids: readonly string[]) => {
    const idSet = new Set(ids);
    setSelectedIds(new Set());
    onBookingsChange?.(bookings.filter((booking) => !idSet.has(booking.id)));
  };

  const updateBooking = (id: string, patch: Partial<BookingDto>) => {
    onBookingsChange?.(
      bookings.map((booking) =>
        booking.id === id ? { ...booking, ...patch } : booking,
      ),
    );
  };

  const toggleSelected = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleBulkDelete = async () => {
    const ids = [...selectedIds];
    if (ids.length === 0) return;

    setBulkDeleting(true);
    removeBookings(ids);

    await Promise.all(
      ids.map((id) =>
        fetch(`/api/dashboard/bookings/${id}`, { method: "DELETE" }),
      ),
    );
    setBulkDeleting(false);
    notifyBookingNotificationsChanged();
  };

  if (bookings.length === 0) {
    return <p className="text-sm text-muted">Ամրագրումներ դեռ չկան:</p>;
  }

  const selectedCount = selectedIds.size;

  return (
    <div className="flex flex-col gap-3">
      {selectedCount > 0 ? (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-ink-soft px-4 py-2.5">
          <p className="text-sm text-muted">Նշված՝ {selectedCount}</p>
          <button
            type="button"
            onClick={handleBulkDelete}
            disabled={bulkDeleting}
            className="rounded-full bg-red-500/90 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-red-500 disabled:opacity-50"
          >
            {bulkDeleting ? "Ջնջվում է..." : "Ջնջել"}
          </button>
        </div>
      ) : null}

      <ul className="flex flex-col gap-3">
        {bookings.map((booking) => (
          <BookingRow
            key={booking.id}
            booking={booking}
            selected={selectedIds.has(booking.id)}
            onToggleSelect={() => toggleSelected(booking.id)}
            onRemoved={removeBooking}
            onUpdated={updateBooking}
          />
        ))}
      </ul>
    </div>
  );
}

function BookingRow({
  booking,
  selected,
  onToggleSelect,
  onRemoved,
  onUpdated,
}: {
  readonly booking: BookingDto;
  readonly selected: boolean;
  readonly onToggleSelect: () => void;
  readonly onRemoved: (id: string) => void;
  readonly onUpdated: (id: string, patch: Partial<BookingDto>) => void;
}) {
  const labels = useServiceLabels();
  const [busyAction, setBusyAction] = useState<"accept" | "reject" | null>(
    null,
  );
  const serviceNames = booking.services
    .map((service) => labels[service] ?? service)
    .join(", ");

  const patchStatus = async (status: "accepted" | "rejected") => {
    const previous = booking.status;
    setBusyAction(status === "accepted" ? "accept" : "reject");
    onUpdated(booking.id, { status });

    const res = await fetch(`/api/dashboard/bookings/${booking.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    setBusyAction(null);
    if (!res.ok) {
      onUpdated(booking.id, { status: previous });
      return;
    }
    notifyBookingNotificationsChanged();
  };

  return (
    <li
      className={cn(
        "flex flex-col gap-3 rounded-xl border bg-ink-soft p-4 sm:flex-row sm:items-center sm:justify-between",
        selected ? "border-gold/50" : "border-line",
      )}
    >
      <div className="flex min-w-0 items-start gap-3">
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggleSelect}
          aria-label={`Նշել ${booking.clientName}`}
          className="mt-1 size-4 shrink-0 accent-gold"
        />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-medium text-cream">{booking.clientName}</p>
            {booking.status === "pending" ? (
              <>
                <button
                  type="button"
                  onClick={() => patchStatus("accepted")}
                  disabled={busyAction !== null}
                  className="rounded-full border border-gold/60 px-2.5 py-0.5 text-xs font-medium text-gold transition-colors hover:bg-gold/10 disabled:opacity-50"
                >
                  {busyAction === "accept" ? "..." : "Հաստատել"}
                </button>
                <button
                  type="button"
                  onClick={() => patchStatus("rejected")}
                  disabled={busyAction !== null}
                  className="rounded-full border border-red-400/50 px-2.5 py-0.5 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/10 disabled:opacity-50"
                >
                  {busyAction === "reject" ? "..." : "Չեղարկել"}
                </button>
              </>
            ) : (
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs",
                  STATUS_STYLE[booking.status],
                )}
              >
                {STATUS_LABEL[booking.status]}
              </span>
            )}
          </div>
          <p className="text-sm text-muted">
            {formatDateTime(booking.startsAt)} ·{" "}
            {formatDuration(booking.durationMinutes)}
          </p>
          <p className="text-xs text-muted">
            {booking.clientPhone}
            {serviceNames ? ` · ${serviceNames}` : ""}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
        <DeleteRowButton
          endpoint={`/api/dashboard/bookings/${booking.id}`}
          label={booking.clientName}
          onChanged={() => {
            onRemoved(booking.id);
            notifyBookingNotificationsChanged();
          }}
        />
      </div>
    </li>
  );
}
