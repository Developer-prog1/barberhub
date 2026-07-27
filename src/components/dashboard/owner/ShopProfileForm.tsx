"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { ImageUploader } from "@/components/dashboard/ImageUploader";
import { RegionCascadingFields } from "@/components/ui/RegionCascadingFields";
import type { RegionRow } from "@/lib/types";

export interface ShopDto {
  readonly name: string;
  readonly description: string;
  readonly district: string;
  readonly address: string;
  readonly imageId: string | null;
  readonly coverImageId: string | null;
  readonly imageSrc: string | null;
  readonly coverSrc: string | null;
}

interface ShopProfileFormProps {
  readonly shop: ShopDto;
  readonly regions: readonly RegionRow[];
}

export function ShopProfileForm({ shop, regions }: ShopProfileFormProps) {
  const router = useRouter();
  const [form, setForm] = useState(shop);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(
    "idle",
  );

  const set = <K extends keyof ShopDto>(key: K, value: ShopDto[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("saving");
    const res = await fetch("/api/dashboard/shop", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        description: form.description,
        district: form.district,
        address: form.address,
        imageId: form.imageId,
        coverImageId: form.coverImageId,
      }),
    });
    setStatus(res.ok ? "saved" : "error");
    if (res.ok) router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <ImageUploader
          label="Քարտի նկար (/products)"
          currentSrc={form.imageSrc}
          onUploaded={(id) => set("imageId", id)}
        />
        <ImageUploader
          label="Շապիկի նկար"
          aspect="wide"
          currentSrc={form.coverSrc}
          onUploaded={(id) => set("coverImageId", id)}
        />
      </div>

      <TextField
        id="name"
        label="Անվանում"
        value={form.name}
        onChange={(e) => set("name", e.target.value)}
      />

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium text-cream">Նկարագրություն</span>
        <textarea
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          rows={3}
          className="rounded-xl border border-line bg-ink-soft px-3 py-2 text-cream outline-none focus:border-gold"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <RegionCascadingFields
          regions={regions}
          value={form.district}
          onChange={(district) => set("district", district)}
          required
          idPrefix="shop"
        />
      </div>
      <TextField
        id="address"
        label="Հասցե"
        value={form.address}
        onChange={(e) => set("address", e.target.value)}
      />

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={status === "saving"}>
          {status === "saving" ? "Պահպանում..." : "Պահպանել"}
        </Button>
        {status === "saved" ? (
          <span className="text-sm text-green-400">Պահպանված է:</span>
        ) : null}
        {status === "error" ? (
          <span className="text-sm text-red-400">Սխալ:</span>
        ) : null}
      </div>
    </form>
  );
}
