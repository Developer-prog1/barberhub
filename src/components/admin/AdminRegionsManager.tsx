"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DeleteRowButton } from "@/components/admin/DeleteRowButton";
import { Button } from "@/components/ui/Button";
import type { RegionChildRow, RegionRow } from "@/lib/types";

interface AdminRegionsManagerProps {
  readonly regions: readonly RegionRow[];
}

const INPUT_CLASS =
  "w-full rounded-lg border border-line bg-ink-soft px-3 py-2 text-sm text-cream outline-none focus:border-gold";

export function AdminRegionsManager({ regions }: AdminRegionsManagerProps) {
  const router = useRouter();
  const [newMarz, setNewMarz] = useState("");
  const [childDrafts, setChildDrafts] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = () => router.refresh();

  const postRegion = async (name: string, parentId: string | null) => {
    setBusy(true);
    setError(null);
    const res = await fetch("/api/admin/regions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, parentId }),
    });
    setBusy(false);
    if (!res.ok) {
      setError(res.status === 409 ? "Այդ անունն արդեն կա:" : "Չհաջողվեց ավելացնել:");
      return false;
    }
    refresh();
    return true;
  };

  const handleAddMarz = async (event: React.FormEvent) => {
    event.preventDefault();
    const name = newMarz.trim();
    if (!name) return;
    if (await postRegion(name, null)) setNewMarz("");
  };

  const handleAddDistrict = async (parentId: string) => {
    const name = (childDrafts[parentId] ?? "").trim();
    if (!name) return;
    if (await postRegion(name, parentId)) {
      setChildDrafts((prev) => ({ ...prev, [parentId]: "" }));
    }
  };

  const startEdit = (id: string, name: string) => {
    setEditingId(id);
    setEditName(name);
    setError(null);
  };

  const handleSave = async (id: string) => {
    const name = editName.trim();
    if (!name) return;
    setBusy(true);
    setError(null);
    const res = await fetch(`/api/admin/regions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    setBusy(false);
    if (!res.ok) {
      setError(res.status === 409 ? "Այդ անունն արդեն կա:" : "Չհաջողվեց պահպանել:");
      return;
    }
    setEditingId(null);
    refresh();
  };

  const renderRow = (
    id: string,
    name: string,
    indent: boolean,
  ) => (
    <div
      key={id}
      className={`flex flex-wrap items-center gap-3 px-4 py-2.5 ${indent ? "bg-ink-soft/40 pl-10" : ""}`}
    >
      {editingId === id ? (
        <input
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          className={`${INPUT_CLASS} min-w-0 flex-1`}
          disabled={busy}
          aria-label="Անուն"
        />
      ) : (
        <span className="min-w-0 flex-1 text-sm text-cream">{name}</span>
      )}
      <div className="flex shrink-0 items-center gap-2">
        {editingId === id ? (
          <>
            <button
              type="button"
              disabled={busy}
              onClick={() => handleSave(id)}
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
            onClick={() => startEdit(id, name)}
            className="rounded-md border border-line px-2 py-1 text-xs text-muted hover:text-cream"
          >
            Խմբագրել
          </button>
        )}
        <DeleteRowButton
          endpoint={`/api/admin/regions/${id}`}
          label={name}
        />
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-5">
      {regions.length === 0 ? (
        <p className="text-sm text-muted">Մարզեր դեռ չկան:</p>
      ) : (
        <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line">
          {regions.map((marz) => (
            <li key={marz.id}>
              <div className="border-b border-line/60 bg-panel px-4 py-2">
                <span className="text-xs font-medium uppercase tracking-wide text-muted">
                  Մարզ
                </span>
              </div>
              {renderRow(marz.id, marz.name, false)}
              {marz.children.map((child: RegionChildRow) =>
                renderRow(child.id, child.name, true),
              )}
              <div className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:pl-10">
                <input
                  value={childDrafts[marz.id] ?? ""}
                  onChange={(e) =>
                    setChildDrafts((prev) => ({
                      ...prev,
                      [marz.id]: e.target.value,
                    }))
                  }
                  placeholder="Նոր շրջան / քաղաք"
                  aria-label={`${marz.name} — նոր շրջան`}
                  className={`${INPUT_CLASS} flex-1`}
                  disabled={busy}
                />
                <Button
                  type="button"
                  disabled={busy || !(childDrafts[marz.id] ?? "").trim()}
                  onClick={() => handleAddDistrict(marz.id)}
                >
                  Շրջան
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={handleAddMarz} className="flex flex-col gap-3 sm:flex-row">
        <input
          value={newMarz}
          onChange={(e) => setNewMarz(e.target.value)}
          placeholder="Նոր մարզի անուն"
          aria-label="Նոր մարզի անուն"
          className={`${INPUT_CLASS} flex-1`}
          disabled={busy}
        />
        <Button type="submit" disabled={busy || !newMarz.trim()}>
          {busy ? "..." : "Ավելացնել մարզ"}
        </Button>
      </form>

      {error ? <p className="text-sm text-red-400">{error}</p> : null}
    </div>
  );
}
