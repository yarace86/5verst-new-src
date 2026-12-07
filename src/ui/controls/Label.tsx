import { FC, ReactNode } from "react";

interface Props {
  children?: ReactNode;
  name?: string;
  required?: boolean;
  text?: string;

}

export const Label: FC<Props> = ({ name, text, required, children }) => {
  return (
    <label htmlFor={name} className="block text-sm font-medium text-gray-700">
      {children ?? text} {required && <span className="text-red-600">*</span>}
    </label>
  );
};
