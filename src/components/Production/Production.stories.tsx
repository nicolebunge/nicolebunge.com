import { Production } from './Production';

const meta = {
  component: Production,
};
const Default = {
  args: {
    directors: [
      {
        name: 'Wolfgang Rumpf',
      },
    ],
    id: '12345678-9012-3456-7890-123456789012',
    name: 'Erbarmen',
    organization: {
      name: 'Berliner Kriminal Theater',
      slug: 'berliner-kriminal-theater',
      url: 'https://www.kriminaltheater.de',
    },
    role: 'Lis Sørensen',
  },
};

export { Default };
export default meta;
