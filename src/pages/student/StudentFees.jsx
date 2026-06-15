import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import { getFeeByStudent, getPaymentHistory } from '../../services/feeService';
import { generateReceiptPDF, downloadPDF } from '../../utils/pdfGenerator';
import { formatCurrency, formatDate } from '../../utils/constants';

export default function StudentFees() {
  const { profile } = useAuth();
  const [fee, setFee] = useState(null);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getFeeByStudent(profile.id), getPaymentHistory(profile.id)]).then(([f, p]) => {
      setFee(f);
      setPayments(p);
      setLoading(false);
    });
  }, [profile]);

  const downloadReceipt = (payment) => {
    const doc = generateReceiptPDF({
      receiptNo: payment.receiptNo,
      studentName: profile.name,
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
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="card text-center">
          <p className="text-sm text-slate-500">Total Fee</p>
          <p className="text-2xl font-bold text-eca-navy">{formatCurrency(fee?.totalFee || 0)}</p>
        </div>
        <div className="card text-center">
          <p className="text-sm text-slate-500">Paid Amount</p>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(fee?.paidAmount || 0)}</p>
        </div>
        <div className="card text-center">
          <p className="text-sm text-slate-500">Due Balance</p>
          <p className={`text-2xl font-bold ${fee?.dueBalance > 0 ? 'text-red-600' : 'text-green-600'}`}>
            {formatCurrency(fee?.dueBalance || 0)}
          </p>
        </div>
      </div>

      <h3 className="mb-4 font-semibold">Payment History</h3>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Receipt No</th><th>Date</th><th>Amount</th><th>Description</th><th>Action</th></tr></thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td><code className="text-xs">{p.receiptNo}</code></td>
                <td>{formatDate(p.createdAt)}</td>
                <td>{formatCurrency(p.amount)}</td>
                <td>{p.description}</td>
                <td>
                  <button type="button" onClick={() => downloadReceipt(p)} className="btn btn-secondary btn-sm">
                    <Download size={14} /> Receipt
                  </button>
                </td>
              </tr>
            ))}
            {!payments.length && (
              <tr><td colSpan={5} className="py-8 text-center text-slate-400">No payments recorded</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
