import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ProjectsPage from './ProjectsPage';

describe('ProjectsPage', () => {
  beforeEach(() => {
    vi.mocked(window.scrollTo).mockClear();
  });

  it('shows three cohorts and paginates 12 projects per page', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 2, name: 'PLAF 프로젝트 리스트' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByText('기수별 프로젝트를 이미지 중심 아카이브로 정리합니다.'),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/총 18개 프로젝트/)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: '1기' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '2기' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '3기' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /orbit notes/i })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /pulseboard/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /페이지 2/i }));

    expect(screen.getByRole('heading', { name: /pulseboard/i })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /orbit notes/i })).not.toBeInTheDocument();
  });

  it('renders pagination after the project grid', () => {
    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>,
    );

    const firstProjectButton = screen.getByRole('button', { name: /orbit notes/i });
    const pagination = screen.getByRole('navigation', {
      name: /project pagination/i,
    });

    expect(
      firstProjectButton.compareDocumentPosition(pagination) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('resets to the first page when switching cohorts', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: /페이지 2/i }));
    expect(screen.getByRole('heading', { name: /pulseboard/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '2기' }));

    expect(screen.getByRole('heading', { name: /nebula desk/i })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /canvas log/i })).not.toBeInTheDocument();
  });

  it('scrolls to the top when changing pages', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: /페이지 2/i }));

    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: 'smooth',
    });
  });

  it('opens a detail modal from a paginated project list', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <ProjectsPage />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: /페이지 2/i }));
    expect(screen.getByRole('heading', { name: /paper pilot/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /paper pilot/i }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/plaf 1기의 가상 프로젝트 paper pilot/i)).toBeInTheDocument();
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
