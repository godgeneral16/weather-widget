import React from 'react';
import { Icon, IconName } from '../../../../../components/ui';
import styles from './styles.module.scss';
import { formatTemperature } from '../../../utils/weatherUtils';

/**
 * ForecastItem component props
 * @property {string} day - The day of the week
 * @property {number} minTemp - The minimum temperature
 * @property {number} maxTemp - The maximum temperature
 * @property {IconName} icon - The icon name
 */
interface ForecastItemProps {
  day: string;
  minTemp: number;
  maxTemp: number;
  icon: IconName;
}

/**
 * ForecastItem component
 * @param {ForecastItemProps} props - The props for the ForecastItem component
 * @returns {React.ReactElement}
 * @example
 * <ForecastItem day="Monday" minTemp={10} maxTemp={20} icon="sun" />
 */
export const ForecastItem: React.FC<ForecastItemProps> = ({ day, minTemp, maxTemp, icon }) => {
  return (
    <div className={styles.forecastItem} data-testid="forecast-item">
      <Icon name={icon} size="sm" />
      <span className={styles.forecastItem__day}>{day}</span>
      <div className={styles.forecastItem__tempContainer}>
        <span className={styles.forecastItem__minTemp}>{formatTemperature(minTemp)}</span>
        <span className={styles.forecastItem__maxTemp}>{formatTemperature(maxTemp)}</span>
      </div>
    </div>
  )
}