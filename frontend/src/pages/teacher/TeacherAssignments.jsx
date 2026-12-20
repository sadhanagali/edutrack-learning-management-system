import { useEffect, useState } from "react";
import api, { FILE_BASE } from "../../services/api";

function SubmissionRow({ s, onSaved }) {
  const [marks, setMarks] = useState(s.marks ?? "");
  const [feedback, setFeedback] = useState(s.feedback ?? "");
  const [error, setError] = useState("");

  const save = async () => {
    setError("");
    try {
      await api.put(`/submissions/${s._id}/evaluate`, { marks, feedback });
      onSaved();
    } catch (err) {
      setError(err.response?.data?.message || "Failed");
    }
  };

  return (
    <div className="border rounded p-3 space-y-2 text-sm">
      <p>
        <b>{s.student.name}</b> ({s.student.email}) — {s.status}
      </p>
      <a
        className="text-indigo-600 underline"
        href={`${FILE_BASE}${s.fileUrl}`}
        target="_blank"
        rel="noreferrer"
      >
        Download submission
      </a>
      <div className="flex gap-2">
        <input
          className="border rounded px-2 py-1 w-24"
          type="number"
          placeholder="Marks"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
        />
        <input
          className="border rounded px-2 py-1 flex-1"
          placeholder="Feedback"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />
        <button onClick={save} className="bg-indigo-600 text-white px-3 rounded">
          Save
        </button>
      </div>
      {error && <p className="text-red-600">{error}</p>}
    </div>
  );
}

export default function TeacherAssignments() {
  const [courses, setCourses] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    course: "",
    deadline: "",
    totalMarks: 100,
  });
  const [error, setError] = useState("");
  const [openId, setOpenId] = useState(null);
  const [subs, setSubs] = useState([]);

  const load = () => api.get("/assignments").then((r) => setAssignments(r.data));

  useEffect(() => {
    api.get("/courses?mine=true&limit=100").then((r) => setCourses(r.data.courses));
    load();
  }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const create = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/assignments", form);
      setForm({ title: "", description: "", course: "", deadline: "", totalMarks: 100 });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Failed");
    }
  };

  const loadSubs = async (id) => {
    setOpenId(id);
    const r = await api.get(`/submissions/assignment/${id}`);
    setSubs(r.data);
  };

  const remove = async (id) => {
    if (!window.confirm("Delete assignment and its submissions?")) return;
    await api.delete(`/assignments/${id}`);
    load();
  };

  const input = "w-full border rounded px-3 py-2";

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Assignments</h1>

      <form onSubmit={create} className="bg-white rounded-xl shadow p-5 space-y-3 max-w-xl">
        <h2 className="font-semibold">Create assignment</h2>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <input className={input} placeholder="Title" value={form.title} onChange={set("title")} required />
        <textarea className={input} placeholder="Description" value={form.description} onChange={set("description")} required />
        <select className={input} value={form.course} onChange={set("course")} required>
          <option value="">Select course</option>
          {courses.map((c) => (
            <option key={c._id} value={c._id}>{c.title}</option>
          ))}
        </select>
        <input className={input} type="date" value={form.deadline} onChange={set("deadline")} required />
        <input className={input} type="number" min="1" placeholder="Total marks" value={form.totalMarks} onChange={set("totalMarks")} required />
        <button className="bg-indigo-600 text-white px-4 py-2 rounded">Create</button>
      </form>

      <div className="space-y-3">
        {assignments.map((a) => (
          <div key={a._id} className="bg-white rounded-xl shadow p-5 space-y-2">
            <div className="flex justify-between">
              <div>
                <h3 className="font-semibold">{a.title}</h3>
                <p className="text-sm text-gray-500">
                  {a.course?.title} · Due {new Date(a.deadline).toLocaleDateString()} · {a.totalMarks} marks
                </p>
              </div>
              <div className="flex gap-3 text-sm">
                <button onClick={() => loadSubs(a._id)} className="text-indigo-600">
                  View submissions
                </button>
                <button onClick={() => remove(a._id)} className="text-red-600">
                  Delete
                </button>
              </div>
            </div>
            {openId === a._id && (
              <div className="space-y-2">
                {subs.length === 0 && (
                  <p className="text-sm text-gray-500">No submissions yet</p>
                )}
                {subs.map((s) => (
                  <SubmissionRow key={s._id} s={s} onSaved={() => loadSubs(a._id)} />
                ))}
              </div>
            )}
          </div>
        ))}
        {assignments.length === 0 && <p className="text-gray-500">No assignments yet</p>}
      </div>
    </div>
  );
}