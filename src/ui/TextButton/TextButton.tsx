import { FC, MouseEvent, ReactNode } from "react";
import Link from "next/link";
import clsx from "classnames";

import { ButtonTag } from "@/types/ui";

import styles from "@/ui/TextButton/style.module.css";

interface TextButtonProps {
  as?: ButtonTag;
  children?: ReactNode;
  className?: string;
  color?: 'primary' | 'dark';
  disabled?: boolean;
  href?: string;
  onClick?: (event: MouseEvent<HTMLButtonElement & HTMLAnchorElement>) => void;
  rel?: string;
  size?: 'small' | 'medium' | 'large';
  target?: string;
  type?: 'button' | 'submit' | 'reset';
  underlineEffect?: boolean;
}

export const TextButton: FC<TextButtonProps> = ({
  as = 'button',
  children,
  className = '',
  color = 'primary',
  disabled,
  href,
  rel,
  size,
  type = 'button',
  underlineEffect = true,
  ...attributes
}) => {
  const classes = clsx(
    className,
    styles.link,
    !underlineEffect && styles.stopUnderlining,
    {
      ['p-1']: size === 'small',
      ['p-2']: size === 'medium',
      ['p-3']: size === 'large',
    },
    [
      color === 'primary' && styles.linkPrimary,
      color === 'dark' && styles.linkDark,
    ],
  )

  if (as === 'button') {
    return (
      <button type={type} className={classes} disabled={disabled} {...attributes}>
        {children}
      </button>
    );
  }
  if (as === 'a') {
    return (
      <a href={href} className={classes} rel={rel} {...attributes} >
        {children}
      </a>
    );
  }
  if (as === 'link' && href) {
    return (
      <Link href={href} className={classes} rel={rel} {...attributes} >
        {children}
      </Link>
    );
  }
  return <div/>
};
