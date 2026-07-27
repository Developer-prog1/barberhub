"use client";

import { createContext, useContext, type ReactNode } from "react";
import { SERVICE_LABELS } from "@/lib/constants";

const ServiceLabelsContext =
  createContext<Readonly<Record<string, string>>>(SERVICE_LABELS);

interface ServiceLabelsProviderProps {
  readonly labels: Readonly<Record<string, string>>;
  readonly children: ReactNode;
}

export function ServiceLabelsProvider({
  labels,
  children,
}: ServiceLabelsProviderProps) {
  return (
    <ServiceLabelsContext.Provider value={labels}>
      {children}
    </ServiceLabelsContext.Provider>
  );
}

export function useServiceLabel(slug: string): string {
  const labels = useContext(ServiceLabelsContext);
  return labels[slug] ?? SERVICE_LABELS[slug] ?? slug;
}

export function useServiceLabels(): Readonly<Record<string, string>> {
  return useContext(ServiceLabelsContext);
}
