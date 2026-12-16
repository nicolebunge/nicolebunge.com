import type { ImageProps as NextImageProps } from 'next/image';

import NextImage from 'next/image';

type ImageProps = NextImageProps;

function Image(props: ImageProps) {
  const { alt, ...otherProps } = props;

  return <NextImage alt={alt} {...otherProps} height={100} />;
}

export type { ImageProps };
export { Image };
