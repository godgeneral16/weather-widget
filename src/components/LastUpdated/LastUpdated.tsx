import React from 'react';
import styles from './styles.module.scss';
import { formatTime } from '../../utils/utils'; 

/**
 * Props for the LastUpdated component
 * @interface LastUpdatedProps
 * @property {number} lastUpdated - The last updated timestamp
 */
interface LastUpdatedProps {
  lastUpdated: number;
}

/**
 * LastUpdated component
 * @param {LastUpdatedProps} props - The props for the LastUpdated component
 * @returns {React.ReactElement}
 */
export const LastUpdated: React.FC<LastUpdatedProps> = ({ lastUpdated }) => {
  return (
    <span className={styles.lastUpdated}>
      Last updated: {formatTime(lastUpdated)}
    </span>
  )
}