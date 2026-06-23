import api from './api';

export async function listarCursos() {
  const { data } = await api.get('/cursos/');
  return data;
}

export async function buscarCurso(id) {
  const { data } = await api.get(`/cursos/${id}/`);
  return data;
}
