import { useEffect, useState } from "react";
import api from "../../services/api";
import StatCard from "../../components/StatCard";

export default function TeacherDashboard() {
  const [courses, setCourses] = useState(0);

  useEffect(() => {
    api.get("/courses?mine=true&limit=100").then((r) => setCourses(r.data.total));
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Teacher Dashboard</h1>
      <div className="grid grid-cols-2 gap-4 max-w-md">
        <StatCard label="My courses" value={courses} />
      </div>
    </div>
  );
}