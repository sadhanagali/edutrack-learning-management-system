import { useEffect, useState } from "react";
import api from "../../services/api";
import StatCard from "../../components/StatCard";

export default function StudentDashboard() {
  const [courses, setCourses] = useState(0);

  useEffect(() => {
    api.get("/enrollments/my").then((r) => setCourses(r.data.length));
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Student Dashboard</h1>
      <div className="grid grid-cols-2 gap-4 max-w-md">
        <StatCard label="Enrolled courses" value={courses} />
      </div>
    </div>
  );
}