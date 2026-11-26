import { Activity, Database, Radio, ShieldCheck, Zap } from "lucide-react";

export default function CommandDashboard({ stats, loading, error }) {
  const metrics = [
    { label: "LIFEFORMS", value: stats?.characters, icon: Database },
    { label: "TRANSMISSIONS", value: stats?.episodes, icon: Radio },
    { label: "DIMENSIONS", value: stats?.locations, icon: Zap },
  ];
  return (
    <section className="pv-command mx-auto mb-12 max-w-7xl px-5 sm:px-6" aria-label="Live multiverse command dashboard">
      <div className="pv-panel rounded-3xl p-5 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3"><Activity className="text-lime-400"/><div><p className="pv-eyebrow">RICK'S CONTROL DECK / C-137</p><h2 className="text-xl font-black sm:text-2xl">LIVE MULTIVERSE TELEMETRY</h2></div></div>
          <span className="flex items-center gap-2 rounded-full border border-lime-400/30 px-3 py-2 font-mono text-xs text-lime-300"><span className="pv-live-dot"/>{error ? "SIGNAL INTERRUPTED" : loading ? "SYNCHRONIZING" : "SYSTEM ONLINE"}</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">{metrics.map(({label,value,icon:Icon})=><div key={label} className="pv-stat rounded-2xl p-5"><div className="flex items-center justify-between"><span className="pv-eyebrow">{label}</span><Icon size={18} className="text-cyan-300"/></div><p className="mt-4 text-4xl font-black tabular-nums text-white">{loading ? "···" : value?.toLocaleString() ?? "—"}</p><div className="pv-meter mt-4"><span/></div></div>)}</div>
        <div className="mt-5 flex items-center gap-2 font-mono text-xs text-slate-400"><ShieldCheck size={15} className="text-lime-400"/> Counts retrieved from the Rick and Morty API, not simulated.</div>
      </div>
    </section>
  );
}
