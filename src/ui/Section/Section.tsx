import { createElement, FC, ReactNode } from "react";
import clsx from "classnames";

interface SectionProps {
  as?: 'section' | 'div' | 'p';
  children?: ReactNode;
  className?: string;
}

export const Section: FC<SectionProps> = ({
  as = 'section',
  children,
  className,
  ...attributes
}) => {
  const classes = clsx(className, 'px-6 lg:px-14 xl:px-20')
  return createElement(as || 'section', { className: classes, ...attributes }, children);
};
