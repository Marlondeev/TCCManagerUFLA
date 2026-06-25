import { useEffect, useMemo, useState } from 'react';
import { Button, Col, Row } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import ErrorAlert from '../components/ErrorAlert';
import Loading from '../components/Loading';
import PageTitle from '../components/PageTitle';
import StatusBadge from '../components/StatusBadge';
import useReferenceData from '../hooks/useReferenceData';
import { buscarTcc } from '../services/tccService';
import { getFileUrl } from '../utils/files';
import { hydrateTcc } from '../utils/relations';

function InfoItem({ label, value }) {
  return (
    <div className="info-item">
      <span>{label}</span>
      <strong>{value || '-'}</strong>
    </div>
  );
}

function TccDetails() {
  const { id } = useParams();
  const refs = useReferenceData();
  const [tcc, setTcc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        setLoading(true);
        setError('');
        setTcc(await buscarTcc(id));
      } catch (err) {
        setError(err.friendlyMessage || 'Não foi possível carregar o TCC.');
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, [id]);

  const hydrated = useMemo(() => (tcc ? hydrateTcc(tcc, refs) : null), [tcc, refs]);

  if (loading || refs.loading) {
    return <Loading message="Carregando detalhes..." />;
  }

  return (
    <>
      <PageTitle
        title="Detalhes do TCC"
        subtitle="Informações completas do trabalho selecionado."
        action={
          hydrated && (
            <Button as={Link} to={`/tccs/${hydrated.id}/editar`} variant="primary" className="w-100">
              <i className="bi bi-pencil me-2" />
              Editar
            </Button>
          )
        }
      />
      <ErrorAlert message={error || refs.error} />

      {hydrated && (
        <section className="details-panel">
          <div className="details-heading">
            <div>
              <h3>{hydrated.titulo}</h3>
              <p>{hydrated.palavras_chave}</p>
            </div>
            <StatusBadge status={hydrated.status} />
          </div>

          <p className="details-summary">{hydrated.resumo}</p>

          <Row className="g-3">
            <Col md={6} xl={3}>
              <InfoItem label="Aluno" value={hydrated.aluno_nome} />
            </Col>
            <Col md={6} xl={3}>
              <InfoItem label="Curso" value={hydrated.curso_nome} />
            </Col>
            <Col md={6} xl={3}>
              <InfoItem label="Orientador" value={hydrated.orientador_nome} />
            </Col>
            <Col md={6} xl={3}>
              <InfoItem label="Coorientador" value={hydrated.coorientador_nome} />
            </Col>
            <Col md={6} xl={3}>
              <InfoItem label="Tipo" value={hydrated.tipo_display} />
            </Col>
            <Col md={6} xl={3}>
              <InfoItem label="Idioma" value={hydrated.idioma_display} />
            </Col>
            <Col md={6} xl={3}>
              <InfoItem label="Semestre" value={hydrated.semestre_letivo_defesa} />
            </Col>
            <Col md={6} xl={3}>
              <InfoItem label="Presidente" value={refs.professoresById[hydrated.presidente]?.nome} />
            </Col>
            <Col md={6} xl={3}>
              <InfoItem label="Primeiro membro" value={refs.professoresById[hydrated.primeiro_membro]?.nome} />
            </Col>
            <Col md={6} xl={3}>
              <InfoItem label="Segundo membro" value={refs.professoresById[hydrated.segundo_membro]?.nome} />
            </Col>
          </Row>

          <div className="details-actions">
            <Button as={Link} to="/tccs" variant="outline-secondary">
              Voltar
            </Button>
            {hydrated.arquivo && (
              <Button as="a" href={getFileUrl(hydrated.arquivo)} target="_blank" rel="noreferrer" variant="outline-success">
                <i className="bi bi-file-earmark-pdf me-2" />
                Abrir PDF
              </Button>
            )}
          </div>
        </section>
      )}
    </>
  );
}

export default TccDetails;
