import { Badge } from 'react-bootstrap';
import { getStatusMeta } from '../utils/status';

function StatusBadge({ status }) {
  const meta = getStatusMeta(status);

  return (
    <Badge bg={meta.variant} text={meta.variant === 'warning' ? 'dark' : undefined}>
      {meta.label}
    </Badge>
  );
}

export default StatusBadge;
