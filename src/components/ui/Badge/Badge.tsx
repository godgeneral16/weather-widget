import React from "react";
import styles from "./styles.module.scss";

/**
 * Badge variant
 * @type {BadgeVariant}
 */
type BadgeVariant = "primary" | "secondary" | "success" | "danger" | "uv";

/**
 * Badge size
 * @type {BadgeSize}
 */
type BadgeSize = "sm" | "md" | "lg";

/**
 * Badge props extends React.HTMLAttributes<HTMLDivElement>
 * @interface BadgeProps
 * @property {React.ReactNode} children - The children of the badge
 * @property {string} className - The class name of the badge
 * @property {BadgeVariant} variant - The variant of the badge
 * @property {BadgeSize} size - The size of the badge
 */
interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
}

/**
 * Badge component
 * @param {BadgeProps} props - The props for the Badge component
 * @returns {React.ReactElement}
 * @example
 * <Badge variant="primary" size="md">Badge</Badge>
 */
export const Badge: React.FC<BadgeProps> = ({ children, className, variant = "primary", size = "md", ...props }) => {
  // Build the class names for the badge
  const badgeClasses = [
    styles.badge,
    styles[`badge--${variant}`],
    styles[`badge--${size}`],
    className
  ].filter(Boolean).join(' ');

  return <div className={badgeClasses} {...props}>{children}</div>;
}