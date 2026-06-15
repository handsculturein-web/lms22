import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import Modal from '../../components/Modal';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getAllStudents, updateUser, deleteUser } from '../../services/userService';
import { getCourses } from '../../services/courseService';
import { createUserAccount } from '../../services/authService';
import { createOrUpdateFee } from '../../services/feeService';

const emptyForm = { name: '', email: '', password: '', phone: '', courseId: '', totalFee: '' };

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    const [s, c] = await Promise.all([getAllStudents(), getCourses()]);
    setStudents(s);
    setCourses(c);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setEditId(null);
    setForm(emptyForm);
    setError('');
    setModalOpen(true);
  };

  const openEdit = (student) => {
    setEditId(student.id);
    setForm({ name: student.name, email: student.email, password: '', phone: student.phone || '', courseId: student.courseId || '', totalFee: '' });
    setError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editId) {
        await updateUser(editId, { name: form.name, phone: form.phone, courseId: form.courseId || null });
      } else {
        await createUserAccount({ email: form.email, password: form.password, role: 'student', name: form.name, phone: form.phone, courseId: form.courseId });
        if (form.totalFee) {
          const newStudents = await getAllStudents();
          const created = newStudents.find((s) => s.email === form.email);
          if (created) {
            await createOrUpdateFee({ studentId: created.id, totalFee: form.totalFee, installments: [] });
          }
        }
      }
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this student?')) return;
    await deleteUser(id);
    load();
  };

  const courseName = (id) => courses.find((c) => c.id === id)?.title || '—';

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button type="button" onClick={openCreate} className="btn btn-primary"><Plus size={16} /> Add Student</button>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th><th>Email</th><th>Phone</th><th>Course</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td className="font-medium">{s.name}</td>
                <td>{s.email}</td>
                <td>{s.phone || '—'}</td>
                <td>{courseName(s.courseId)}</td>
                <td>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => openEdit(s)} className="btn btn-secondary !px-2 !py-1"><Pencil size={14} /></button>
                    <button type="button" onClick={() => handleDelete(s.id)} className="btn btn-danger !px-2 !py-1"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {!students.length && (
              <tr><td colSpan={5} className="py-8 text-center text-slate-400">No students yet</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editId ? 'Edit Student' : 'Add Student'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label>Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
          {!editId && (
            <>
              <div><label>Email</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
              <div><label>Password</label><input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6} /></div>
              <div><label>Total Fee (Rs.)</label><input type="number" value={form.totalFee} onChange={(e) => setForm({ ...form, totalFee: e.target.value })} /></div>
            </>
          )}
          <div><label>Phone</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div>
            <label>Course</label>
            <select value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })}>
              <option value="">Select course</option>
              {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
            </select>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button type="submit" className="btn btn-primary w-full">{editId ? 'Update' : 'Create Student'}</button>
        </form>
      </Modal>
    </div>
  );
}
