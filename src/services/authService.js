import { initializeApp } from 'firebase/app';
import {
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  createUserWithEmailAndPassword,
  getAuth,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import { COLLECTIONS } from '../utils/constants';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

let secondaryAuth = null;

function getSecondaryAuth() {
  if (!secondaryAuth) {
    const secondaryApp = initializeApp(firebaseConfig, 'Secondary');
    secondaryAuth = getAuth(secondaryApp);
  }
  return secondaryAuth;
}

export async function login(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const profile = await getUserProfile(credential.user.uid);
  if (!profile) throw new Error('User profile not found. Contact administrator.');
  return { user: credential.user, profile };
}

export async function logout() {
  await signOut(auth);
}

export async function resetPassword(email) {
  await sendPasswordResetEmail(auth, email);
}

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, COLLECTIONS.USERS, uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function createUserAccount({ email, password, role, name, phone, courseId, parentEmail }) {
  const secAuth = getSecondaryAuth();
  const credential = await createUserWithEmailAndPassword(secAuth, email, password);
  const userData = {
    email,
    role,
    name,
    phone: phone || '',
    courseId: courseId || null,
    parentEmail: parentEmail || '',
    active: true,
    createdAt: serverTimestamp(),
  };
  await setDoc(doc(db, COLLECTIONS.USERS, credential.user.uid), userData);
  await signOut(secAuth);
  return { uid: credential.user.uid, ...userData };
}

export function getCurrentUser() {
  return auth.currentUser;
}
