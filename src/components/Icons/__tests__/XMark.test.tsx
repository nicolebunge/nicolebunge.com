import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { XMark1 } from '../XMark1';

describe('Xing icon component', () => {
  it('renders correctly', () => {
    const { container } = render(<XMark1 fill="#000" height={24} width={24} />);

    expect(container.firstChild).toMatchSnapshot();
  });
});
