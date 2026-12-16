import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Instagram14 } from '../Instagram14';

describe('Instagram icon component', () => {
  it('renders correctly', () => {
    const { container } = render(<Instagram14 fill="#000" height={24} width={24} />);

    expect(container.firstChild).toMatchSnapshot();
  });
});
