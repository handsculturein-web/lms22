export const ROLES = {
  ADMIN: 'admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
};

export const INSTITUTE = {
  name: 'ECA Institute of Ecommerce & Computer Academy',
  shortName: 'ECA',
  location: 'Pindi Gheb',
  tagline: 'Learning Management System',
};

export const COLLECTIONS = {
  USERS: 'users',
  COURSES: 'courses',
  ATTENDANCE: 'attendance',
  FEES: 'fees',
  PAYMENTS: 'payments',
  CONTENT: 'content',
  ASSIGNMENTS: 'assignments',
  SUBMISSIONS: 'submissions',
  CERTIFICATES: 'certificates',
  SETTINGS: 'settings',
};

export const ATTENDANCE_STATUS = {
  PRESENT: 'present',
  ABSENT: 'absent',
};

export const CONTENT_TYPES = {
  VIDEO: 'video',
  PDF: 'pdf',
  ASSIGNMENT: 'assignment',
  NOTE: 'note',
};

export function formatCurrency(amount) {
  return `Rs. ${Number(amount || 0).toLocaleString('en-PK')}`;
}

export function formatDate(date) {
  if (!date) return '—';
  const d = date?.toDate ? date.toDate() : new Date(date);
  return d.toLocaleDateString('en-PK', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function getMonthKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function calculateAttendancePercentage(records) {
  if (!records?.length) return 0;
  const present = records.filter((r) => r.status === ATTENDANCE_STATUS.PRESENT).length;
  return Math.round((present / records.length) * 100);
}
