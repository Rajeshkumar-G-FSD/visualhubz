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
  const { getFirestore, collection, addDoc, serverTimestamp } = await import(
    'firebase/firestore'
  );
  const db = getFirestore(app);
  const write = addDoc(collection(db, 'bookings'), {
    ...booking,
    whatsapp: `+91${booking.whatsapp}`,
    source: 'website-chat-assistant',
    status: 'new',
    createdAt: serverTimestamp(),
  });
  // Firestore keeps retrying while offline instead of failing, so give up
  // waiting after a while and let the visitor know.
  let timer = 0;
  const timeout = new Promise<never>((_, reject) => {
    timer = window.setTimeout(
      () => reject(new Error('Saving the booking timed out')),
      SAVE_TIMEOUT_MS,
    );
  });
  try {
    const ref = await Promise.race([write, timeout]);
    return ref.id;
  } finally {
    clearTimeout(timer);
  }
}
