export function buildTccFormData(values, file) {
  const formData = new FormData();

  Object.entries(values).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      formData.append(key, value);
    }
  });

  if (file) {
    formData.append('arquivo', file);
  }

  return formData;
}
