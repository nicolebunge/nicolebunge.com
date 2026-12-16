import type { AnchorHTMLAttributes, ReactNode } from 'react';

import NextLink from 'next/link';

import { isExternalUrl } from '../../utils/string';

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  activeClassName?: string;
  children: ReactNode;
  external?: boolean;
  to: string;
}

function Link(props: LinkProps) {
  const { external = false, to, ...otherProps } = props;

  if (external || isExternalUrl(to)) {
    return <a href={to} rel="noopener noreferrer" target="_blank" {...otherProps} />;
  }

  return <NextLink href={to} {...otherProps} />;
}

export type { LinkProps };
export { Link };
