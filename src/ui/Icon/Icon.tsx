import { FC, useEffect, useState } from "react";
import clsx from "classnames";

interface IconProps {
  src: string;
  className?: string;
  color?: 'inherit' | 'primary' | null;
  size?: 'small' | 'medium' | 'large';
}

export const Icon: FC<IconProps> = (props) => {
  const { className, color = 'inherit', size = 'medium', src, ...attributes } = props
  const [IconComponent, setIconComponent] = useState<FC<Record<string, string>> | null>(null);

  const getComponent = async (name: string) => {
    const Component = await import(`../../../src/assets/icons/${name}.svg`);
    setIconComponent(() => Component.default);
  };

  useEffect(() => {
    if (!src) return;
    getComponent(src);
  }, [src]);

  const classes = clsx(
    'inline-block',
    className,
    {
      ['text-5v-text']: color === 'primary',
      ['text-inherit']: color === 'inherit',
    },
    {
      ['h-5 lg:h-6 w-[1.3rem] lg:h-[1.55rem]']: size === 'small',
      ['h-8 lg:h-9 w-[2.05rem] lg:h-[2.3rem]']: size === 'medium',
      ['h-11 lg:h-12 w-[2.8rem] lg:h-[3.05rem]']: size === 'large',
    },
  )

  if (IconComponent) {
    return <IconComponent className={classes} {...attributes} />
  } else {
    return <div className={classes} {...attributes} />
  }
};
