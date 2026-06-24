import { Alert } from 'react-bootstrap';

function ErrorAlert({ message }) {
  if (!message) {
    return null;
  }

  return (
    <Alert variant="danger" className="border-0 shadow-sm">
      <i className="bi bi-exclamation-triangle me-2" />
      {message}
    </Alert>
  );
}

export default ErrorAlert;
