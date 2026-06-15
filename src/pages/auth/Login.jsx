import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import EcaLogo from '../../components/EcaLogo';
import { login, logout } from '../../services/authService';
import { INSTITUTE } from '../../utils/constants';

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { profile } = await login(email, password);
      if (profile.role !== role) {
        await logout();
        setError(`Invalid credentials for ${role} login.`);
        setLoading(false);
        return;
      }
      const routes = { admin: '/admin', teacher: '/teacher', student: '/student' };
      navigate(routes[profile.role]);
    } catch (err) {
      setError(err.message || 'Login failed. Check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { id: 'admin', label: 'Admin' },
    { id: 'teacher', label: 'Teacher' },
    { id: 'student', label: 'Student' },
  ];

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-eca-navy-dark via-eca-navy to-eca-navy-light p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <EcaLogo size={100} className="mx-auto" />
          <h1 className="mt-4 text-2xl font-bold tracking-wide text-white">{INSTITUTE.shortName}</h1>
          <p className="mt-1 text-sm text-eca-silver">{INSTITUTE.name}</p>
          <p className="text-xs text-eca-silver/70">{INSTITUTE.location} · {INSTITUTE.tagline}</p>
        </div>

        <div className="rounded-2xl bg-white p-8 shadow-2xl">
          <div className="mb-6 flex rounded-lg bg-slate-100 p-1">
            {roles.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRole(r.id)}
                className={`flex-1 rounded-md py-2 text-sm font-medium transition ${
                  role === r.id ? 'bg-eca-navy text-white shadow' : 'text-slate-600 hover:text-eca-navy'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
            )}

            <button type="submit" disabled={loading} className="btn btn-primary w-full py-2.5">
              {loading ? 'Signing in...' : `Sign in as ${role.charAt(0).toUpperCase() + role.slice(1)}`}
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-slate-500">
            <Link to="/forgot-password" className="text-eca-navy hover:underline">
              Forgot password?
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
