import {
  LayoutDashboard, Calendar, Upload, ClipboardList, Users,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

const navItems = [
  { to: '/teacher', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/teacher/attendance', label: 'Mark Attendance', icon: Calendar },
  { to: '/teacher/lessons', label: 'Upload Lessons', icon: Upload },
  { to: '/teacher/assignments', label: 'Assignments', icon: ClipboardList },
  { to: '/teacher/students', label: 'View Students', icon: Users },
];

export default function TeacherLayout() {
  return <DashboardLayout navItems={navItems} title="Teacher Dashboard" />;
}
