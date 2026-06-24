import { useEffect, useState } from 'react';
import ErrorAlert from '../components/ErrorAlert';
import Loading from '../components/Loading';
import PageTitle from '../components/PageTitle';
import SimpleDataTable from '../components/SimpleDataTable';
import { listarDepartamentos } from '../services/departamentoService';
import { listarUnidadesAcademicas } from '../services/unidadeAcademicaService';
import { indexById } from '../utils/relations';

function Departments() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        setLoading(true);
        const [departamentos, unidades] = await Promise.all([listarDepartamentos(), listarUnidadesAcademicas()]);
        const unidadesById = indexById(unidades);
        setRows(
          departamentos.map((departamento) => ({
            ...departamento,
            unidade_nome: unidadesById[departamento.unidade_academica]?.nome || '-',
          })),
        );
      } catch (err) {
        setError(err.friendlyMessage || 'Nao foi possivel carregar os departamentos.');
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, []);

  if (loading) {
    return <Loading message="Carregando departamentos..." />;
  }

  return (
    <>
      <PageTitle title="Departamentos" subtitle="Departamentos vinculados as unidades academicas." />
      <ErrorAlert message={error} />
      <SimpleDataTable
        emptyTitle="Nenhum departamento encontrado"
        rows={rows}
        columns={[
          { key: 'id', label: 'ID', render: (row) => `#${row.id}` },
          { key: 'nome', label: 'Nome' },
          { key: 'sigla', label: 'Sigla' },
          { key: 'unidade_nome', label: 'Unidade academica' },
        ]}
      />
    </>
  );
}

export default Departments;
