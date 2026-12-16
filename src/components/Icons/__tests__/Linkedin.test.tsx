import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Linkedin4 } from '../Linkedin4';

describe('Linkedin icon component', () => {
  it('renders correctly', () => {
    const { container } = render(<Linkedin4 fill="#000" height={24} width={24} />);

    expect(container.firstChild).toMatchSnapshot();
  });
});
