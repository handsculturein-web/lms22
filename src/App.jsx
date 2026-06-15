import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import LoadingSpinner from './components/LoadingSpinner';
import Login from './pages/auth/Login';
import ForgotPassword from './pages/auth/ForgotPassword';
import AdminLayout from './layouts/AdminLayout';
import TeacherLayout from './layouts/TeacherLayout';
import StudentLayout from './layouts/StudentLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminStudents from './pages/admin/AdminStudents';
import AdminTeachers from './pages/admin/AdminTeachers';
import AdminCourses from './pages/admin/AdminCourses';
import AdminAttendance from './pages/admin/AdminAttendance';
import AdminFees from './pages/admin/AdminFees';
import AdminContent from './pages/admin/AdminContent';
import AdminCertificates from './pages/admin/AdminCertificates';
import AdminSettings from './pages/admin/AdminSettings';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import TeacherAttendance from './pages/teacher/TeacherAttendance';
import TeacherLessons from './pages/teacher/TeacherLessons';
import TeacherAssignments from './pages/teacher/TeacherAssignments';
import TeacherViewStudents from './pages/teacher/TeacherViewStudents';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentVideos from './pages/student/StudentVideos';
import StudentPDFs from './pages/student/StudentPDFs';
import StudentAssignments from './pages/student/StudentAssignments';
import StudentAttendance from './pages/student/StudentAttendance';
import StudentFees from './pages/student/StudentFees';
import StudentCertificates from './pages/student/StudentCertificates';
import { ROLES } from './utils/constants';

function HomeRedirect() {
  const { user, profile, loading } = useAuth();
  if (loading) return <LoadingSpinner fullScreen />;
  if (!user || !profile) return <Navigate to="/login" replace />;
  const routes = { admin: '/admin', teacher: '/teacher', student: '/student' };
  return <Navigate to={routes[profile.role] || '/login'} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="students" element={<AdminStudents />} />
          <Route path="teachers" element={<AdminTeachers />} />
          <Route path="courses" element={<AdminCourses />} />
          <Route path="attendance" element={<AdminAttendance />} />
          <Route path="fees" element={<AdminFees />} />
          <Route path="content" element={<AdminContent />} />
          <Route path="certificates" element={<AdminCertificates />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={[ROLES.TEACHER]} />}>
        <Route path="/teacher" element={<TeacherLayout />}>
          <Route index element={<TeacherDashboard />} />
          <Route path="attendance" element={<TeacherAttendance />} />
          <Route path="lessons" element={<TeacherLessons />} />
          <Route path="assignments" element={<TeacherAssignments />} />
          <Route path="students" element={<TeacherViewStudents />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={[ROLES.STUDENT]} />}>
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<StudentDashboard />} />
          <Route path="videos" element={<StudentVideos />} />
          <Route path="pdfs" element={<StudentPDFs />} />
          <Route path="assignments" element={<StudentAssignments />} />
          <Route path="attendance" element={<StudentAttendance />} />
          <Route path="fees" element={<StudentFees />} />
          <Route path="certificates" element={<StudentCertificates />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
