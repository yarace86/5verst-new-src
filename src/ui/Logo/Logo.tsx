import { FC } from "react";
import clsx from "classnames";

import { TextBlock } from "@/ui/TextBlock";
import LogoIcon from "@/assets/icons/logo.svg";

interface LogoProps {
  className?: string,
  descriptionClass?: string;
  header?: string | null;
  headerClass?: string;
  size?: 'medium' | 'small';
  subHeader?: string | null;
  subHeaderClass?: string | null;
  variant?: 'primary' | 'dark' | 'inherit';
}

export const Logo: FC<LogoProps> = (props) => {
  const {
    className = '',
    descriptionClass = '',
    header = null,
    headerClass = '',
    size = 'medium',
    subHeader = null,
    subHeaderClass = '',
    variant = 'inherit'
  } = props;
  const hasDescription = subHeader || header;

  const containerClasses = clsx(
    'flex',
    className,
    [
      variant === 'inherit' && 'text-inherit',
      variant === 'primary' && 'text-purple-blue',
      variant === 'dark' && 'text-dark-ink-blue',
    ],
  )


  const svgClasses = clsx(
    [
      size === 'medium' && 'w-[3.6rem] lg:w-[4.1rem] xl:w-[5.1rem]',
      size === 'medium' && 'h-14 lg:h-16 xl:h-20',
      size === 'small' && 'w-[2.1rem] lg:w-[2.6rem] xl:w-[3.1rem]',
      size === 'small' && 'h-8 lg:h-10 xl:h-12',
    ],
  )

  const descriptionClasses = clsx(
    descriptionClass,
    'flex flex-col justify-center',
    [
      size === 'medium' && hasDescription && 'ml-2 lg:ml-3 xl:ml-4',
    ],
  );

  const headerClasses = clsx(
    headerClass,
    [
      size === 'medium' && header && 'mb-0 lg:mb-0.5 xl:mb-1',
      size === 'medium' && header && 'text-2xl lg:text-3xl xl:text-4xl',
      size === 'small' && header && 'mb-0 xl:mb-0.5',
      size === 'small' && header && 'text-lg lg:text-xl xl:text-2xl',
    ],
    'mt-auto',
  );

  const subHeaderClasses = clsx(
    subHeaderClass,
    [
      size === 'medium' && subHeader && 'text-sm lg:text-base',
      size === 'small' && subHeader && 'text-xs lg:text-sm',
    ],
  );
  return (
    <div className={containerClasses}>
      <span className="sr-only">5 Вёрст</span>
      <LogoIcon className={svgClasses} />

      {hasDescription && (
        <div className={descriptionClasses}>
          <TextBlock className={headerClasses} weight="bold">
            {header}
          </TextBlock>
          <TextBlock className={subHeaderClasses} weight="bold">
            {subHeader}
          </TextBlock>
        </div>
      )}
    </div>
  );
}
