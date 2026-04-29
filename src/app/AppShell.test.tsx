import { act } from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import AppShell from './AppShell';

function setScrollY(value: number) {
  Object.defineProperty(window, 'scrollY', {
    value,
    writable: true,
    configurable: true,
  });
}

describe('AppShell', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  beforeEach(() => {
    setScrollY(0);
  });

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

  it('reveals the header after the home hero intro timing', () => {
    vi.useFakeTimers();

    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<section>home page</section>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    const header = screen.getByRole('banner');

    expect(header).toHaveClass('site-header--hidden');

    act(() => {
      vi.advanceTimersByTime(2800);
    });

    expect(header).not.toHaveClass('site-header--hidden');
  });

  it('restarts the home intro when the logo is clicked on home', async () => {
    vi.useFakeTimers();

    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<section>home page</section>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    const header = screen.getByRole('banner');

    act(() => {
      vi.advanceTimersByTime(2800);
    });

    expect(header).not.toHaveClass('site-header--hidden');

    fireEvent.click(screen.getByRole('link', { name: /plaf home/i }));

    expect(header).toHaveClass('site-header--hidden');

    act(() => {
      vi.advanceTimersByTime(2800);
    });

    expect(header).not.toHaveClass('site-header--hidden');
  });

  it('hides the header while scrolling down and reveals it when scrolling up', () => {
    render(
      <MemoryRouter initialEntries={['/recruit']}>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/recruit" element={<section>recruit page</section>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    const header = screen.getByRole('banner');

    expect(header).not.toHaveClass('site-header--hidden');

    setScrollY(220);
    fireEvent.scroll(window);

    expect(header).toHaveClass('site-header--hidden');

    setScrollY(120);
    fireEvent.scroll(window);

    expect(header).not.toHaveClass('site-header--hidden');
  });
});
