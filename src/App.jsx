import { useMemo, useState } from "react";
import RoleSelector from "./components/RoleSelector";
import SummaryCard from "./components/SummaryCard";
import AttendanceTable from "./components/AttendanceTable";
import {
  portalLogin,
  fetchFacultySummary,
  fetchFacultyStudent,
  formatIdentifier,
} from "./api/client";

const ROLE_HEADLINES = {
  student: {
    title: "Student Attendance Passport",
    subtitle: "Get your course-by-course attendance snapshot in one click.",
  },
  faculty: {
    title: "Faculty Command Center",
    subtitle: "Filter, drill-down, and trigger condonation/detention actions instantly.",
  },
  parent: {
    title: "Parent Guardian Lens",
    subtitle: "Transparent visibility into your child’s classroom presence.",
  },
};

const STATUS_META = {
  PROMOTED: { title: "Promoted", accent: "text-emerald-300" },
  CONDONATION: { title: "Condonation", accent: "text-amber-300" },
  DETAINED: { title: "Detained", accent: "text-crimson-200" },
};

const CTA_BY_ROLE = {
  student: "Show My Attendance",
  faculty: "Unlock Faculty Dashboard",
  parent: "View Ward Attendance",
};

function App() {
  const [role, setRole] = useState("student");
  const [identifier, setIdentifier] = useState("");
  const [payload, setPayload] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState(null);
  const [facultySearch, setFacultySearch] = useState("");

  const headline = ROLE_HEADLINES[role];

  const attendanceRows = useMemo(() => {
    if (!payload) return [];
    if (payload.role === "faculty") return payload.students ?? [];
    if (payload.role === "student") {
      return payload.profile.enrollments.map((entry) => ({
        ...entry,
        student: {
          roll_number: payload.profile.roll_number,
          name: payload.profile.name,
        },
      }));
    }
    if (payload.role === "parent") {
      const ward = payload.profile.student;
      return ward.enrollments.map((entry) => ({
        ...entry,
        student: {
          roll_number: ward.roll_number,
          name: ward.name,
        },
      }));
    }
    return [];
  }, [payload]);

  const stats = useMemo(() => {
    const base = { PROMOTED: 0, CONDONATION: 0, DETAINED: 0 };
    attendanceRows.forEach((row) => {
      if (row.attendance_status) base[row.attendance_status] += 1;
    });
    return base;
  }, [attendanceRows]);

  const handleRoleChange = (nextRole) => {
    setRole(nextRole);
    setIdentifier("");
    setPayload(null);
    setSummary(null);
    setFacultySearch("");
    setError("");
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    if (!identifier.trim()) {
      setError("Please provide the required identifier.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const result = await portalLogin(role, identifier.trim());
      setPayload(result);
      setSummary(null);
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSummary = async () => {
    if (payload?.role !== "faculty") return;
    setLoading(true);
    setError("");
    try {
      const result = await fetchFacultySummary(payload.profile.faculty_id);
      setSummary(result.summary);
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFacultySearch = async () => {
    if (payload?.role !== "faculty") return;
    setLoading(true);
    setError("");
    try {
      const result = await fetchFacultyStudent(
        payload.profile.faculty_id,
        facultySearch.trim()
      );
      setPayload({ ...payload, students: result.students });
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setLoading(false);
    }
  };

  const summaryChips = summary
    ? Object.entries(summary).map(([status, entries]) => ({
        status,
        count: entries.length,
      }))
    : [];

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-12 px-6 text-white">
      <div className="mx-auto max-w-7xl space-y-10">
        <header className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur shadow-glass">
          <p className="text-sm uppercase tracking-[0.4em] text-white/60">
            Attendance Intelligence Portal
          </p>
          <h1 className="text-4xl font-black md:text-6xl">{headline.title}</h1>
          <p className="mx-auto max-w-3xl text-lg text-white/80">{headline.subtitle}</p>
        </header>

        <section className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-white/50">
            Choose Portal
          </p>
          <RoleSelector activeRole={role} onChange={handleRoleChange} />
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-glass backdrop-blur">
          <form onSubmit={handleLogin} className="space-y-4 md:flex md:items-end md:gap-4 md:space-y-0">
            <div className="flex-1">
              <label className="text-xs uppercase tracking-[0.35em] text-white/60">
                {role} Identifier
              </label>
              <input
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={formatIdentifier(role)}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-3 text-lg text-white placeholder:text-white/40 focus:border-emerald-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-gradient-to-r from-emerald-400 to-royal-500 px-8 py-4 text-base font-semibold text-slate-900 transition hover:scale-[1.01] active:scale-95 md:w-auto"
            >
              {loading ? "Loading..." : CTA_BY_ROLE[role]}
            </button>
          </form>
          {error && (
            <p className="mt-4 rounded-2xl border border-crimson-500/40 bg-crimson-500/15 px-5 py-3 text-sm text-crimson-100">
              {error}
            </p>
          )}
        </section>

        {payload && (
          <section className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              {Object.entries(stats).map(([status, value]) => (
                <SummaryCard
                  key={status}
                  title={STATUS_META[status].title}
                  value={value}
                  accent={STATUS_META[status].accent}
                  subtext={status === "CONDONATION" ? "Needs fee payment" : undefined}
                />
              ))}
            </div>

            {payload.role === "faculty" && (
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="flex flex-col gap-4 md:flex-row">
                  <div className="flex-1">
                    <label className="text-xs uppercase tracking-[0.35em] text-white/60">
                      Filter by roll number
                    </label>
                    <input
                      value={facultySearch}
                      onChange={(e) => setFacultySearch(e.target.value)}
                      placeholder="e.g. 21CSE001"
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-white/40 focus:border-emerald-400 focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-3 md:flex-row">
                    <button
                      onClick={handleFacultySearch}
                      type="button"
                      className="rounded-2xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/15"
                    >
                      Search Student
                    </button>
                    <button
                      onClick={handleSummary}
                      type="button"
                      className="rounded-2xl bg-royal-500 px-6 py-3 font-semibold text-white transition hover:bg-royal-600"
                    >
                      Generate Summary
                    </button>
                  </div>
                </div>
                {summaryChips.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {summaryChips.map((chip) => (
                      <div
                        key={chip.status}
                        className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80"
                      >
                        {STATUS_META[chip.status].title}:{" "}
                        <span className="font-bold text-white">{chip.count}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <AttendanceTable rows={attendanceRows} />
          </section>
        )}

        {payload?.role === "parent" && (
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white/80">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-white/60">Ward Summary</p>
                <p className="text-2xl font-bold text-white">
                  {payload.profile.student.name} · {payload.profile.student.roll_number}
                </p>
                <p className="text-white/70">
                  {payload.profile.student.branch} · Semester {payload.profile.student.semester}
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 px-5 py-3 text-white">
                Guardian: <span className="font-semibold">{payload.profile.name}</span>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default App;
