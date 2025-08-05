import React, { useState } from 'react'
import './App.scss'
import { Card, CardBody, CardHeader, CardFooter } from './components/ui'
import { Searchbar } from './features/weather/components/Searchbar/Searchbar';
import { CurrentWeather } from './features/weather/components/CurrentWeather/CurrentWeather';
import { useGetWeatherByCityQuery } from './features/weather/api/weatherApi';
import { getWeatherIcon } from './features/weather/utils/weatherUtils';
import { WeatherMetrics } from './features/weather/components/WeatherMetrics/WeatherMetrics';
import { LastUpdated } from './components/LastUpdated/LastUpdated';
import { WeatherForecast } from './features/weather/components/WeatherForecast/WeatherForecast';
import { SkeletonCard } from './components/Skeletons/SkeletonCard';

/**
 * Main App component
 * @returns {React.ReactElement}
 */
function App(): React.ReactElement {
  const [cityName, setCityName] = useState('Amsterdam');
  const { data, isLoading, error } = useGetWeatherByCityQuery(cityName, { skip: !cityName });

  const handleSearch = (query: string) => {
    setCityName(query);
  }

  // Show a loading state if the data is still loading
  if (isLoading) {
    return (
      <SkeletonCard />
    )
  }

  // Return a card with a message if the API returns no data
  if (!data) {
    return (
      <Card>
        <CardHeader>
          <span>Weather</span>
          <Searchbar onSearch={handleSearch} />
        </CardHeader>
        <CardBody>
          <span>No weather data available</span>
        </CardBody>
        <CardFooter hasError={!!error}>
          {
            error && (
              <div role="alert" aria-live="polite" className={"fetchingError"}>
                <span>Unable to fetch weather data for "{cityName}"</span>
                <span>Please check the city name and try again.</span>
              </div>
            )
          }
        </CardFooter>
      </Card>
    )
  }

  return (
    <>
      <Card>
        <CardHeader>
          <span>Weather in {data?.city}</span>
          <Searchbar onSearch={handleSearch} />
        </CardHeader>
        <CardBody>
          <CurrentWeather
            temperature={data.current.temp}
            description={data.current.weather[0].description}
            icon={getWeatherIcon(data.current.weather[0].icon)}
            uvIndex={data.current.uvi}
          />
          <WeatherMetrics weatherData={data.current} />
          <WeatherForecast forecastData={data.daily} daysToShow={3} isCollapsible={true} />
        </CardBody>
        <CardFooter hasError={!!error}>
          { !error && <LastUpdated lastUpdated={data.lastUpdated} /> }
          {
            error && (
              <div role="alert" aria-live="polite" className={"fetchingError"}>
                <span>Unable to fetch weather data for "{cityName}"</span>
                <span>Please check the city name and try again.</span>
              </div>
            )
          }
        </CardFooter>
      </Card>
    </>
  )
}

export default App
