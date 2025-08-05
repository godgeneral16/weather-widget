import React, { useState } from 'react'
import { Input, Button } from '../../../../components/ui';
import styles from './styles.module.scss';

/**
 * Searchbar component props
 * @property {Function} onSearch - The function to call when the user searches
 */
interface SearchbarProps {
  onSearch: (query: string) => void;
}

/**
 * Searchbar component
 * @param {SearchbarProps} props - The props for the Searchbar component
 * @returns {React.ReactElement}
 * @example
 * <Searchbar onSearch={handleSearch} />
 */
export const Searchbar: React.FC<SearchbarProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  // Trim the query and call the onSearch function
  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query);
    }
  }

  return (
    <div className={styles.searchbar}>
      <Input
        type="text"
        placeholder="Search for a city"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        aria-label="Search for a city"
      />
      <Button onClick={handleSearch} aria-label="Search for a city">Search</Button>
    </div>
  )
}