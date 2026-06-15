import { useEffect, useState } from 'react';
import { Award, Download } from 'lucide-react';
import Modal from '../../components/Modal';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getAllStudents } from '../../services/userService';
import { getCourses } from '../../services/courseService';
import { getAllCertificates, issueCertificate } from '../../services/certificateService';
import { generateCertificatePDF, downloadPDF } from '../../utils/pdfGenerator';
import { formatDate } from '../../utils/constants';
import { useAuth } from '../../context/AuthContext';

export default function AdminCertificates() {
  const { user } = useAuth();
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ studentId: '', courseId: '' });

  const load = async () => {
    setLoading(true);
    const [s, c, certs] = await Promise.all([getAllStudents(), getCourses(), getAllCertificates()]);
    setStudents(s);
    setCourses(c);
    setCertificates(certs);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleIssue = async (e) => {
    e.preventDefault();
    const student = students.find((s) => s.id === form.studentId);
    const course = courses.find((c) => c.id === form.courseId);
    if (!student || !course) return;

    const result = await issueCertificate({
      studentId: student.id,
      studentName: student.name,
      courseId: course.id,
      courseName: course.title,
      issuedBy: user.uid,
    });

    const doc = generateCertificatePDF({
      studentName: student.name,
      courseName: course.title,
      completionDate: new Date().toLocaleDateString('en-PK'),
      certificateId: result.certificateId,
    });
    downloadPDF(doc, `certificate-${result.certificateId}.pdf`);
    setModalOpen(false);
    load();
  };

  const downloadCert = (cert) => {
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
    <div>
      <div className="mb-4 flex justify-end">
        <button type="button" onClick={() => setModalOpen(true)} className="btn btn-primary">
          <Award size={16} /> Issue Certificate
        </button>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Student</th><th>Course</th><th>Certificate ID</th><th>Date</th><th>Action</th></tr></thead>
          <tbody>
            {certificates.map((c) => (
              <tr key={c.id}>
                <td className="font-medium">{c.studentName}</td>
                <td>{c.courseName}</td>
                <td><code className="text-xs">{c.certificateId}</code></td>
                <td>{c.completionDate || formatDate(c.createdAt)}</td>
                <td>
                  <button type="button" onClick={() => downloadCert(c)} className="btn btn-secondary btn-sm">
                    <Download size={14} /> PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Issue Certificate">
        <form onSubmit={handleIssue} className="space-y-4">
          <div>
            <label>Student</label>
            <select value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} required>
              <option value="">Select student</option>
              {students.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label>Course</label>
            <select value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })} required>
              <option value="">Select course</option>
              {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>
          <button type="submit" className="btn btn-primary w-full">Issue & Download PDF</button>
        </form>
      </Modal>
    </div>
  );
}
