import api from './api';

export async function listarAlunos(params = {}) {
  const { data } = await api.get('/alunos/', { params });
  return data;
}

export async function buscarAluno(id) {
  const { data } = await api.get(`/alunos/${id}/`);
  return data;
}
