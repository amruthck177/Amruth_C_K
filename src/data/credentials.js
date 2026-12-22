import { isSafeUrl } from '../utils/url.js';

/**
 * Interactive Credential Gallery data (Stage 7 / FR-10).
 * No genuine credential files have been supplied yet; CREDENTIALS remains
 * empty so an honest empty state is rendered without fabricating records.
 */

export const CREDENTIAL_CATEGORIES = Object.freeze([
  Object.freeze({ id: 'all', label: 'All' }),
  Object.freeze({ id: 'certificates', label: 'Certificates' }),
  Object.freeze({ id: 'workshops', label: 'Workshops' }),
  Object.freeze({ id: 'achievements', label: 'Achievements' }),
  Object.freeze({ id: 'hackathons', label: 'Hackathons' }),
]);

export const CREDENTIALS = Object.freeze([]);

/**
 * Filters verified credentials by category ID.
 *
 * @param {readonly object[]} list
 * @param {string} categoryId
 */
export function filterCredentials(list = CREDENTIALS, categoryId = 'all') {
  if (!Array.isArray(list)) return [];
  if (!categoryId || categoryId === 'all') return list;
  return list.filter((item) => item.category === categoryId);
}

/**
 * Validates a credential record before publication, enforcing safe URLs
 * and explicit privacy-redaction confirmation.
 *
 * @param {object} item
 */
export function validateCredential(item) {
  if (!item || typeof item !== 'object') {
    return { valid: false, reason: 'Credential must be an object' };
  }
  const validCategories = new Set(
    CREDENTIAL_CATEGORIES.filter((c) => c.id !== 'all').map((c) => c.id)
  );
  if (!item.id || !item.title || !item.issuer || !item.issueDate) {
    return { valid: false, reason: 'Missing required credential metadata' };
  }
  if (!validCategories.has(item.category)) {
    return { valid: false, reason: `Invalid category: ${item.category}` };
  }
  if (item.privacyRedacted !== true) {
    return { valid: false, reason: 'Privacy redaction must be confirmed before publishing' };
  }
  if (item.verificationUrl && !isSafeUrl(item.verificationUrl)) {
    return { valid: false, reason: 'Unsafe verification URL' };
  }
  if (item.documentUrl && !isSafeUrl(item.documentUrl)) {
    return { valid: false, reason: 'Unsafe document URL' };
  }
  return { valid: true };
}
