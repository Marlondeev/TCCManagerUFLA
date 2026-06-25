import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from '../components/AppLayout.jsx';
import Courses from '../pages/Courses.jsx';
import Dashboard from '../pages/Dashboard.jsx';
import Departments from '../pages/Departments.jsx';
import Kanban from '../pages/Kanban.jsx';
import Professors from '../pages/Professors.jsx';
import Students from '../pages/Students.jsx';
import TccDetails from '../pages/TccDetails.jsx';
import TccForm from '../pages/TccForm.jsx';
import TccList from '../pages/TccList.jsx';

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tccs" element={<TccList />} />
        <Route path="/tccs/novo" element={<TccForm />} />
        <Route path="/tccs/:id" element={<TccDetails />} />
        <Route path="/tccs/:id/editar" element={<TccForm />} />
        <Route path="/kanban" element={<Kanban />} />
        <Route path="/alunos" element={<Students />} />
        <Route path="/professores" element={<Professors />} />
        <Route path="/cursos" element={<Courses />} />
        <Route path="/departamentos" element={<Departments />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
