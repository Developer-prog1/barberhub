"use client";

import { useEffect, useState } from "react";
import {
  findMarzForDistrict,
  getDistrictsForMarz,
  resolveStoredDistrict,
} from "@/lib/region-tree";
import type { RegionRow } from "@/lib/types";

const SELECT_CLASS =
  "w-full rounded-xl border border-line bg-ink-soft px-4 py-3 text-sm text-cream focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold";

interface RegionCascadingFieldsProps {
  readonly regions: readonly RegionRow[];
  readonly value: string;
  readonly onChange: (district: string) => void;
  readonly required?: boolean;
  readonly marzLabel?: string;
  readonly districtLabel?: string;
  readonly idPrefix?: string;
}

export function RegionCascadingFields({
  regions,
  value,
  onChange,
  required = false,
  marzLabel = "Մարզ",
  districtLabel = "Շրջան",
  idPrefix = "region",
}: RegionCascadingFieldsProps) {
  const [marzName, setMarzName] = useState(
    () => findMarzForDistrict(regions, value),
  );

  useEffect(() => {
    const fromValue = findMarzForDistrict(regions, value);
    if (fromValue) setMarzName(fromValue);
  }, [regions, value]);

  const districts = getDistrictsForMarz(regions, marzName);
  const needsDistrict = Boolean(marzName) && districts.length > 0;

  const handleMarzChange = (nextMarz: string) => {
    setMarzName(nextMarz);
    if (!nextMarz) {
      onChange("");
      return;
    }
    const nextDistricts = getDistrictsForMarz(regions, nextMarz);
    if (nextDistricts.length === 0) {
      onChange(resolveStoredDistrict(regions, nextMarz, ""));
      return;
    }
    onChange("");
  };

  return (
    <>
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`${idPrefix}-marz`}
          className="text-xs font-medium text-muted"
        >
          {marzLabel}
        </label>
        <select
          id={`${idPrefix}-marz`}
          value={marzName}
          onChange={(e) => handleMarzChange(e.target.value)}
          className={SELECT_CLASS}
          required={required}
        >
          <option value="">Ընտրիր մարզը</option>
          {regions.map((marz) => (
            <option key={marz.id} value={marz.name}>
              {marz.name}
            </option>
          ))}
        </select>
      </div>

      {needsDistrict ? (
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${idPrefix}-district`}
            className="text-xs font-medium text-muted"
          >
            {districtLabel}
          </label>
          <select
            id={`${idPrefix}-district`}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={SELECT_CLASS}
            required={required}
          >
            <option value="">Ընտրիր շրջանը</option>
            {districts.map((d) => (
              <option key={d.id} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      ) : null}
    </>
  );
}
