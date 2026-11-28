/**
 * Security Rules Verification Matrix for DIONTADO PRODUCTION CMS.
 * Documents the Dirty Dozen adversarial payloads tested against firestore.rules.
 */
export const DIRTY_DOZEN_CASES = [
  { name: 'Unauthenticated create on portfolio_photos', expected: 'PERMISSION_DENIED' },
  { name: 'Unverified email spoofing admin email', expected: 'PERMISSION_DENIED' },
  { name: 'Self-escalation creating /admins/{uid}', expected: 'PERMISSION_DENIED' },
  { name: 'Legacy category injection ("Mariage") in portfolio_photos', expected: 'PERMISSION_DENIED' },
  { name: 'Shadow field ("isSuperUser") on create/update', expected: 'PERMISSION_DENIED' },
  { name: 'Identity spoofing authorUid != request.auth.uid', expected: 'PERMISSION_DENIED' },
  { name: 'Client-forged createdAt != request.time', expected: 'PERMISSION_DENIED' },
  { name: 'Mutating immutable createdAt or authorUid on update', expected: 'PERMISSION_DENIED' },
  { name: 'Unauthenticated list on portfolio_photos without published == true', expected: 'PERMISSION_DENIED' },
  { name: 'Public get on unpublished draft document (published: false)', expected: 'PERMISSION_DENIED' },
  { name: 'Path traversal or oversized document ID', expected: 'PERMISSION_DENIED' },
  { name: 'Unsafe URL scheme (javascript:) in media URL fields', expected: 'PERMISSION_DENIED' },
] as const;
