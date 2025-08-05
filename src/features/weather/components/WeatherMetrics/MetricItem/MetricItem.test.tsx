import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MetricItem } from './MetricItem';
import { IconName } from '../../../../../components/ui';
import styles from './styles.module.scss';

describe('MetricItem', () => {
  const defaultProps = {
    label: "Humidity",
    icon: "droplets" as IconName,
    value: "65%",
    variant: "humidity" as const
  };

  it('renders with all required props', () => {
    render(<MetricItem {...defaultProps} />);
    
    expect(screen.getByText('Humidity')).toBeInTheDocument();
    expect(screen.getByText('65%')).toBeInTheDocument();
  });

  it('applies correct variant class', () => {
    render(<MetricItem {...defaultProps} />);
    const container = screen.getByTestId('metric-item');
    expect(container).toHaveClass(styles['metricItem--humidity']);
  });

  it('renders with wind variant and value', () => {
    render(
      <MetricItem
        {...defaultProps}
        label="Wind"
        value="5 km/h"
        variant="wind"
      />
    );
    
    expect(screen.getByText('Wind')).toBeInTheDocument();
    expect(screen.getByText('5 km/h')).toBeInTheDocument();
    expect(screen.getByTestId('metric-item')).toHaveClass(styles['metricItem--wind']);
  });

  it('renders with sunrise variant and time value', () => {
    render(
      <MetricItem
        {...defaultProps}
        label="Sunrise" 
        value="11:20"
        variant="sunrise"
      />
    );

    expect(screen.getByText('Sunrise')).toBeInTheDocument();
    expect(screen.getByText('11:20')).toBeInTheDocument();
    expect(screen.getByTestId('metric-item')).toHaveClass(styles['metricItem--sunrise']);
  });

  it('renders with different icons', () => {
    render(
      <MetricItem
        {...defaultProps}
        icon="sun"
      />
    );
    
    // Since Icon is a separate component, we just verify the container renders
    expect(screen.getByTestId('metric-item')).toBeInTheDocument();
  });
});

