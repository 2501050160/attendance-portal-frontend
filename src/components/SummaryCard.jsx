export default function SummaryCard({ title, value, accent, subtext }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
      <p className="text-sm uppercase tracking-widest text-white/60">{title}</p>
      <p className={`mt-3 text-4xl font-black ${accent}`}>{value}</p>
      {subtext && <p className="mt-2 text-sm text-white/80">{subtext}</p>}
    </div>
  );
}

