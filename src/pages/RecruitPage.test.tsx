import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import RecruitPage from './RecruitPage';

describe('RecruitPage', () => {
  it('shows recruit status, audience, schedule, and an inquiry contact link', () => {
    render(
      <MemoryRouter>
        <RecruitPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: '2026년 8월 모집' }),
    ).toBeInTheDocument();
    expect(screen.queryByText('모집 안내')).not.toBeInTheDocument();
    expect(
      screen.queryByText('다음 리크루팅 대상과 일정을 안내합니다.'),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(/ai agent를 공부해보고 싶은 전공자/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/혼자서 프로덕트를 배포해보고 싶은 개발자/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/서류 접수/i)).toBeInTheDocument();
    expect(screen.queryByText(/지원 절차/i)).not.toBeInTheDocument();
    const contactLink = screen.getByRole('link', {
      name: /PLAF에 문의하기/i,
    });

    expect(contactLink).toBeInTheDocument();
    expect(contactLink).toHaveAttribute(
      'href',
      'https://open.kakao.com/o/sKubiUji',
    );
  });
});
