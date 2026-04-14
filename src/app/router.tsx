import { createBrowserRouter } from 'react-router-dom';
import AppShell from './AppShell';

function Placeholder({ label }: { label: string }) {
  return <div>{label}</div>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <Placeholder label="home screen" /> },
      { path: 'projects', element: <Placeholder label="projects screen" /> },
      { path: 'recruit', element: <Placeholder label="recruit screen" /> },
    ],
  },
]);
