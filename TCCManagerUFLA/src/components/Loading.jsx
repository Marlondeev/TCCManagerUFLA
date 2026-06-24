import { Spinner } from 'react-bootstrap';

function Loading({ message = 'Carregando informacoes...' }) {
  return (
    <div className="state-box">
      <Spinner animation="border" variant="success" />
      <span>{message}</span>
    </div>
  );
}

export default Loading;
