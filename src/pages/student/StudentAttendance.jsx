import { useEffect, useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import { getAttendanceByStudent } from '../../services/attendanceService';
import { calculateAttendancePercentage, formatDate, getMonthKey, ATTENDANCE_STATUS } from '../../utils/constants';

export default function StudentAttendance() {
  const { profile } = useAuth();
  const [records, setRecords] = useState([]);
  const [month, setMonth] = useState(getMonthKey());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAttendanceByStudent(profile.id).then((r) => {
      setRecords(r);
      setLoading(false);
    });
  }, [profile]);

  const filtered = records.filter((r) => r.date.startsWith(month));
  const pct = calculateAttendancePercentage(filtered);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end gap-6">
        <div>
          <label>Month</label>
          <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} className="max-w-xs" />
        </div>
        <div className="card !py-3 !px-5">
          <p className="text-sm text-slate-500">Monthly Attendance</p>
          <p className="text-2xl font-bold text-eca-navy">{pct}%</p>
        </div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Date</th><th>Status</th></tr></thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.id}>
                <td>{r.date}</td>
                <td>
                  <span className={r.status === ATTENDANCE_STATUS.PRESENT ? 'badge badge-green' : 'badge badge-red'}>
                    {r.status === ATTENDANCE_STATUS.PRESENT ? 'Present' : 'Absent'}
                  </span>
                </td>
              </tr>
            ))}
            {!filtered.length && (
              <tr><td colSpan={2} className="py-8 text-center text-slate-400">No records for this month</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
