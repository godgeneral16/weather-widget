import React from 'react';
import styles from './styles.module.scss';
import { Icon, IconName, Badge } from "../../../../components/ui"
import { formatTemperature, formatUVIndex } from '../../utils/weatherUtils';

/**
 * CurrentWeather component props
 * @property {number} temperature - The temperature
 * @property {string} description - The description
 * @property {IconName} icon - The icon
 * @property {number} uvIndex - The UV index
 */
interface CurrentWeatherProps {
  temperature: number;
  description: string;
  icon: IconName;
  uvIndex: number;
}

/**
 * CurrentWeather component
 * @param {CurrentWeatherProps} props - The props for the CurrentWeather component
 * @returns {React.ReactElement}
 * @example
 * <CurrentWeather temperature={20} description="Sunny" icon="sun" uvIndex={5} />
 */
export const CurrentWeather: React.FC<CurrentWeatherProps> = ({ temperature, description, icon, uvIndex }) => {
  
  return (
    <div className={styles.currentWeather}>
      <Icon name={icon} aria-label={description} color="primary" size="lg" className={styles.currentWeather__icon} />
      <div className={styles.currentWeather__details}>
        <div className={styles.currentWeather__temperature}>{formatTemperature(temperature)}</div>
        <div className={styles.currentWeather__description}>{description}</div>
      </div>
      <Badge variant="uv" size="sm" className={styles.currentWeather__uv}>UV Index: {formatUVIndex(uvIndex)}</Badge>
    </div>
  )
}