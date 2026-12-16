import { Gallery } from './Gallery';

const meta = {
  component: Gallery,
};
const Default = {
  args: {
    images: [
      {
        alt: 'Image alt tag',
        src: '/path/to/image.jpg',
        width: 640,
      },
    ],
  },
};

export { Default };
export default meta;
