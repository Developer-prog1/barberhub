"use client";

interface BookingNotifyToastProps {
  readonly message: string;
  readonly onDismiss: () => void;
}

export function BookingNotifyToast({
  message,
  onDismiss,
}: BookingNotifyToastProps) {
  return (
    <div
      role="status"
      className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3"
    >
      <p className="text-sm font-medium text-red-400">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        className="shrink-0 text-xs text-muted transition-colors hover:text-cream"
      >
        Փակել
      </button>
    </div>
  );
}
