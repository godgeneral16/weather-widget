import React from 'react';
import { Icon, IconName } from '../../../../../components/ui';
import styles from './styles.module.scss';

/**
 * Metric variant
 * @enum {string}
 */
type MetricVariant = "humidity" | "wind" | "pressure" | "sunrise" | "sunset";

/**
 * MetricItem component props
 * @property {string} label - The label of the metric
 * @property {IconName} icon - The icon of the metric
 * @property {string} value - The value of the metric
 * @property {string} className - The class name of the metric
 * @property {MetricVariant} variant - The variant of the metric
 */
interface MetricItemProps {
  label: string;
  icon: IconName;
  value: string;
  className?: string;
  variant: MetricVariant;
}

/**
 * MetricItem component
 * @param {MetricItemProps} props - The props for the MetricItem component
 * @returns {React.ReactElement}
 * @example
 * <MetricItem label="Humidity" icon="humidity" value="50%" variant="humidity" />
 */
export const MetricItem: React.FC<MetricItemProps> = ({ label, icon, value, className = '', variant }) => {
  const metricClasses = [
    styles.metricItem,
    styles[`metricItem--${variant}`],
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={metricClasses} data-testid="metric-item">
      <Icon name={icon} aria-label={label} size="md" />
      <span className={styles.metricItem__label}>{label}</span>
      <span className={styles.metricItem__value}>{value}</span>
    </div>
  )
}