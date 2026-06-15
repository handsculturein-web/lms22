import {
  LayoutDashboard, Users, GraduationCap, BookOpen, Calendar,
  DollarSign, Upload, Award, Settings,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/students', label: 'Students', icon: Users },
  { to: '/admin/teachers', label: 'Teachers', icon: GraduationCap },
  { to: '/admin/courses', label: 'Courses', icon: BookOpen },
  { to: '/admin/attendance', label: 'Attendance Reports', icon: Calendar },
  { to: '/admin/fees', label: 'Fee Management', icon: DollarSign },
  { to: '/admin/content', label: 'Upload Content', icon: Upload },
  { to: '/admin/certificates', label: 'Certificates', icon: Award },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  return <DashboardLayout navItems={navItems} title="Admin Dashboard" />;
}
