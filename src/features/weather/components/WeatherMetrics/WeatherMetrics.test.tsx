import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WeatherMetrics } from './WeatherMetrics';
import { CurrentWeather } from '../../types';

describe('WeatherMetrics', () => {
  const mockWeatherData: CurrentWeather = {
    dt: 1645369200,
    sunrise: 1645352400,
    sunset: 1645391600,
    temp: 20,
    feels_like: 19,
    pressure: 1015,
    humidity: 65,
    dew_point: 12,
    uvi: 5,
    clouds: 0,
    visibility: 10000,
    wind_speed: 5.2,
    wind_deg: 180,
    weather: [{
      id: 800,
      main: 'Clear',
      description: 'clear sky', 
      icon: '01d'
    }]
  };

  it('renders all weather metrics', () => {
    render(<WeatherMetrics weatherData={mockWeatherData} />);

    expect(screen.getByText('65%')).toBeInTheDocument(); // Humidity
    expect(screen.getByText('5 km/h')).toBeInTheDocument(); // Wind speed
    expect(screen.getByText('11:20')).toBeInTheDocument(); // Sunrise
  });

  it('handles zero values', () => {
    const zeroWeatherData: CurrentWeather = {
      ...mockWeatherData,
      humidity: 0,
      pressure: 0,
      wind_speed: 0,
      wind_deg: 0,
      visibility: 0,
      uvi: 0
    };

    render(
      <WeatherMetrics
        weatherData={zeroWeatherData}
      />
    );

    expect(screen.getByText('0%')).toBeInTheDocument(); // Humidity
    expect(screen.getByText('0 km/h')).toBeInTheDocument(); // Wind speed
    expect(screen.getByText('11:20')).toBeInTheDocument(); // Sunrise
  });

  it('handles extreme values', () => {
    const extremeWeatherData: CurrentWeather = {
      ...mockWeatherData,
      humidity: 100,
      pressure: 1500,
      wind_speed: 50,
      wind_deg: 359,
      visibility: 20000,
      uvi: 11
    };
    render(
      <WeatherMetrics
        weatherData={extremeWeatherData}
      />
    );

    expect(screen.getByText('100%')).toBeInTheDocument(); // Humidity
    expect(screen.getByText('50 km/h')).toBeInTheDocument(); // Wind speed
    expect(screen.getByText('11:20')).toBeInTheDocument(); // Sunrise
  });
});
