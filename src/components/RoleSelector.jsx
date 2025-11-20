const roles = [
  { id: "student", label: "Student", tagline: "View my own attendance" },
  { id: "faculty", label: "Faculty", tagline: "Monitor every student" },
  { id: "parent", label: "Parent", tagline: "Track my ward's progress" },
];

export default function RoleSelector({ activeRole, onChange }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {roles.map((role) => {
        const active = role.id === activeRole;
        return (
          <button
            key={role.id}
            onClick={() => onChange(role.id)}
            className={`text-left rounded-2xl border border-white/10 p-5 transition-all ${
              active
                ? "bg-white text-slate-900 shadow-glass"
                : "bg-white/5 text-white hover:bg-white/10"
            }`}
          >
            <p className="text-base font-semibold tracking-wide uppercase text-white/60">
              {role.label}
            </p>
            <p className={`mt-2 text-xl font-bold ${active ? "text-slate-900" : "text-white"}`}>
              {role.tagline}
            </p>
            <p className={`mt-3 text-sm ${active ? "text-slate-600" : "text-white/70"}`}>
              {active
                ? "Selected"
                : "Tap to switch portal"}
            </p>
          </button>
        );
      })}
    </div>
  );
}

