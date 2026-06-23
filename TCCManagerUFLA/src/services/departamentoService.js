import api from './api';

export async function listarDepartamentos() {
  const { data } = await api.get('/departamentos/');
  return data;
}

export async function buscarDepartamento(id) {
  const { data } = await api.get(`/departamentos/${id}/`);
  return data;
}
