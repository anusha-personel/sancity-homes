import { z } from "zod";
import { todayInIndia } from "./format";

export const TIME_SLOTS = ["10:00 AM - 12:00 PM", "12:00 PM - 2:00 PM", "2:00 PM - 4:00 PM", "4:00 PM - 6:00 PM"] as const;

const name = z.string().trim().min(2, "Enter your name").max(80);
// Accepts Indian mobiles (with or without +91 / 0) and international numbers for NRI buyers.
const phone = z
  .string()
  .transform((v) => v.replace(/[\s()-]/g, ""))
  .refine((v) => /^(?:\+91|91|0)?[6-9]\d{9}$/.test(v) || /^\+(?!91)\d{8,15}$/.test(v), "Enter a valid mobile number");
const project = z.string().trim().max(120).default("");
const spam = { website: z.string().max(200).default(""), elapsedMs: z.number().default(0) };
const consent = z.literal("on", { error: "Please tick the consent box" });

export const inquirySchema = z.object({
  name, phone, project, consent,
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address").max(120)),
  message: z.string().trim().max(1000).default(""),
  ...spam,
});

export const visitSchema = z.object({
  name, phone, project, consent,
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date")
    .refine((d) => !Number.isNaN(Date.parse(d)) && new Date(d).toISOString().startsWith(d), "Choose a real date")
    .refine((d) => d >= todayInIndia(), "Choose today or a later date"),
  time: z.enum(TIME_SLOTS, { error: "Choose a time" }),
  ...spam,
});
