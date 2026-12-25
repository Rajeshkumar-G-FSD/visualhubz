/**
 * Admin-only Firebase helpers. Imported only by the lazily-loaded admin
 * portal, so visitors never download Firebase Auth.
 *
 * Access control lives in Firestore security rules (see firestore.rules):
 * only the admin email can read enquiries or change the gallery.
 */
import {
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  updateDoc,
  type DocumentData,
} from 'firebase/firestore';
import { app, getDb, newestFirst, toGalleryItem, type GalleryItem } from './firebase';

export type { User };

const auth = getAuth(app);

export const watchAuth = (callback: (user: User | null) => void) =>
  onAuthStateChanged(auth, callback);
export const adminSignIn = (email: string, password: string) =>
  signInWithEmailAndPassword(auth, email.trim(), password);
export const adminSignOut = () => signOut(auth);
export const adminResetPassword = (email: string) => sendPasswordResetEmail(auth, email.trim());

/** Human-friendly message for a Firebase Auth / Firestore error. */
export function describeError(error: unknown): string {
  const code = (error as { code?: string })?.code ?? '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/invalid-login-credentials':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/missing-password':
      return 'Please enter your password.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a few minutes and try again.';
    case 'auth/network-request-failed':
    case 'unavailable':
      return 'No connection. Check your internet and try again.';
    case 'auth/operation-not-allowed':
      return 'Email/password sign-in is not enabled in Firebase yet.';
    case 'permission-denied':
      return "This account doesn't have admin access. Make sure the Firestore rules list this email as admin.";
    default:
      return 'Something went wrong. Please try again.';
  }
}

/* ---------- Enquiries (chat bookings + contact form) ---------- */

export const ENQUIRY_STATUSES = ['new', 'contacted', 'confirmed', 'completed', 'cancelled'] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export type EnquirySource = 'Chat assistant' | 'Contact form';

export interface Enquiry {
  id: string;
  collection: 'bookings' | 'enquiries';
  source: EnquirySource;
  name: string;
  phone: string;
  email: string;
  company: string;
  category: string;
  service: string;
  meetingDate: string; // YYYY-MM-DD, chat bookings only
  meetingTime: string;
  budget: string;
  message: string;
  status: EnquiryStatus;
  createdAt: Date | null;
}

const str = (value: unknown) => (typeof value === 'string' ? value : '');
const toDate = (value: unknown) => {
  const ts = value as { toDate?: () => Date } | null | undefined;
  return ts?.toDate ? ts.toDate() : null;
};
const toStatus = (value: unknown): EnquiryStatus =>
  (ENQUIRY_STATUSES as readonly string[]).includes(str(value)) ? (value as EnquiryStatus) : 'new';

function fromBooking(id: string, d: DocumentData): Enquiry {
  return {
    id,
    collection: 'bookings',
    source: 'Chat assistant',
    name: str(d.name),
    phone: str(d.whatsapp),
    email: '',
    company: '',
    category: str(d.category),
    service: str(d.service),
    meetingDate: str(d.date),
    meetingTime: str(d.time),
    budget: '',
    message: '',
    status: toStatus(d.status),
    createdAt: toDate(d.createdAt),
  };
}

function fromContact(id: string, d: DocumentData): Enquiry {
  return {
    id,
    collection: 'enquiries',
    source: 'Contact form',
    name: str(d.name),
    phone: str(d.phone),
    email: str(d.email),
    company: str(d.company),
    category: str(d.category),
    service: str(d.service),
    meetingDate: '',
    meetingTime: '',
    budget: str(d.budget),
    message: str(d.message),
    status: toStatus(d.status),
    createdAt: toDate(d.createdAt),
  };
}

/** Live list of every enquiry from both collections, newest first. */
export function subscribeEnquiries(
  onData: (items: Enquiry[]) => void,
  onError: (error: Error) => void,
) {
  let bookings: Enquiry[] = [];
  let contacts: Enquiry[] = [];
  let ready = 0;
  const unsubs: (() => void)[] = [];
  let cancelled = false;

  const emit = () => {
    if (ready === 2) onData([...bookings, ...contacts].sort(newestFirst));
  };

  getDb().then((db) => {
    if (cancelled) return;
    let bookingsSeen = false;
    let contactsSeen = false;
    unsubs.push(
      onSnapshot(
        collection(db, 'bookings'),
        (snap) => {
          bookings = snap.docs.map((d) => fromBooking(d.id, d.data({ serverTimestamps: 'estimate' })));
          if (!bookingsSeen) {
            bookingsSeen = true;
            ready += 1;
          }
          emit();
        },
        onError,
      ),
      onSnapshot(
        collection(db, 'enquiries'),
        (snap) => {
          contacts = snap.docs.map((d) => fromContact(d.id, d.data({ serverTimestamps: 'estimate' })));
          if (!contactsSeen) {
            contactsSeen = true;
            ready += 1;
          }
          emit();
        },
        onError,
      ),
    );
  }, onError);

  return () => {
    cancelled = true;
    unsubs.forEach((u) => u());
  };
}

export async function updateEnquiryStatus(item: Enquiry, status: EnquiryStatus) {
  const db = await getDb();
  await updateDoc(doc(db, item.collection, item.id), { status, updatedAt: serverTimestamp() });
}

export async function deleteEnquiry(item: Enquiry) {
  const db = await getDb();
  await deleteDoc(doc(db, item.collection, item.id));
}

/* ---------- Gallery ---------- */

export interface GalleryInput {
  category: string;
  driveLink: string;
  driveId: string;
  imageUrl: string;
  title: string;
  description: string;
  visible: boolean;
}

/** Live list of all gallery items (including hidden ones), newest first. */
export function subscribeAllGallery(
  onData: (items: GalleryItem[]) => void,
  onError: (error: Error) => void,
) {
  let unsub: (() => void) | null = null;
  let cancelled = false;
  getDb().then((db) => {
    if (cancelled) return;
    unsub = onSnapshot(
      collection(db, 'gallery'),
      (snap) =>
        onData(
          snap.docs
            .map((d) => toGalleryItem(d.id, d.data({ serverTimestamps: 'estimate' })))
            .sort(newestFirst),
        ),
      onError,
    );
  }, onError);
  return () => {
    cancelled = true;
    unsub?.();
  };
}

export async function addGalleryItem(input: GalleryInput) {
  const db = await getDb();
  await addDoc(collection(db, 'gallery'), {
    ...input,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateGalleryItem(id: string, input: Partial<GalleryInput>) {
  const db = await getDb();
  await updateDoc(doc(db, 'gallery', id), { ...input, updatedAt: serverTimestamp() });
}

export async function deleteGalleryItem(id: string) {
  const db = await getDb();
  await deleteDoc(doc(db, 'gallery', id));
}
