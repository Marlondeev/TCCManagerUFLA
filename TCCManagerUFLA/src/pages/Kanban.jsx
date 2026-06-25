import {
  closestCorners,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useEffect, useMemo, useState } from 'react';
import ErrorAlert from '../components/ErrorAlert';
import KanbanColumn from '../components/KanbanColumn';
import Loading from '../components/Loading';
import PageTitle from '../components/PageTitle';
import TccCard from '../components/TccCard';
import useReferenceData from '../hooks/useReferenceData';
import { alterarStatusTcc, listarTccs } from '../services/tccService';
import { moveTccToStatus } from '../utils/kanban';
import { hydrateTccList } from '../utils/relations';
import { STATUS_OPTIONS } from '../utils/status';

function Kanban() {
  const refs = useReferenceData();
  const [tccs, setTccs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeId, setActiveId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor),
  );

  useEffect(() => {
    async function carregar() {
      try {
        setLoading(true);
        setError('');
        setTccs(await listarTccs());
      } catch (err) {
        setError(err.friendlyMessage || 'Não foi possível carregar o Kanban.');
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, []);

  const hydratedTccs = useMemo(() => hydrateTccList(tccs, refs), [tccs, refs]);

  const grouped = useMemo(
    () =>
      STATUS_OPTIONS.reduce((acc, status) => {
        acc[status.value] = hydratedTccs.filter((tcc) => String(tcc.status) === status.value);
        return acc;
      }, {}),
    [hydratedTccs],
  );

  const activeTcc = useMemo(
    () => hydratedTccs.find((tcc) => String(tcc.id) === String(activeId)),
    [activeId, hydratedTccs],
  );

  async function handleDragEnd({ active, over }) {
    setActiveId(null);

    if (!over || updatingId) {
      return;
    }

    const previousTccs = tccs;
    const movement = moveTccToStatus(tccs, active.id, over.id);

    if (!movement.changed) {
      return;
    }

    setError('');
    setTccs(movement.items);
    setUpdatingId(movement.tcc.id);

    try {
      const updatedTcc = await alterarStatusTcc(movement.tcc, String(over.id));
      setTccs((current) =>
        current.map((tcc) => (String(tcc.id) === String(updatedTcc.id) ? updatedTcc : tcc)),
      );
    } catch (err) {
      setTccs(previousTccs);
      setError(err.friendlyMessage || 'Não foi possível alterar o status. O TCC voltou para a coluna anterior.');
    } finally {
      setUpdatingId(null);
    }
  }

  if (loading || refs.loading) {
    return <Loading message="Carregando kanban..." />;
  }

  return (
    <>
      <PageTitle title="Kanban de TCCs" subtitle="Visualize rapidamente o andamento dos trabalhos por status." />
      <ErrorAlert message={error || refs.error} />

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={({ active }) => setActiveId(active.id)}
        onDragCancel={() => setActiveId(null)}
        onDragEnd={handleDragEnd}
      >
        <section className={`kanban-board${updatingId ? ' is-updating' : ''}`}>
          {STATUS_OPTIONS.map((status) => (
            <KanbanColumn
              key={status.value}
              status={status}
              tccs={grouped[status.value] || []}
              disabled={Boolean(updatingId)}
            />
          ))}
        </section>

        <DragOverlay>
          {activeTcc ? (
            <div className="kanban-drag-overlay">
              <TccCard tcc={activeTcc} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </>
  );
}

export default Kanban;
