import { useEffect, useState } from 'react';
import { Download, FileText } from 'lucide-react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import { getContentByCourse } from '../../services/attendanceService';
import { CONTENT_TYPES } from '../../utils/constants';

export default function StudentPDFs() {
  const { profile } = useAuth();
  const [pdfs, setPdfs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile?.courseId) { setLoading(false); return; }
    getContentByCourse(profile.courseId, CONTENT_TYPES.PDF).then((p) => {
      setPdfs(p);
      setLoading(false);
    });
  }, [profile]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {pdfs.map((pdf) => (
        <div key={pdf.id} className="card">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <FileText size={24} />
          </div>
          <h4 className="font-medium">{pdf.title}</h4>
          <p className="mt-1 text-xs text-slate-500">{pdf.fileName}</p>
          <a href={pdf.fileUrl} download target="_blank" rel="noreferrer" className="btn btn-primary btn-sm mt-4">
            <Download size={14} /> Download PDF
          </a>
        </div>
      ))}
      {!pdfs.length && <p className="col-span-full py-8 text-center text-slate-400">No PDFs available</p>}
    </div>
  );
}
