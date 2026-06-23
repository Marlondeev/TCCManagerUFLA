export function indexById(items = []) {
  return items.reduce((acc, item) => {
    acc[item.id] = item;
    return acc;
  }, {});
}

export function getAlunoCursoId(alunoId, alunosById) {
  return alunosById[alunoId]?.curso || '';
}

export function hydrateTcc(tcc, relations) {
  const aluno = relations.alunosById[tcc.aluno];
  const orientador = relations.professoresById[tcc.orientador];
  const coorientador = relations.professoresById[tcc.coorientador];
  const curso = relations.cursosById[aluno?.curso];

  return {
    ...tcc,
    aluno_nome: aluno?.nome || 'Aluno nao encontrado',
    orientador_nome: orientador?.nome || 'Orientador nao encontrado',
    coorientador_nome: coorientador?.nome || '',
    curso_nome: curso?.nome || 'Curso nao encontrado',
    curso_id: curso?.id || '',
  };
}

export function hydrateTccList(tccs = [], relations) {
  return tccs.map((tcc) => hydrateTcc(tcc, relations));
}
