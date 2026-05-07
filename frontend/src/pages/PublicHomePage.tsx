import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BarChart3,
  Bot,
  Building2,
  CheckCircle2,
  ClipboardList,
  LineChart,
  ShieldCheck,
  Users,
} from 'lucide-react';

const processSteps = [
  {
    title: 'נרשמים ופותחים פרופיל עסקי',
    description: 'העסק ממלא פרטים בסיסיים, שלב פעילות, תחום, עובדים וצרכים ראשוניים.',
    icon: Building2,
  },
  {
    title: 'ממלאים שאלון צרכים עסקי',
    description: 'השאלון מאבחן מצב עסקי, אתגרי שיווק ומכירות, הוצאות, ספקים ושימוש ב-AI.',
    icon: ClipboardList,
  },
  {
    title: 'מנהלי החממה מקבלים אבחון פנימי',
    description: 'המערכת מרכזת דוח מקצועי, הזדמנויות לחיסכון, הגדלת הכנסות והמלצת מסלול ליווי.',
    icon: BarChart3,
  },
  {
    title: 'נבנית תכנית האצה מאושרת',
    description: 'מנהלי החממה עורכים ומאשרים תכנית 90 יום, משימות וחיבורים ליועצים וספקים.',
    icon: LineChart,
  },
];

const audienceCards = [
  'עסקים קטנים בחדרה שרוצים לצמוח',
  'יזמים בתחילת הדרך שצריכים מסגרת ליווי',
  'סטארטאפים מקומיים המחפשים חיבור לעיר ולמומחים',
  'מנטורים, יועצים וספקים המעוניינים ללוות עסקים',
];

const benefits = [
  'אבחון צרכים עסקי מסודר',
  'תכנית האצה מבוססת AI באישור מנהל חממה',
  'המלצות לחיסכון בהוצאות ושיפור הכנסות',
  'חיבור ליועצים, מנטורים וספקים רלוונטיים',
  'מעקב סטטוסים, משימות והתקדמות במקום אחד',
  'דוחות ניהוליים לחברה הכלכלית ולעירייה ללא חשיפת מידע רגיש',
];

export function PublicHomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900" dir="rtl">
      <header className="border-b border-white/20 bg-gradient-to-l from-primary via-primaryDark to-turquoise text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="rounded-2xl bg-white/15 p-3 shadow-lg shadow-slate-900/10">
              <Building2 size={30} />
            </div>
            <div>
              <p className="text-sm text-cyan-100">החברה הכלכלית חדרה</p>
              <p className="text-xl font-bold">חממת העסקים העירונית</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-cyan-50 md:flex">
            <a href="#process" className="hover:text-white">איך זה עובד</a>
            <a href="#audience" className="hover:text-white">למי זה מתאים</a>
            <a href="#benefits" className="hover:text-white">מה מקבלים</a>
            <Link to="/login" className="rounded-full bg-white px-5 py-2 text-primary shadow-sm transition hover:bg-cyan-50">
              כניסת מנהלים
            </Link>
          </nav>
        </div>

        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-cyan-50 backdrop-blur">
              <Bot size={18} />
              פלטפורמת ענן עירונית לניהול ליווי עסקי ו-AI
            </div>
            <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              חממת העסקים של החברה הכלכלית חדרה
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-cyan-50 sm:text-xl">
              פלטפורמה עירונית חכמה שמחברת עסקים, יזמים וסטארטאפים למסלולי ליווי,
              ייעוץ, AI, ספקים והזדמנויות צמיחה בעיר חדרה.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/register/business" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-primary shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5 hover:bg-cyan-50">
                הרשמה כעסק / יזם
                <ArrowLeft size={18} />
              </Link>
              <Link to="/register/professional" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20">
                הרשמה כיועץ / מנטור / ספק
              </Link>
              <Link to="/login" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
                כניסת מנהלים
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/20 bg-white/12 p-5 shadow-2xl shadow-slate-950/20 backdrop-blur">
            <div className="rounded-[1.5rem] bg-white p-6 text-slate-900 shadow-xl">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">תמונת מצב חממה</p>
                  <h2 className="text-2xl font-bold text-primaryDark">ניהול עסקי במקום אחד</h2>
                </div>
                <ShieldCheck className="text-growth" size={34} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ['עסקים רשומים', '128'],
                  ['בתהליך ליווי', '46'],
                  ['תכניות האצה', '31'],
                  ['הופנו לסדנאות AI', '22'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">{label}</p>
                    <p className="mt-2 text-3xl font-bold text-primary">{value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl bg-gradient-to-l from-turquoise/10 to-growth/10 p-4">
                <p className="font-semibold text-primaryDark">AI בפיקוח מנהלי החממה</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  תכנית ההאצה נוצרת כהמלצה בלבד ומפורסמת לעסק רק לאחר עריכה ואישור מנהל חממה.
                </p>
              </div>
            </div>
          </div>
        </section>
      </header>

      <main>
        <section id="process" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-semibold text-turquoise">איך זה עובד</p>
            <h2 className="mt-2 text-3xl font-bold text-primaryDark">תהליך ליווי ברור משלב הרישום ועד תכנית ההאצה</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <article key={step.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="mb-5 inline-flex rounded-2xl bg-primary/10 p-3 text-primary">
                    <Icon size={26} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{step.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="audience" className="bg-white py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
            <div>
              <p className="text-sm font-semibold text-growth">למי זה מתאים</p>
              <h2 className="mt-2 text-3xl font-bold text-primaryDark">רשת עירונית אחת לעסקים, יזמים ואנשי מקצוע</h2>
              <p className="mt-4 leading-8 text-slate-600">
                המערכת מאפשרת לכל גורם לראות רק את המידע הרלוונטי לו, בהתאם להרשאות מוגדרות מראש.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {audienceCards.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <Users className="mt-1 shrink-0 text-turquoise" size={22} />
                  <p className="font-medium leading-7 text-slate-800">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="benefits" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-l from-primaryDark to-primary p-8 text-white lg:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-sm font-semibold text-cyan-100">מה העסק מקבל</p>
                <h2 className="mt-2 text-3xl font-bold">כלים לצמיחה, חיסכון ושיפור הכנסות</h2>
                <p className="mt-4 leading-8 text-cyan-50">
                  החממה מסייעת לעסק לקבל תמונת מצב, סדרי עדיפויות ותכנית פעולה מעשית ל-90 יום.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur">
                    <CheckCircle2 className="mt-1 shrink-0 text-growthLight" size={21} />
                    <p className="leading-7">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-14">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 lg:flex-row lg:px-8 lg:text-right">
            <div>
              <h2 className="text-3xl font-bold text-primaryDark">מוכנים להתחיל תהליך ליווי עסקי?</h2>
              <p className="mt-3 text-slate-600">הירשמו למערכת והחממה תבחן את ההתאמה למסלול הליווי המתאים.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/register/business" className="btn-primary px-6 py-3">הרשמה כעסק / יזם</Link>
              <Link to="/login" className="btn-secondary px-6 py-3">כניסת משתמשים</Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
