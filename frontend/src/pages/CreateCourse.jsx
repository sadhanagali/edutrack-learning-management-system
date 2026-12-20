import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const empty = {
  title: "",
  courseCode: "",
  description: "",
  category: "",
  level: "Beginner",
  duration: "",
};

export default function CreateCourse() {
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/courses", form);
      navigate("/courses");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create course");
    }
  };

  const input = "w-full border rounded px-3 py-2";

  return (
    <form onSubmit={submit} className="max-w-xl bg-white rounded-xl shadow p-6 space-y-3">
      <h1 className="text-2xl font-bold">Create Course</h1>
      {error && <p className="text-red-600 text-sm">{error}</p>}
      <input className={input} placeholder="Course title" value={form.title} onChange={set("title")} required />
      <input className={input} placeholder="Course code (e.g. FSW101)" value={form.courseCode} onChange={set("courseCode")} required />
      <textarea className={input} placeholder="Description" value={form.description} onChange={set("description")} required />
      <input className={input} placeholder="Category (e.g. Programming)" value={form.category} onChange={set("category")} required />
      <input className={input} placeholder="Duration (e.g. 12 Weeks)" value={form.duration} onChange={set("duration")} />
      <select className={input} value={form.level} onChange={set("level")}>
        <option>Beginner</option>
        <option>Intermediate</option>
        <option>Advanced</option>
      </select>
      <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
        Create
      </button>
    </form>
  );
}