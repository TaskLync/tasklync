// lib/forms/fields.ts
// Pure module: used by DynamicForm (browser, for fast feedback) AND by the submit route (authoritative).
export const FIELD_TYPES = ["text", "email", "tel", "url", "number", "textarea", "select"] as const;
export type FieldType = (typeof FIELD_TYPES)[number];
export type FieldMapsTo = "name" | "email" | "phone" | "subject" | "category";
export type FormKind = "support" | "inquiry" | "careers";

export interface FieldValidation {
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: string;
  patternMessage?: string;
}

export interface FormFieldDef {
  id: string;
  name: string;
  label: string;
  type: FieldType;
  required: boolean;
  placeholder: string | null;
  helpText: string | null;
  options: string[];
  validation: FieldValidation;
  mapsTo: FieldMapsTo | null;
  sortOrder: number;
}

/** What the browser may see. notify_email is deliberately absent. */
export interface PublicFormDef {
  id: string;
  slug: string;
  kind: FormKind;
  title: string;
  description: string | null;
  successMessage: string;
  meta: Record<string, string>;
  fields: FormFieldDef[];
}

// ─── Validation messages ──────────────────────────────────────────────────────
// Messages are produced by a "messenger" so the browser and the server can each
// pass their own translator. With no messenger, English is used (the old behaviour).

export type ValidationCode =
  | "required"
  | "maxLength"
  | "minLength"
  | "email"
  | "tel"
  | "url"
  | "urlTooLong"
  | "number"
  | "numberMin"
  | "numberMax"
  | "select"
  | "pattern";

export type ValidationParams = { label: string } & Record<string, string | number>;
export type ValidationMessenger = (code: ValidationCode, params: ValidationParams) => string;

export const englishMessenger: ValidationMessenger = (code, p) => {
  switch (code) {
    case "required":
      return `${p.label} is required`;
    case "maxLength":
      return `${p.label} must be at most ${p.max} characters`;
    case "minLength":
      return `${p.label} must be at least ${p.min} characters`;
    case "email":
      return `${p.label} must be a valid email address`;
    case "tel":
      return `${p.label} must be a valid phone number`;
    case "url":
      return `${p.label} must be a valid link`;
    case "urlTooLong":
      return `${p.label} is too long`;
    case "number":
      return `${p.label} must be a number`;
    case "numberMin":
      return `${p.label} must be at least ${p.min}`;
    case "numberMax":
      return `${p.label} must be at most ${p.max}`;
    case "select":
      return `Please choose a valid option for ${p.label}`;
    case "pattern":
      return `${p.label} is not in the expected format`;
  }
};

const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g; // keeps \t \n \r
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Hard ceilings regardless of what an admin configures. */
const MAX_LEN: Record<FieldType, number> = {
  text: 200,
  email: 254,
  tel: 30,
  url: 500,
  number: 30,
  textarea: 4000,
  select: 200,
};

export function cleanValue(raw: unknown): string {
  if (typeof raw === "number") return String(raw);
  if (typeof raw !== "string") return "";
  return raw.replace(CONTROL_CHARS, "").replace(/\r\n?/g, "\n").trim();
}

function normalizeUrl(v: string): string | null {
  const withScheme = /^https?:\/\//i.test(v) ? v : `https://${v}`;
  try {
    const u = new URL(withScheme);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    if (!u.hostname.includes(".")) return null;
    return u.toString();
  } catch {
    return null;
  }
}

function checkField(
  f: FormFieldDef,
  v: string,
  msg: ValidationMessenger
): { value?: string; error?: string } {
  const v2 = f.validation;
  const label = f.label;
  const hardMax = Math.min(v2.maxLength ?? MAX_LEN[f.type], MAX_LEN[f.type]);
  if (v.length > hardMax) return { error: msg("maxLength", { label, max: hardMax }) };
  if (v2.minLength && v.length < v2.minLength) {
    return { error: msg("minLength", { label, min: v2.minLength }) };
  }

  let value = v;
  switch (f.type) {
    case "email":
      value = v.toLowerCase();
      if (!EMAIL_RE.test(value)) return { error: msg("email", { label }) };
      break;
    case "tel": {
      const digits = v.replace(/\D/g, "");
      if (!/^[+()\d\s-]{7,25}$/.test(v) || digits.length < 7 || digits.length > 15) {
        return { error: msg("tel", { label }) };
      }
      break;
    }
    case "url": {
      const n = normalizeUrl(v);
      if (!n) return { error: msg("url", { label }) };
      if (n.length > 500) return { error: msg("urlTooLong", { label }) };
      value = n;
      break;
    }
    case "number": {
      const n = Number(v);
      if (!Number.isFinite(n)) return { error: msg("number", { label }) };
      if (v2.min !== undefined && n < v2.min) return { error: msg("numberMin", { label, min: v2.min }) };
      if (v2.max !== undefined && n > v2.max) return { error: msg("numberMax", { label, max: v2.max }) };
      value = String(n);
      break;
    }
    case "select":
      if (!f.options.includes(v)) return { error: msg("select", { label }) };
      break;
    default:
      break;
  }

  if (v2.pattern) {
    try {
      if (!new RegExp(v2.pattern).test(value)) {
        // patternMessage is written by an admin in the database, so it is shown as-is.
        return { error: v2.patternMessage || msg("pattern", { label }) };
      }
    } catch {
      /* invalid admin pattern: ignore rather than block every submission */
    }
  }
  return { value };
}

export type ValidationResult =
  | { ok: true; data: Record<string, string> }
  | { ok: false; errors: Record<string, string> };

/**
 * Validates against the field definitions only. Unknown keys are dropped.
 * Empty optional fields are omitted from `data`.
 * Pass a `messenger` to get translated error messages (defaults to English).
 */
export function validateSubmission(
  fields: FormFieldDef[],
  input: Record<string, unknown>,
  messenger: ValidationMessenger = englishMessenger
): ValidationResult {
  const data: Record<string, string> = {};
  const errors: Record<string, string> = {};

  for (const f of fields) {
    const v = cleanValue(input[f.name]);
    if (!v) {
      if (f.required) errors[f.name] = messenger("required", { label: f.label });
      continue;
    }
    const r = checkField(f, v, messenger);
    if (r.error) errors[f.name] = r.error;
    else if (r.value !== undefined) data[f.name] = r.value;
  }

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

/** Denormalised columns used by the admin inbox. */
export function summarize(fields: FormFieldDef[], data: Record<string, string>) {
  const out: Record<FieldMapsTo, string | null> = {
    name: null,
    email: null,
    phone: null,
    subject: null,
    category: null,
  };
  for (const f of fields) {
    if (f.mapsTo && data[f.name]) out[f.mapsTo] = data[f.name];
  }
  return out;
}