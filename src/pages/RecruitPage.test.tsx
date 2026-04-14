import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import RecruitPage from './RecruitPage';

describe('RecruitPage', () => {
  it('shows recruit status, audience, process, and a Kakao contact link', () => {
    render(
      <MemoryRouter>
        <RecruitPage />
      </MemoryRouter>,
    );

    expect(screen.getByText('2026년 8월 모집')).toBeInTheDocument();
    expect(
      screen.getByText(/ai agent를 공부해보고 싶은 전공자/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/1차 구글폼 서류면접/i)).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /카카오톡 오픈채팅/i }),
    ).toBeInTheDocument();
  });
});
