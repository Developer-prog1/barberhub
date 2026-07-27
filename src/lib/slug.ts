const RANDOM_SUFFIX_LENGTH = 5;

const randomSuffix = (): string =>
  Math.random()
    .toString(36)
    .slice(2, 2 + RANDOM_SUFFIX_LENGTH);

const latinBase = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** URL-safe slug; appends a short random suffix to keep it unique. */
export const slugify = (value: string): string => {
  const base = latinBase(value);
  const suffix = randomSuffix();
  return base ? `${base}-${suffix}` : `shop-${suffix}`;
};

/** Stable catalog key for a service name (Armenian names get `service-…`). */
export const serviceSlugify = (value: string): string => {
  const base = latinBase(value);
  const suffix = randomSuffix();
  return base ? `${base}-${suffix}` : `service-${suffix}`;
};
