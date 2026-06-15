import { useEffect, useState } from 'react';
import { Award, Download } from 'lucide-react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import { getCertificatesByStudent } from '../../services/certificateService';
import { generateCertificatePDF, downloadPDF } from '../../utils/pdfGenerator';

export default function StudentCertificates() {
  const { profile } = useAuth();
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCertificatesByStudent(profile.id).then((c) => {
      setCertificates(c);
      setLoading(false);
    });
  }, [profile]);

  const download = (cert) => {
    const doc = generateCertificatePDF({
      studentName: cert.studentName,
      courseName: cert.courseName,
      completionDate: cert.completionDate,
      certificateId: cert.certificateId,
    });
    downloadPDF(doc, `certificate-${cert.certificateId}.pdf`);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {certificates.map((c) => (
        <div key={c.id} className="card text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-eca-navy/10 text-eca-navy">
            <Award size={32} />
          </div>
          <h4 className="font-semibold">{c.courseName}</h4>
          <p className="mt-1 text-sm text-slate-500">Completed: {c.completionDate}</p>
          <p className="mt-1 text-xs text-slate-400">{c.certificateId}</p>
          <button type="button" onClick={() => download(c)} className="btn btn-primary btn-sm mt-4">
            <Download size={14} /> Download Certificate
          </button>
        </div>
      ))}
      {!certificates.length && (
        <p className="col-span-full py-12 text-center text-slate-400">
          No certificates issued yet. Complete your course to receive one.
        </p>
      )}
    </div>
  );
}
