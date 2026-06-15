import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import Modal from '../../components/Modal';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getCourses, createCourse, updateCourse, deleteCourse } from '../../services/courseService';

const emptyForm = { title: '', description: '', duration: '', fee: '' };

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const load = async () => {
    setLoading(true);
    setCourses(await getCourses());
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { ...form, fee: Number(form.fee) || 0 };
    if (editId) await updateCourse(editId, data);
    else await createCourse(data);
    setModalOpen(false);
    load();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button type="button" onClick={() => { setEditId(null); setForm(emptyForm); setModalOpen(true); }} className="btn btn-primary">
          <Plus size={16} /> Add Course
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => (
          <div key={c.id} className="card">
            <h3 className="font-semibold text-eca-navy">{c.title}</h3>
            <p className="mt-1 text-sm text-slate-500">{c.description}</p>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="badge badge-blue">{c.duration || 'N/A'}</span>
              <span className="font-medium">Rs. {(c.fee || 0).toLocaleString()}</span>
            </div>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => { setEditId(c.id); setForm({ title: c.title, description: c.description || '', duration: c.duration || '', fee: c.fee || '' }); setModalOpen(true); }} className="btn btn-secondary btn-sm"><Pencil size={14} /> Edit</button>
              <button type="button" onClick={async () => { if (confirm('Delete course?')) { await deleteCourse(c.id); load(); } }} className="btn btn-danger btn-sm"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editId ? 'Edit Course' : 'Add Course'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label>Title</label><input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
          <div><label>Description</label><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} /></div>
          <div><label>Duration</label><input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} placeholder="e.g. 3 Months" /></div>
          <div><label>Fee (Rs.)</label><input type="number" value={form.fee} onChange={(e) => setForm({ ...form, fee: e.target.value })} /></div>
          <button type="submit" className="btn btn-primary w-full">{editId ? 'Update' : 'Create Course'}</button>
        </form>
      </Modal>
    </div>
  );
}
