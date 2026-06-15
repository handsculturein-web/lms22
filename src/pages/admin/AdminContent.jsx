import { useEffect, useState } from 'react';
import { Upload, Trash2, Video, FileText, ClipboardList } from 'lucide-react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getCourses } from '../../services/courseService';
import { getContentByCourse, uploadContent, deleteContent, createAssignment, getAssignmentsByCourse } from '../../services/attendanceService';
import { CONTENT_TYPES } from '../../utils/constants';
import { useAuth } from '../../context/AuthContext';

const tabs = [
  { type: CONTENT_TYPES.VIDEO, label: 'Videos', icon: Video },
  { type: CONTENT_TYPES.PDF, label: 'PDFs', icon: FileText },
  { type: CONTENT_TYPES.ASSIGNMENT, label: 'Assignments', icon: ClipboardList },
];

export default function AdminContent() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [courseId, setCourseId] = useState('');
  const [tab, setTab] = useState(CONTENT_TYPES.VIDEO);
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [assignTitle, setAssignTitle] = useState('');
  const [assignDesc, setAssignDesc] = useState('');

  useEffect(() => {
    getCourses().then((c) => {
      setCourses(c);
      if (c.length) setCourseId(c[0].id);
      setLoading(false);
    });
  }, []);

  const loadContent = async () => {
    if (!courseId) return;
    if (tab === CONTENT_TYPES.ASSIGNMENT) {
      setContent(await getAssignmentsByCourse(courseId));
    } else {
      setContent(await getContentByCourse(courseId, tab));
    }
  };

  useEffect(() => {
    loadContent();
  }, [courseId, tab]);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !title) return;
    setUploading(true);
    await uploadContent({ file, courseId, type: tab, title, uploadedBy: user.uid });
    setTitle('');
    setFile(null);
    setUploading(false);
    loadContent();
  };

  const handleCreateAssignment = async (e) => {
    e.preventDefault();
    await createAssignment({ courseId, title: assignTitle, description: assignDesc, createdBy: user.uid });
    setAssignTitle('');
    setAssignDesc('');
    loadContent();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-4">
        <div className="min-w-[220px] flex-1">
          <label>Course</label>
          <select value={courseId} onChange={(e) => setCourseId(e.target.value)}>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </div>
      </div>

      <div className="mb-4 flex gap-2">
        {tabs.map(({ type, label, icon: Icon }) => (
          <button
            key={type}
            type="button"
            onClick={() => setTab(type)}
            className={`btn ${tab === type ? 'btn-primary' : 'btn-secondary'}`}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>

      {tab !== CONTENT_TYPES.ASSIGNMENT ? (
        <form onSubmit={handleUpload} className="card mb-6">
          <h3 className="mb-4 font-semibold">Upload {tab === CONTENT_TYPES.VIDEO ? 'Video' : 'PDF'}</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div><label>Title</label><input value={title} onChange={(e) => setTitle(e.target.value)} required /></div>
            <div>
              <label>File</label>
              <input type="file" accept={tab === CONTENT_TYPES.VIDEO ? 'video/*' : '.pdf'} onChange={(e) => setFile(e.target.files[0])} required />
            </div>
          </div>
          <button type="submit" disabled={uploading} className="btn btn-primary mt-4">
            <Upload size={16} /> {uploading ? 'Uploading...' : 'Upload'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleCreateAssignment} className="card mb-6">
          <h3 className="mb-4 font-semibold">Create Assignment</h3>
          <div className="space-y-4">
            <div><label>Title</label><input value={assignTitle} onChange={(e) => setAssignTitle(e.target.value)} required /></div>
            <div><label>Description</label><textarea value={assignDesc} onChange={(e) => setAssignDesc(e.target.value)} rows={3} /></div>
          </div>
          <button type="submit" className="btn btn-primary mt-4">Create Assignment</button>
        </form>
      )}

      <div className="space-y-3">
        {content.map((item) => (
          <div key={item.id} className="card flex items-center justify-between !py-3">
            <div>
              <p className="font-medium">{item.title}</p>
              <p className="text-xs text-slate-500">{item.fileName || item.description}</p>
            </div>
            <div className="flex gap-2">
              {item.fileUrl && (
                <a href={item.fileUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">View</a>
              )}
              {item.storagePath && (
                <button type="button" onClick={async () => { await deleteContent(item.id, item.storagePath); loadContent(); }} className="btn btn-danger btn-sm">
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
        {!content.length && <p className="py-8 text-center text-slate-400">No content uploaded yet</p>}
      </div>
    </div>
  );
}
