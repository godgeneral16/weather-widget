import { createApi, fetchBaseQuery, FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { apiUrls } from "../utils/apiUrls";
import { GeocodingResult, OneCallWeatherResponse } from "../types";

const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

/**
 * Weather API from the OpenWeatherMap API
 * @see https://openweathermap.org/api/one-call-3
 * @see https://openweathermap.org/api/geocoding-api
 * 
 * Uses the fetchBaseQuery from RTK Query to fetch data from the OpenWeatherMap API
 * 
 * @returns {Api}
 */
export const weatherApi = createApi({
  reducerPath: "weatherApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://api.openweathermap.org",
  }),
  tagTypes: ["Weather", "Geocoding"],
  endpoints: (builder) => ({
    getWeatherByCity: builder.query({
      queryFn: async ( cityName, api, extraOptions, fetchWithBQ) => {
        try {
          const now = new Date();
          const queryTimestamp = Math.floor(now.getTime() / 1000);

          // Fetch the geocoding data from the OpenWeatherMap API
          const geoResponse = await fetchWithBQ({
            url: apiUrls.geo,
            params: {
              q: cityName,
              limit: 1,
              appid: apiKey,
            },
          });

          // Return an error object if the geocoding response contains an error
          if (geoResponse.error) {
            return { error: geoResponse.error };
          }

          // Get the geocoding data from the response
          const { data: geoData } = geoResponse as { data: GeocodingResult[] };

          // Get the latitude, longitude and name from the geocoding data
          const { lat, lon, name } = geoData[0];

          // Fetch the weather data from the OpenWeatherMap API
          const weatherResponse = await fetchWithBQ({
            url: apiUrls.oneCall,
            params: {
              lat,
              lon,
              exclude: "minutely,hourly,alerts",
              appid: apiKey,
              units: "metric",
            }
          })

          // Return an error object if the weather response contains an error
          if (weatherResponse.error) {
            return { error: weatherResponse.error };
          }

          // Get the weather data from the response
          const { data: weatherData } = weatherResponse as { data: OneCallWeatherResponse };

          // Return the weather data with the city name and the last updated timestamp
          return { data: { 
            ...weatherData,
            city: name,
            lastUpdated: queryTimestamp,
          }};

        } catch (error) {
          // Return an error object if the API call fails
          return { error: error as FetchBaseQueryError };
        }
      }
    })
  }),
})

export const { useGetWeatherByCityQuery } = weatherApi;