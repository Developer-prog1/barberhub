import { z } from "zod";
import {
  MAX_REGION_NAME_LENGTH,
  MAX_SERVICE_NAME_LENGTH,
  MAX_SERVICE_SLUG_LENGTH,
  MIN_NAME_LENGTH,
  MIN_REGION_NAME_LENGTH,
  MIN_SERVICE_NAME_LENGTH,
  PHONE_PATTERN,
} from "@/lib/constants";

const name = z.string().trim().min(MIN_NAME_LENGTH, "Նվազագույնը 2 նիշ");
const regionName = z
  .string()
  .trim()
  .min(MIN_REGION_NAME_LENGTH, "Նվազագույնը 2 նիշ")
  .max(MAX_REGION_NAME_LENGTH);
const serviceName = z
  .string()
  .trim()
  .min(MIN_SERVICE_NAME_LENGTH, "Նվազագույնը 2 նիշ")
  .max(MAX_SERVICE_NAME_LENGTH);
const serviceSlug = z
  .string()
  .trim()
  .min(1)
  .max(MAX_SERVICE_SLUG_LENGTH)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "invalid_slug");

export const bookingSchema = z.object({
  barberId: z.string().min(1),
  startsAt: z.string().datetime(),
  services: z.array(serviceSlug).min(1, "Ընտրիր գոնե մեկ ծառայություն"),
  clientFirstName: name,
  clientPhone: z
    .string()
    .trim()
    .regex(PHONE_PATTERN, "Ֆորմատ՝ +374XXXXXXXX"),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export const contactSchema = z.object({
  name: name,
  contact: z.string().trim().min(MIN_NAME_LENGTH, "Պարտադիր դաշտ"),
  message: z.string().trim().min(10, "Նվազագույնը 10 նիշ"),
});

export type ContactInput = z.infer<typeof contactSchema>;

const email = z.string().trim().toLowerCase().email("Սխալ email");
const password = z.string().min(8, "Նվազագույնը 8 նիշ");

export const loginSchema = z.object({ email, password });
export type LoginInput = z.infer<typeof loginSchema>;

const phone = z
  .string()
  .trim()
  .regex(PHONE_PATTERN, "Ֆորմատ՝ +374XXXXXXXX");

const registerBase = {
  email,
  password,
  firstName: name,
  lastName: name,
  phone,
} as const;

export const registerSchema = z.discriminatedUnion("role", [
  z.object({
    role: z.literal("owner"),
    ...registerBase,
    shopName: z.string().trim().min(MIN_NAME_LENGTH, "Վարսավիրանոցի անունը պարտադիր է"),
  }),
  z.object({
    role: z.literal("barber"),
    ...registerBase,
  }),
]);
export type RegisterInput = z.infer<typeof registerSchema>;

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Պարտադիր դաշտ"),
  newPassword: password,
});

export const statusUpdateSchema = z.object({
  status: z.enum(["draft", "active"]),
});

export const heroSlideSchema = z.object({
  imageId: z.string().min(1).optional(),
  imageUrl: z.string().url().optional(),
}).refine((data) => data.imageId || data.imageUrl, {
  message: "image_required",
});

export const regionCreateSchema = z.object({
  name: regionName,
  parentId: z.string().min(1).nullable().optional(),
});

export const regionUpdateSchema = z.object({
  name: regionName,
});

export const serviceCreateSchema = z.object({
  name: serviceName,
});

export const serviceUpdateSchema = z.object({
  name: serviceName,
});

export const shopUpdateSchema = z.object({
  name: z.string().trim().min(MIN_NAME_LENGTH).optional(),
  description: z.string().trim().max(600).optional(),
  district: z.string().trim().max(MAX_REGION_NAME_LENGTH).optional(),
  address: z.string().trim().max(200).optional(),
  lat: z.number().min(-90).max(90).nullable().optional(),
  lng: z.number().min(-180).max(180).nullable().optional(),
  services: z.array(serviceSlug).optional(),
  imageId: z.string().nullable().optional(),
  coverImageId: z.string().nullable().optional(),
});

export const shopCreateSchema = z.object({
  name: z.string().trim().min(MIN_NAME_LENGTH, "Անունը պարտադիր է"),
});

export const barberProfileSchema = z.object({
  firstName: name.optional(),
  lastName: name.optional(),
  specialty: z.string().trim().max(120).optional(),
  yearsExperience: z.number().int().min(0).max(70).optional(),
  photoId: z.string().nullable().optional(),
});

export const workingHoursSchema = z.array(
  z.object({
    dayOfWeek: z.number().int().min(0).max(6),
    startMinute: z.number().int().min(0).max(1440),
    endMinute: z.number().int().min(0).max(1440),
    enabled: z.boolean(),
  }),
);

export const serviceDurationsSchema = z.array(
  z.object({
    service: serviceSlug,
    minutes: z.number().int().min(15).max(360),
    priceDram: z.number().int().min(0).max(1_000_000),
  }),
);

export const certificateSchema = z.object({
  title: z.string().trim().min(2, "Անվանումը պարտադիր է"),
  issuer: z.string().trim().max(120).optional(),
  year: z.number().int().min(1950).max(2100),
  imageId: z.string().nullable().optional(),
});

export const selfBookingSchema = z.object({
  startsAt: z.string().datetime(),
  durationMinutes: z.number().int().min(15).max(360),
  clientName: z.string().trim().min(2, "Անունը պարտադիր է"),
  clientPhone: z.string().trim().regex(PHONE_PATTERN, "Ֆորմատ՝ +374XXXXXXXX"),
});

export const timeBlockSchema = z
  .object({
    startsAt: z.string().datetime(),
    endsAt: z.string().datetime(),
    note: z.string().trim().max(200).optional(),
  })
  .refine((data) => new Date(data.endsAt) > new Date(data.startsAt), {
    message: "end_before_start",
  })
  .refine(
    (data) => {
      const diffMs =
        new Date(data.endsAt).getTime() - new Date(data.startsAt).getTime();
      return diffMs >= 15 * 60_000 && diffMs <= 12 * 60 * 60_000;
    },
    { message: "invalid_duration" },
  );
