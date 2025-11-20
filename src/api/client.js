const API_BASE = import.meta.env.VITE_API_BASE ?? "http://127.0.0.1:8000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "Something went wrong. Please try again.");
  }
  return response.json();
}

export function portalLogin(role, identifier) {
  return request("/auth/login/", {
    method: "POST",
    body: JSON.stringify({ role, identifier }),
  });
}

export function fetchFacultySummary(facultyId) {
  return request(`/faculty/${facultyId}/summary/`, {
    method: "GET",
  });
}

export function fetchFacultyStudent(facultyId, rollNumber) {
  const query = rollNumber ? `?roll_number=${encodeURIComponent(rollNumber)}` : "";
  return request(`/faculty/${facultyId}/students/${query}`, { method: "GET" });
}

export function formatIdentifier(role) {
  if (role === "student") return "Enter roll number (e.g. 21CSE001)";
  if (role === "faculty") return "Enter faculty ID (e.g. F100)";
  return "Enter parent code (e.g. P001)";
}

