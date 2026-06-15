import { useEffect, useState } from 'react';
import { Users, BookOpen } from 'lucide-react';
import StatCard from '../../components/StatCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import { getStudentsByCourse } from '../../services/userService';
import { getCourses } from '../../services/courseService';

export default function TeacherDashboard() {
  const { profile } = useAuth();
  const [stats, setStats] = useState({ students: 0, courses: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const courses = await getCourses();
      const courseId = profile?.courseId || courses[0]?.id;
      let students = [];
      if (courseId) students = await getStudentsByCourse(courseId);
      setStats({ students: students.length, courses: courses.length });
      setLoading(false);
    }
    load();
  }, [profile]);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <p className="mb-6 text-slate-600">Welcome, {profile?.name}. Manage your classes at ECA Pindi Gheb.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard label="My Students" value={stats.students} icon={Users} />
        <StatCard label="Available Courses" value={stats.courses} icon={BookOpen} color="green" />
      </div>
    </div>
  );
}
