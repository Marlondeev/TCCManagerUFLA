import { useEffect, useMemo, useState } from 'react';
import { Button, Col, Form, Row } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ErrorAlert from '../components/ErrorAlert';
import Loading from '../components/Loading';
import PageTitle from '../components/PageTitle';
import useReferenceData from '../hooks/useReferenceData';
import { atualizarTcc, buscarTcc, criarTcc } from '../services/tccService';
import { buildTccFormData } from '../utils/formData';
import { IDIOMA_OPTIONS, SEMESTRE_OPTIONS, TIPO_OPTIONS } from '../utils/tccChoices';
import { STATUS_OPTIONS } from '../utils/status';

const initialValues = {
  titulo: '',
  resumo: '',
  palavras_chave: '',
  tipo: 'MONOGRAFIA',
  idioma: 'PT',
  aluno: '',
  orientador: '',
  coorientador: '',
  presidente: '',
  primeiro_membro: '',
  segundo_membro: '',
  semestre_letivo_defesa: '2026/1',
  status: '0',
};

function TccForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const refs = useReferenceData();
  const [values, setValues] = useState(initialValues);
  const [file, setFile] = useState(null);
  const [currentFile, setCurrentFile] = useState('');
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function carregarTcc() {
      if (!isEdit) {
        return;
      }

      try {
        setLoading(true);
        setError('');
        const tcc = await buscarTcc(id);
        setValues({
          titulo: tcc.titulo || '',
          resumo: tcc.resumo || '',
          palavras_chave: tcc.palavras_chave || '',
          tipo: tcc.tipo || 'MONOGRAFIA',
          idioma: tcc.idioma || 'PT',
          aluno: tcc.aluno || '',
          orientador: tcc.orientador || '',
          coorientador: tcc.coorientador || '',
          presidente: tcc.presidente || '',
          primeiro_membro: tcc.primeiro_membro || '',
          segundo_membro: tcc.segundo_membro || '',
          semestre_letivo_defesa: tcc.semestre_letivo_defesa || '2026/1',
          status: tcc.status || '0',
        });
        setCurrentFile(tcc.arquivo || '');
      } catch (err) {
        setError(err.friendlyMessage || 'Não foi possível carregar o TCC.');
      } finally {
        setLoading(false);
      }
    }

    carregarTcc();
  }, [id, isEdit]);

  const alunoCurso = useMemo(() => refs.cursosById[refs.alunosById[values.aluno]?.curso]?.nome || '', [refs, values.aluno]);

  function updateValue(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setSaving(true);
      setError('');
      const formData = buildTccFormData(values, file);

      if (isEdit) {
        await atualizarTcc(id, formData);
      } else {
        await criarTcc(formData);
      }

      navigate('/tccs');
    } catch (err) {
      setError(err.friendlyMessage || 'Não foi possível salvar o TCC. Confira os campos obrigatórios.');
    } finally {
      setSaving(false);
    }
  }

  if (loading || refs.loading) {
    return <Loading message={isEdit ? 'Carregando TCC...' : 'Carregando formulário...'} />;
  }

  const professorOptions = refs.professores.map((professor) => (
    <option key={professor.id} value={professor.id}>
      {professor.nome}
    </option>
  ));

  return (
    <>
      <PageTitle
        title={isEdit ? 'Editar TCC' : 'Novo TCC'}
        subtitle="Preencha os dados acadêmicos, autores, orientação, banca e arquivo PDF."
      />
      <ErrorAlert message={error || refs.error} />

      <Form className="form-panel" onSubmit={handleSubmit}>
        <Row className="g-3">
          <Col lg={8}>
            <Form.Label>Título</Form.Label>
            <Form.Control required value={values.titulo} onChange={(event) => updateValue('titulo', event.target.value)} />
          </Col>
          <Col md={6} lg={2}>
            <Form.Label>Tipo</Form.Label>
            <Form.Select required value={values.tipo} onChange={(event) => updateValue('tipo', event.target.value)}>
              {TIPO_OPTIONS.map((tipo) => (
                <option key={tipo.value} value={tipo.value}>
                  {tipo.label}
                </option>
              ))}
            </Form.Select>
          </Col>
          <Col md={6} lg={2}>
            <Form.Label>Idioma</Form.Label>
            <Form.Select required value={values.idioma} onChange={(event) => updateValue('idioma', event.target.value)}>
              {IDIOMA_OPTIONS.map((idioma) => (
                <option key={idioma.value} value={idioma.value}>
                  {idioma.label}
                </option>
              ))}
            </Form.Select>
          </Col>

          <Col xs={12}>
            <Form.Label>Resumo</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              required
              value={values.resumo}
              onChange={(event) => updateValue('resumo', event.target.value)}
            />
          </Col>

          <Col md={8}>
            <Form.Label>Palavras-chave</Form.Label>
            <Form.Control
              required
              value={values.palavras_chave}
              onChange={(event) => updateValue('palavras_chave', event.target.value)}
            />
          </Col>
          <Col md={4}>
            <Form.Label>Status</Form.Label>
            <Form.Select required value={values.status} onChange={(event) => updateValue('status', event.target.value)}>
              {STATUS_OPTIONS.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </Form.Select>
          </Col>

          <Col md={6}>
            <Form.Label>Aluno</Form.Label>
            <Form.Select required value={values.aluno} onChange={(event) => updateValue('aluno', event.target.value)}>
              <option value="">Selecione</option>
              {refs.alunos.map((aluno) => (
                <option key={aluno.id} value={aluno.id}>
                  {aluno.nome}
                </option>
              ))}
            </Form.Select>
            {alunoCurso && <Form.Text>Curso: {alunoCurso}</Form.Text>}
          </Col>
          <Col md={6}>
            <Form.Label>Orientador</Form.Label>
            <Form.Select required value={values.orientador} onChange={(event) => updateValue('orientador', event.target.value)}>
              <option value="">Selecione</option>
              {professorOptions}
            </Form.Select>
          </Col>

          <Col md={6}>
            <Form.Label>Coorientador</Form.Label>
            <Form.Select value={values.coorientador} onChange={(event) => updateValue('coorientador', event.target.value)}>
              <option value="">Sem coorientador</option>
              {professorOptions}
            </Form.Select>
          </Col>
          <Col md={6}>
            <Form.Label>Semestre de defesa</Form.Label>
            <Form.Select
              value={values.semestre_letivo_defesa}
              onChange={(event) => updateValue('semestre_letivo_defesa', event.target.value)}
            >
              {SEMESTRE_OPTIONS.map((semestre) => (
                <option key={semestre} value={semestre}>
                  {semestre}
                </option>
              ))}
            </Form.Select>
          </Col>

          <Col md={4}>
            <Form.Label>Presidente da banca</Form.Label>
            <Form.Select required value={values.presidente} onChange={(event) => updateValue('presidente', event.target.value)}>
              <option value="">Selecione</option>
              {professorOptions}
            </Form.Select>
          </Col>
          <Col md={4}>
            <Form.Label>Primeiro membro</Form.Label>
            <Form.Select
              required
              value={values.primeiro_membro}
              onChange={(event) => updateValue('primeiro_membro', event.target.value)}
            >
              <option value="">Selecione</option>
              {professorOptions}
            </Form.Select>
          </Col>
          <Col md={4}>
            <Form.Label>Segundo membro</Form.Label>
            <Form.Select
              required
              value={values.segundo_membro}
              onChange={(event) => updateValue('segundo_membro', event.target.value)}
            >
              <option value="">Selecione</option>
              {professorOptions}
            </Form.Select>
          </Col>

          <Col xs={12}>
            <Form.Label>Arquivo PDF</Form.Label>
            <Form.Control type="file" accept="application/pdf" onChange={(event) => setFile(event.target.files[0] || null)} />
            {currentFile && <Form.Text>Arquivo atual mantido caso nenhum novo PDF seja selecionado.</Form.Text>}
          </Col>
        </Row>

        <div className="form-actions">
          <Button as={Link} to="/tccs" variant="outline-secondary">
            Cancelar
          </Button>
          <Button type="submit" disabled={saving}>
            <i className="bi bi-save me-2" />
            {saving ? 'Salvando...' : 'Salvar TCC'}
          </Button>
        </div>
      </Form>
    </>
  );
}

export default TccForm;
