import {
  collection, doc, getDocs, getDoc, addDoc, updateDoc, deleteDoc,
  query, orderBy, serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { COLLECTIONS } from '../utils/constants';

const coursesRef = collection(db, COLLECTIONS.COURSES);

export async function getCourses() {
  const q = query(coursesRef, orderBy('title'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getCourse(id) {
  const snap = await getDoc(doc(db, COLLECTIONS.COURSES, id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function createCourse(data) {
  const ref = await addDoc(coursesRef, { ...data, createdAt: serverTimestamp() });
  return ref.id;
}

export async function updateCourse(id, data) {
  await updateDoc(doc(db, COLLECTIONS.COURSES, id), { ...data, updatedAt: serverTimestamp() });
}

export async function deleteCourse(id) {
  await deleteDoc(doc(db, COLLECTIONS.COURSES, id));
}
