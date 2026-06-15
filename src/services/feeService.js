import {
  collection, doc, getDocs, getDoc, addDoc, updateDoc,
  query, where, orderBy, serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { COLLECTIONS } from '../utils/constants';

const feesRef = collection(db, COLLECTIONS.FEES);
const paymentsRef = collection(db, COLLECTIONS.PAYMENTS);

export async function getFeeByStudent(studentId) {
  const q = query(feesRef, where('studentId', '==', studentId));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  const d = snap.docs[0];
  return { id: d.id, ...d.data() };
}

export async function getAllFees() {
  const snap = await getDocs(feesRef);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function createOrUpdateFee({ studentId, totalFee, installments = [] }) {
  const existing = await getFeeByStudent(studentId);
  const paidAmount = installments.reduce((sum, i) => sum + (i.paid ? i.amount : 0), 0);
  const data = {
    studentId,
    totalFee: Number(totalFee),
    installments,
    paidAmount,
    dueBalance: Number(totalFee) - paidAmount,
    updatedAt: serverTimestamp(),
  };

  if (existing) {
    await updateDoc(doc(db, COLLECTIONS.FEES, existing.id), data);
    return existing.id;
  }

  const refDoc = await addDoc(feesRef, { ...data, createdAt: serverTimestamp() });
  return refDoc.id;
}

export async function recordPayment({ studentId, amount, description, recordedBy }) {
  const fee = await getFeeByStudent(studentId);
  if (!fee) throw new Error('Fee record not found for student');

  const paymentAmount = Number(amount);
  const newPaid = (fee.paidAmount || 0) + paymentAmount;
  const newBalance = fee.totalFee - newPaid;

  const receiptNo = `ECA-${Date.now().toString(36).toUpperCase()}`;

  const paymentRef = await addDoc(paymentsRef, {
    studentId,
    amount: paymentAmount,
    description: description || 'Fee Payment',
    receiptNo,
    recordedBy,
    createdAt: serverTimestamp(),
  });

  await updateDoc(doc(db, COLLECTIONS.FEES, fee.id), {
    paidAmount: newPaid,
    dueBalance: Math.max(0, newBalance),
    updatedAt: serverTimestamp(),
  });

  return { id: paymentRef.id, receiptNo, newBalance: Math.max(0, newBalance) };
}

export async function getPaymentHistory(studentId) {
  const q = query(paymentsRef, where('studentId', '==', studentId), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getAllPayments() {
  const q = query(paymentsRef, orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}
