import { createBrowserRouter } from 'react-router-dom';
import AppShell from './AppShell';
import HomePage from '../pages/HomePage';
import ProjectsPage from '../pages/ProjectsPage';
import RecruitPage from '../pages/RecruitPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'recruit', element: <RecruitPage /> },
    ],
  },
]);
