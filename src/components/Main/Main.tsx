import type { HTMLAttributes, ReactNode } from 'react';

import clsx from 'clsx';

import { main } from './Main.module.css';

interface MainProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

function Main(props: MainProps) {
  const { className, ...otherProps } = props;

  return <main className={clsx(className, main)} role="main" {...otherProps} />;
}

export type { MainProps };
export { Main };
