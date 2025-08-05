import { IconName } from "../../../components/ui";

/**
 * Map of weather codes to icon names
 */
export const WEATHER_ICON_MAP: Record<string, IconName> = {
  // Clear sky
  '01d': 'sun',
  '01n': 'moon',
  
  // Few clouds
  '02d': 'cloudySun',
  '02n': 'cloudyMoon',
  
  // Scattered/broken clouds
  '03d': 'cloud',
  '03n': 'cloud',
  '04d': 'cloud',
  '04n': 'cloud',
  
  // Rain
  '09d': 'rain',
  '09n': 'rain',
  '10d': 'rain',
  '10n': 'rain',
  
  // Thunderstorm
  '11d': 'hail',
  '11n': 'hail',
  
  // Snow
  '13d': 'snow',
  '13n': 'snow',
  
  // Mist/Fog
  '50d': 'fog',
  '50n': 'fog',
};

/**
 * Get the icon name for a weather code
 * @param weatherCode - The weather code to get the icon name for
 * @returns The icon name for the weather code
 */
export const getWeatherIcon = (weatherCode: string): IconName => {
  return WEATHER_ICON_MAP[weatherCode] || "cloud";
}

/**
 * Format a temperature to a string with the unit
 * @param temperature - The temperature to format
 * @returns The formatted temperature
 */
export const formatTemperature = (temperature: number): string => {
  return `${temperature.toFixed(0)}°C`;
}

/**
 * Format a UV index to a string
 * @param uvIndex - The UV index to format
 * @returns The formatted UV index
 */
export const formatUVIndex = (uvIndex: number): string => {
  return uvIndex.toFixed(0);
}

/**
 * Format a wind speed to a string with the unit
 * @param windSpeed - The wind speed to format
 * @returns The formatted wind speed
 */
export const formatWindSpeed = (windSpeed: number): string => {
  return `${windSpeed.toFixed(0)} km/h`;
}

/**
 * Format a humidity to a string with the unit
 * @param humidity - The humidity to format
 * @returns The formatted humidity
 */
export const formatHumidity = (humidity: number): string => {
  return `${humidity.toFixed(0)}%`;
}

/**
 * Format a timestamp to a day of the week
 * @param timestamp - The timestamp to format
 * @returns The formatted day of the week
 */
export const formatDay = (timestamp: number): string => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString(undefined, { weekday: 'long' });
}