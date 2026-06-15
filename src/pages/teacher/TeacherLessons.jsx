import { useEffect, useState } from 'react';
import { Upload } from 'lucide-react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import { getCourses } from '../../services/courseService';
import { uploadContent, getContentByCourse } from '../../services/attendanceService';
import { CONTENT_TYPES } from '../../utils/constants';

export default function TeacherLessons() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [courseId, setCourseId] = useState('');
  const [lessons, setLessons] = useState([]);
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [type, setType] = useState(CONTENT_TYPES.VIDEO);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    getCourses().then((c) => {
      setCourses(c);
      if (c.length) setCourseId(c[0].id);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!courseId) return;
    getContentByCourse(courseId).then(setLessons);
  }, [courseId]);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    await uploadContent({ file, courseId, type, title, uploadedBy: user.uid });
    setTitle('');
    setFile(null);
    setUploading(false);
    getContentByCourse(courseId).then(setLessons);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <form onSubmit={handleUpload} className="card mb-6">
        <h3 className="mb-4 font-semibold">Upload Lesson</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label>Course</label>
            <select value={courseId} onChange={(e) => setCourseId(e.target.value)}>
              {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>
          <div>
            <label>Type</label>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value={CONTENT_TYPES.VIDEO}>Video</option>
              <option value={CONTENT_TYPES.PDF}>PDF / Notes</option>
            </select>
          </div>
          <div><label>Title</label><input value={title} onChange={(e) => setTitle(e.target.value)} required /></div>
          <div><label>File</label><input type="file" onChange={(e) => setFile(e.target.files[0])} required /></div>
        </div>
        <button type="submit" disabled={uploading} className="btn btn-primary mt-4">
          <Upload size={16} /> {uploading ? 'Uploading...' : 'Upload Lesson'}
        </button>
      </form>

      <div className="space-y-3">
        {lessons.map((l) => (
          <div key={l.id} className="card flex justify-between !py-3">
            <div>
              <p className="font-medium">{l.title}</p>
              <span className="badge badge-blue">{l.type}</span>
            </div>
            {l.fileUrl && <a href={l.fileUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">Open</a>}
          </div>
        ))}
      </div>
    </div>
  );
}
