import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = {
  admin: [["Dashboard", "/admin"], ["Courses", "/courses"]],
  teacher: [
    ["Dashboard", "/teacher"],
    ["Courses", "/courses"],
    ["New Course", "/courses/new"],
    ["Assignments", "/teacher/assignments"],
  ],
  student: [
    ["Dashboard", "/student"],
    ["Explore Courses", "/courses"],
    ["My Courses", "/my-courses"],
    ["Assignments", "/student/assignments"],
  ],
};

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-indigo-600 text-white px-6 py-3 flex items-center gap-6">
        <span className="font-bold text-lg">EduTrack</span>
        <div className="flex gap-4 text-sm flex-1">
          {links[user.role].map(([label, to]) => (
            <Link key={to} to={to} className="hover:underline">
              {label}
            </Link>
          ))}
        </div>
        <span className="text-sm">
          {user.name} ({user.role})
        </span>
        <button
          onClick={() => {
            logout();
            navigate("/login");
          }}
          className="bg-white/20 px-3 py-1 rounded text-sm hover:bg-white/30"
        >
          Logout
        </button>
      </nav>
      <main className="p-6 max-w-6xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
}