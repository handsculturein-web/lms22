import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import Modal from '../../components/Modal';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getAllStudents } from '../../services/userService';
import { getAllFees, createOrUpdateFee, recordPayment, getPaymentHistory } from '../../services/feeService';
import { generateReceiptPDF, downloadPDF } from '../../utils/pdfGenerator';
import { formatCurrency, formatDate } from '../../utils/constants';
import { useAuth } from '../../context/AuthContext';

export default function AdminFees() {
  const { user } = useAuth();
  const [students, setStudents] = useState([]);
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feeModal, setFeeModal] = useState(false);
  const [payModal, setPayModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [totalFee, setTotalFee] = useState('');
  const [payAmount, setPayAmount] = useState('');
  const [payDesc, setPayDesc] = useState('');

  const load = async () => {
    setLoading(true);
    const [s, f] = await Promise.all([getAllStudents(), getAllFees()]);
    setStudents(s);
    setFees(f);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const studentName = (id) => students.find((s) => s.id === id)?.name || 'Unknown';
  const getFee = (studentId) => fees.find((f) => f.studentId === studentId);

  const handleSetFee = async (e) => {
    e.preventDefault();
    await createOrUpdateFee({ studentId: selectedStudent, totalFee, installments: getFee(selectedStudent)?.installments || [] });
    setFeeModal(false);
    load();
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    const result = await recordPayment({
      studentId: selectedStudent,
      amount: payAmount,
      description: payDesc,
      recordedBy: user.uid,
    });
    const student = students.find((s) => s.id === selectedStudent);
    const doc = generateReceiptPDF({
      receiptNo: result.receiptNo,
      studentName: student?.name,
      amount: payAmount,
      paymentDate: new Date().toLocaleDateString('en-PK'),
      description: payDesc,
      feeBalance: result.newBalance,
    });
    downloadPDF(doc, `receipt-${result.receiptNo}.pdf`);
    setPayModal(false);
    setPayAmount('');
    setPayDesc('');
    load();
  };

  const printReceipt = async (studentId) => {
    const history = await getPaymentHistory(studentId);
    if (!history.length) return alert('No payments found');
    const payment = history[0];
    const fee = getFee(studentId);
    const doc = generateReceiptPDF({
      receiptNo: payment.receiptNo,
      studentName: studentName(studentId),
      amount: payment.amount,
      paymentDate: formatDate(payment.createdAt),
      description: payment.description,
      feeBalance: fee?.dueBalance || 0,
    });
    downloadPDF(doc, `receipt-${payment.receiptNo}.pdf`);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr><th>Student</th><th>Total Fee</th><th>Paid</th><th>Due Balance</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {students.map((s) => {
              const fee = getFee(s.id);
              return (
                <tr key={s.id}>
                  <td className="font-medium">{s.name}</td>
                  <td>{formatCurrency(fee?.totalFee || 0)}</td>
                  <td>{formatCurrency(fee?.paidAmount || 0)}</td>
                  <td><span className={fee?.dueBalance > 0 ? 'badge badge-red' : 'badge badge-green'}>{formatCurrency(fee?.dueBalance || 0)}</span></td>
                  <td>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" onClick={() => { setSelectedStudent(s.id); setTotalFee(fee?.totalFee || ''); setFeeModal(true); }} className="btn btn-secondary btn-sm">Set Fee</button>
                      <button type="button" onClick={() => { setSelectedStudent(s.id); setPayModal(true); }} className="btn btn-success btn-sm">Record Payment</button>
                      <button type="button" onClick={() => printReceipt(s.id)} className="btn btn-secondary btn-sm"><Download size={14} /> Receipt</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Modal open={feeModal} onClose={() => setFeeModal(false)} title="Set Total Fee">
        <form onSubmit={handleSetFee} className="space-y-4">
          <p className="text-sm text-slate-600">Student: <strong>{studentName(selectedStudent)}</strong></p>
          <div><label>Total Fee (Rs.)</label><input type="number" value={totalFee} onChange={(e) => setTotalFee(e.target.value)} required /></div>
          <button type="submit" className="btn btn-primary w-full">Save Fee</button>
        </form>
      </Modal>

      <Modal open={payModal} onClose={() => setPayModal(false)} title="Record Payment">
        <form onSubmit={handlePayment} className="space-y-4">
          <p className="text-sm text-slate-600">Student: <strong>{studentName(selectedStudent)}</strong></p>
          <div><label>Amount (Rs.)</label><input type="number" value={payAmount} onChange={(e) => setPayAmount(e.target.value)} required /></div>
          <div><label>Description</label><input value={payDesc} onChange={(e) => setPayDesc(e.target.value)} placeholder="Installment / Monthly fee" /></div>
          <button type="submit" className="btn btn-success w-full">Record & Download Receipt</button>
        </form>
      </Modal>
    </div>
  );
}
