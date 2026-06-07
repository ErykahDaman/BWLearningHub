// ── Sidebar Builder ──
// Call buildSidebar(links, activeHref) where links = [{href, icon, label}]
function buildSidebar(links, activeHref, logoSuffix = '') {
  return `
  <aside class="sidebar">
    <div class="sidebar-logo">
      <div class="logo-mark">✦ <span>BWLearning</span>Hub</div>
      <div class="logo-sub">${logoSuffix || 'Academic Platform'}</div>
    </div>
    <nav class="sidebar-nav">
      ${links.map(l => {
        if (l.section) return `<div class="nav-section-label">${l.section}</div>`;
        const active = l.href === activeHref ? 'active' : '';
        return `<a href="${l.href}" class="nav-link ${active}">
          <span class="nav-icon">${l.icon}</span>
          ${l.label}
        </a>`;
      }).join('')}
    </nav>
    <div class="sidebar-user">
      <div class="user-chip">
        <div class="avatar" id="sidebar-avatar">??</div>
        <div class="user-chip-info">
          <div class="user-chip-name" id="sidebar-user-name">Loading…</div>
          <div class="user-chip-role" id="sidebar-user-role"></div>
        </div>
      </div>
      <button id="logout-btn" class="btn btn-ghost btn-sm" style="width:100%;margin-top:8px;justify-content:center">Sign Out</button>
    </div>
  </aside>`;
}

const STUDENT_NAV = [
  { section: 'My Space' },
  { href: 'student-dashboard.html',   icon: '🏠', label: 'Dashboard' },
  { href: 'student-subjects.html',    icon: '📚', label: 'My Subjects' },
  { href: 'student-study-room.html',  icon: '📖', label: 'Study Room' },
  { section: 'Assessments' },
  { href: 'student-quiz.html',        icon: '🧪', label: 'Take Quiz' },
  { href: 'student-reports.html',     icon: '📊', label: 'My Reports' },
  { section: 'Account' },
  { href: 'student-profile.html',     icon: '👤', label: 'Profile' },
];

const PARENT_NAV = [
  { section: 'Overview' },
  { href: 'parent-dashboard.html',       icon: '🏠', label: 'Dashboard' },
  { href: 'parent-analytics.html',       icon: '📈', label: 'Analytics' },
  { href: 'parent-interventions.html',   icon: '⚠️',  label: 'Interventions' },
  { section: 'Account' },
  { href: 'parent-link.html',            icon: '🔗', label: 'Link Student' },
  { href: 'parent-profile.html',         icon: '👤', label: 'Profile' },
];

const TUTOR_NAV = [
  { section: 'Command Hub' },
  { href: 'tutor-dashboard.html',         icon: '🏠', label: 'Dashboard' },
  { href: 'tutor-student-monitor.html',   icon: '👥', label: 'Student Monitor' },
  { section: 'Content' },
  { href: 'tutor-subject-builder.html',   icon: '🗂️',  label: 'Subject Builder' },
  { href: 'tutor-content-manager.html',   icon: '📁', label: 'Content Manager' },
  { href: 'tutor-assessment-creator.html',icon: '✏️',  label: 'Assessment Creator' },
  { section: 'Students' },
  { href: 'tutor-enrollment-manager.html',icon: '🔑', label: 'Enrolment Manager' },
  { section: 'Account' },
  { href: 'tutor-profile.html',           icon: '👤', label: 'Profile' },
];