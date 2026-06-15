import { useEffect, useState } from 'react';
import { BookOpen, Calendar, DollarSign, Award } from 'lucide-react';
import StatCard from '../../components/StatCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import { getCourse } from '../../services/courseService';
import { getAttendanceByStudent } from '../../services/attendanceService';
import { getFeeByStudent } from '../../services/feeService';
import { getCertificatesByStudent } from '../../services/certificateService';
import { calculateAttendancePercentage, formatCurrency } from '../../utils/constants';

export default function StudentDashboard() {
  const { profile } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [course, attendance, fee, certs] = await Promise.all([
        profile?.courseId ? getCourse(profile.courseId) : null,
        getAttendanceByStudent(profile.id),
        getFeeByStudent(profile.id),
        getCertificatesByStudent(profile.id),
      ]);
      setData({
        course,
        attendancePct: calculateAttendancePercentage(attendance),
        dueBalance: fee?.dueBalance || 0,
        certificates: certs.length,
      });
      setLoading(false);
    }
    if (profile?.id) load();
  }, [profile]);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <p className="mb-6 text-slate-600">Welcome, {profile?.name}! Your learning portal at ECA Pindi Gheb.</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Enrolled Course" value={data?.course?.title || 'Not assigned'} icon={BookOpen} />
        <StatCard label="Attendance" value={`${data?.attendancePct || 0}%`} icon={Calendar} color="green" />
        <StatCard label="Fee Due" value={formatCurrency(data?.dueBalance)} icon={DollarSign} color="yellow" />
        <StatCard label="Certificates" value={data?.certificates || 0} icon={Award} color="blue" />
      </div>
    </div>
  );
}
