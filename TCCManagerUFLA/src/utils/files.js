import { API_ORIGIN } from '../services/api';

export function getFileUrl(filePath) {
  if (!filePath) {
    return '';
  }

  if (/^https?:\/\//i.test(filePath)) {
    return filePath;
  }

  const normalizedPath = filePath.startsWith('/') ? filePath : `/${filePath}`;
  return `${API_ORIGIN}${normalizedPath}`;
}
