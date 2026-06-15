import { useEffect, useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getCourses } from '../../services/courseService';
import { getAllStudents } from '../../services/userService';
import { getMonthlyReport } from '../../services/attendanceService';
import { getMonthKey } from '../../utils/constants';

export default function AdminAttendance() {
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [courseId, setCourseId] = useState('');
  const [month, setMonth] = useState(getMonthKey());
  const [report, setReport] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getCourses(), getAllStudents()]).then(([c, s]) => {
      setCourses(c);
      setStudents(s);
      if (c.length) setCourseId(c[0].id);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!courseId) return;
    getMonthlyReport(courseId, month).then(setReport);
  }, [courseId, month]);

  const studentName = (id) => students.find((s) => s.id === id)?.name || id;

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-4">
        <div className="min-w-[200px]">
          <label>Course</label>
          <select value={courseId} onChange={(e) => setCourseId(e.target.value)}>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </div>
        <div className="min-w-[200px]">
          <label>Month</label>
          <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
        </div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr><th>Student</th><th>Present</th><th>Absent</th><th>Total Days</th><th>Percentage</th></tr>
          </thead>
          <tbody>
            {Object.entries(report).map(([studentId, data]) => {
              const pct = data.total ? Math.round((data.present / data.total) * 100) : 0;
              return (
                <tr key={studentId}>
                  <td className="font-medium">{studentName(studentId)}</td>
                  <td><span className="badge badge-green">{data.present}</span></td>
                  <td><span className="badge badge-red">{data.absent}</span></td>
                  <td>{data.total}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-200">
                        <div className="h-full rounded-full bg-eca-navy" style={{ width: `${pct}%` }} />
                      </div>
                      <span>{pct}%</span>
                    </div>
                  </td>
                </tr>
              );
            })}
            {!Object.keys(report).length && (
              <tr><td colSpan={5} className="py-8 text-center text-slate-400">No attendance records for this month</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
