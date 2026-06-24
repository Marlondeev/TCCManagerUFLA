import { Button } from 'react-bootstrap';

function Header({ onToggleSidebar }) {
  return (
    <header className="app-header">
      <div className="d-flex align-items-center gap-3">
        <Button
          variant="outline-success"
          className="d-lg-none icon-button"
          onClick={onToggleSidebar}
          aria-label="Abrir menu"
        >
          <i className="bi bi-list" />
        </Button>
        <div>
          <p className="header-kicker mb-1">Gestao Academica</p>
          <h1 className="header-title mb-0">TCC Manager UFLA</h1>
        </div>
      </div>

      <div className="header-badge d-none d-md-flex">
        <i className="bi bi-mortarboard" />
        <span>Trabalhos de Conclusao de Curso</span>
      </div>
    </header>
  );
}

export default Header;
