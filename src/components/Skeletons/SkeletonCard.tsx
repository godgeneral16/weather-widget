import React from 'react';
import { Card, CardBody, CardHeader, CardFooter } from '../ui';
import styles from './styles.module.scss';

/**
 * SkeletonCard component
 * @description A skeleton card component for loading states
 * @returns {React.ReactElement}
 * @example
 * <SkeletonCard />
 */
export const SkeletonCard: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <div className={`${styles.skeleton__header} ${styles.skeleton}`} />
        <div className={`${styles.skeleton__searchbar} ${styles.skeleton}`} />
      </CardHeader>
      <CardBody>
        <div className={styles.skeleton__body}>
          <div className={`${styles.skeleton__weather} ${styles.skeleton}`} />
          <div className={`${styles.skeleton__metrics} ${styles.skeleton}`} />
          <div className={`${styles.skeleton__forecast} ${styles.skeleton}`} />
        </div>
      </CardBody>
      <CardFooter>
        <div className={`${styles.skeleton__footer} ${styles.skeleton}`} />
      </CardFooter>
    </Card>
  )
}