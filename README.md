# Weather Widget - Sopra Steria

Welcome to the Weather Widget project for Sopra Steria. This project is a simple weather widget that displays the current weather for a given location.
This project is built with React, TypeScript, Vite, RTK Query, CSS Modules and SCSS, and Vitest for testing.

The project is build as part of a technical assessment for Sopra Steria.

## Project Structure

- `src/components/ui`: Contains the UI components
- `src/components/`: Contains all components used globally
- `src/features/`: Contains the features of the application including the API and related components for the feature
- `src/utils`: Contains utils functions
- `src/assets`: Contains the assets

## Features

- Display the current weather for a given location
- Display the weather forecast for the next 3 days
- Search for a location by name

## Technologies

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
- [React](https://react.dev/) for the UI
- [TypeScript](https://www.typescriptlang.org/) for the language
- [Vite](https://vitejs.dev/) for the build tool
- [RTK Query](https://redux-toolkit.js.org/rtk-query/overview) for the data fetching
- [CSS Modules](https://github.com/css-modules/css-modules) for the styling using SCSS

## Setup

1. Clone the repository
2. Run `pnpm install` to install the dependencies
3. Run `pnpm run dev` to start the development server

## Usage

1. Add the OpenWeatherMap API key to the .env file

```
VITE_OPENWEATHERMAP_API_KEY=your_api_key
```

2. Run `pnpm run dev` to start the development server
3. Open the browser and navigate to `http://localhost:5173`
4. Search for a location by name
5. Select a location from the list
5. The weather widget will display the current weather for the selected location

## Testing

1. Run `pnpm run test` to run the tests
2. Run `pnpm run test:watch` to run the tests in watch mode
3. Run `pnpm run test:coverage` to run the tests with coverage

## API

This project uses the [OpenWeatherMap One Call 3 API](https://openweathermap.org/api/one-call-3) to fetch the weather data.
This proejct uses the [OpenWeatherMap Geocoding API](https://openweathermap.org/api/geocoding-api) to search for a location by name.