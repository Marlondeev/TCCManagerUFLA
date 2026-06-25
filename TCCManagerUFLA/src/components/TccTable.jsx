import { Button, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getFileUrl } from '../utils/files';
import EmptyState from './EmptyState';
import StatusDropdown from './StatusDropdown';

function TccTable({ tccs, onStatusChange, onDelete, actionLoading = false }) {
  if (!tccs.length) {
    return <EmptyState title="Nenhum TCC encontrado" message="Tente alterar os filtros ou cadastre um novo TCC." />;
  }

  return (
    <div className="table-card">
      <Table responsive hover className="align-middle mb-0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Aluno</th>
            <th>Orientador</th>
            <th>Curso</th>
            <th>Status</th>
            <th>PDF</th>
            <th className="text-end">Ações</th>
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
                <StatusDropdown
                  status={tcc.status}
                  disabled={actionLoading}
                  onChange={(status) => onStatusChange(tcc, status)}
                />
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
                  <Button
                    size="sm"
                    variant="outline-danger"
                    disabled={actionLoading}
                    onClick={() => onDelete(tcc)}
                    title="Excluir"
                  >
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
