import api from './api';

export async function listarProfessores(params = {}) {
  const { data } = await api.get('/professores/', { params });
  return data;
}

export async function buscarProfessor(id) {
  const { data } = await api.get(`/professores/${id}/`);
  return data;
}
