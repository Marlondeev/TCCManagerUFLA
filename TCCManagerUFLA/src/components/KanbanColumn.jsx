import { useDroppable } from '@dnd-kit/core';
import EmptyState from './EmptyState';
import DraggableTccCard from './DraggableTccCard';

function KanbanColumn({ status, tccs, disabled }) {
  const { isOver, setNodeRef } = useDroppable({
    id: status.value,
    disabled,
  });

  return (
    <section className={`kanban-column${isOver ? ' is-over' : ''}`}>
      <div className="kanban-column-header">
        <span>{status.label}</span>
        <strong className={`bg-${status.variant}${status.variant === 'warning' ? ' text-dark' : ''}`}>
          {tccs.length}
        </strong>
      </div>

      <div ref={setNodeRef} className="kanban-column-body">
        {tccs.length ? (
          tccs.map((tcc) => <DraggableTccCard key={tcc.id} tcc={tcc} disabled={disabled} />)
        ) : (
          <EmptyState title="Sem TCCs" message="Nenhum trabalho nesta etapa." />
        )}
      </div>
    </section>
  );
}

export default KanbanColumn;
