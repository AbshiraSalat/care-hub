import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const initialProviders = [
  {
    id: "merit",
    name: "MERIT (DCYF)",
    desc: "Licensing profile and professional record for early learning providers.",
    connected: false,
    url: "https://apps.dcyf.wa.gov/MERIT/Home/Welcome?ReturnUrl=%2FMERIT",
  },
  {
    id: "compass",
    name: "WA Compass Provider Portal",
    desc: "Access program details, payments, and DCYF communications.",
    connected: false,
    url: "https://wa-del.my.site.com/PP_LoginPage",
  },
  {
    id: "trainings",
    name: "MERIT Trainings",
    desc: "Required and completed training information and certificates.",
    connected: false,
    url: "https://dcyftraining.com/",
  },
  {
    id: "saw",
    name: "SAW (Secure Access Washington)",
    desc: "Single sign-on for Washington state services.",
    connected: true,
    url: "https://secureaccess.wa.gov/myAccess/saw/select.do",
  },
];

export default function ConnectedAccounts() {
  const [providers, setProviders] = useState(initialProviders);
  const [toast, setToast] = useState("");
  const navigate = useNavigate();

  const connect = (id) => {
    setProviders((p) => p.map((x) => (x.id === id ? { ...x, connected: true } : x)));
    showToast("Connected successfully");
  };

  const disconnect = (id) => {
    setProviders((p) => p.map((x) => (x.id === id ? { ...x, connected: false } : x)));
    showToast("Disconnected");
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 1200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-sky-50">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-6 h-14 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-slate-800">Connected Accounts</h1>
          <button onClick={() => navigate("/dashboard")} className="h-9 px-4 rounded-md border border-slate-300 hover:bg-slate-50 transition">
            Back to Dashboard
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8 space-y-6">
        <p className="text-sm text-slate-600">
          We never store your passwords. Connections use OAuth or your browser’s password manager.
        </p>

        <section className="grid gap-6 sm:grid-cols-2">
          {providers.map((p) => (
            <article key={p.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-blue-200 transition">
              <div>
                <h3 className="text-base font-semibold text-slate-900">{p.name}</h3>
                <p className="text-sm text-slate-600 mt-1">{p.desc}</p>
                <div className="mt-3 inline-flex items-center gap-2 text-sm">
                  <span className={`h-2 w-2 rounded-full ${p.connected ? "bg-green-500" : "bg-slate-400"}`} />
                  <span className={p.connected ? "text-green-700" : "text-slate-600"}>
                    {p.connected ? "Connected" : "Not connected"}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="h-9 px-4 rounded-md border border-slate-300 bg-blue-50 text-blue-700 hover:bg-blue-100 transition inline-flex items-center justify-center"
                >
                  Open portal ↗
                </a>
                {p.connected ? (
                  <button onClick={() => disconnect(p.id)} className="h-9 px-4 rounded-md bg-red-600 text-white hover:bg-red-700 transition">
                    Disconnect
                  </button>
                ) : (
                  <Button onClick={() => connect(p.id)}>Connect</Button>
                )}
              </div>
            </article>
          ))}
        </section>
      </main>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-md bg-slate-900 text-white px-4 py-2 shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
