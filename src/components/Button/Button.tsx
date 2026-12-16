import type { ReactNode } from 'react';

import clsx from 'clsx';

import { Link } from '../Link/Link';
import { button } from './Button.module.css';

interface ButtonProps {
  children: ReactNode;
  className?: string;
  to: string;
}

function Button(props: ButtonProps) {
  const { className, ...otherProps } = props;

  return <Link className={clsx(className, button)} {...otherProps} />;
}

export type { ButtonProps };
export { Button };
