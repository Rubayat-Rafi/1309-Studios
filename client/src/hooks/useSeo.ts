import { useEffect } from "react";
import { useLocation } from "react-router";
import { site } from "../lib/siteConfig";

type SeoInput = {
  /** Page-specific title; the brand name is appended automatically. */
  title?: string;
  description?: string;
};

const setMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const setCanonical = (href: string) => {
  let link = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
};

/**
 * Keeps the document title and key meta tags in sync with the current page.
 * SPAs don't re-render <head> on navigation, so we do it here.
 */
export const useSeo = ({ title, description }: SeoInput) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${site.name}`
      : `${site.name} | ${site.tagline}`;
    const desc = description ?? site.description;
    const url = `${site.url}${pathname}`;

    document.title = fullTitle;
    setMeta("name", "description", desc);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", desc);
    setMeta("property", "og:url", url);
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", desc);
    setCanonical(url);
  }, [title, description, pathname]);
};
