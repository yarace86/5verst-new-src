import { FC, MouseEvent, ReactNode } from "react";
import clsx from "classnames";
import Link from "next/link";

import { ButtonTag, ButtonVariants } from "@/types/ui";
import { buttonStyles as styles } from "@/ui/Button/buttonStyles";

interface ButtonProps {
  as?: ButtonTag;
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
  href?: string;
  onClick?: (event: MouseEvent<HTMLButtonElement & HTMLAnchorElement>) => void;
  outlined?: boolean;
  rel?: string;
  size?: 'small' | 'medium' | 'large';
  target?: string;
  type?: 'button' | 'submit' | 'reset';
  underlineEffect?: boolean;
  variant?: ButtonVariants;
}

export const Button: FC<ButtonProps> = ({
  as = 'button',
  children,
  className = '',
  disabled,
  href,
  outlined,
  rel,
  size = 'medium',
  type = 'button',
  underlineEffect,
  variant = 'primary',
  ...attributes
}) => {
  const buttonClasses = clsx(
    className,
    styles.button,
    [
      size === 'small' && styles.small,
      size === 'medium' && styles.medium,
      size === 'large' && styles.large
    ],
    [
      variant === 'primary' && styles.primary,
      variant === 'secondary' && styles.secondary,
      variant === 'menu' && styles.menu,
      variant === 'transparent' && styles.transparent,

      variant === 'secondary' && !outlined && styles.secondaryNotOutlined,
      variant === 'menu' && !outlined && styles.menuNotOutlined,
    ],
    outlined && styles.outlined,
    variant === 'secondary' && outlined && styles.secondaryOutlined,
    variant === 'menu' && outlined && styles.menuOutlined,
  )

  const barClasses = clsx(
    styles.bar,
    [
      variant === 'primary' && styles.primaryBar,
      variant === 'secondary' && styles.secondaryBar,
      variant === 'menu' && styles.menuBar
    ]
  )

  const Bar = () => {
    if (underlineEffect) return (<span className={barClasses}/>);
  };

  if (as === 'button') {
    return (
      <button type={type} className={buttonClasses} disabled={disabled} {...attributes}>
        {children}
        <Bar />
      </button>
    );
  }
  if (as === 'a') {
    return (
      <a href={href} className={buttonClasses} rel={rel} {...attributes} >
        {children}
        <Bar />
      </a>
    );
  }
  if (as === 'link' && href) {
    return (
      <Link href={href} className={buttonClasses} rel={rel} {...attributes} >
        {children}
        <Bar />
      </Link>
    );
  }
  return <div/>
};
