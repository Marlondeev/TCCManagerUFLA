import { useEffect, useState } from 'react';
import ErrorAlert from '../components/ErrorAlert';
import Loading from '../components/Loading';
import PageTitle from '../components/PageTitle';
import SimpleDataTable from '../components/SimpleDataTable';
import { listarDepartamentos } from '../services/departamentoService';
import { listarProfessores } from '../services/professorService';
import { indexById } from '../utils/relations';

function Professors() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        setLoading(true);
        const [professores, departamentos] = await Promise.all([listarProfessores(), listarDepartamentos()]);
        const departamentosById = indexById(departamentos);
        setRows(
          professores.map((professor) => ({
            ...professor,
            departamento_nome: departamentosById[professor.departamento]?.nome || '-',
          })),
        );
      } catch (err) {
        setError(err.friendlyMessage || 'Não foi possível carregar os professores.');
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, []);

  if (loading) {
    return <Loading message="Carregando professores..." />;
  }

  return (
    <>
      <PageTitle title="Professores" subtitle="Docentes disponíveis para orientação e participação em bancas." />
      <ErrorAlert message={error} />
      <SimpleDataTable
        emptyTitle="Nenhum professor encontrado"
        rows={rows}
        columns={[
          { key: 'id', label: 'ID', render: (row) => `#${row.id}` },
          { key: 'nome', label: 'Nome' },
          { key: 'departamento_nome', label: 'Departamento' },
        ]}
      />
    </>
  );
}

export default Professors;
