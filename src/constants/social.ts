import type { FC } from 'react';

import { Instagram14 } from '../components/Icons/Instagram14';
import { Linkedin4 } from '../components/Icons/Linkedin4';
import { Xing4 } from '../components/Icons/Xing4';

interface Icon {
  Component: FC;
  id: string;
  title: string;
  url: string;
}

const INSTAGRAM: Icon = {
  Component: Instagram14,
  id: 'instagram',
  title: 'Instagram',
  url: 'https://www.instagram.com/nici.bunge',
};
const LINKED_IN: Icon = {
  Component: Linkedin4,
  id: 'linkedin',
  title: 'LinkedIn',
  url: 'https://www.linkedin.com/in/nicolebunge',
};
const XING: Icon = {
  Component: Xing4,
  id: 'xing',
  title: 'XING',
  url: 'https://www.xing.com/profile/Nicole_Bunge3',
};

export { INSTAGRAM, LINKED_IN, XING };
