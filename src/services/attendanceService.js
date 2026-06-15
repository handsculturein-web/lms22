import {
  collection, doc, getDocs, addDoc, updateDoc, deleteDoc,
  query, where, orderBy, serverTimestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage } from '../firebase/config';
import { COLLECTIONS } from '../utils/constants';

const attendanceRef = collection(db, COLLECTIONS.ATTENDANCE);

export async function markAttendance({ studentId, courseId, teacherId, date, status }) {
  const dateStr = typeof date === 'string' ? date : date.toISOString().split('T')[0];
  const q = query(
    attendanceRef,
    where('studentId', '==', studentId),
    where('date', '==', dateStr)
  );
  const existing = await getDocs(q);

  if (!existing.empty) {
    await updateDoc(existing.docs[0].ref, { status, teacherId, updatedAt: serverTimestamp() });
    return existing.docs[0].id;
  }

  const refDoc = await addDoc(attendanceRef, {
    studentId,
    courseId,
    teacherId,
    date: dateStr,
    status,
    createdAt: serverTimestamp(),
  });
  return refDoc.id;
}

export async function getAttendanceByStudent(studentId) {
  const q = query(attendanceRef, where('studentId', '==', studentId), orderBy('date', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getAttendanceByCourse(courseId, monthKey) {
  let q = query(attendanceRef, where('courseId', '==', courseId), orderBy('date', 'desc'));
  const snap = await getDocs(q);
  let records = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  if (monthKey) {
    records = records.filter((r) => r.date.startsWith(monthKey));
  }
  return records;
}

export async function getAttendanceByDate(courseId, dateStr) {
  const q = query(attendanceRef, where('courseId', '==', courseId), where('date', '==', dateStr));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getMonthlyReport(courseId, monthKey) {
  const records = await getAttendanceByCourse(courseId, monthKey);
  const byStudent = {};
  records.forEach((r) => {
    if (!byStudent[r.studentId]) byStudent[r.studentId] = { present: 0, absent: 0, total: 0 };
    byStudent[r.studentId].total++;
    if (r.status === 'present') byStudent[r.studentId].present++;
    else byStudent[r.studentId].absent++;
  });
  return byStudent;
}

const contentRef = collection(db, COLLECTIONS.CONTENT);

export async function uploadContent({ file, courseId, type, title, uploadedBy, description }) {
  const path = `content/${courseId}/${type}/${Date.now()}_${file.name}`;
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, file);
  const url = await getDownloadURL(storageRef);

  const docRef = await addDoc(contentRef, {
    courseId,
    type,
    title,
    description: description || '',
    fileName: file.name,
    fileUrl: url,
    storagePath: path,
    uploadedBy,
    createdAt: serverTimestamp(),
  });
  return { id: docRef.id, fileUrl: url };
}

export async function getContentByCourse(courseId, type) {
  let q = query(contentRef, where('courseId', '==', courseId), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  let items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  if (type) items = items.filter((i) => i.type === type);
  return items;
}

export async function deleteContent(id, storagePath) {
  if (storagePath) {
    try {
      await deleteObject(ref(storage, storagePath));
    } catch {
      /* file may already be deleted */
    }
  }
  await deleteDoc(doc(db, COLLECTIONS.CONTENT, id));
}

const assignmentsRef = collection(db, COLLECTIONS.ASSIGNMENTS);
const submissionsRef = collection(db, COLLECTIONS.SUBMISSIONS);

export async function createAssignment(data) {
  const refDoc = await addDoc(assignmentsRef, { ...data, createdAt: serverTimestamp() });
  return refDoc.id;
}

export async function getAssignmentsByCourse(courseId) {
  const q = query(assignmentsRef, where('courseId', '==', courseId), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function submitAssignment({ assignmentId, studentId, file, note }) {
  let fileUrl = '';
  let storagePath = '';
  if (file) {
    storagePath = `submissions/${studentId}/${assignmentId}/${Date.now()}_${file.name}`;
    const storageRef = ref(storage, storagePath);
    await uploadBytes(storageRef, file);
    fileUrl = await getDownloadURL(storageRef);
  }

  const refDoc = await addDoc(submissionsRef, {
    assignmentId,
    studentId,
    fileUrl,
    storagePath,
    fileName: file?.name || '',
    note: note || '',
    submittedAt: serverTimestamp(),
  });
  return refDoc.id;
}

export async function getSubmissionsByStudent(studentId) {
  const q = query(submissionsRef, where('studentId', '==', studentId), orderBy('submittedAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getSubmissionsByAssignment(assignmentId) {
  const q = query(submissionsRef, where('assignmentId', '==', assignmentId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
