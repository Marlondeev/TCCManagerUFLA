function EmptyState({ title = 'Nenhum registro encontrado', message = 'Ajuste os filtros ou cadastre novas informacoes.' }) {
  return (
    <div className="state-box empty-state">
      <i className="bi bi-inbox" />
      <div>
        <strong>{title}</strong>
        <span>{message}</span>
      </div>
    </div>
  );
}

export default EmptyState;
