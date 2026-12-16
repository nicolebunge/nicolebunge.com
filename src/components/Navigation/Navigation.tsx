import type { HTMLAttributes } from 'react';

import clsx from 'clsx';

import { Link } from '../Link/Link';
import {
  navigation,
  navigation__link,
  'navigation__link--active' as navigation__linkActive,
  navigation__list,
  'navigation__list--inline' as navigation__listInline,
} from './Navigation.module.css';

interface NavigationProps extends HTMLAttributes<HTMLDivElement> {
  inline?: boolean;
  routes: Route[];
}

interface Route {
  name: string;
  path: string;
}

function Navigation(props: NavigationProps) {
  const { className, inline, routes, ...otherProps } = props;

  return (
    <nav
      aria-label="sekundäre Menü"
      className={clsx(className, navigation)}
      role="navigation"
      {...otherProps}
    >
      {routes && (
        <ul
          className={clsx(navigation__list, {
            [navigation__listInline]: inline,
          })}
        >
          {routes.map((route) => (
            <li key={route.path}>
              <Link
                activeClassName={navigation__linkActive}
                className={navigation__link}
                to={route.path}
              >
                {route.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export type { NavigationProps };
export { Navigation };
