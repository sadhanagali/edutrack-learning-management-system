import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function CourseList() {
  const { user } = useAuth();
  const [data, setData] = useState({ courses: [], pages: 1, page: 1 });
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const [page, setPage] = useState(1);
  const [msg, setMsg] = useState({ text: "", error: false });
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams({ page, limit: 6 });
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (level) params.set("level", level);
    api.get(`/courses?${params}`).then((r) => setData(r.data));
  }, [search, category, level, page, reload]);

  const enroll = async (id) => {
    try {
      await api.post("/enrollments", { courseId: id });
      setMsg({ text: "Enrolled successfully", error: false });
    } catch (err) {
      setMsg({ text: err.response?.data?.message || "Failed", error: true });
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    await api.delete(`/courses/${id}`);
    setReload((n) => n + 1);
  };

  const canDelete = (c) => user.role === "admin" || c.teacher?._id === user._id;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Courses</h1>

      <div className="flex flex-wrap gap-3">
        <input
          className="border rounded px-3 py-2"
          placeholder="Search by title"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />
        <input
          className="border rounded px-3 py-2"
          placeholder="Category"
          value={category}
          onChange={(e) => { setCategory(e.target.value); setPage(1); }}
        />
        <select
          className="border rounded px-3 py-2"
          value={level}
          onChange={(e) => { setLevel(e.target.value); setPage(1); }}
        >
          <option value="">All levels</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>

      {msg.text && (
        <p className={msg.error ? "text-red-600 text-sm" : "text-green-600 text-sm"}>
          {msg.text}
        </p>
      )}

      <div className="grid md:grid-cols-3 gap-4">
        {data.courses.map((c) => (
          <div key={c._id} className="bg-white rounded-xl shadow p-5 space-y-2">
            <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded">
              {c.courseCode}
            </span>
            <h2 className="font-semibold text-lg">{c.title}</h2>
            <p className="text-sm text-gray-600">{c.description}</p>
            <p className="text-xs text-gray-500">
              {c.category} · {c.level} · {c.duration} · by {c.teacher?.name}
            </p>
            {user.role === "student" && (
              <button
                onClick={() => enroll(c._id)}
                className="bg-indigo-600 text-white px-3 py-1 rounded text-sm hover:bg-indigo-700"
              >
                Enroll
              </button>
            )}
            {canDelete(c) && (
              <button
                onClick={() => remove(c._id)}
                className="bg-red-500 text-white px-3 py-1 rounded text-sm ml-2"
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>
      {data.courses.length === 0 && <p className="text-gray-500">No courses found</p>}

      <div className="flex items-center gap-3">
        <button
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
          className="border px-3 py-1 rounded disabled:opacity-40"
        >
          Prev
        </button>
        <span className="text-sm">
          Page {data.page || 1} of {data.pages || 1}
        </span>
        <button
          disabled={page >= data.pages}
          onClick={() => setPage(page + 1)}
          className="border px-3 py-1 rounded disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}