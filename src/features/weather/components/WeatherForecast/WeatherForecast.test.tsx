import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { WeatherForecast } from './WeatherForecast';
import { IconName } from '../../../../components/ui';
import { DailyWeather } from '../../types';

describe('WeatherForecast', () => {
  const mockForecastData: DailyWeather[] = [
    {
      dt: 1645369200, // Example timestamp
      sunrise: 1645352400,
      sunset: 1645391600,
      moonrise: 1645358400,
      moonset: 1645397600,
      moon_phase: 0.25,
      temp: {
        min: 15,
        max: 25,
        day: 20,
        night: 18,
        eve: 22,
        morn: 16
      },
      feels_like: {
        day: 19,
        night: 17,
        eve: 21,
        morn: 15
      },
      weather: [{
        id: 800,
        main: 'Clear',
        description: 'clear sky',
        icon: '01d'
      }],
      humidity: 65,
      pressure: 1015,
      wind_speed: 5.2,
      wind_deg: 180,
      wind_gust: 7.5,
      clouds: 0,
      pop: 0,
      uvi: 5,
      dew_point: 12
    },
    {
      dt: 1645455600,
      sunrise: 1645438800,
      sunset: 1645478000,
      moonrise: 1645444800,
      moonset: 1645484000,
      moon_phase: 0.3,
      temp: {
        min: 16,
        max: 26,
        day: 21,
        night: 19,
        eve: 23,
        morn: 17
      },
      feels_like: {
        day: 20,
        night: 18,
        eve: 22,
        morn: 16
      },
      weather: [{
        id: 801,
        main: 'Clouds',
        description: 'few clouds',
        icon: '02d'
      }],
      humidity: 70,
      pressure: 1012,
      wind_speed: 4.8,
      wind_deg: 190,
      wind_gust: 6.5,
      clouds: 20,
      pop: 0.1,
      uvi: 4,
      dew_point: 13
    },
    {
      dt: 1645542000,
      sunrise: 1645525200,
      sunset: 1645564400,
      moonrise: 1645531200,
      moonset: 1645570400,
      moon_phase: 0.35,
      temp: {
        min: 14,
        max: 24,
        day: 19,
        night: 17,
        eve: 21,
        morn: 15
      },
      feels_like: {
        day: 18,
        night: 16,
        eve: 20,
        morn: 14
      },
      weather: [{
        id: 802,
        main: 'Clouds',
        description: 'scattered clouds',
        icon: '03d'
      }],
      humidity: 75,
      pressure: 1010,
      wind_speed: 6.1,
      wind_deg: 200,
      wind_gust: 8.5,
      clouds: 40,
      pop: 0.2,
      uvi: 3,
      dew_point: 14
    }
  ];

  it('renders forecast items correctly', () => {
    render(<WeatherForecast forecastData={mockForecastData} daysToShow={3} />);
    
    // Check if all forecast items are rendered
    expect(screen.getAllByTestId('forecast-item')).toHaveLength(3);
  });

  it('handles collapsible functionality', () => {
    render(<WeatherForecast forecastData={mockForecastData} daysToShow={3} isCollapsible={true} />);
    
    const toggleButton = screen.getByRole('button');
    expect(screen.getByRole('region')).toHaveAttribute('aria-expanded', 'false');
    
    fireEvent.click(toggleButton);
    expect(screen.getByRole('region')).toHaveAttribute('aria-expanded', 'true');
  });

  it('respects defaultCollapsed prop', () => {
    render(<WeatherForecast forecastData={mockForecastData} daysToShow={3} isCollapsible={true} defaultCollapsed={false} />);
    
    expect(screen.getByRole('region')).toHaveAttribute('aria-expanded', 'true');
  });

  it('limits display to specified number of days', () => {
    render(<WeatherForecast forecastData={mockForecastData} daysToShow={2} />);
    
    expect(screen.getAllByTestId('forecast-item')).toHaveLength(2);
  });

  it('handles empty forecast data', () => {
    const { container } = render(<WeatherForecast forecastData={[]} daysToShow={3} />);
    
    expect(container).toBeEmptyDOMElement();
  });

  it('renders correct temperature ranges', () => {
    render(<WeatherForecast forecastData={mockForecastData} daysToShow={1} />);
    
    expect(screen.getByText('15°C')).toBeInTheDocument();
    expect(screen.getByText('25°C')).toBeInTheDocument();
  });

  it('does not show toggle button when isCollapsible is false', () => {
    render(<WeatherForecast forecastData={mockForecastData} daysToShow={3} isCollapsible={false} />);
    
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
