import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import Modal from '../../components/Modal';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getAllTeachers, updateUser, deleteUser } from '../../services/userService';
import { createUserAccount } from '../../services/authService';

const emptyForm = { name: '', email: '', password: '', phone: '' };

export default function AdminTeachers() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setTeachers(await getAllTeachers());
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editId) {
        await updateUser(editId, { name: form.name, phone: form.phone });
      } else {
        await createUserAccount({ email: form.email, password: form.password, role: 'teacher', name: form.name, phone: form.phone });
      }
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button type="button" onClick={() => { setEditId(null); setForm(emptyForm); setModalOpen(true); }} className="btn btn-primary">
          <Plus size={16} /> Add Teacher
        </button>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Actions</th></tr></thead>
          <tbody>
            {teachers.map((t) => (
              <tr key={t.id}>
                <td className="font-medium">{t.name}</td>
                <td>{t.email}</td>
                <td>{t.phone || '—'}</td>
                <td>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => { setEditId(t.id); setForm({ name: t.name, email: t.email, password: '', phone: t.phone || '' }); setModalOpen(true); }} className="btn btn-secondary !px-2 !py-1"><Pencil size={14} /></button>
                    <button type="button" onClick={async () => { if (confirm('Delete?')) { await deleteUser(t.id); load(); } }} className="btn btn-danger !px-2 !py-1"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editId ? 'Edit Teacher' : 'Add Teacher'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label>Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
          {!editId && (
            <>
              <div><label>Email</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
              <div><label>Password</label><input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6} /></div>
            </>
          )}
          <div><label>Phone</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button type="submit" className="btn btn-primary w-full">{editId ? 'Update' : 'Create Teacher'}</button>
        </form>
      </Modal>
    </div>
  );
}
