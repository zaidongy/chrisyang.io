export const SITE_URL = 'https://chrisyang.io';
export const SITE_NAME = 'chrisyang.io';
export const DEFAULT_DESCRIPTION =
  'Chris Yang — ServiceNow Certified Technical Architect. 12 years turning platform complexity into clarity, on and off the clock.';

export function postSlug(id: string): string {
  return id.replace(/\.md$/, '');
}

export function formatTag(tag: string): string {
  return String(tag || '')
    .trim()
    .toLowerCase();
}

export function formatPostDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}
