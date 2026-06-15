import { useEffect, useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import { getCourses } from '../../services/courseService';
import { getStudentsByCourse } from '../../services/userService';

export default function TeacherViewStudents() {
  const { profile } = useAuth();
  const [courses, setCourses] = useState([]);
  const [courseId, setCourseId] = useState('');
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCourses().then((c) => {
      setCourses(c);
      setCourseId(profile?.courseId || c[0]?.id || '');
      setLoading(false);
    });
  }, [profile]);

  useEffect(() => {
    if (!courseId) return;
    getStudentsByCourse(courseId).then(setStudents);
  }, [courseId]);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="mb-4 max-w-xs">
        <label>Course</label>
        <select value={courseId} onChange={(e) => setCourseId(e.target.value)}>
          {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
        </select>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Name</th><th>Email</th><th>Phone</th></tr></thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td className="font-medium">{s.name}</td>
                <td>{s.email}</td>
                <td>{s.phone || '—'}</td>
              </tr>
            ))}
            {!students.length && (
              <tr><td colSpan={3} className="py-8 text-center text-slate-400">No students enrolled</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
