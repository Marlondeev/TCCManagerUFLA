import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

function TccCard({ tcc }) {
  return (
    <article className="tcc-card">
      <div className="d-flex justify-content-between gap-2 align-items-start">
        <h3>{tcc.titulo}</h3>
        <StatusBadge status={tcc.status} />
      </div>
      <dl>
        <div>
          <dt>Aluno</dt>
          <dd>{tcc.aluno_nome}</dd>
        </div>
        <div>
          <dt>Orientador</dt>
          <dd>{tcc.orientador_nome}</dd>
        </div>
        <div>
          <dt>Curso</dt>
          <dd>{tcc.curso_nome}</dd>
        </div>
      </dl>
      <Button as={Link} to={`/tccs/${tcc.id}`} variant="outline-success" size="sm">
        <i className="bi bi-eye me-2" />
        Detalhes
      </Button>
    </article>
  );
}

export default TccCard;
