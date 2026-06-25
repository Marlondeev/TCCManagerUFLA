import { useEffect, useMemo, useState } from 'react';
import { listarAlunos } from '../services/alunoService';
import { listarCursos } from '../services/cursoService';
import { listarProfessores } from '../services/professorService';
import { indexById } from '../utils/relations';

function useReferenceData() {
  const [data, setData] = useState({
    alunos: [],
    professores: [],
    cursos: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        setLoading(true);
        setError('');
        const [alunos, professores, cursos] = await Promise.all([listarAlunos(), listarProfessores(), listarCursos()]);
        setData({ alunos, professores, cursos });
      } catch (err) {
        setError(err.friendlyMessage || 'Não foi possível carregar os dados auxiliares.');
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, []);

  const indexed = useMemo(
    () => ({
      alunosById: indexById(data.alunos),
      professoresById: indexById(data.professores),
      cursosById: indexById(data.cursos),
    }),
    [data],
  );

  return {
    ...data,
    ...indexed,
    loading,
    error,
  };
}

export default useReferenceData;
