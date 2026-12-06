export type NavItem = {
  /** Key under the "nav" message namespace (messages/<locale>/core.json). */
  key: "services" | "professionals" | "howItWorks" | "safety" | "blog";
  href: string;
};

export const NAV_LINKS: NavItem[] = [
  { key: "services", href: "/services" },
  { key: "professionals", href: "/for-professionals" },
  { key: "howItWorks", href: "/how-it-works" },
  { key: "safety", href: "/safety" },
  { key: "blog", href: "/blog" },
];