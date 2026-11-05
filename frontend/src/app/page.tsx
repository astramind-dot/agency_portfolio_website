import { CheckCircle2, Database, ShieldCheck, Server, Layers, Cpu } from "lucide-react";

export default function Home() {
  const features = [
    {
      title: "RentNest Layered Backend",
      desc: "N-Tier modular architecture with Express, TypeScript, Controllers, Services, and Routes.",
      icon: Layers,
    },
    {
      title: "Prisma ORM & PostgreSQL",
      desc: "Fully typed schema, connection pooling, migrations, and relationship models ready.",
      icon: Database,
    },
    {
      title: "JWT & Role-based Auth (RBAC)",
      desc: "Secure HTTP-only cookie and Bearer token parsing with USER, ADMIN, and SUPER_ADMIN roles.",
      icon: ShieldCheck,
    },
    {
      title: "Zod Schema Validation",
      desc: "Robust validateRequest middleware ensuring strict validation on body, query, params, & cookies.",
      icon: Cpu,
    },
    {
      title: "Global Error Handling & sendResponse",
      desc: "Standardized API response format { success, statusCode, message, data } with centralized error handling.",
      icon: Server,
    },
    {
      title: "TanStack React Query & Next.js",
      desc: "Full Next.js App Router setup with TanStack Query provider, devtools, Sonner, and Axios.",
      icon: CheckCircle2,
    },
  ];

  return (
    <main className="min-h-screen flex flex-col justify-center items-center px-4 py-16">
      <div className="max-w-4xl w-full text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Backend & Frontend Setup Completed
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          Agency Portfolio Fullstack Starter
        </h1>

        <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg">
          RentNest আর্কিটেকচার অনুযায়ী Express + TypeScript + Prisma + PostgreSQL + JWT + RBAC Auth + Zod Validator + Error Handling Middleware সহ সম্পূর্ণ ব্যাকএন্ড এবং Next.js 15, TanStack Query, Zod সহ ফ্রন্টএন্ড সফলভাবে রেডি করা হয়েছে।
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-6 text-left">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-900/90 transition duration-200 shadow-sm space-y-2.5"
            >
              <div className="h-9 w-9 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="text-slate-200 font-semibold text-base">{item.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-center items-center gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-lg border border-slate-800">
            <span className="text-slate-400">Backend:</span>
            <code className="text-indigo-400 font-mono">cd backend && npm run dev</code>
          </div>
          <div className="flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-lg border border-slate-800">
            <span className="text-slate-400">Frontend:</span>
            <code className="text-emerald-400 font-mono">cd frontend && npm run dev</code>
          </div>
        </div>
      </div>
    </main>
  );
}
