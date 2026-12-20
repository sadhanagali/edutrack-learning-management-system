import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import api from "../../services/api";
import StatCard from "../../components/StatCard";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const loadUsers = () =>
    api.get(`/users?search=${encodeURIComponent(search)}`).then((r) => setUsers(r.data));

  useEffect(() => {
    api.get("/stats").then((r) => setStats(r.data));
  }, []);
  useEffect(() => {
    loadUsers();
  }, [search]);

  const changeRole = async (id, role) => {
    setError("");
    try {
      await api.put(`/users/${id}/role`, { role });
      loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || "Failed");
    }
  };

  if (!stats) return <p>Loading...</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatCard label="Students" value={stats.students} />
        <StatCard label="Teachers" value={stats.teachers} />
        <StatCard label="Courses" value={stats.courses} />
        <StatCard label="Assignments" value={stats.assignments} />
        <StatCard label="Enrollments" value={stats.enrollments} />
      </div>

      <div className="bg-white rounded-xl shadow p-5">
        <h2 className="font-semibold mb-3">Most popular courses</h2>
        {stats.popular.length === 0 ? (
          <p className="text-gray-500 text-sm">No enrollments yet</p>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={stats.popular}>
              <XAxis dataKey="title" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#4f46e5" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="bg-white rounded-xl shadow p-5">
        <div className="flex justify-between mb-3">
          <h2 className="font-semibold">Manage users</h2>
          <input
            className="border rounded px-3 py-1 text-sm"
            placeholder="Search name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {error && <p className="text-red-600 text-sm mb-2">{error}</p>}
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2">Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="border-b">
                <td className="py-2">{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <select
                    value={u.role}
                    onChange={(e) => changeRole(u._id, e.target.value)}
                    className="border rounded px-2 py-1"
                  >
                    <option value="student">student</option>
                    <option value="teacher">teacher</option>
                    <option value="admin">admin</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}