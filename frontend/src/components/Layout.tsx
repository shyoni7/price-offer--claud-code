import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { Building2, LogOut, ShieldCheck, User } from 'lucide-react';

export function Layout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50" dir="rtl">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/dashboard" className="flex items-center gap-3 text-primaryDark">
            <div className="rounded-2xl bg-primary/10 p-2 text-primary">
              <Building2 size={24} />
            </div>
            <div>
              <p className="text-xs text-slate-500">החברה הכלכלית חדרה</p>
              <p className="font-bold">חממת העסקים</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-5 text-sm font-medium text-slate-600 md:flex">
            <Link to="/dashboard" className="text-primary">דאשבורד</Link>
            <a href="/dashboard#businesses" className="hover:text-primary">עסקים</a>
            <a href="/dashboard#reports" className="hover:text-primary">דוחות</a>
            <a href="/dashboard#settings" className="hover:text-primary">הגדרות</a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 text-slate-600 sm:flex">
              <User size={18} />
              <span className="text-sm font-medium">{user?.name}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <ShieldCheck size={13} />
                {roleLabel(user?.role)}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:border-primary hover:text-primary"
            >
              <LogOut size={18} />
              יציאה
            </button>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

function roleLabel(role?: string) {
  const labels: Record<string, string> = {
    ADMIN: 'אדמין',
    EDITOR: 'מנהל חממה',
    BUSINESS: 'עסק',
    MENTOR_SUPPLIER: 'יועץ / ספק',
    INCUBATOR_MANAGER: 'מנהל חממה',
    MUNICIPAL_VIEWER: 'צפייה עירונית',
  };

  return role ? labels[role] || role : 'משתמש';
}
