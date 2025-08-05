import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { weatherApi } from '../../api/weatherApi';
import { Searchbar } from './Searchbar';

const mockStore = configureStore({
  reducer: {
    [weatherApi.reducerPath]: weatherApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(weatherApi.middleware)
});

describe('Searchbar', () => {
  const mockOnSearch = vi.fn();
  
  it('renders the search input', () => {
    render(
      <Provider store={mockStore}>
        <Searchbar onSearch={mockOnSearch} />
      </Provider>
    );
    
    expect(screen.getByRole('textbox')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/search for a city/i)).toBeInTheDocument();
  });

  it('updates input value when user types', () => {
    render(
      <Provider store={mockStore}>
        <Searchbar onSearch={mockOnSearch} />
      </Provider>
    );
    
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'London' } });
    
    expect(input).toHaveValue('London');
  });

  it('submits search when form is submitted', () => {
    render(
      <Provider store={mockStore}>
        <Searchbar onSearch={mockOnSearch} />
      </Provider>
    );
    
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'London' } });
    
    const searchButton = screen.getByRole('button', { name: /search/i });
    fireEvent.click(searchButton);
    
    expect(mockOnSearch).toHaveBeenCalledWith('London');
  });
});
