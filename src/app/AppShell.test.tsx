import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import AppShell from './AppShell';

describe('AppShell', () => {
  it('renders fixed navigation and footer around route content', () => {
    render(
      <MemoryRouter initialEntries={['/projects']}>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/projects" element={<div>projects screen</div>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: /home/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /project/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /recruit/i })).toBeInTheDocument();
    expect(screen.getByText('projects screen')).toBeInTheDocument();
    expect(screen.getByText(/plaf/i)).toBeInTheDocument();
  });
});
