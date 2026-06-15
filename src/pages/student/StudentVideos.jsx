import { useEffect, useState } from 'react';
import { Play } from 'lucide-react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import { getContentByCourse } from '../../services/attendanceService';
import { CONTENT_TYPES } from '../../utils/constants';

export default function StudentVideos() {
  const { profile } = useAuth();
  const [videos, setVideos] = useState([]);
  const [active, setActive] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile?.courseId) { setLoading(false); return; }
    getContentByCourse(profile.courseId, CONTENT_TYPES.VIDEO).then((v) => {
      setVideos(v);
      if (v.length) setActive(v[0]);
      setLoading(false);
    });
  }, [profile]);

  if (loading) return <LoadingSpinner />;

  if (!profile?.courseId) {
    return <p className="text-slate-500">No course assigned. Contact administration.</p>;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        {active ? (
          <div className="card !p-0 overflow-hidden">
            <video key={active.fileUrl} controls className="aspect-video w-full bg-black" src={active.fileUrl}>
              Your browser does not support video playback.
            </video>
            <div className="p-4">
              <h3 className="font-semibold">{active.title}</h3>
            </div>
          </div>
        ) : (
          <div className="card py-16 text-center text-slate-400">No videos available yet</div>
        )}
      </div>
      <div className="space-y-2">
        <h4 className="font-medium text-slate-700">Course Videos</h4>
        {videos.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setActive(v)}
            className={`card flex w-full items-center gap-3 !py-3 text-left transition ${active?.id === v.id ? 'border-eca-navy ring-1 ring-eca-navy' : ''}`}
          >
            <Play size={18} className="text-eca-navy" />
            <span className="text-sm font-medium">{v.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
