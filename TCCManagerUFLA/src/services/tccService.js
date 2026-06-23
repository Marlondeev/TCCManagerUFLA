import api from './api';

const endpoint = '/tccs/';

export async function listarTccs(params = {}) {
  const { data } = await api.get(endpoint, { params });
  return data;
}

export async function buscarTcc(id) {
  const { data } = await api.get(`${endpoint}${id}/`);
  return data;
}

export async function criarTcc(formData) {
  const { data } = await api.post(endpoint, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

export async function atualizarTcc(id, formData) {
  const { data } = await api.put(`${endpoint}${id}/`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

export async function alterarStatusTcc(tcc, status) {
  const formData = new FormData();

  Object.entries(tcc).forEach(([key, value]) => {
    if (key.endsWith('_display') || key === 'arquivo') {
      return;
    }

    if (value !== null && value !== undefined) {
      formData.append(key, value);
    }
  });

  formData.set('status', status);
  return atualizarTcc(tcc.id, formData);
}

export async function excluirTcc(id) {
  await api.delete(`${endpoint}${id}/`);
}

export async function buscarEstatisticas() {
  const { data } = await api.get(`${endpoint}estatisticas/`);
  return data;
}
