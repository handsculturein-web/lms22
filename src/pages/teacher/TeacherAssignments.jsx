import { useEffect, useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getCourses } from '../../services/courseService';
import { createAssignment, getAssignmentsByCourse } from '../../services/attendanceService';
import { useAuth } from '../../context/AuthContext';

export default function TeacherAssignments() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [courseId, setCourseId] = useState('');
  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCourses().then((c) => {
      setCourses(c);
      if (c.length) setCourseId(c[0].id);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!courseId) return;
    getAssignmentsByCourse(courseId).then(setAssignments);
  }, [courseId]);

  const handleCreate = async (e) => {
    e.preventDefault();
    await createAssignment({ courseId, title, description, createdBy: user.uid });
    setTitle('');
    setDescription('');
    getAssignmentsByCourse(courseId).then(setAssignments);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <form onSubmit={handleCreate} className="card mb-6">
        <h3 className="mb-4 font-semibold">Create Assignment</h3>
        <div className="space-y-4">
          <div>
            <label>Course</label>
            <select value={courseId} onChange={(e) => setCourseId(e.target.value)}>
              {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>
          <div><label>Title</label><input value={title} onChange={(e) => setTitle(e.target.value)} required /></div>
          <div><label>Description</label><textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} /></div>
        </div>
        <button type="submit" className="btn btn-primary mt-4">Create Assignment</button>
      </form>

      <div className="space-y-3">
        {assignments.map((a) => (
          <div key={a.id} className="card">
            <h4 className="font-medium">{a.title}</h4>
            <p className="mt-1 text-sm text-slate-500">{a.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
