import type { HTMLAttributes } from 'react';

import clsx from 'clsx';

import { INSTAGRAM, LINKED_IN, XING } from '../../constants/social';
import { Link } from '../Link/Link';
import { social, social__icon, social__icons } from './Social.module.css';

type SocialProps = HTMLAttributes<HTMLDivElement>;

function Social(props: SocialProps) {
  const { className, ...otherProps } = props;

  return (
    <div className={clsx(className, social)} {...otherProps}>
      <ul className={social__icons}>
        {[INSTAGRAM, LINKED_IN, XING].map((platform) => {
          const { Component, id, title, url } = platform;

          return (
            <li key={id}>
              <Link
                className={social__icon}
                itemProp="sameAs"
                title={`Nicole Bunge auf ${title}`}
                to={url}
              >
                <Component />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export type { SocialProps };
export { Social };
