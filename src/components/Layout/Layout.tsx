import type { HTMLAttributes, ReactNode } from 'react';

import clsx from 'clsx';

// import { useSite } from '../../../../src/hooks/site';
import { NOW } from '../../constants/dates';
import { FOOTER, MAIN } from '../../constants/menus';
import { Footer } from '../Footer/Footer';
import { Grid } from '../Grid/Grid';
import { Header } from '../Header/Header';
import { Image } from '../Image/Image';
import { Link } from '../Link/Link';
import { Main } from '../Main/Main';
import { MainNavigation } from '../MainNavigation/MainNavigation';
import { Navigation } from '../Navigation/Navigation';
import { Social } from '../Social/Social';
import { layout } from './Layout.module.css';

interface LayoutProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

function Layout(props: LayoutProps) {
  const { children, className } = props;
  // const { site } = useSite();

  return (
    <div className={clsx(className, layout)}>
      <Header>
        <Link to="/">
          <Image alt={''} height={28} src="nicolebunge.com/nicole-bunge.svg" width={160} />
        </Link>

        <MainNavigation routes={MAIN} />
      </Header>
      <Main>{children}</Main>
      <Footer>
        <Grid>
          <Navigation inline routes={FOOTER} />
          <p>© {NOW.getFullYear()} Nicole Bunge</p>
        </Grid>
      </Footer>
      <Social />
    </div>
  );
}

export type { LayoutProps };
export { Layout };
