import React, { forwardRef, InputHTMLAttributes } from "react";
import clsx from "classnames";

import { BaseInput } from "../BaseInput";
import { FormError } from "../FormError";

import styles from "./style.module.css";

interface ToggleProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  error?: string;
  label?: string;
  variant?: 'primary';
}

export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  function Toggle(
    { className, label, error, variant = 'primary', ...attributes },
    ref
  ) {
    const classes = clsx(className, "inline-flex items-center")
    const bulletClasses = clsx(
      styles.bullet,
      variant && styles[variant],
    )

    return (
      <>
        <label className={classes}>
          <BaseInput
            ref={ref}
            className={styles.toggle}
            type="checkbox"
            {...attributes}
          />
          <div className={bulletClasses} />
          {label && <span className="ms-2">{label}</span>}
        </label>
        <FormError error={error} />
      </>
    );
  }
);
