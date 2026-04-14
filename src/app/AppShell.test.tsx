import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import AppShell from './AppShell';

describe('AppShell', () => {
  it('keeps the header and footer visible around route content', () => {
    render(
      <MemoryRouter initialEntries={['/recruit']}>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/recruit" element={<section>recruit page</section>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole('banner')).toHaveClass('site-header');
    expect(screen.getByRole('contentinfo')).toHaveClass('site-footer');
    expect(screen.getByText('recruit page')).toBeInTheDocument();
  });
});
