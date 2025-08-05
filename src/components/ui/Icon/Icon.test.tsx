import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Icon } from './Icon';
import styles from './styles.module.scss';

describe('Icon', () => {
  it('renders with default props', () => {
    render(<Icon name="sun" />);
    const icon = screen.getByTestId('icon');
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveClass(styles.icon);
  });

  it('renders with custom size', () => {
    render(<Icon name="sun" size="lg" />);
    const icon = screen.getByTestId('icon');
    expect(icon).toHaveClass(styles['icon--lg']);
  });

  it('renders with custom color', () => {
    render(<Icon name="sun" color="primary" />);
    const icon = screen.getByTestId('icon');
    expect(icon).toHaveClass(styles['icon--primary']);
  });

  it('renders with custom className', () => {
    render(<Icon name="sun" className="custom-class" />);
    const icon = screen.getByTestId('icon');
    expect(icon).toHaveClass('custom-class');
  });

  it('renders with aria-label', () => {
    render(<Icon name="sun" aria-label="Sun icon" />);
    const icon = screen.getByLabelText('Sun icon');
    expect(icon).toBeInTheDocument();
  });
});
