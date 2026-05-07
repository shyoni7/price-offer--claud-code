import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { Building2, LockKeyhole, ShieldCheck } from 'lucide-react';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'שגיאה בהתחברות. בדקו את פרטי המשתמש ונסו שוב.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-white to-turquoise/10 flex items-center justify-center px-4" dir="rtl">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-slate-900/10 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="bg-gradient-to-b from-primaryDark to-primary p-8 text-white lg:p-10">
          <Link to="/" className="mb-10 inline-flex items-center gap-3">
            <div className="rounded-2xl bg-white/12 p-3">
              <Building2 size={30} />
            </div>
            <div>
              <p className="text-sm text-cyan-100">החברה הכלכלית חדרה</p>
              <p className="text-xl font-bold">חממת העסקים</p>
            </div>
          </Link>

          <h1 className="text-3xl font-bold leading-tight">כניסה מאובטחת למערכת ניהול החממה</h1>
          <p className="mt-4 leading-8 text-cyan-50">
            גישה למנהלי חממה, אדמין, נציגי עירייה, עסקים, מנטורים, יועצים וספקים בהתאם להרשאות התפקיד.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
              <ShieldCheck className="text-growthLight" size={24} />
              <span>דירוג סיכון מוצג רק למנהלי חממה ואדמין</span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
              <LockKeyhole className="text-growthLight" size={24} />
              <span>מידע פנימי רגיש מופרד ממשתמשי צפייה ועסקים</span>
            </div>
          </div>
        </aside>

        <section className="p-8 lg:p-10">
          <div className="mb-8">
            <p className="text-sm font-semibold text-turquoise">כניסת משתמשים</p>
            <h2 className="mt-2 text-3xl font-bold text-primaryDark">ברוכים הבאים</h2>
            <p className="mt-2 text-slate-600">התחברו כדי להמשיך לדאשבורד התפקיד שלכם.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="label">דוא״ל</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="name@example.com"
                required
                autoFocus
              />
            </div>

            <div>
              <label className="label">סיסמה</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="הקלידו סיסמה"
                required
              />
            </div>

            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary py-3 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? 'מתחבר...' : 'כניסה למערכת'}
            </button>
          </form>

          <div className="mt-8 grid gap-3 border-t border-slate-200 pt-6 text-sm text-slate-600 sm:grid-cols-2">
            <Link to="/register/business" className="rounded-2xl bg-slate-50 p-4 font-medium transition hover:bg-primary/10 hover:text-primary">
              הרשמה כעסק / יזם
            </Link>
            <Link to="/register/professional" className="rounded-2xl bg-slate-50 p-4 font-medium transition hover:bg-primary/10 hover:text-primary">
              הרשמה כיועץ / מנטור / ספק
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
