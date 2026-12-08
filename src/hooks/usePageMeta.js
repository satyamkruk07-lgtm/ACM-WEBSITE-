import { useEffect } from 'react';

const DEFAULT_TITLE = 'ACM Student Chapter – Shivalik College of Engineering';
const DEFAULT_DESCRIPTION =
  'Official digital portal of the ACM Student Chapter at Shivalik College of Engineering. Established February 2026 — exploring computing, hackathons, AI & Data Analytics workshops, Shivatech & Startup Conclave, and academic initiatives.';

/**
 * Sets page title and meta description cleanly per route for SEO & accessibility.
 * @param {string} [title]
 * @param {string} [description]
 */
export const usePageMeta = (title, description) => {
  useEffect(() => {
    const resolvedTitle = title ? `${title} | ${DEFAULT_TITLE}` : DEFAULT_TITLE;
    const resolvedDescription = description || DEFAULT_DESCRIPTION;

    document.title = resolvedTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', resolvedDescription);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', resolvedTitle);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', resolvedDescription);
    }
  }, [title, description]);
};
