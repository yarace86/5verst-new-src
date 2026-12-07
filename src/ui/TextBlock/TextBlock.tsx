import { createElement, FC, ReactNode } from "react";
import clsx from "classnames";

interface TextBlockProps {
  align?: 'left' | 'center' | 'right';
  as?: 'p' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'span' | 'li' | 'em' | 'i';
  children?: ReactNode;
  className?: string;
  color?: 'inherit' | 'primary' | 'light' | 'secondary' | string
  italic?: boolean;
  lineHeight?: 'normal' | 'none' | 'tight' | 'snug' | 'relaxed' | 'loose' | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  overflow?: 'truncate' | 'ellipsis' | 'clip';
  size?: 'base' | 'xs' | 'sm' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | '8xl' | '9xl';
  transform?: 'capitalize' | 'lowercase' | 'uppercase' | 'normal';
  weight?: | 'thin' | 'extralight' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black';
  wrap?: 'wrap' | 'nowrap' | 'balance' | 'pretty';
}

export const TextBlock: FC<TextBlockProps> = (props) => {
  const {
    align,
    as = 'p',
    children,
    className = '',
    color = 'inherit',
    italic = false,
    lineHeight = 'normal',
    overflow = 'clip',
    size,
    transform = 'normal',
    weight = 'normal',
    wrap = 'wrap',
    ...attributes
  } = props

  const classes = clsx(
    className,
    {
      ['text-5v-text']: color === 'primary',
      ['text-ink-blue']: color === 'secondary',
      ['text-inherit']: color === 'inherit',
      ['text-white']: color === 'light',
    },
    italic && 'italic',
    {
      ['leading-normal']: lineHeight === 'normal',
      ['leading-none']: lineHeight === 'none',
      ['leading-tight']: lineHeight === 'tight',
      ['leading-snug']: lineHeight === 'snug',
      ['leading-relaxed']: lineHeight === 'relaxed',
      ['leading-loose']: lineHeight === 'loose',
      ['leading-3']: lineHeight === 3,
      ['leading-4']: lineHeight === 4,
      ['leading-5']: lineHeight === 5,
      ['leading-6']: lineHeight === 6,
      ['leading-7']: lineHeight === 7,
      ['leading-8']: lineHeight === 8,
      ['leading-9']: lineHeight === 9,
      ['leading-10']: lineHeight === 10,
    },
    {
      truncate: overflow === 'truncate',
      ['text-ellipsis']: overflow === 'ellipsis',
      ['text-clip']: overflow === 'clip',
    },
    {
      ['text-base']: size === 'base',
      ['text-xs']: size === 'xs',
      ['text-sm']: size === 'sm',
      ['text-lg']: size === 'lg',
      ['text-xl']: size === 'xl',
      ['text-2xl']: size === '2xl',
      ['text-3xl']: size === '3xl',
      ['text-4xl']: size === '4xl',
      ['text-5xl']: size === '5xl',
      ['text-6xl']: size === '6xl',
      ['text-7xl']: size === '7xl',
      ['text-8xl']: size === '8xl',
      ['text-9xl']: size === '9xl',
    },
    {
      ['text-capitalize']: transform === 'capitalize',
      ['text-lowercase']: transform === 'lowercase',
      ['text-uppercase']: transform === 'uppercase',
      ['text-normal-case']: transform === 'normal',
    },
    {
      ['font-thin']: weight === 'thin',
      ['font-extralight']: weight === 'extralight',
      ['font-light']: weight === 'light',
      ['font-normal']: weight === 'normal',
      ['font-medium']: weight === 'medium',
      ['font-semibold']: weight === 'semibold',
      ['font-bold']: weight === 'bold',
      ['font-extrabold']: weight === 'extrabold',
      ['font-black']: weight === 'black',
    },
    {
      ['text-left']: align === 'left',
      ['text-center']: align === 'center',
      ['text-right']: align === 'right',
    },
    {
      wrap: wrap === 'wrap',
      nowrap: wrap === 'nowrap',
      balance: wrap === 'balance',
      pretty: wrap === 'pretty',
    }
  )
  return createElement(as || 'p', { className: classes, ...attributes }, children);
};
