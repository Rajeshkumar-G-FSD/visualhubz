import { initializeApp } from 'firebase/app';

// Firebase web config. These values identify the project and are safe to ship
// in client code; access is controlled by Firestore security rules.
const firebaseConfig = {
  apiKey: 'AIzaSyAnhwBcnmTmsvR6dMX4ninFjCURfYr9Gxg',
  authDomain: 'visualhubz.firebaseapp.com',
  projectId: 'visualhubz',
  storageBucket: 'visualhubz.firebasestorage.app',
  messagingSenderId: '31014879632',
  appId: '1:31014879632:web:21341b84fcd9afff70f315',
  measurementId: 'G-E81130MM2L',
};

export const app = initializeApp(firebaseConfig);

// Analytics only runs in supported browsers; load it lazily so it never
// blocks rendering or breaks in privacy-restricted environments.
export async function initAnalytics() {
  try {
    const { getAnalytics, isSupported } = await import('firebase/analytics');
    if (await isSupported()) getAnalytics(app);
  } catch {
    // Analytics is optional.
  }
}

const SAVE_TIMEOUT_MS = 15000;

/** Firestore, loaded on first use so it never delays the first paint. */
let dbPromise: Promise<import('firebase/firestore').Firestore> | null = null;
export function getDb() {
  dbPromise ??= import('firebase/firestore').then(({ getFirestore }) => getFirestore(app));
  return dbPromise;
}

/**
 * Firestore keeps retrying while offline instead of failing, so stop waiting
 * after a while and let the visitor know.
 */
async function withTimeout<T>(work: Promise<T>, message: string): Promise<T> {
  let timer = 0;
  const timeout = new Promise<never>((_, reject) => {
    timer = window.setTimeout(() => reject(new Error(message)), SAVE_TIMEOUT_MS);
  });
  try {
    return await Promise.race([work, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

/* ---------- Chat-assistant bookings (`bookings`) ---------- */

export interface BookingInput {
  category: string;
  service: string;
  name: string;
  whatsapp: string; // 10-digit Indian mobile number
  date: string; // YYYY-MM-DD
  time: string; // e.g. "11:00 AM"
}

/** Saves a meeting request to the Firestore `bookings` collection. */
export async function saveBooking(booking: BookingInput) {
  const db = await getDb();
  const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
  const ref = await withTimeout(
    addDoc(collection(db, 'bookings'), {
      ...booking,
      whatsapp: `+91${booking.whatsapp}`,
      source: 'website-chat-assistant',
      status: 'new',
      createdAt: serverTimestamp(),
    }),
    'Saving the booking timed out',
  );
  return ref.id;
}

/* ---------- Contact-form enquiries (`enquiries`) ---------- */

export interface ContactEnquiryInput {
  name: string;
  email: string;
  phone: string;
  company: string;
  category: string;
  service: string;
  budget: string;
  message: string;
}

/** Saves a contact-form enquiry to the Firestore `enquiries` collection. */
export async function saveContactEnquiry(enquiry: ContactEnquiryInput) {
  const db = await getDb();
  const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
  const ref = await withTimeout(
    addDoc(collection(db, 'enquiries'), {
      ...enquiry,
      source: 'website-contact-form',
      status: 'new',
      createdAt: serverTimestamp(),
    }),
    'Sending the enquiry timed out',
  );
  return ref.id;
}

/* ---------- Gallery (`gallery`) ---------- */

export interface GalleryItem {
  id: string;
  category: string; // one of SERVICE_CATALOG's services
  driveLink: string; // link exactly as pasted by the admin
  driveId: string; // '' when the link is not a Google Drive link
  imageUrl: string;
  title: string;
  description: string;
  visible: boolean;
  createdAt: Date | null;
}

export function toGalleryItem(id: string, data: Record<string, unknown>): GalleryItem {
  const created = data.createdAt as { toDate?: () => Date } | null | undefined;
  return {
    id,
    category: String(data.category ?? ''),
    driveLink: String(data.driveLink ?? ''),
    driveId: String(data.driveId ?? ''),
    imageUrl: String(data.imageUrl ?? ''),
    title: String(data.title ?? ''),
    description: String(data.description ?? ''),
    visible: data.visible !== false,
    createdAt: created?.toDate ? created.toDate() : null,
  };
}

export const newestFirst = (a: { createdAt: Date | null }, b: { createdAt: Date | null }) =>
  (b.createdAt?.getTime() ?? Date.now()) - (a.createdAt?.getTime() ?? Date.now());

/**
 * Live feed of the gallery items shown on the website. Calls `onItems`
 * whenever the admin adds, edits, hides or deletes an item.
 */
export function subscribePublicGallery(
  onItems: (items: GalleryItem[]) => void,
  onError?: (error: Error) => void,
) {
  let unsubscribe: (() => void) | null = null;
  let cancelled = false;
  (async () => {
    try {
      const db = await getDb();
      const { collection, query, where, onSnapshot } = await import('firebase/firestore');
      if (cancelled) return;
      unsubscribe = onSnapshot(
        query(collection(db, 'gallery'), where('visible', '==', true)),
        (snap) =>
          onItems(
            snap.docs
              .map((d) => toGalleryItem(d.id, d.data({ serverTimestamps: 'estimate' })))
              .sort(newestFirst),
          ),
        (error) => onError?.(error),
      );
    } catch (error) {
      onError?.(error as Error);
    }
  })();
  return () => {
    cancelled = true;
    unsubscribe?.();
  };
}
