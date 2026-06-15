import {
  collection, doc, getDocs, addDoc, query, where, orderBy, serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { COLLECTIONS } from '../utils/constants';

const certificatesRef = collection(db, COLLECTIONS.CERTIFICATES);

export async function issueCertificate({ studentId, studentName, courseId, courseName, issuedBy }) {
  const certificateId = `ECA-CERT-${Date.now().toString(36).toUpperCase()}`;
  const refDoc = await addDoc(certificatesRef, {
    studentId,
    studentName,
    courseId,
    courseName,
    certificateId,
    issuedBy,
    completionDate: new Date().toISOString().split('T')[0],
    createdAt: serverTimestamp(),
  });
  return { id: refDoc.id, certificateId };
}

export async function getCertificatesByStudent(studentId) {
  const q = query(certificatesRef, where('studentId', '==', studentId), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getAllCertificates() {
  const q = query(certificatesRef, orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
