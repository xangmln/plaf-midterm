import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HomePage from './HomePage';

describe('HomePage', () => {
  it('renders the roadmap and the sponsor link', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /^plaf$/i })).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: /ai agent builders in orbit/i }),
    ).not.toBeInTheDocument();
    expect(screen.getByText('기본 개념 학습')).toBeInTheDocument();
    expect(screen.getByText('나만의 프로젝트 완성')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /plaid labs/i })).toHaveAttribute(
      'href',
      'https://plaidlabs.ai/',
    );
  });
});
