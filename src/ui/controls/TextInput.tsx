import React, { forwardRef, InputHTMLAttributes } from 'react';
import clsx from "classnames";

import { BaseInput } from "./BaseInput";
import { FormError } from "./FormError";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  error?: string;
  variant?: 'primary';
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  function TextInput(
    { className, error, variant = 'primary', ...attributes },
    ref
  ) {
    const classes = clsx(className, 'inline-flex items-center')

    return (
      <>
        <BaseInput
          ref={ref}
          className={classes}
          type="text"
          variant={variant}
          {...attributes}
        />
        <FormError error={error} />
      </>
    );
  }
);
