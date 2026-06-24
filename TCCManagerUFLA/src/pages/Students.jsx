import { useEffect, useState } from 'react';
import ErrorAlert from '../components/ErrorAlert';
import Loading from '../components/Loading';
import PageTitle from '../components/PageTitle';
import SimpleDataTable from '../components/SimpleDataTable';
import { listarAlunos } from '../services/alunoService';
import { listarCursos } from '../services/cursoService';
import { indexById } from '../utils/relations';

function Students() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        setLoading(true);
        const [alunos, cursos] = await Promise.all([listarAlunos(), listarCursos()]);
        const cursosById = indexById(cursos);
        setRows(alunos.map((aluno) => ({ ...aluno, curso_nome: cursosById[aluno.curso]?.nome || '-' })));
      } catch (err) {
        setError(err.friendlyMessage || 'Nao foi possivel carregar os alunos.');
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, []);

  if (loading) {
    return <Loading message="Carregando alunos..." />;
  }

  return (
    <>
      <PageTitle title="Alunos" subtitle="Consulta dos alunos cadastrados na API." />
      <ErrorAlert message={error} />
      <SimpleDataTable
        emptyTitle="Nenhum aluno encontrado"
        rows={rows}
        columns={[
          { key: 'id', label: 'ID', render: (row) => `#${row.id}` },
          { key: 'nome', label: 'Nome' },
          { key: 'matricula', label: 'Matricula' },
          { key: 'curso_nome', label: 'Curso' },
        ]}
      />
    </>
  );
}

export default Students;
