import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Dashboard', icon: 'bi-speedometer2' },
  { to: '/tccs', label: 'TCCs', icon: 'bi-journal-text' },
  { to: '/tccs/novo', label: 'Novo TCC', icon: 'bi-file-earmark-plus' },
  { to: '/kanban', label: 'Kanban', icon: 'bi-kanban' },
  { to: '/alunos', label: 'Alunos', icon: 'bi-people' },
  { to: '/professores', label: 'Professores', icon: 'bi-person-workspace' },
  { to: '/cursos', label: 'Cursos', icon: 'bi-book' },
  { to: '/departamentos', label: 'Departamentos', icon: 'bi-building' },
];

function Sidebar({ open, onClose }) {
  return (
    <>
      <aside className={`app-sidebar ${open ? 'is-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">U</div>
          <div>
            <strong>TCC Manager</strong>
            <span>UFLA</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
            >
              <i className={`bi ${item.icon}`} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      {open && <button className="sidebar-backdrop d-lg-none" onClick={onClose} aria-label="Fechar menu" />}
    </>
  );
}

export default Sidebar;
