import type { Metadata } from 'next';

import { Gallery, Grid, Section } from '@/components';

const metadata: Metadata = {
  title: 'Galerie',
};

function GalleryPage() {
  return (
    <Section>
      <Grid>
        <Gallery
          images={[
            {
              alt: 'Rolle: Alice',
              height: 224,
              src: 'nicolebunge.com/gallery/alice.jpg',
              width: 336,
            },
            {
              alt: 'Rolle: Berliner',
              height: 573,
              src: 'nicolebunge.com/gallery/berliner.jpg',
              width: 459,
            },
            {
              alt: 'Rolle: Goth',
              height: 420,
              src: 'nicolebunge.com/gallery/goth.jpg',
              width: 336,
            },
            {
              alt: 'Theater Kompagnie Stuttgart',
              height: 213,
              src: 'nicolebunge.com/gallery/kompagnie-1.jpg',
              width: 213,
            },
            {
              alt: 'Theater Kompagnie Stuttgart',
              height: 465,
              src: 'nicolebunge.com/gallery/kompagnie-2.jpg',
              width: 581,
            },
            {
              alt: 'Rolle: Das tote Mädchen',
              height: 573,
              src: 'nicolebunge.com/gallery/das-tote-maedchen.jpg',
              width: 459,
            },
          ]}
        />
      </Grid>
    </Section>
  );
}

export { metadata };
export default GalleryPage;
