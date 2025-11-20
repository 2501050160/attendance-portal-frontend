const statusStyles = {
  PROMOTED: "bg-emerald-400/15 text-emerald-300 border border-emerald-400/40",
  CONDONATION: "bg-amber-400/15 text-amber-300 border border-amber-400/40",
  DETAINED: "bg-crimson-500/15 text-crimson-200 border border-crimson-500/30",
};

export default function StatusPill({ status }) {
  const label = status ?? "N/A";
  const style = statusStyles[label] ?? "bg-slate-700/50 text-white border border-white/10";
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${style}`}>
      {label.replace("_", " ")}
    </span>
  );
}

