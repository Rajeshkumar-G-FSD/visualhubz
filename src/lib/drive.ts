/**
 * Turns a Google Drive share link into image URLs the browser can display.
 * The file must be shared as "Anyone with the link → Viewer".
 */

const ID = '[A-Za-z0-9_-]{20,}';

export function driveFileId(link: string): string {
  const value = link.trim();
  const patterns = [
    new RegExp(`/file/d/(${ID})`), // drive.google.com/file/d/ID/view
    new RegExp(`/d/(${ID})`), // docs / lh3 style
    new RegExp(`[?&]id=(${ID})`), // open?id=ID, uc?id=ID, thumbnail?id=ID
  ];
  if (!/google(usercontent)?\.com/.test(value)) return '';
  for (const pattern of patterns) {
    const match = pattern.exec(value);
    if (match) return match[1];
  }
  return '';
}

export const driveThumbnailUrl = (id: string, width = 1600) =>
  `https://drive.google.com/thumbnail?id=${id}&sz=w${width}`;

export const driveContentUrl = (id: string, width = 1600) =>
  `https://lh3.googleusercontent.com/d/${id}=w${width}`;

export const isHttpUrl = (value: string) => /^https:\/\/\S+$/i.test(value.trim());

/** Resolves a pasted link to { driveId, imageUrl }; imageUrl is '' if unusable. */
export function resolveImageLink(link: string): { driveId: string; imageUrl: string } {
  const driveId = driveFileId(link);
  if (driveId) return { driveId, imageUrl: driveThumbnailUrl(driveId) };
  if (isHttpUrl(link) && !/drive\.google\.com/.test(link)) return { driveId: '', imageUrl: link.trim() };
  return { driveId: '', imageUrl: '' };
}

/** Second URL to try if the first one fails to load. */
export const fallbackImageUrl = (driveId: string) => (driveId ? driveContentUrl(driveId) : undefined);
