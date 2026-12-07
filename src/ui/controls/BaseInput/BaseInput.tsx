import { forwardRef, InputHTMLAttributes } from "react";
import clsx from "classnames";

import styles from "./style.module.css";

interface BaseInputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  variant?: 'primary';
}

export const BaseInput = forwardRef<HTMLInputElement, BaseInputProps>(function BaseInput(
  { className, type = 'text', variant = 'primary', ...attributes },
  ref
) {
  const classes = clsx(
    className,
    styles.input,
    variant && styles[variant],
  )

  return (
    <input
      ref={ref}
      type={type}
      className={classes}
      {...attributes}
    />
  );
});
