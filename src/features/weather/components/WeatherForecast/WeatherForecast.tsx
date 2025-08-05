import React, { useState } from 'react';
import styles from './styles.module.scss';
import { DailyWeather } from '../../types';
import { Button, Icon, IconName } from '../../../../components/ui';
import { ForecastItem } from './ForecastItem/ForecastItem';
import { formatDay, getWeatherIcon } from '../../utils/weatherUtils';

/**
 * WeatherForecast component props
 * @property {DailyWeather[]} forecastData - The forecast data
 * @property {number} daysToShow - The number of days to show
 * @property {boolean} isCollapsible - Whether the forecast is collapsible
 * @property {boolean} defaultCollapsed - Whether the forecast is collapsed by default
 */
interface WeatherForecastProps {
  forecastData: DailyWeather[];
  daysToShow: number;
  isCollapsible?: boolean;
  defaultCollapsed?: boolean;
}

/**
 * WeatherForecast component
 * @param {WeatherForecastProps} props - The props for the WeatherForecast component
 * @returns {React.ReactElement}
 * @example
 * <WeatherForecast forecastData={forecastData} daysToShow={3} isCollapsible={true} defaultCollapsed={true} />
 */
export const WeatherForecast: React.FC<WeatherForecastProps> = ({ forecastData, daysToShow = 3, isCollapsible = true, defaultCollapsed = true }) => {
  const [isExpanded, setIsExpanded] = useState(!defaultCollapsed);

  // Handle the toggle of the forecast
  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  }

  // Get the forecast days to display from the forecast data
  const forecastDays = forecastData.slice(0, daysToShow);

  // Return null if there are no forecast days to display
  if (forecastDays.length === 0) return null;

  return (
    <>
      {
        isCollapsible && (
          <Button variant="ghost" onClick={handleToggle} aria-label={`${isExpanded ? "Hide" : "Show"} ${daysToShow} day forecast`} aria-controls="weather-forecast" aria-expanded={isExpanded}>
            {isExpanded ? "Hide" : "Show"} {daysToShow} day forecast
            <Icon name={isExpanded ? "chevronUp" : "chevronDown"} size="sm" />
          </Button>
        )
      }
      <div className={`${styles.forecastContainer} ${isExpanded ? styles.expanded : ''}`} role="region" aria-label="Weather forecast" aria-expanded={isExpanded} id="weather-forecast">
        {forecastDays.map((day) => (
          <ForecastItem key={day.dt} day={formatDay(day.dt)} minTemp={day.temp.min} maxTemp={day.temp.max} icon={getWeatherIcon(day.weather[0].icon)} />
        ))}
      </div>
    </>
  )
}