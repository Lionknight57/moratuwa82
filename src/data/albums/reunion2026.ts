// The "Reunion 2026" album — the batch reunion at Seethawaka Miracle Nature
// Resort, Avissawella, on 19 December 2026.
//
// Built by hand from WhatsApp photos. The filenames carry the time they were
// *sent*, in the sender's or receiver's time zone, not when they were taken, so
// the photos are grouped by what they show. Names are added only
// when supplied by someone who can recognise the faces.
//
// sourceDir is a local folder, not a permanent home — pass SOURCE_DIR=<path> to
// `npm run upload` if the originals move. It also holds exact
// duplicates (sent twice), which are left out here.

import type { Album } from './types.ts';

const album: Album = {
  slug: 'reunion2026',
  title: 'Reunion 2026',
  summary: 'The batch reunion at Seethawaka Miracle Nature Resort, Avissawella, 19 December 2026.',
  cover: 'reunion2026/group-steps',
  intro:
    'The batch met at Seethawaka Miracle Nature Resort, Avissawella, on ' +
    '19 December 2026.',
  sourceDir: 'C:/Dell/Setawaka2026',
  sections: [
    {
      title: 'Group photographs',
      photos: [
        {
          publicId: 'reunion2026/group-steps',
          sourceFile: 'WhatsApp Image 2026-12-19 at 7.26.45 AM.jpeg',
          // Names supplied by the batch, 19 Dec 2026; row counts match the photo.
          caption:
            'Batchmates\n' +
            'Front row L-R: Pani Patrick Piyasena, Jayalath Warnakulasuriya, Rohitha Swarna, ' +
            'Deepa Liyanagama, Jayantha Gunathilake, Gamini Ranaweera, Ranjith Salgado, ' +
            'Kolita Weerasekera, Nimal Gunarathne\n' +
            'Middle row L-R: Nihal Hettiarachchi, Mohan Silva, Ariyadasa Abeywickrama, ' +
            'Denzil Lokuliyana, Priyantha Mendis, Ranjith Wijegunasekera, Senaka Wijesinghe, ' +
            'Rohitha Fernando\n' +
            'Top row L-R: Ruwan Weerasekera, Ananda Rajakaruna, Lakshman Joseph, Saman Gamage, ' +
            'Jinasiri Samarakoon, Harischandra Liyanagamage',
        },
        {
          publicId: 'reunion2026/group-full',
          sourceFile: 'WhatsApp Image 2026-12-19 at 7.26.44 AM.jpeg',
          // Men placed by matching clothes to the named Batchmates photo. The other
          // 11 ladies in the front row still need names from the batch.
          caption:
            'Batchmates and Spouses\n' +
            'Front row: Deepa Liyanagama (5th from left)\n' +
            'Middle rows L-R: Nihal Hettiarachchi, Pani Patrick Piyasena, Ariyadasa Abeywickrama, ' +
            'Jayalath Warnakulasuriya, Denzil Lokuliyana, Rohitha Swarna, Priyantha Mendis, ' +
            'Jayantha Gunathilake, Ranjith Wijegunasekera, Gamini Ranaweera, Senaka Wijesinghe, ' +
            'Ranjith Salgado, Rohitha Fernando, Kolita Weerasekera, Nimal Gunarathne\n' +
            'Back row L-R: Mohan Silva, Ruwan Weerasekera, Ananda Rajakaruna, Lakshman Joseph, ' +
            'Saman Gamage, Jinasiri Samarakoon, Harischandra Liyanagamage',
        },
        {
          publicId: 'reunion2026/ladies-poolside',
          sourceFile: 'WhatsApp Image 2026-12-19 at 7.03.43 AM.jpeg',
          caption: 'By the pool.',
        },
        {
          publicId: 'reunion2026/ladies-bench',
          sourceFile: 'WhatsApp Image 2026-12-20 at 7.04.01 AM (1).jpeg',
          caption: 'By the pool.',
        },
        {
          publicId: 'reunion2026/ladies-pool-edge',
          sourceFile: 'WhatsApp Image 2026-12-20 at 7.04.01 AM.jpeg',
          caption: 'By the pool.',
        },
        {
          publicId: 'reunion2026/three-on-wall',
          sourceFile: 'WhatsApp Image 2026-12-19 at 6.38.20 AM.jpeg',
          caption: 'Civil Engineering Professors\nRuwan, Priyantha M and Kolita',
        },
      ],
    },
    {
      title: 'Around the grounds',
      photos: [
        {
          publicId: 'reunion2026/resort-sign',
          sourceFile: 'WhatsApp Image 2026-12-20 at 7.05.32 AM (1).jpeg',
          caption: 'Seethawaka Miracle Nature Resort.',
        },
        {
          publicId: 'reunion2026/waterfall',
          sourceFile: 'WhatsApp Image 2026-12-18 at 11.44.36 PM.jpeg',
          caption: 'The waterfall.',
        },
        {
          publicId: 'reunion2026/arrival-path',
          sourceFile: 'WhatsApp Image 2026-12-18 at 11.44.40 PM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/steps-1',
          sourceFile: 'WhatsApp Image 2026-12-18 at 11.44.38 PM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/steps-2',
          sourceFile: 'WhatsApp Image 2026-12-18 at 11.44.37 PM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/steps-3',
          sourceFile: 'WhatsApp Image 2026-12-19 at 12.27.56 AM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/stairway',
          sourceFile: 'WhatsApp Image 2026-12-19 at 12.27.57 AM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/path-1',
          sourceFile: 'WhatsApp Image 2026-12-18 at 11.44.42 PM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/path-2',
          sourceFile: 'WhatsApp Image 2026-12-18 at 11.44.44 PM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/path-3',
          sourceFile: 'WhatsApp Image 2026-12-18 at 11.44.49 PM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/selfie',
          sourceFile: 'WhatsApp Image 2026-12-20 at 7.04.03 AM (1).jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/two-on-steps',
          sourceFile: 'WhatsApp Image 2026-12-20 at 7.04.05 AM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/among-the-shelters',
          sourceFile: 'WhatsApp Image 2026-12-20 at 7.04.04 AM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/by-the-stream',
          sourceFile: 'WhatsApp Image 2026-12-19 at 1.08.23 AM.jpeg',
          caption: 'By the stream.',
        },
        {
          publicId: 'reunion2026/places-board',
          sourceFile: 'WhatsApp Image 2026-12-20 at 7.05.32 AM.jpeg',
          caption: 'Places to visit around Seethawaka.',
        },
        {
          publicId: 'reunion2026/pool',
          sourceFile: 'WhatsApp Image 2026-12-19 at 7.03.44 AM.jpeg',
          caption: 'The swimming pool.',
        },
      ],
    },
    {
      title: 'The get-together',
      photos: [
        {
          publicId: 'reunion2026/moving-chairs',
          sourceFile: 'WhatsApp Image 2026-12-20 at 7.04.03 AM.jpeg',
          caption: 'Moving the chairs.',
        },
        {
          publicId: 'reunion2026/gathering-1',
          sourceFile: 'WhatsApp Image 2026-12-19 at 12.19.50 AM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/gathering-2',
          sourceFile: 'WhatsApp Image 2026-12-19 at 12.19.52 AM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/gathering-3',
          sourceFile: 'WhatsApp Image 2026-12-19 at 12.19.55 AM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/gathering-4',
          sourceFile: 'WhatsApp Image 2026-12-19 at 12.19.57 AM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/gathering-5',
          sourceFile: 'WhatsApp Image 2026-12-19 at 7.03.48 AM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/gathering-6',
          sourceFile: 'WhatsApp Image 2026-12-19 at 12.28.27 AM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/gathering-7',
          sourceFile: 'WhatsApp Image 2026-12-19 at 12.28.28 AM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/gathering-8',
          sourceFile: 'WhatsApp Image 2026-12-19 at 12.28.29 AM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/gathering-9',
          sourceFile: 'WhatsApp Image 2026-12-19 at 12.28.29 AM (1).jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/gathering-10',
          sourceFile: 'WhatsApp Image 2026-12-19 at 12.31.43 AM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/on-the-phone',
          sourceFile: 'WhatsApp Image 2026-12-20 at 7.04.02 AM.jpeg',
          caption: '',
        },
      ],
    },
    {
      title: 'Food and conversation',
      photos: [
        {
          publicId: 'reunion2026/barbecue-1',
          sourceFile: 'WhatsApp Image 2026-12-18 at 11.44.38 PM (1).jpeg',
          caption: 'At the barbecue.',
        },
        {
          publicId: 'reunion2026/barbecue-2',
          sourceFile: 'WhatsApp Image 2026-12-19 at 7.03.42 AM.jpeg',
          caption: 'The barbecue.',
        },
        {
          publicId: 'reunion2026/table-1',
          sourceFile: 'WhatsApp Image 2026-12-19 at 7.03.50 AM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/table-2',
          sourceFile: 'WhatsApp Image 2026-12-19 at 7.03.44 AM (1).jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/table-3',
          sourceFile: 'WhatsApp Image 2026-12-19 at 7.03.51 AM.jpeg',
          caption: '',
        },
        {
          publicId: 'reunion2026/lounge',
          sourceFile: 'WhatsApp Image 2026-12-19 at 7.03.52 AM.jpeg',
          caption: '',
        },
      ],
    },
  ],
  videos: [
    {
      publicId: 'reunion2026/video-resort',
      sourceFile: 'WhatsApp Video 2026-12-19 at 7.02.58 AM.mp4',
      caption: 'Arriving at the resort.',
    },
    {
      publicId: 'reunion2026/video-grounds-1',
      sourceFile: 'WhatsApp Video 2026-12-19 at 4.45.34 AM.mp4',
      caption: 'Around the grounds.',
    },
    {
      publicId: 'reunion2026/video-grounds-2',
      sourceFile: 'WhatsApp Video 2026-12-19 at 4.58.15 AM - upright minus 1s.mp4',
      caption: 'Around the grounds.',
    },
    {
      publicId: 'reunion2026/video-steps-1',
      sourceFile: 'WhatsApp Video 2026-12-19 at 4.47.05 AM.mp4',
      caption: 'Coming down the steps.',
    },
    {
      publicId: 'reunion2026/video-steps-2',
      sourceFile: 'WhatsApp Video 2026-12-19 at 4.48.05 AM.mp4',
      caption: 'Coming down the steps.',
    },
    {
      publicId: 'reunion2026/video-steps-3',
      sourceFile: 'WhatsApp Video 2026-12-20 at 7.04.07 AM (1).mp4',
      caption: 'Coming down the steps.',
    },
    {
      publicId: 'reunion2026/video-gathering-1',
      sourceFile: 'WhatsApp Video 2026-12-20 at 7.04.05 AM.mp4',
      caption: 'At the get-together.',
    },
    {
      publicId: 'reunion2026/video-gathering-2',
      sourceFile: 'WhatsApp Video 2026-12-20 at 7.04.07 AM.mp4',
      caption: 'At the microphone.',
    },
    {
      publicId: 'reunion2026/video-gathering-3',
      sourceFile: 'WhatsApp Video 2026-12-20 at 7.04.06 AM.mp4',
      caption: 'At the microphone.',
    },
    {
      publicId: 'reunion2026/video-gathering-4',
      sourceFile: 'WhatsApp Video 2026-12-20 at 7.05.22 AM.mp4',
      caption: 'At the microphone.',
    },
  ],
};

export default album;
