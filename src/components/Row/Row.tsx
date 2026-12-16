import type { ReactNode } from 'react';

import clsx from 'clsx';

import type { AlignmentProps  } from '../Alignment/Alignment';

import { Alignment } from '../Alignment/Alignment';
import { row } from './Row.module.css';

interface RowProps extends AlignmentProps {
  children: ReactNode;
}

function Row(props: RowProps) {
  const { className, ...otherProps } = props;

  return <Alignment className={clsx(className, row)} {...otherProps} />;
}

export type { RowProps };
export { Row };
