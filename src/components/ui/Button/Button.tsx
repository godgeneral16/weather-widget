import React from "react";
import styles from "./styles.module.scss";

/**
 * Button props
 * @interface ButtonProps
 * @extends {React.ButtonHTMLAttributes<HTMLButtonElement>}
 * @property {string} variant - The variant of the button
 * @property {string} size - The size of the button
 * @property {string} className - The class name of the button
 * @property {boolean} disabled - Whether the button is disabled
 * @property {boolean} loading - Whether the button is loading
 * @property {() => void} onClick - The function to call when the button is clicked
 * @property {React.ReactNode} children - The children of the button
 */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "link";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}

/**
 * Button component
 * @param {ButtonProps} props - The props for the Button component
 * @returns {React.ReactElement}
 * @example
 * <Button variant="primary" size="md">Button</Button>
 */
export const Button: React.FC<ButtonProps> = ({ children, ...props }) => {
  // Build the class names for the button
  const buttonClasses = [
    styles.button,
    styles[`button--${props.variant}`],
    styles[`button--${props.size}`],
    props.className,
  ].filter(Boolean).join(' ');

  return <button {...props} type="button" className={buttonClasses}>{children}</button>;
};

export default Button;