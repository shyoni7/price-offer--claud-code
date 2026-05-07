import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2, ClipboardList, UserRoundCog } from 'lucide-react';

const businessStages = ['רעיון בלבד', 'עסק חדש', 'עסק פעיל', 'עסק בצמיחה', 'עסק בקושי / משבר'];
const expertiseFields = ['שיווק', 'מכירות', 'תמחור', 'תזרים', 'AI ואוטומציות', 'ניהול עובדים', 'ספקים ולוגיסטיקה'];

export function RegisterPage() {
  const { type } = useParams();
  const isProfessional = type === 'professional';

  return (
    <div className="min-h-screen bg-slate-50" dir="rtl">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3 text-primaryDark">
            <Building2 size={28} />
            <span className="text-lg font-bold">חממת העסקים חדרה</span>
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-primary">
            <ArrowRight size={18} />
            חזרה לעמוד הבית
          </Link>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
        <aside className="rounded-3xl bg-gradient-to-b from-primaryDark to-primary p-8 text-white shadow-xl shadow-primary/20">
          <div className="mb-6 inline-flex rounded-2xl bg-white/12 p-4">
            {isProfessional ? <UserRoundCog size={34} /> : <ClipboardList size={34} />}
          </div>
          <h1 className="text-3xl font-bold">
            {isProfessional ? 'הרשמה כיועץ / מנטור / ספק' : 'הרשמה כעסק / יזם / סטארטאפ'}
          </h1>
          <p className="mt-4 leading-8 text-cyan-50">
            {isProfessional
              ? 'צרו פרופיל מקצועי, הגדירו תחומי מומחיות וזמינות, והחממה תוכל לשייך אליכם עסקים רלוונטיים בלבד.'
              : 'פתחו פרופיל עסקי, מלאו שאלון צרכים וקבלו תהליך אבחון וליווי מותאם מטעם חממת העסקים.'}
          </p>
          <div className="mt-8 space-y-4">
            {['הרשאות לפי תפקיד', 'שמירה על מידע רגיש', 'התאמה למסלולי ליווי ו-AI'].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3">
                <CheckCircle2 className="text-growthLight" size={20} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </aside>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
          <div className="mb-8">
            <p className="text-sm font-semibold text-turquoise">שלב ראשון</p>
            <h2 className="mt-2 text-2xl font-bold text-primaryDark">פרטי הרשמה ופרופיל</h2>
            <p className="mt-2 text-slate-600">הטופס מדגים את מבנה הנתונים הנדרש למערכת. חיבור השמירה לשרת יתבצע בשלב האינטגרציה.</p>
          </div>

          <form className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="label">שם מלא</label>
              <input className="input-field" placeholder="שם איש הקשר" />
            </div>
            <div>
              <label className="label">דוא״ל</label>
              <input className="input-field" type="email" placeholder="name@example.com" />
            </div>
            <div>
              <label className="label">טלפון</label>
              <input className="input-field" placeholder="050-0000000" />
            </div>
            <div>
              <label className="label">סיסמה</label>
              <input className="input-field" type="password" placeholder="לפחות 8 תווים" />
            </div>

            {isProfessional ? (
              <>
                <div>
                  <label className="label">סוג פרופיל</label>
                  <select className="input-field" defaultValue="">
                    <option value="" disabled>בחרו סוג</option>
                    <option>מנטור</option>
                    <option>יועץ</option>
                    <option>ספק</option>
                  </select>
                </div>
                <div>
                  <label className="label">זמינות לליווי</label>
                  <select className="input-field" defaultValue="">
                    <option value="" disabled>בחרו זמינות</option>
                    <option>זמין כעת</option>
                    <option>זמין חלקית</option>
                    <option>לא זמין כרגע</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="label">תחומי מומחיות</label>
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {expertiseFields.map((field) => (
                      <label key={field} className="flex items-center gap-2 rounded-xl border border-slate-200 p-3 text-sm">
                        <input type="checkbox" className="h-4 w-4 accent-primary" />
                        {field}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="label">תיאור מקצועי</label>
                  <textarea className="input-field min-h-[120px]" placeholder="ניסיון, תחומי שירות, סוגי עסקים מתאימים" />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="label">שם העסק</label>
                  <input className="input-field" placeholder="שם העסק" />
                </div>
                <div>
                  <label className="label">שם בעל העסק</label>
                  <input className="input-field" placeholder="שם בעל העסק" />
                </div>
                <div>
                  <label className="label">תחום פעילות</label>
                  <input className="input-field" placeholder="לדוגמה: מסעדנות, קמעונאות, שירותים" />
                </div>
                <div>
                  <label className="label">שלב העסק</label>
                  <select className="input-field" defaultValue="">
                    <option value="" disabled>בחרו שלב</option>
                    {businessStages.map((stage) => <option key={stage}>{stage}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">כתובת העסק</label>
                  <input className="input-field" placeholder="רחוב ומספר, חדרה" />
                </div>
                <div>
                  <label className="label">מספר עובדים</label>
                  <input className="input-field" type="number" min="0" placeholder="0" />
                </div>
                <div>
                  <label className="label">אתר / רשתות חברתיות</label>
                  <input className="input-field" placeholder="קישור אם קיים" />
                </div>
                <div className="md:col-span-2">
                  <label className="label">תיאור קצר של העסק</label>
                  <textarea className="input-field min-h-[120px]" placeholder="מה העסק עושה, מוצרים או שירותים מרכזיים, קהל יעד" />
                </div>
              </>
            )}

            <div className="md:col-span-2 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">
              <Link to="/login" className="btn-secondary text-center">כבר יש לי משתמש</Link>
              <button type="button" className="btn-primary">שליחת הרשמה לבדיקה</button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
