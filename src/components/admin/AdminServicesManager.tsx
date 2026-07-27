"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DeleteRowButton } from "@/components/admin/DeleteRowButton";
import { Button } from "@/components/ui/Button";
import type { ServiceCatalogRow } from "@/lib/types";

interface AdminServicesManagerProps {
  readonly services: readonly ServiceCatalogRow[];
}

const INPUT_CLASS =
  "w-full rounded-lg border border-line bg-ink-soft px-3 py-2 text-sm text-cream outline-none focus:border-gold";

export function AdminServicesManager({ services }: AdminServicesManagerProps) {
  const router = useRouter();
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = () => router.refresh();

  const handleAdd = async (event: React.FormEvent) => {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;
    setBusy(true);
    setError(null);
    const res = await fetch("/api/admin/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    setBusy(false);
    if (!res.ok) {
      setError(
        res.status === 409 ? "Այդ ծառայությունն արդեն կա:" : "Չհաջողվեց ավելացնել:",
      );
      return;
    }
    setNewName("");
    refresh();
  };

  const startEdit = (service: ServiceCatalogRow) => {
    setEditingId(service.id);
    setEditName(service.name);
    setError(null);
  };

  const handleSave = async (id: string) => {
    const name = editName.trim();
    if (!name) return;
    setBusy(true);
    setError(null);
    const res = await fetch(`/api/admin/services/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    setBusy(false);
    if (!res.ok) {
      setError(
        res.status === 409 ? "Այդ ծառայությունն արդեն կա:" : "Չհաջողվեց պահպանել:",
      );
      return;
    }
    setEditingId(null);
    refresh();
  };

  return (
    <div className="flex flex-col gap-5">
      {services.length === 0 ? (
        <p className="text-sm text-muted">Ծառայություններ դեռ չկան:</p>
      ) : (
        <ul className="divide-y divide-line rounded-xl border border-line">
          {services.map((service, index) => (
            <li
              key={service.id}
              className="flex flex-wrap items-center gap-3 px-4 py-3"
            >
              <span className="w-6 shrink-0 text-sm text-muted">{index + 1}</span>
              {editingId === service.id ? (
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className={`${INPUT_CLASS} min-w-0 flex-1`}
                  disabled={busy}
                  aria-label="Ծառայության անուն"
                />
              ) : (
                <span className="min-w-0 flex-1 text-sm text-cream">
                  {service.name}
                </span>
              )}
              <div className="flex shrink-0 items-center gap-2">
                {editingId === service.id ? (
                  <>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleSave(service.id)}
                      className="rounded-md bg-gold/90 px-2 py-1 text-xs font-medium text-on-gold hover:bg-gold disabled:opacity-50"
                    >
                      Պահպանել
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => setEditingId(null)}
                      className="rounded-md border border-line px-2 py-1 text-xs text-muted hover:text-cream"
                    >
                      Չեղ.
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => startEdit(service)}
                    className="rounded-md border border-line px-2 py-1 text-xs text-muted hover:text-cream"
                  >
                    Խմբագրել
                  </button>
                )}
                <DeleteRowButton
                  endpoint={`/api/admin/services/${service.id}`}
                  label={service.name}
                />
              </div>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={handleAdd} className="flex flex-col gap-3 sm:flex-row">
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Նոր ծառայության անուն"
          aria-label="Նոր ծառայության անուն"
          className={`${INPUT_CLASS} flex-1`}
          disabled={busy}
        />
        <Button type="submit" disabled={busy || !newName.trim()}>
          {busy ? "..." : "Ավելացնել"}
        </Button>
      </form>

      {error ? <p className="text-sm text-red-400">{error}</p> : null}
    </div>
  );
}
