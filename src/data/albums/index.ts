// Every album on the site, in the order they appear at /gallery: the old
// photographs first, then the reunions oldest to newest.
//
// To add one: create its data file in this folder exporting an Album as its
// default, then add it to the list below in date order. The page at
// /gallery/<slug> and the card on /gallery both come for free; photo counts are
// derived so they can't drift.

import type { Album } from './types.ts';
import { photosOf } from './types.ts';
import historical from './historical.ts';
import campus from './campus.ts';
import reunion2006 from './reunion2006.ts';
import reunion2013 from './reunion2013.ts';
import reunion2014 from './reunion2014.ts';
import reunion2015 from './reunion2015.ts';
import reunion2016 from './reunion2016.ts';
import reunion2024 from './reunion2024.ts';
import reunion2026 from './reunion2026.ts';
import vasanthaMaryland from './vasantha-maryland.ts';
import ourTeachers from './our-teachers.ts';

export type { Album, AlbumPhoto, AlbumSection, AlbumVideo } from './types.ts';
export { photosOf } from './types.ts';

export const albums: Album[] = [
  historical,
  campus,
  reunion2006,
  reunion2013,
  reunion2014,
  reunion2015,
  reunion2016,
  reunion2024,
  vasanthaMaryland,
  ourTeachers,
  reunion2026,
];

export const albumBySlug = (slug: string): Album | undefined =>
  albums.find((a) => a.slug === slug);

export const photoCount = (album: Album): number => photosOf(album).length;

const plural = (n: number, noun: string) => `${n} ${noun}${n === 1 ? '' : 's'}`;

/** "40 photos", or "40 photos, 10 videos" for albums that have any. */
export const countLabel = (album: Album): string => {
  const videos = album.videos?.length ?? 0;
  const photos = plural(photoCount(album), 'photo');
  return videos ? `${photos}, ${plural(videos, 'video')}` : photos;
};
