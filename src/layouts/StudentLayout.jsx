import {
  LayoutDashboard, Play, FileText, ClipboardList, Calendar,
  DollarSign, Award,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

const navItems = [
  { to: '/student', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/student/videos', label: 'Course Videos', icon: Play },
  { to: '/student/pdfs', label: 'Download PDFs', icon: FileText },
  { to: '/student/assignments', label: 'Assignments', icon: ClipboardList },
  { to: '/student/attendance', label: 'My Attendance', icon: Calendar },
  { to: '/student/fees', label: 'Fee Status', icon: DollarSign },
  { to: '/student/certificates', label: 'Certificates', icon: Award },
];

export default function StudentLayout() {
  return <DashboardLayout navItems={navItems} title="Student Dashboard" />;
}
