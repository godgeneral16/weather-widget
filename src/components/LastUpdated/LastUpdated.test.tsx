import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LastUpdated } from './LastUpdated';

describe('LastUpdated', () => {
  const mockDate = 1714732800;

  it('renders with timestamp', () => {
    render(<LastUpdated lastUpdated={mockDate} />);
    expect(screen.getByText(/Last updated/i)).toBeInTheDocument();
    expect(screen.getByText(/12:40/)).toBeInTheDocument();
  });

  it('handles invalid timestamp gracefully', () => {
    const invalidDate = 0;
    render(<LastUpdated lastUpdated={invalidDate} />);
    expect(screen.getByText(/Last updated/i)).toBeInTheDocument();
  });
});
