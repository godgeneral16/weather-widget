import React from "react";
import styles from "./styles.module.scss";

/**
 * Card props
 * @interface CardProps
 * @property {React.ReactNode} children - The children of the card
 * @property {string} className - The class name of the card
 * @property {boolean} loading - Whether the card is loading
 */
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  loading?: boolean;
}

/**
 * Card header props
 * @interface CardHeaderProps
 * @property {React.ReactNode} children - The children of the card header
 * @property {string} className - The class name of the card header
 */
interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

/**
 * Card body props
 * @interface CardBodyProps
 * @property {React.ReactNode} children - The children of the card body
 * @property {string} className - The class name of the card body
 */
interface CardBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

/**
 * Card footer props
 * @interface CardFooterProps
 * @property {React.ReactNode} children - The children of the card footer
 * @property {string} className - The class name of the card footer
 * @property {boolean} hasError - Render card footer with error styling
 */
interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hasError?: boolean;
}

/**
 * Card component
 * @param {CardProps} props - The props for the Card component
 * @returns {React.ReactElement}
 * @example
 * <Card>
 *   <CardHeader>
 *     <h1>Card Title</h1>
 *   </CardHeader>
 *   <CardBody>
 *     <p>Card content</p>
 *   </CardBody>
 *   <CardFooter>
 *     <p>Card footer</p>
 *   </CardFooter>
 * </Card>
 */
export const Card: React.FC<CardProps> = ({ children, className = '', loading, ...props }) => {
  // Build the class names for the card
  const cardClasses = [
    styles.card,
    className
  ].filter(Boolean).join(' ');

  return <div className={cardClasses} {...props}>{children}</div>;
};

/**
 * Card header component
 * @param {CardHeaderProps} props - The props for the CardHeader component
 * @returns {React.ReactElement}
 * @example
 * <CardHeader>
 *   <h1>Card Title</h1>
 * </CardHeader>
 */
export const CardHeader: React.FC<CardHeaderProps> = ({ children, className = '', ...props }) => {
  // Build the class names for the card header
  const cardHeaderClasses = [
    styles.card__header,
    className
  ].filter(Boolean).join(' ');

  return <div className={cardHeaderClasses} {...props}>{children}</div>;
};

/**
 * Card body component
 * @param {CardBodyProps} props - The props for the CardBody component
 * @returns {React.ReactElement}
 * @example
 * <CardBody>
 *   <p>Card content</p>
 * </CardBody>
 */
export const CardBody: React.FC<CardBodyProps> = ({ children, className = '', ...props }) => {
  // Build the class names for the card body
  const cardBodyClasses = [
    styles.card__body,
    className
  ].filter(Boolean).join(' ');

  return <div className={cardBodyClasses} {...props}>{children}</div>;
};

/**
 * Card footer component
 * @param {CardFooterProps} props - The props for the CardFooter component
 * @returns {React.ReactElement}
 * @example
 * <CardFooter>
 *   <p>Card footer</p>
 * </CardFooter>
 */
export const CardFooter: React.FC<CardFooterProps> = ({ children, className = '', hasError, ...props }) => {
  // Build the class names for the card footer
  const cardFooterClasses = [
    styles.card__footer,
    className,
    hasError && styles['card__footer--hasError']
  ].filter(Boolean).join(' ');

  return <div className={cardFooterClasses} {...props}>{children}</div>;
};
