import { Button, Form, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { STATUS_OPTIONS } from '../utils/status';
import { getFileUrl } from '../utils/files';
import StatusBadge from './StatusBadge';
import EmptyState from './EmptyState';

function TccTable({ tccs, onStatusChange, onDelete }) {
  if (!tccs.length) {
    return <EmptyState title="Nenhum TCC encontrado" message="Tente alterar os filtros ou cadastre um novo TCC." />;
  }

  return (
    <div className="table-card">
      <Table responsive hover className="align-middle mb-0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Titulo</th>
            <th>Aluno</th>
            <th>Orientador</th>
            <th>Curso</th>
            <th>Status</th>
            <th>PDF</th>
            <th className="text-end">Acoes</th>
          </tr>
        </thead>
        <tbody>
          {tccs.map((tcc) => (
            <tr key={tcc.id}>
              <td>#{tcc.id}</td>
              <td className="fw-semibold">{tcc.titulo}</td>
              <td>{tcc.aluno_nome}</td>
              <td>{tcc.orientador_nome}</td>
              <td>{tcc.curso_nome}</td>
              <td>
                <div className="d-flex flex-column gap-2">
                  <StatusBadge status={tcc.status} />
                  <Form.Select
                    size="sm"
                    value={String(tcc.status)}
                    onChange={(event) => onStatusChange(tcc, event.target.value)}
                    aria-label={`Alterar status do TCC ${tcc.id}`}
                  >
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status.value} value={status.value}>
                        {status.label}
                      </option>
                    ))}
                  </Form.Select>
                </div>
              </td>
              <td>
                {tcc.arquivo ? (
                  <Button as="a" href={getFileUrl(tcc.arquivo)} target="_blank" rel="noreferrer" size="sm" variant="outline-success">
                    <i className="bi bi-file-earmark-pdf" />
                  </Button>
                ) : (
                  <span className="text-muted">Sem arquivo</span>
                )}
              </td>
              <td>
                <div className="table-actions">
                  <Button as={Link} to={`/tccs/${tcc.id}`} size="sm" variant="outline-primary" title="Visualizar detalhes">
                    <i className="bi bi-eye" />
                  </Button>
                  <Button as={Link} to={`/tccs/${tcc.id}/editar`} size="sm" variant="outline-secondary" title="Editar">
                    <i className="bi bi-pencil" />
                  </Button>
                  <Button size="sm" variant="outline-danger" onClick={() => onDelete(tcc)} title="Excluir">
                    <i className="bi bi-trash" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default TccTable;
