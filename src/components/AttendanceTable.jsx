import StatusPill from "./StatusPill";

export default function AttendanceTable({ rows }) {
  if (!rows?.length) {
    return (
      <div className="rounded-2xl border border-dashed border-white/15 p-8 text-center text-white/60">
        No attendance records to show yet.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 shadow-glass">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-white/10 text-xs uppercase tracking-widest text-white/70">
          <tr>
            <th className="px-6 py-4">S. No</th>
            <th className="px-6 py-4">Roll No.</th>
            <th className="px-6 py-4">Student</th>
            <th className="px-6 py-4">Course</th>
            <th className="px-6 py-4">Conducted</th>
            <th className="px-6 py-4">Attended</th>
            <th className="px-6 py-4">% Attendance</th>
            <th className="px-6 py-4">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {rows.map((row, idx) => (
            <tr key={`${row.student.roll_number}-${row.course.code}-${idx}`} className="hover:bg-white/5">
              <td className="px-6 py-4 text-white/60">{idx + 1}</td>
              <td className="px-6 py-4 font-semibold text-white">{row.student.roll_number}</td>
              <td className="px-6 py-4 text-white/80">{row.student.name}</td>
              <td className="px-6 py-4 text-white">
                <p className="font-semibold">{row.course.code}</p>
                <p className="text-xs text-white/60">{row.course.title}</p>
              </td>
              <td className="px-6 py-4 text-white/80">{row.classes_conducted}</td>
              <td className="px-6 py-4 text-white/80">{row.classes_attended}</td>
              <td className="px-6 py-4 text-xl font-bold text-white">
                {row.attendance_percentage?.toFixed?.(2) ?? row.attendance_percentage}%
              </td>
              <td className="px-6 py-4">
                <StatusPill status={row.attendance_status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

