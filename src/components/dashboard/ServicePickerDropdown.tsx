"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { ServiceCatalogRow, ServiceType } from "@/lib/types";

interface ServicePickerDropdownProps {
  readonly options: readonly Pick<ServiceCatalogRow, "slug" | "name">[];
  readonly selected: readonly ServiceType[];
  readonly onToggle: (service: ServiceType) => void;
}

export function ServicePickerDropdown({
  options,
  selected,
  onToggle,
}: ServicePickerDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative w-full sm:max-w-xs">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between rounded-xl border border-gold/60 bg-gold/10 px-4 py-2.5 text-sm font-medium text-gold transition-colors hover:bg-gold/20"
      >
        Ավելացնել ծառայություն
        <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>

      {open ? (
        <div
          id={listId}
          role="group"
          aria-label="Ծառայություններ"
          className="absolute left-0 right-0 z-20 mt-2 flex flex-col gap-1 rounded-xl border border-line bg-panel p-2 shadow-xl"
        >
          {options.length === 0 ? (
            <p className="px-3 py-2 text-sm text-muted">
              Ծառայությունների ցանկը դատարկ է:
            </p>
          ) : (
            options.map((option) => {
              const checked = selected.includes(option.slug);
              return (
                <label
                  key={option.slug}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-ink-soft",
                    checked ? "text-cream" : "text-muted",
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggle(option.slug)}
                    className="h-4 w-4 accent-gold"
                  />
                  {option.name}
                </label>
              );
            })
          )}
        </div>
      ) : null}
    </div>
  );
}
