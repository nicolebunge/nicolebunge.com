'use client';

import type { HTMLAttributes } from 'react';

import clsx from 'clsx';
import { useLockBodyScroll, useToggle } from 'react-use';

import { Menu1 } from '../Icons/Menu1';
import { XMark1 } from '../Icons/XMark1';
import { Link } from '../Link/Link';
import {
  mainNavigation,
  mainNavigation__button,
  mainNavigation__item,
  mainNavigation__link,
  'mainNavigation__link--active' as mainNavigation__linkActive,
  mainNavigation__list,
  'mainNavigation--is-active' as mainNavigationIsActive,
} from './MainNavigation.module.css';

interface MainNavigationProps extends HTMLAttributes<HTMLDivElement> {
  inline?: boolean;
  routes: Route[];
}

interface Route {
  name: string;
  path: string;
}

function MainNavigation(props: MainNavigationProps) {
  const { className, routes, ...otherProps } = props;
  const [isActive, toggle] = useToggle(false);

  useLockBodyScroll(isActive);

  return (
    <nav
      aria-label="Hauptmenü"
      className={clsx(className, mainNavigation, {
        [mainNavigationIsActive]: isActive,
      })}
      role="navigation"
      {...otherProps}
    >
      <button
        aria-label={isActive ? 'Menü schließen' : 'Menü öffnen'}
        className={mainNavigation__button}
        onClick={toggle}
        type="button"
      >
        {isActive ? <XMark1 /> : <Menu1 />}
      </button>

      {routes && (
        <ul className={clsx(mainNavigation__list)}>
          {routes.map((route) => (
            <li className={mainNavigation__item} key={route.path}>
              <Link
                activeClassName={mainNavigation__linkActive}
                className={mainNavigation__link}
                onClick={(): void => toggle(false)}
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

export type { MainNavigationProps };
export { MainNavigation };
