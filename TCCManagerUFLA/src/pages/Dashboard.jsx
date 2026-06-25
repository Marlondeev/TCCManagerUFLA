import { useEffect, useMemo, useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import DashboardCard from '../components/DashboardCard';
import EmptyState from '../components/EmptyState';
import ErrorAlert from '../components/ErrorAlert';
import Loading from '../components/Loading';
import PageTitle from '../components/PageTitle';
import { buscarEstatisticas } from '../services/tccService';

const statusColors = {
  'Em Elaboração': '#17639f',
  Enviado: '#f0b429',
  Aprovado: '#0f7a3b',
  Reprovado: '#c0392b',
};

function toChartData(data = {}) {
  return Object.entries(data).map(([name, value]) => ({ name, value }));
}

function Dashboard() {
  const [estatisticas, setEstatisticas] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        setLoading(true);
        setError('');
        setEstatisticas(await buscarEstatisticas());
      } catch (err) {
        setError(err.friendlyMessage || 'Não foi possível carregar as estatísticas.');
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, []);

  const statusData = useMemo(() => toChartData(estatisticas?.por_status), [estatisticas]);
  const orientadorData = useMemo(() => toChartData(estatisticas?.por_orientador).slice(0, 8), [estatisticas]);

  if (loading) {
    return <Loading message="Carregando dashboard..." />;
  }

  return (
    <>
      <PageTitle
        title="Dashboard"
        subtitle="Visão geral dos Trabalhos de Conclusão de Curso acompanhados pela plataforma."
      />
      <ErrorAlert message={error} />

      {!estatisticas ? (
        <EmptyState title="Sem estatísticas" message="Verifique se o backend está em execução e possui dados cadastrados." />
      ) : (
        <>
          <Row className="g-3 mb-4">
            <Col md={6} xl={3}>
              <DashboardCard title="Total de TCCs" value={estatisticas.total_geral || 0} icon="bi-collection" />
            </Col>
            <Col md={6} xl={3}>
              <DashboardCard
                title="Em elaboração"
                value={estatisticas.por_status?.['Em Elaboração'] || 0}
                icon="bi-pencil-square"
                tone="blue"
              />
            </Col>
            <Col md={6} xl={3}>
              <DashboardCard title="Enviados" value={estatisticas.por_status?.Enviado || 0} icon="bi-send" tone="yellow" />
            </Col>
            <Col md={6} xl={3}>
              <DashboardCard title="Aprovados" value={estatisticas.por_status?.Aprovado || 0} icon="bi-check2-circle" />
            </Col>
            <Col md={6} xl={3}>
              <DashboardCard title="Reprovados" value={estatisticas.por_status?.Reprovado || 0} icon="bi-x-circle" tone="red" />
            </Col>
          </Row>

          <Row className="g-4">
            <Col lg={5}>
              <section className="chart-panel">
                <h3>TCCs por status</h3>
                {statusData.length ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={95} label>
                        {statusData.map((item) => (
                          <Cell key={item.name} fill={statusColors[item.name] || '#6c757d'} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <EmptyState title="Sem dados por status" />
                )}
              </section>
            </Col>

            <Col lg={7}>
              <section className="chart-panel">
                <h3>TCCs por orientador</h3>
                {orientadorData.length ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={orientadorData} margin={{ top: 10, right: 16, left: 0, bottom: 48 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" angle={-28} textAnchor="end" interval={0} height={80} />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Bar dataKey="value" name="TCCs" fill="#0f7a3b" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <EmptyState title="Sem dados por orientador" />
                )}
              </section>
            </Col>
          </Row>
        </>
      )}
    </>
  );
}

export default Dashboard;
