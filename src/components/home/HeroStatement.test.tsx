import { render, screen, within } from '@testing-library/react';
import HeroStatement from './HeroStatement';

describe('HeroStatement', () => {
  it('renders only outline and fill layers for the wordmark reveal', () => {
    render(<HeroStatement title="PLAF" />);

    const heading = screen.getByRole('heading', { name: 'PLAF' });

    expect(within(heading).getAllByText('PL')).toHaveLength(2);
    expect(within(heading).getAllByText('AF')).toHaveLength(2);
    expect(within(heading).getByTestId('hero-planet-wrap')).toBeInTheDocument();
  });
});
