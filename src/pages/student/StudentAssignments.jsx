import { useEffect, useState } from 'react';
import { Upload } from 'lucide-react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import { getAssignmentsByCourse, submitAssignment, getSubmissionsByStudent } from '../../services/attendanceService';
import { formatDate } from '../../utils/constants';

export default function StudentAssignments() {
  const { profile } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(null);

  useEffect(() => {
    if (!profile?.courseId) { setLoading(false); return; }
    Promise.all([
      getAssignmentsByCourse(profile.courseId),
      getSubmissionsByStudent(profile.id),
    ]).then(([a, s]) => {
      setAssignments(a);
      setSubmissions(s);
      setLoading(false);
    });
  }, [profile]);

  const isSubmitted = (assignmentId) => submissions.some((s) => s.assignmentId === assignmentId);

  const handleSubmit = async (assignmentId, file) => {
    setUploading(assignmentId);
    await submitAssignment({ assignmentId, studentId: profile.id, file });
    const s = await getSubmissionsByStudent(profile.id);
    setSubmissions(s);
    setUploading(null);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-4">
      {assignments.map((a) => {
        const sub = submissions.find((s) => s.assignmentId === a.id);
        return (
          <div key={a.id} className="card">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h4 className="font-semibold">{a.title}</h4>
                <p className="mt-1 text-sm text-slate-500">{a.description}</p>
                {sub && (
                  <p className="mt-2 text-xs text-green-600">
                    Submitted {formatDate(sub.submittedAt)} — {sub.fileName}
                  </p>
                )}
              </div>
              <div>
                {isSubmitted(a.id) ? (
                  <span className="badge badge-green">Submitted</span>
                ) : (
                  <label className="btn btn-primary btn-sm cursor-pointer">
                    <Upload size={14} /> {uploading === a.id ? 'Uploading...' : 'Submit'}
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => e.target.files[0] && handleSubmit(a.id, e.target.files[0])}
                      disabled={uploading === a.id}
                    />
                  </label>
                )}
              </div>
            </div>
          </div>
        );
      })}
      {!assignments.length && <p className="py-8 text-center text-slate-400">No assignments yet</p>}
    </div>
  );
}
