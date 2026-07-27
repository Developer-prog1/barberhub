"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ServicePickerDropdown } from "@/components/dashboard/ServicePickerDropdown";
import type { ServiceCatalogRow, ServiceType } from "@/lib/types";

interface ShopServicesFormProps {
  readonly catalog: readonly ServiceCatalogRow[];
  readonly initialServices: readonly ServiceType[];
}

export function ShopServicesForm({
  catalog,
  initialServices,
}: ShopServicesFormProps) {
  const router = useRouter();
  const [services, setServices] = useState<ServiceType[]>([...initialServices]);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(
    "idle",
  );

  const labelBySlug = Object.fromEntries(
    catalog.map((item) => [item.slug, item.name]),
  );

  const toggleService = (service: ServiceType) =>
    setServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service],
    );

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("saving");
    const res = await fetch("/api/dashboard/shop", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ services }),
    });
    setStatus(res.ok ? "saved" : "error");
    if (res.ok) router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <ServicePickerDropdown
        options={catalog}
        selected={services}
        onToggle={toggleService}
      />

      {services.length === 0 ? (
        <p className="text-sm text-muted">
          Դեռ ծառայություն չես ընտրել: Սեղմիր «Ավելացնել ծառայություն»:
        </p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {services.map((service) => (
            <li
              key={service}
              className="rounded-full border border-gold bg-gold px-3 py-1.5 text-sm text-on-gold"
            >
              {labelBySlug[service] ?? service}
            </li>
          ))}
        </ul>
      )}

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
