import { useEffect, useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getSettings, updateSettings } from '../../services/settingsService';
import { INSTITUTE } from '../../utils/constants';

export default function AdminSettings() {
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getSettings().then((s) => { setForm(s); setLoading(false); });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (loading || !form) return <LoadingSpinner />;

  return (
    <div className="max-w-2xl">
      <form onSubmit={handleSubmit} className="card space-y-4">
        <h3 className="font-semibold text-eca-navy">Institute Profile</h3>
        <div><label>Institute Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
        <div><label>Location</label><input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
        <div><label>Phone Number</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+92 300 1234567" /></div>
        <div><label>Email</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
        <div><label>Address</label><textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} rows={2} /></div>
        <div><label>Website</label><input value={form.website || ''} onChange={(e) => setForm({ ...form, website: e.target.value })} /></div>
        <div><label>Principal Name</label><input value={form.principalName || ''} onChange={(e) => setForm({ ...form, principalName: e.target.value })} /></div>

        {saved && <div className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">Settings saved successfully!</div>}

        <button type="submit" className="btn btn-primary">Save Settings</button>
      </form>

      <div className="card mt-6">
        <h4 className="mb-2 font-medium text-slate-700">Default Institute Info</h4>
        <p className="text-sm text-slate-500">{INSTITUTE.name} — {INSTITUTE.location}</p>
      </div>
    </div>
  );
}
