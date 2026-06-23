import api from './api';

export async function listarUnidadesAcademicas() {
  const { data } = await api.get('/unidades-academicas/');
  return data;
}
