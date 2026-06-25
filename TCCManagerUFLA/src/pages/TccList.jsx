import { useEffect, useMemo, useState } from 'react';
import { Button, Col, Form, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ErrorAlert from '../components/ErrorAlert';
import Loading from '../components/Loading';
import PageTitle from '../components/PageTitle';
import TablePagination from '../components/TablePagination';
import TccTable from '../components/TccTable';
import useReferenceData from '../hooks/useReferenceData';
import { alterarStatusTcc, excluirTcc, listarTccs } from '../services/tccService';
import { STATUS_OPTIONS } from '../utils/status';
import { hydrateTccList } from '../utils/relations';
import { paginateItems } from '../utils/pagination';

const PAGE_SIZE = 10;
const emptyFilters = {
  search: '',
  status: '',
  curso: '',
  orientador: '',
  aluno: '',
};

function TccList() {
  const refs = useReferenceData();
  const [tccs, setTccs] = useState([]);
  const [filters, setFilters] = useState(emptyFilters);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);

  async function carregarTccs() {
    try {
      setLoading(true);
      setError('');
      setTccs(await listarTccs());
    } catch (err) {
      setError(err.friendlyMessage || 'Não foi possível carregar os TCCs.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarTccs();
  }, []);

  const hydratedTccs = useMemo(() => hydrateTccList(tccs, refs), [tccs, refs]);

  const filteredTccs = useMemo(() => {
    const search = filters.search.trim().toLowerCase();

    return hydratedTccs.filter((tcc) => {
      const matchesSearch = !search || tcc.titulo.toLowerCase().includes(search);
      const matchesStatus = !filters.status || String(tcc.status) === filters.status;
      const matchesCurso = !filters.curso || String(tcc.curso_id) === filters.curso;
      const matchesOrientador = !filters.orientador || String(tcc.orientador) === filters.orientador;
      const matchesAluno = !filters.aluno || String(tcc.aluno) === filters.aluno;

      return matchesSearch && matchesStatus && matchesCurso && matchesOrientador && matchesAluno;
    });
  }, [filters, hydratedTccs]);

  const pagination = useMemo(
    () => paginateItems(filteredTccs, page, PAGE_SIZE),
    [filteredTccs, page],
  );

  useEffect(() => {
    if (page !== pagination.currentPage) {
      setPage(pagination.currentPage);
    }
  }, [page, pagination.currentPage]);

  function updateFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
    setPage(1);
  }

  async function handleStatusChange(tcc, status) {
    try {
      setActionLoading(true);
      setError('');
      await alterarStatusTcc(tcc, status);
      await carregarTccs();
    } catch (err) {
      setError(err.friendlyMessage || 'Não foi possível alterar o status.');
    } finally {
      setActionLoading(false);
    }
  }

  async function handleDelete(tcc) {
    const confirmed = window.confirm(`Excluir o TCC "${tcc.titulo}"?`);
    if (!confirmed) {
      return;
    }

    try {
      setActionLoading(true);
      setError('');
      await excluirTcc(tcc.id);
      await carregarTccs();
    } catch (err) {
      setError(err.friendlyMessage || 'Não foi possível excluir o TCC.');
    } finally {
      setActionLoading(false);
    }
  }

  if (loading || refs.loading) {
    return <Loading message="Carregando TCCs..." />;
  }

  return (
    <>
      <PageTitle
        title="TCCs"
        subtitle="Acompanhe, filtre e atualize os trabalhos cadastrados."
        action={
          <Button as={Link} to="/tccs/novo" className="w-100">
            <i className="bi bi-file-earmark-plus me-2" />
            Novo TCC
          </Button>
        }
      />
      <ErrorAlert message={error || refs.error} />

      <section className="filter-panel mb-4">
        <Row className="g-3">
          <Col md={6} xl={4}>
            <Form.Label>Buscar por título</Form.Label>
            <Form.Control value={filters.search} onChange={(event) => updateFilter('search', event.target.value)} />
          </Col>
          <Col md={6} xl={2}>
            <Form.Label>Status</Form.Label>
            <Form.Select value={filters.status} onChange={(event) => updateFilter('status', event.target.value)}>
              <option value="">Todos</option>
              {STATUS_OPTIONS.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </Form.Select>
          </Col>
          <Col md={6} xl={2}>
            <Form.Label>Curso</Form.Label>
            <Form.Select value={filters.curso} onChange={(event) => updateFilter('curso', event.target.value)}>
              <option value="">Todos</option>
              {refs.cursos.map((curso) => (
                <option key={curso.id} value={curso.id}>
                  {curso.nome}
                </option>
              ))}
            </Form.Select>
          </Col>
          <Col md={6} xl={2}>
            <Form.Label>Orientador</Form.Label>
            <Form.Select value={filters.orientador} onChange={(event) => updateFilter('orientador', event.target.value)}>
              <option value="">Todos</option>
              {refs.professores.map((professor) => (
                <option key={professor.id} value={professor.id}>
                  {professor.nome}
                </option>
              ))}
            </Form.Select>
          </Col>
          <Col md={6} xl={2}>
            <Form.Label>Aluno</Form.Label>
            <Form.Select value={filters.aluno} onChange={(event) => updateFilter('aluno', event.target.value)}>
              <option value="">Todos</option>
              {refs.alunos.map((aluno) => (
                <option key={aluno.id} value={aluno.id}>
                  {aluno.nome}
                </option>
              ))}
            </Form.Select>
          </Col>
        </Row>
      </section>

      {actionLoading && <p className="text-muted">Atualizando informações...</p>}
      <TccTable
        tccs={pagination.items}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
        actionLoading={actionLoading}
      />
      <TablePagination
        currentPage={pagination.currentPage}
        totalPages={pagination.totalPages}
        totalItems={filteredTccs.length}
        pageSize={PAGE_SIZE}
        onPageChange={setPage}
      />
    </>
  );
}

export default TccList;
