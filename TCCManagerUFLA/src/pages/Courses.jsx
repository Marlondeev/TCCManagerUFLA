import { useEffect, useState } from 'react';
import ErrorAlert from '../components/ErrorAlert';
import Loading from '../components/Loading';
import PageTitle from '../components/PageTitle';
import SimpleDataTable from '../components/SimpleDataTable';
import { listarCursos } from '../services/cursoService';

function Courses() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        setLoading(true);
        setRows(await listarCursos());
      } catch (err) {
        setError(err.friendlyMessage || 'Nao foi possivel carregar os cursos.');
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, []);

  if (loading) {
    return <Loading message="Carregando cursos..." />;
  }

  return (
    <>
      <PageTitle title="Cursos" subtitle="Cursos cadastrados para vinculacao dos alunos." />
      <ErrorAlert message={error} />
      <SimpleDataTable
        emptyTitle="Nenhum curso encontrado"
        rows={rows}
        columns={[
          { key: 'id', label: 'ID', render: (row) => `#${row.id}` },
          { key: 'nome', label: 'Nome' },
          { key: 'sigla', label: 'Sigla' },
          { key: 'codigo', label: 'Codigo' },
        ]}
      />
    </>
  );
}

export default Courses;
