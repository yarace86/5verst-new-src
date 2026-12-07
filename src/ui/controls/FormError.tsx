import React, { FC } from "react";

interface FormErrorProps {
  error?: string;
}

export const FormError: FC<FormErrorProps> = ({ error }) => {
  if (!error) {
    return null;
  }

  return (
    <div className="text-red-700 text-sm">{error}</div>
  );
};
