import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Menu1 } from '../Menu1';

describe('Menu icon component', () => {
  it('renders correctly', () => {
    const { container } = render(<Menu1 fill="#000" height={24} width={24} />);

    expect(container.firstChild).toMatchSnapshot();
  });
});
