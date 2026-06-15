import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import EcaLogo from './EcaLogo';
import { useAuth } from '../context/AuthContext';
import { INSTITUTE } from '../utils/constants';

export default function DashboardLayout({ navItems, title }) {
  const { profile, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-30 flex w-64 flex-col bg-eca-navy-dark text-white">
        <div className="border-b border-white/10 px-5 py-5 text-center">
          <EcaLogo size={70} className="mx-auto" />
          <p className="mt-2 text-sm font-bold tracking-wide">{INSTITUTE.shortName}</p>
          <p className="text-[10px] leading-tight text-eca-silver/80">{INSTITUTE.location}</p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/admin' || to === '/teacher' || to === '/student'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive ? 'bg-white/15 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="mb-3 truncate text-xs text-eca-silver/70">
            <p className="font-medium text-white">{profile?.name}</p>
            <p className="capitalize">{profile?.role}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="btn w-full border border-white/20 bg-transparent text-white hover:bg-white/10"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      <main className="ml-64 flex-1">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 px-8 py-4 backdrop-blur">
          <h1 className="text-xl font-semibold text-eca-navy">{title}</h1>
        </header>
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
