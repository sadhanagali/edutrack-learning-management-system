import { useEffect, useState } from "react";
import api from "../../services/api";

export default function StudentAssignments() {
  const [assignments, setAssignments] = useState([]);
  const [subs, setSubs] = useState([]);
  const [files, setFiles] = useState({});
  const [msg, setMsg] = useState({});

  const load = async () => {
    const [a, s] = await Promise.all([
      api.get("/assignments"),
      api.get("/submissions/my"),
    ]);
    setAssignments(a.data);
    setSubs(s.data);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (id) => {
    if (!files[id]) return setMsg({ ...msg, [id]: "Choose a file first" });
    const fd = new FormData();
    fd.append("assignment", id);
    fd.append("file", files[id]);
    try {
      await api.post("/submissions", fd);
      setMsg({ ...msg, [id]: "" });
      load();
    } catch (err) {
      setMsg({ ...msg, [id]: err.response?.data?.message || "Failed" });
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">My Assignments</h1>
      {assignments.length === 0 && (
        <p className="text-gray-500">
          No assignments. Enroll in a course to see its assignments.
        </p>
      )}
      {assignments.map((a) => {
        const sub = subs.find((s) => s.assignment === a._id);
        return (
          <div key={a._id} className="bg-white rounded-xl shadow p-5 space-y-2">
            <h3 className="font-semibold">{a.title}</h3>
            <p className="text-sm text-gray-600">{a.description}</p>
            <p className="text-xs text-gray-500">
              {a.course?.title} · Due {new Date(a.deadline).toLocaleDateString()} · {a.totalMarks} marks
            </p>

            {sub ? (
              <div className="text-sm bg-gray-50 rounded p-3">
                <p>
                  Status: <b>{sub.status}</b>
                </p>
                {sub.status === "evaluated" && (
                  <>
                    <p>
                      Marks: <b>{sub.marks}/{a.totalMarks}</b>
                    </p>
                    <p>Feedback: {sub.feedback || "—"}</p>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <input
                  type="file"
                  onChange={(e) => setFiles({ ...files, [a._id]: e.target.files[0] })}
                />
                <button
                  onClick={() => submit(a._id)}
                  className="bg-indigo-600 text-white px-3 py-1 rounded text-sm"
                >
                  Submit
                </button>
              </div>
            )}
            {msg[a._id] && <p className="text-red-600 text-sm">{msg[a._id]}</p>}
          </div>
        );
      })}
    </div>
  );
}