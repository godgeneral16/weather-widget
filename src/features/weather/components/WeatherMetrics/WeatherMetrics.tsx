import React from 'react';
import { MetricItem } from './MetricItem/MetricItem';
import { CurrentWeather } from '../../types';
import styles from './styles.module.scss';
import { IconName } from '../../../../components/ui/Icon/Icon';
import { formatWindSpeed, formatHumidity } from '../../utils/weatherUtils';
import { formatTime } from '../../../../utils/utils';

/**
 * WeatherMetrics component props
 * @property {CurrentWeather} weatherData - The weather data
 */
interface WeatherMetricsProps {
  weatherData: CurrentWeather;
}

/**
 * WeatherMetrics component
 * @param {WeatherMetricsProps} props - The props for the WeatherMetrics component
 * @returns {React.ReactElement}
 * @example
 * <WeatherMetrics weatherData={weatherData} />
 */
export const WeatherMetrics: React.FC<WeatherMetricsProps> = ({ weatherData }) => {

  // Define the metrics to display
  const metrics = [
    {
      label: "Humidity",
      icon: "droplets" as IconName,
      value: formatHumidity(weatherData.humidity),
      variant: "humidity" as const,
    },
    {
      label: "Wind",
      icon: "wind" as IconName,
      value: formatWindSpeed(weatherData.wind_speed),
      variant: "wind" as const,
    },
    {
      label: "Sunrise",
      icon: "sun" as IconName,
      value: formatTime(weatherData.sunrise),
      variant: "sunrise" as const,
    }
  ]
  return (
    <div className={styles.weatherMetrics}>
      {metrics.map((metric) => (
        <MetricItem key={metric.label} {...metric} />
      ))}
    </div>
  )
}