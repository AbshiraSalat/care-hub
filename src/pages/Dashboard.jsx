import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const signOut = () => navigate("/");

  const portals = [
    {
      id: "merit",
      title: "MERIT (DCYF) Account",
      desc: "View licensing profile and professional record.",
      href: "https://apps.dcyf.wa.gov/MERIT/Home/Welcome?ReturnUrl=%2FMERIT",
    },
    {
      id: "compass",
      title: "WA Compass Provider Portal",
      desc: "Access program details, payments, and DCYF communications.",
      href: "https://wa-del.my.site.com/PP_LoginPage",
    },
    {
      id: "trainings",
      title: "MERIT Trainings",
      desc: "Track required/completed trainings and certificates.",
      href: "https://dcyftraining.com/",
    },
    {
      id: "saw",
      title: "SAW (Secure Access Washington)",
      desc: "Single sign-on for Washington state services.",
      href: "https://secureaccess.wa.gov/myAccess/saw/select.do",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-sky-50">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-6 h-14 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-slate-800">Care Hub Dashboard</h1>
          <button
            onClick={signOut}
            className="h-9 px-4 rounded-md bg-slate-900 text-white hover:bg-slate-800 transition"
          >
            Sign Out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8 space-y-6">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Welcome back!</h2>
          <p className="text-slate-600 mt-1">
            Quick access to your provider portals below. Manage connections to control linked accounts.
          </p>
        </section>

        <section className="grid gap-6 sm:grid-cols-2">
          {portals.map((p) => (
            <article key={p.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col hover:shadow-md hover:border-blue-200 transition">
              <h3 className="text-base font-semibold text-slate-900">{p.title}</h3>
              <p className="text-sm text-slate-600 mt-2 flex-1">{p.desc}</p>
              <div className="mt-4">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 px-4 rounded-md border border-slate-300 bg-blue-50 text-blue-700 hover:bg-blue-100 transition"
                >
                  Open portal ↗
                </a>
              </div>
            </article>
          ))}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900">Connected Accounts</h3>
            <p className="text-sm text-slate-600 mt-1">
              We never store your passwords. Connections use OAuth or your browser’s password manager.
            </p>
          </div>
          <button
            onClick={() => navigate("/connections")}
            className="h-9 px-4 rounded-md border border-slate-300 hover:bg-slate-50 transition"
          >
            Manage
          </button>
        </section>
      </main>
    </div>
  );
}
