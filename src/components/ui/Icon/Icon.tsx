import React from "react";
import styles from "./styles.module.scss";

// Import icons
import SunIcon from "../../../assets/icons/Sun.svg";
import MoonIcon from "../../../assets/icons/Moon.svg";
import CloudIcon from "../../../assets/icons/Cloud.svg";
import RainIcon from "../../../assets/icons/Cloud-Drizzle.svg";
import SnowIcon from "../../../assets/icons/Cloud-Snow-Alt.svg";
import WindIcon from "../../../assets/icons/Wind.svg";
import CloudySunIcon from "../../../assets/icons/Cloud-Sun.svg";
import CloudyMoonIcon from "../../../assets/icons/Cloud-Moon.svg";
import HailIcon from "../../../assets/icons/Cloud-Hail.svg";
import FogIcon from "../../../assets/icons/Cloud-Fog.svg";
import DropletsIcon from "../../../assets/icons/droplets.svg";
import ChevronDownIcon from "../../../assets/icons/chevronDown.svg";
import ChevronUpIcon from "../../../assets/icons/chevronUp.svg";
import LoadingIcon from "../../../assets/icons/loaderCircle.svg";

// Mapping of icon names to their corresponding components
const ICON_MAP = {
  sun: SunIcon,
  moon: MoonIcon,
  cloud: CloudIcon,
  rain: RainIcon,
  snow: SnowIcon,
  wind: WindIcon,
  cloudySun: CloudySunIcon,
  cloudyMoon: CloudyMoonIcon,
  hail: HailIcon,
  fog: FogIcon,
  droplets: DropletsIcon,
  chevronDown: ChevronDownIcon,
  chevronUp: ChevronUpIcon,
  loading: LoadingIcon,
} as const;

// Types
export type IconName = keyof typeof ICON_MAP;
type IconSize = "sm" | "md" | "lg";
type IconColor = "current" | "primary" | "secondary" | "success" | "danger" | "muted";

/**
 * Icon props
 * @property {string} className - Class name
 * @property {IconName} name - Icon name
 * @property {IconSize} size - Icon size
 * @property {IconColor} color - Icon color
 * @property {() => void} onClick - On click handler
 * @property {string} 'aria-label' - Aria label
 * @property {string} title - Title
 * @property {React.ReactNode} children - Children
 */
interface IconProps {
  className?: string;
  name: IconName;
  size?: IconSize;
  color?: IconColor;
  onClick?: () => void;
  'aria-label'?: string;
  title?: string;
}

/**
 * Icon component
 * 
 * @param {IconProps} props - Icon props
 * @returns {React.FC<IconProps>}
 * 
 * @example
 * <Icon name="sun" size="md" color="primary" />
 * <Icon name="moon" size="sm" color="secondary" />
 */
export const Icon: React.FC<IconProps> = ({ className = '', name, size = "md", color = "current", onClick, "aria-label": ariaLabel, title }) => {
  // Build the class names for the icon
  const iconClasses = [
    styles.icon,
    styles[`icon--${size}`],
    styles[`icon--${color}`],
    className
  ].filter(Boolean).join(' ');

  const IconComponent = ICON_MAP[name];

  return (
    <div className={iconClasses} onClick={onClick} title={title} data-testid="icon">
      <IconComponent aria-label={ariaLabel} />
    </div>
  );
}