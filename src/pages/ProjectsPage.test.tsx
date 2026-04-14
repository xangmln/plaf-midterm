import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProjectsPage from './ProjectsPage';

describe('ProjectsPage', () => {
  it('filters by cohort and opens a detail modal', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>,
    );

    expect(screen.getByText('1기')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '1기' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /orbit notes/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /orbit notes/i }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/plaf 1기 팀 프로젝트/i)).toBeInTheDocument();
  });

  it('closes the archive modal with Escape', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: /orbit notes/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
