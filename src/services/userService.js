import {
  collection, doc, getDocs, getDoc, setDoc, updateDoc, deleteDoc,
  query, where, orderBy, serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { COLLECTIONS } from '../utils/constants';

const usersRef = collection(db, COLLECTIONS.USERS);

export async function getUsersByRole(role) {
  const q = query(usersRef, where('role', '==', role), orderBy('name'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getUser(id) {
  const snap = await getDoc(doc(db, COLLECTIONS.USERS, id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function updateUser(id, data) {
  await updateDoc(doc(db, COLLECTIONS.USERS, id), { ...data, updatedAt: serverTimestamp() });
}

export async function deleteUser(id) {
  await deleteDoc(doc(db, COLLECTIONS.USERS, id));
}

export async function getStudentsByCourse(courseId) {
  const q = query(usersRef, where('role', '==', 'student'), where('courseId', '==', courseId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getAllStudents() {
  return getUsersByRole('student');
}

export async function getAllTeachers() {
  return getUsersByRole('teacher');
}

export async function saveUserProfile(uid, data) {
  await setDoc(doc(db, COLLECTIONS.USERS, uid), data, { merge: true });
}
