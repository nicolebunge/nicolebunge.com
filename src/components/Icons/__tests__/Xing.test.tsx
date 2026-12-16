import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Xing4 } from '../Xing4';

describe('Xing icon component', () => {
  it('renders correctly', () => {
    const { container } = render(<Xing4 fill="#000" height={24} width={24} />);

    expect(container.firstChild).toMatchSnapshot();
  });
});
