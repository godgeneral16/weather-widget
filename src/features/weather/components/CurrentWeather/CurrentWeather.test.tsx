import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { CurrentWeather } from './CurrentWeather';
import { render, screen } from '@testing-library/react';
import { IconName } from '../../../../components/ui';

describe('CurrentWeather', () => {
  const defaultProps = {
    temperature: 20,
    description: 'Sunny',
    icon: 'sun' as IconName,
    uvIndex: 5
  };

  it('renders temperature correctly', () => {
    const { getByText } = render(<CurrentWeather {...defaultProps} />);
    expect(getByText('20°C')).toBeInTheDocument();
  });

  it('renders weather description', () => {
    render(<CurrentWeather {...defaultProps} />);
    expect(screen.getByText('Sunny')).toBeInTheDocument();
  }); 

  it('renders weather icon with correct aria-label', () => {
    render(<CurrentWeather {...defaultProps} />);
    expect(screen.getByLabelText('Sunny')).toBeInTheDocument();
  });

  it('renders UV index badge', () => {
    render(<CurrentWeather {...defaultProps} />);
    expect(screen.getByText('UV Index: 5')).toBeInTheDocument();
  });

  it('handles different temperature values', () => {
    render(<CurrentWeather {...defaultProps} temperature={-5} />);
    expect(screen.getByText('-5°C')).toBeInTheDocument();
  });

  it('handles different UV index values', () => {
    render(<CurrentWeather {...defaultProps} uvIndex={10} />);
    expect(screen.getByText('UV Index: 10')).toBeInTheDocument();
  });
});
