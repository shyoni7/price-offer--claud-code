import { useMemo, useState } from 'react';
import {
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardList,
  FileText,
  Filter,
  LockKeyhole,
  MessageSquareText,
  ShieldCheck,
  UsersRound,
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';

type RiskLevel = 'ירוק' | 'צהוב' | 'כתום' | 'אדום';
type TreatmentStatus = 'חדש' | 'ממתין לבדיקה' | 'בטיפול' | 'בתכנית האצה' | 'בליווי AI' | 'הועבר ליועץ' | 'הסתיים' | 'לא מתאים כרגע';

const businesses: Array<{
  name: string;
  owner: string;
  category: string;
  stage: string;
  status: TreatmentStatus;
  risk: RiskLevel;
  aiNeed: string;
  mentor: string;
}> = [
  { name: 'קפה המושבה', owner: 'נועה לוי', category: 'מסעדנות', stage: 'עסק פעיל', status: 'בתכנית האצה', risk: 'צהוב', aiNeed: 'ייעוץ AI אישי', mentor: 'דנה כהן' },
  { name: 'סטודיו צפון', owner: 'אורי מזרחי', category: 'עיצוב ושירותים', stage: 'עסק בצמיחה', status: 'בליווי AI', risk: 'ירוק', aiNeed: 'ליווי AI צמוד', mentor: 'רועי ברק' },
  { name: 'טק חדרה', owner: 'מאיה פרץ', category: 'סטארטאפ', stage: 'רעיון בלבד', status: 'ממתין לבדיקה', risk: 'כתום', aiNeed: 'סדנת AI קבוצתית', mentor: 'טרם שויך' },
  { name: 'מרכז שירות השרון', owner: 'אילן גבאי', category: 'שירותים מקצועיים', stage: 'עסק בקושי / משבר', status: 'בטיפול', risk: 'אדום', aiNeed: 'לא מעוניין כרגע', mentor: 'אביב שמיר' },
];

const questionnaires = [
  { section: 'מצב העסק כיום', questions: ['תחום פעילות', 'משך פעילות', 'גודל העסק', 'שירותים ומוצרים מרכזיים', 'הערכת מצב העסק'] },
  { section: 'בעיות מרכזיות', questions: ['שיווק', 'מכירות', 'תזרים', 'תמחור', 'ספקים', 'כוח אדם', 'טכנולוגיה'] },
  { section: 'לקוחות יעד', questions: ['לקוחות פרטיים או עסקיים', 'קהל חדש רצוי', 'ערוצי שיווק קיימים'] },
  { section: 'ספקים והוצאות', questions: ['ספקים קיימים', 'תחומי הוצאה מרכזיים', 'עניין בספקים חלופיים', 'הוצאות גבוהות מדי'] },
  { section: 'הכנסות וצמיחה', questions: ['מקורות הכנסה', 'יעדי מכירות', 'מוצרים חדשים', 'יעד מרכזי ל-90 יום'] },
  { section: 'שימוש ב-AI', questions: ['כלי AI קיימים', 'תחומי שימוש רצויים', 'חסמים לאימוץ AI', 'סוג ליווי AI מבוקש'] },
];

const roleCapabilities = [
  { role: 'עסקים, יזמים וסטארטאפים', access: 'פרופיל עסקי, שאלון צרכים, סטטוס תהליך, תכנית מאושרת ומשימות. ללא דירוג סיכון.' },
  { role: 'מנטורים, יועצים וספקים', access: 'צפייה בעסקים ששויכו בלבד, צרכים רלוונטיים, הערות מקצועיות ועדכון סטטוס ליווי. ללא דירוג סיכון.' },
  { role: 'מנהלי החממה', access: 'ניהול כלל העסקים, דוחות אבחון, תכניות AI, שיוכים, סטטוסים ודירוגי סיכון.' },
  { role: 'נציגי עירייה / חברה כלכלית', access: 'צפייה במדדי פעילות, מגמות ודוחות כלליים בלבד. ללא דירוג סיכון לעסק ספציפי.' },
  { role: 'אדמין מערכת', access: 'ניהול משתמשים, הרשאות, שאלונים, סטטוסים, קטגוריות, תבניות AI ודירוגי סיכון.' },
];

const riskClasses: Record<RiskLevel, string> = {
  ירוק: 'bg-growth/10 text-growth border-growth/20',
  צהוב: 'bg-amber-100 text-amber-700 border-amber-200',
  כתום: 'bg-orange-100 text-orange-700 border-orange-200',
  אדום: 'bg-red-100 text-red-700 border-red-200',
};

const statusOptions: TreatmentStatus[] = ['חדש', 'ממתין לבדיקה', 'בטיפול', 'בתכנית האצה', 'בליווי AI', 'הועבר ליועץ', 'הסתיים', 'לא מתאים כרגע'];
const stages = ['כל השלבים', 'רעיון בלבד', 'עסק חדש', 'עסק פעיל', 'עסק בצמיחה', 'עסק בקושי / משבר'];

export function IncubatorDashboardPage() {
  const { user } = useAuthStore();
  const [statusFilter, setStatusFilter] = useState('כל הסטטוסים');
  const [stageFilter, setStageFilter] = useState('כל השלבים');
  const role = user?.role || 'INCUBATOR_MANAGER';
  const canSeeRisk = role === 'ADMIN' || role === 'INCUBATOR_MANAGER';

  const filteredBusinesses = useMemo(() => {
    return businesses.filter((business) => {
      const statusMatches = statusFilter === 'כל הסטטוסים' || business.status === statusFilter;
      const stageMatches = stageFilter === 'כל השלבים' || business.stage === stageFilter;
      return statusMatches && stageMatches;
    });
  }, [statusFilter, stageFilter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" dir="rtl">
      <section className="mb-8 rounded-[2rem] bg-gradient-to-l from-primaryDark via-primary to-turquoise p-8 text-white shadow-xl shadow-primary/20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-cyan-100">דאשבורד ניהול חממת עסקים</p>
            <h1 className="mt-2 text-3xl font-bold lg:text-4xl">ניהול עסקים, אבחונים ותכניות האצה מבוססות AI</h1>
            <p className="mt-4 max-w-3xl leading-8 text-cyan-50">
              סביבת עבודה מקצועית למנהלי החממה, נציגי החברה הכלכלית ואדמין המערכת, עם הפרדת הרשאות ושמירה על מידע רגיש.
            </p>
          </div>
          <div className="rounded-3xl bg-white/12 p-5 backdrop-blur">
            <div className="flex items-center gap-3">
              <ShieldCheck size={34} />
              <div>
                <p className="text-sm text-cyan-100">הרשאה נוכחית</p>
                <p className="text-xl font-bold">{roleLabel(role)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          ['עסקים שנרשמו', '128', Building2],
          ['עסקים פעילים בתהליך', '46', Briefcase],
          ['קיבלו תכנית האצה', '31', ClipboardList],
          ['הופנו לסדנאות AI', '22', Bot],
        ].map(([label, value, Icon]) => {
          const StatIcon = Icon as typeof Building2;
          return (
            <article key={label as string} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div className="rounded-2xl bg-primary/10 p-3 text-primary"><StatIcon size={24} /></div>
                <BarChart3 className="text-slate-300" size={22} />
              </div>
              <p className="text-sm text-slate-500">{label as string}</p>
              <p className="mt-2 text-3xl font-bold text-primaryDark">{value as string}</p>
            </article>
          );
        })}
      </section>

      <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-turquoise">פאנל מנהלי חממה</p>
            <h2 className="text-2xl font-bold text-primaryDark">רשימת עסקים, סינון וסטטוס טיפול</h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2 text-sm text-slate-600">
              <Filter size={18} />
              <select className="bg-transparent outline-none" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option>כל הסטטוסים</option>
                {statusOptions.map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
            <label className="rounded-2xl border border-slate-200 px-4 py-2 text-sm text-slate-600">
              <select className="bg-transparent outline-none" value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
                {stages.map((stage) => <option key={stage}>{stage}</option>)}
              </select>
            </label>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <div className="hidden grid-cols-[1.2fr_0.8fr_0.9fr_0.9fr_0.8fr_0.9fr] bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-500 lg:grid">
            <span>עסק</span><span>תחום</span><span>שלב עסקי</span><span>סטטוס</span><span>סיכון</span><span>צורך AI</span>
          </div>
          {filteredBusinesses.map((business) => (
            <article key={business.name} className="grid gap-4 border-t border-slate-200 px-5 py-5 lg:grid-cols-[1.2fr_0.8fr_0.9fr_0.9fr_0.8fr_0.9fr] lg:items-center">
              <div>
                <p className="font-bold text-slate-900">{business.name}</p>
                <p className="text-sm text-slate-500">בעלים: {business.owner} · מלווה: {business.mentor}</p>
              </div>
              <p className="text-slate-700">{business.category}</p>
              <p className="text-slate-700">{business.stage}</p>
              <span className="w-fit rounded-full bg-turquoise/10 px-3 py-1 text-sm font-medium text-turquoise">{business.status}</span>
              {canSeeRisk ? (
                <span className={`w-fit rounded-full border px-3 py-1 text-sm font-semibold ${riskClasses[business.risk]}`}>{business.risk}</span>
              ) : (
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-500">
                  <LockKeyhole size={14} /> חסוי
                </span>
              )}
              <p className="text-slate-700">{business.aiNeed}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl bg-growth/10 p-3 text-growth"><FileText size={24} /></div>
            <div>
              <p className="text-sm font-semibold text-growth">שאלון צרכים ואבחון</p>
              <h2 className="text-2xl font-bold text-primaryDark">מבנה שאלון עסקי</h2>
            </div>
          </div>
          <div className="space-y-3">
            {questionnaires.map((section) => (
              <details key={section.section} className="rounded-2xl border border-slate-200 p-4" open={section.section === 'שימוש ב-AI'}>
                <summary className="cursor-pointer font-semibold text-slate-900">{section.section}</summary>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {section.questions.map((question) => (
                    <div key={question} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="text-turquoise" size={16} />
                      {question}
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl bg-primary/10 p-3 text-primary"><Bot size={24} /></div>
            <div>
              <p className="text-sm font-semibold text-primary">AI למנהלי החממה בלבד</p>
              <h2 className="text-2xl font-bold text-primaryDark">תכנית האצה ל-90 יום</h2>
            </div>
          </div>
          <div className="space-y-4">
            {[
              ['אבחון עסקי קצר', 'סיכום מצב העסק והאתגרים המרכזיים מתוך השאלון.'],
              ['מטרות 90 יום', '3 עד 5 יעדים מדידים לצמיחה, התייעלות או יציבות.'],
              ['חיסכון בהוצאות', 'פעולות לצמצום עלויות, ספקים חלופיים ותיעדוף הוצאות.'],
              ['שיפור הכנסות', 'פעולות מכירה, שיווק, קהלי יעד ומוצרים חדשים.'],
              ['החלטת ליווי AI', 'סדנה קבוצתית, ייעוץ אישי, ליווי צמוד או ללא צורך כרגע.'],
            ].map(([title, description]) => (
              <div key={title} className="rounded-2xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">{title}</p>
                <p className="mt-1 leading-7 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-800">
            ה-AI לא מפרסם תכנית לעסק באופן אוטומטי. מנהל החממה חייב לערוך, לאשר ולשמור לפני שיתוף.
          </div>
        </section>
      </div>

      <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-2xl bg-turquoise/10 p-3 text-turquoise"><UsersRound size={24} /></div>
          <div>
            <p className="text-sm font-semibold text-turquoise">הרשאות וחיבורי אקוסיסטם</p>
            <h2 className="text-2xl font-bold text-primaryDark">חמש שכבות משתמשים</h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {roleCapabilities.map((item) => (
            <article key={item.role} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <UsersRound className="mb-4 text-primary" size={24} />
              <h3 className="font-bold text-slate-900">{item.role}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.access}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-3">
        {[
          ['פאנל עסק', 'פרופיל, סטטוס תהליך, תכנית מאושרת, משימות, מנטורים והודעות. ללא סיכון והערות פנימיות.', MessageSquareText],
          ['פאנל יועץ / ספק', 'עסקים ששויכו בלבד, צרכים רלוונטיים, משימות, הערות מקצועיות ועדכון סטטוס.', UsersRound],
          ['פאנל עירייה', 'מדדי פעילות כלליים, מגמות, צרכים מרכזיים ודוחות ללא מידע רגיש או דירוג סיכון ספציפי.', BarChart3],
        ].map(([title, description, Icon]) => {
          const CardIcon = Icon as typeof BarChart3;
          return (
            <article key={title as string} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <CardIcon className="mb-4 text-growth" size={28} />
              <h3 className="text-xl font-bold text-primaryDark">{title as string}</h3>
              <p className="mt-3 leading-7 text-slate-600">{description as string}</p>
            </article>
          );
        })}
      </section>
    </div>
  );
}

function roleLabel(role: string) {
  const labels: Record<string, string> = {
    ADMIN: 'אדמין מערכת',
    EDITOR: 'מנהל חממה',
    BUSINESS: 'עסק / יזם / סטארטאפ',
    MENTOR_SUPPLIER: 'מנטור / יועץ / ספק',
    INCUBATOR_MANAGER: 'מנהל חממה',
    MUNICIPAL_VIEWER: 'נציג עירייה / חברה כלכלית',
  };

  return labels[role] || role;
}
