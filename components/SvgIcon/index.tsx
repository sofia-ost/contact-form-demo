import classnames from "classnames";
import React from "react";

import styles from "./styles.module.scss";

interface SvgIconProps {
  opacity?: number;
  component: React.ReactNode;
  size: number | "auto";
  color?: string;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
}

const SvgIcon: React.FC<SvgIconProps> = ({
  color,
  size,
  className,
  opacity = 1,
  component,
  onClick,
}) => {
  const props = {
    className: classnames(styles.container, className, {
      [styles.button]: onClick,
    }),
    style: {
      opacity: opacity,
      minWidth: typeof size === "number" ? `${size}rem` : "auto",
      width: typeof size === "number" ? `${size}rem` : "auto",
      height: typeof size === "number" ? `${size}rem` : "auto",
      cursor: onClick ? "pointer" : "inherit",
      color: color || "inherit",
    },
  };

  return (
    <div {...props} onClick={onClick}>
      {component}
    </div>
  );
};

export default SvgIcon;
