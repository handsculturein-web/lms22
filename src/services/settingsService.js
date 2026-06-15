import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/config';
import { COLLECTIONS, INSTITUTE } from '../utils/constants';

const SETTINGS_DOC = 'institute';

const defaultSettings = {
  name: INSTITUTE.name,
  location: INSTITUTE.location,
  phone: '',
  email: '',
  address: 'Pindi Gheb, Pakistan',
  website: '',
  principalName: '',
};

export async function getSettings() {
  const snap = await getDoc(doc(db, COLLECTIONS.SETTINGS, SETTINGS_DOC));
  if (snap.exists()) return snap.data();
  return defaultSettings;
}

export async function updateSettings(data) {
  await setDoc(
    doc(db, COLLECTIONS.SETTINGS, SETTINGS_DOC),
    { ...data, updatedAt: serverTimestamp() },
    { merge: true }
  );
}
