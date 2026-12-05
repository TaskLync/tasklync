// lib/forms/server.ts  (server only)
import { unstable_cache } from "next/cache";
import { supabaseServer } from "@/lib/supabase";
import type { FormFieldDef, FormKind, PublicFormDef } from "./fields";

const SELECT =
  "id, slug, kind, title, description, success_message, notify_email, meta, sort_order, " +
  "form_fields(id, name, label, type, required, placeholder, help_text, options, validation, maps_to, sort_order)";

export interface FormRecord extends PublicFormDef {
  notifyEmail: string | null;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function mapField(r: any): FormFieldDef {
  return {
    id: r.id,
    name: r.name,
    label: r.label,
    type: r.type,
    required: r.required === true,
    placeholder: r.placeholder ?? null,
    helpText: r.help_text ?? null,
    options: Array.isArray(r.options) ? r.options.filter((o: unknown) => typeof o === "string") : [],
    validation: r.validation && typeof r.validation === "object" ? r.validation : {},
    mapsTo: r.maps_to ?? null,
    sortOrder: r.sort_order ?? 0,
  };
}

function mapForm(r: any): FormRecord {
  const meta: Record<string, string> = {};
  if (r.meta && typeof r.meta === "object") {
    for (const [k, v] of Object.entries(r.meta)) if (typeof v === "string") meta[k] = v;
  }
  return {
    id: r.id,
    slug: r.slug,
    kind: r.kind,
    title: r.title,
    description: r.description ?? null,
    successMessage: r.success_message,
    notifyEmail: r.notify_email ?? null,
    meta,
    fields: (r.form_fields ?? []).map(mapField).sort((a: FormFieldDef, b: FormFieldDef) => a.sortOrder - b.sortOrder),
  };
}
/* eslint-enable @typescript-eslint/no-explicit-any */

export function toPublic(f: FormRecord): PublicFormDef {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { notifyEmail, ...rest } = f;
  return rest;
}

/** Fresh read, used by the submit route (must honour deactivation immediately). */
export async function getActiveFormBySlug(slug: string): Promise<FormRecord | null> {
  const { data, error } = await supabaseServer
    .from("forms")
    .select(SELECT)
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();
  if (error) {
    console.error("[forms] load by slug failed:", error.message);
    return null;
  }
  return data ? mapForm(data) : null;
}

/** Cached (60 s) public listing for pages. kinds = comma separated list. */
export const getPublicForms = unstable_cache(
  async (kinds: string): Promise<PublicFormDef[]> => {
    const list = kinds.split(",").filter(Boolean) as FormKind[];
    const { data, error } = await supabaseServer
      .from("forms")
      .select(SELECT)
      .in("kind", list)
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("title", { ascending: true });
    if (error) {
      console.error("[forms] public list failed:", error.message);
      return [];
    }
    return (data ?? []).map(mapForm).map(toPublic);
  },
  ["public-forms-v1"],
  { revalidate: 60, tags: ["forms"] }
);