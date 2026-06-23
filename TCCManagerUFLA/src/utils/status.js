export const STATUS_OPTIONS = [
  { value: '0', label: 'Em Elaboracao', apiLabel: 'Em Elaboração', variant: 'secondary' },
  { value: '1', label: 'Enviado', apiLabel: 'Enviado', variant: 'warning' },
  { value: '2', label: 'Aprovado', apiLabel: 'Aprovado', variant: 'success' },
  { value: '3', label: 'Reprovado', apiLabel: 'Reprovado', variant: 'danger' },
];

export const STATUS_BY_VALUE = STATUS_OPTIONS.reduce((acc, status) => {
  acc[status.value] = status;
  return acc;
}, {});

export const STATUS_BY_API_LABEL = STATUS_OPTIONS.reduce((acc, status) => {
  acc[status.apiLabel] = status;
  acc[status.label] = status;
  return acc;
}, {});

export function getStatusMeta(statusValueOrLabel) {
  return (
    STATUS_BY_VALUE[String(statusValueOrLabel)] ||
    STATUS_BY_API_LABEL[statusValueOrLabel] ||
    STATUS_OPTIONS[0]
  );
}

export function getStatusLabel(statusValueOrLabel) {
  return getStatusMeta(statusValueOrLabel).label;
}
