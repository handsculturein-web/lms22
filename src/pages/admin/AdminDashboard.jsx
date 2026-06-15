import { useEffect, useState } from 'react';
import { Users, BookOpen, DollarSign, Award } from 'lucide-react';
import StatCard from '../../components/StatCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getAllStudents, getAllTeachers } from '../../services/userService';
import { getCourses } from '../../services/courseService';
import { getAllFees } from '../../services/feeService';
import { getAllCertificates } from '../../services/certificateService';
import { formatCurrency } from '../../utils/constants';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [students, teachers, courses, fees, certificates] = await Promise.all([
        getAllStudents(),
        getAllTeachers(),
        getCourses(),
        getAllFees(),
        getAllCertificates(),
      ]);
      const totalDue = fees.reduce((sum, f) => sum + (f.dueBalance || 0), 0);
      setStats({ students: students.length, teachers: teachers.length, courses: courses.length, totalDue, certificates: certificates.length });
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <p className="mb-6 text-slate-600">Welcome to ECA Institute Admin Panel — Pindi Gheb</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Students" value={stats.students} icon={Users} />
        <StatCard label="Total Teachers" value={stats.teachers} icon={Users} color="blue" />
        <StatCard label="Active Courses" value={stats.courses} icon={BookOpen} color="green" />
        <StatCard label="Total Due Fees" value={formatCurrency(stats.totalDue)} icon={DollarSign} color="yellow" />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <StatCard label="Certificates Issued" value={stats.certificates} icon={Award} color="blue" />
      </div>
    </div>
  );
}
