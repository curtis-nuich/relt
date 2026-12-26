import { marked } from "marked";

const STRAPI_URL = import.meta.env.STRAPI_URL;
const STRAPI_TOKEN = import.meta.env.STRAPI_TOKEN;

export interface Media {
  url: string;
  alternativeText: string | null;
}

export interface Button {
  label: string;
  url: string;
  openInNewTab: boolean;
}

export interface Seo {
  metaTitle: string | null;
  metaDescription: string | null;
  ogImage: Media | null;
}

export interface Person {
  name: string;
  role: string | null;
  bio: string | null;
  photo: Media | null;
}

export interface Testimonial {
  quote: string;
  name: string | null;
  role: string | null;
}

export interface Section {
  __component: string;
  id: number;
  [field: string]: any;
}

export interface Page {
  title: string;
  slug: string;
  seo: Seo | null;
  sections: Section[];
}

export interface SiteSettings {
  logo: Media | null;
  navigation: { label: string; url: string | null; children: { label: string; url: string }[] }[];
  email: string | null;
  socialLinks: { platform: string; url: string }[];
  copyright: string | null;
  defaultSeo: Seo | null;
}

type Query = { [key: string]: string | Query };

function toParams(query: Query, prefix = "", params = new URLSearchParams()) {
  for (const [key, value] of Object.entries(query)) {
    const name = prefix ? `${prefix}[${key}]` : key;
    if (typeof value === "string") params.append(name, value);
    else toParams(value, name, params);
  }
  return params;
}

async function get<T>(path: string, query: Query): Promise<T> {
  const response = await fetch(`${STRAPI_URL}/api/${path}?${toParams(query)}`, {
    headers: { Authorization: `Bearer ${STRAPI_TOKEN}` },
  });
  if (!response.ok) throw new Error(`Strapi /api/${path} returned ${response.status}`);
  return (await response.json()).data;
}

const all = { populate: "*" };

const sections: Query = {
  "sections.hero": all,
  "sections.prose": all,
  "sections.stats": all,
  "sections.card-grid": { populate: { cards: all } },
  "sections.role-tiles": { populate: { roles: all } },
  "sections.team-grid": { populate: { people: all } },
  "sections.faq": all,
  "sections.document-list": { populate: { documents: all } },
  "sections.resource-grid": { populate: { resources: all } },
  "sections.testimonials": all,
  "sections.cta-banner": all,
  "sections.donate": all,
  "sections.contact": all,
};

export function getPages() {
  return get<Page[]>("pages", {
    populate: { seo: all, sections: { on: sections } },
    pagination: { pageSize: "100" },
  });
}

export function getTestimonials() {
  return get<Testimonial[]>("testimonials", {
    sort: "sortOrder:asc",
    pagination: { pageSize: "100" },
  });
}

let settings: Promise<SiteSettings> | undefined;

export function getSettings() {
  settings ??= get<SiteSettings>("site-setting", {
    populate: { logo: "true", navigation: all, socialLinks: "true", defaultSeo: all },
  });
  return settings;
}

export function mediaUrl(media: Media) {
  return media.url.startsWith("/") ? `${STRAPI_URL}${media.url}` : media.url;
}

export function markdown(text: string | null | undefined) {
  return text ? marked.parse(text, { async: false }) : "";
}

export function newTab(button: Button) {
  return button.openInNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {};
}
