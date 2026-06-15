import { useEffect, useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import { getCourses } from '../../services/courseService';
import { getStudentsByCourse } from '../../services/userService';
import { markAttendance, getAttendanceByDate } from '../../services/attendanceService';
import { ATTENDANCE_STATUS } from '../../utils/constants';

export default function TeacherAttendance() {
  const { user, profile } = useAuth();
  const [courses, setCourses] = useState([]);
  const [courseId, setCourseId] = useState('');
  const [students, setStudents] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getCourses().then((c) => {
      setCourses(c);
      const id = profile?.courseId || c[0]?.id || '';
      setCourseId(id);
      setLoading(false);
    });
  }, [profile]);

  useEffect(() => {
    if (!courseId) return;
    getStudentsByCourse(courseId).then(setStudents);
  }, [courseId]);

  useEffect(() => {
    if (!courseId) return;
    getAttendanceByDate(courseId, date).then((records) => {
      const map = {};
      records.forEach((r) => { map[r.studentId] = r.status; });
      setAttendance(map);
    });
  }, [courseId, date]);

  const toggle = (studentId, status) => {
    setAttendance((prev) => ({ ...prev, [studentId]: status }));
  };

  const handleSave = async () => {
    setSaving(true);
    await Promise.all(
      students.map((s) =>
        markAttendance({
          studentId: s.id,
          courseId,
          teacherId: user.uid,
          date,
          status: attendance[s.id] || ATTENDANCE_STATUS.ABSENT,
        })
      )
    );
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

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
          <label>Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
      </div>

      {saved && <div className="mb-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">Attendance saved!</div>}

      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Student</th><th>Status</th></tr></thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td className="font-medium">{s.name}</td>
                <td>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => toggle(s.id, ATTENDANCE_STATUS.PRESENT)}
                      className={`btn btn-sm ${attendance[s.id] === ATTENDANCE_STATUS.PRESENT ? 'btn-success' : 'btn-secondary'}`}
                    >
                      Present
                    </button>
                    <button
                      type="button"
                      onClick={() => toggle(s.id, ATTENDANCE_STATUS.ABSENT)}
                      className={`btn btn-sm ${attendance[s.id] === ATTENDANCE_STATUS.ABSENT ? 'btn-danger' : 'btn-secondary'}`}
                    >
                      Absent
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!students.length && (
              <tr><td colSpan={2} className="py-8 text-center text-slate-400">No students in this course</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {students.length > 0 && (
        <button type="button" onClick={handleSave} disabled={saving} className="btn btn-primary mt-4">
          {saving ? 'Saving...' : 'Save Attendance'}
        </button>
      )}
    </div>
  );
}
