import type { IconName } from "@/components/Icon";

/** Types an icon name so dictionaries keep `IconName` instead of widening to `string`. */
export const ic = (name: IconName) => name;

export type Tone = "blue" | "orange" | "green" | "rose";
export const tone = (t: Tone) => t;

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };
export type Link = { label: string; href: string };
export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "textarea" | "select";
  required?: boolean;
  /** For type "select": "courses" fills the options with the course list. */
  options?: string[] | "courses";
  placeholder?: string;
};
