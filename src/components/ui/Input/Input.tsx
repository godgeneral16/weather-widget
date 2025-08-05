import React from "react";
import styles from "./styles.module.scss";

/**
 * Input component props
 * @property {React.ReactNode} icon - The icon to display
 * @property {string} iconPosition - The position of the icon
 * @property {string} iconSize - The size of the icon
 * @property {boolean} disabled - Whether the input is disabled
 */
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  iconSize?: "sm" | "md" | "lg";
  disabled?: boolean;
}

/**
 * Input component
 * @param {InputProps} props - The props for the Input component
 * @returns {React.ReactElement}
 * @example
 * <Input icon="search" iconPosition="left" iconSize="md" disabled={false} />
 */
export const Input: React.FC<InputProps> = ({ className = '', icon, iconPosition = "left", iconSize = "md", disabled = false, ...props }) => {
  // Build the class names for the input
  const inputClasses = [
    styles.inputWrapper,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={inputClasses}>
      <input className={styles.input} disabled={disabled} {...props} data-testid="input" role="textbox" />
    </div>
  )
}