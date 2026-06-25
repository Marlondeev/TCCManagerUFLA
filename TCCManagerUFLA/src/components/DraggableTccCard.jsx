import { useDraggable } from '@dnd-kit/core';
import TccCard from './TccCard';

function DraggableTccCard({ tcc, disabled }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: String(tcc.id),
    data: { tcc },
    disabled,
  });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`kanban-draggable${isDragging ? ' is-dragging' : ''}${disabled ? ' is-disabled' : ''}`}
      {...listeners}
      {...attributes}
    >
      <TccCard tcc={tcc} />
    </div>
  );
}

export default DraggableTccCard;
