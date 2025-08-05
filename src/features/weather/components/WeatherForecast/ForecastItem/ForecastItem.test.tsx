import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ForecastItem } from './ForecastItem';
import { IconName } from '../../../../../components/ui';
import styles from './styles.module.scss';

describe('ForecastItem', () => {
  const defaultProps = {
    day: 'Monday',
    minTemp: 15,
    maxTemp: 25,
    icon: 'sun' as IconName
  };

  it('renders with all required props', () => {
    render(<ForecastItem {...defaultProps} />);
    
    expect(screen.getByTestId('forecast-item')).toBeInTheDocument();
    expect(screen.getByText('Monday')).toBeInTheDocument();
    expect(screen.getByText('15°C')).toBeInTheDocument();
    expect(screen.getByText('25°C')).toBeInTheDocument();
  });

  it('displays temperatures in correct format', () => {
    render(<ForecastItem {...defaultProps} />);
    
    const minTemp = screen.getByText('15°C');
    const maxTemp = screen.getByText('25°C');
    
    expect(minTemp).toHaveClass(styles.forecastItem__minTemp);
    expect(maxTemp).toHaveClass(styles.forecastItem__maxTemp);
  });

  it('renders with negative temperatures', () => {
    render(
      <ForecastItem
        {...defaultProps}
        minTemp={-5}
        maxTemp={-1}
      />
    );
    
    expect(screen.getByText('-5°C')).toBeInTheDocument();
    expect(screen.getByText('-1°C')).toBeInTheDocument();
  });

  it('renders with different day names', () => {
    render(
      <ForecastItem
        {...defaultProps}
        day="Sunday"
      />
    );
    
    expect(screen.getByText('Sunday')).toBeInTheDocument();
  });

  it('renders with different weather icons', () => {
    render(
      <ForecastItem
        {...defaultProps}
        icon="cloud"
      />
    );
    
    // Since Icon is a separate component, we just verify the container renders
    expect(screen.getByTestId('forecast-item')).toBeInTheDocument();
  });
});
