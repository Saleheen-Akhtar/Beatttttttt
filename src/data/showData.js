export const showTypes = [
  {
    id: 'flute-fusion',
    slug: 'flute-fusion',
    title: 'Flute Fusion',
    cardDescription: 'A pure rhythmic aura created by playing Indian melody using percussion from all around the world.',
    fullDescription: 'Consists of 6-8 artists on stage that play several instruments like Djembe, Darbouka, Didgeridoo, Congo, Dun Dun Drums, Flute, Drum kit, Brazil drum, tamate, Chande and several side percussion along with cymbals, creating a pure rhythmic aura by playing Indian melody using percussion from all around the world. This creates a fusion of western rhythms and Indian melody leaving the viewers mesmerized.',
    heroImage: '/images/live/flute-fusion.webp',
    mediaLink: 'https://drive.google.com/drive/folders/1YsDWWyZWExfwH7IlHyGNXINr4XNiRGp1',
    align: 'left',
    duration: '45-90 minutes',
    idealFor: 'Corporate get togethers and stage events where the motto is to watch and be entertained',
    highlights: ['6-8 artists on stage', 'Fusion of western rhythms and Indian melody', 'Features Djembe, Darbouka, Didgeridoo, Flute and more'],
    gallery: [
      '/images/live/flute-fusion.webp',
      '/images/live/private-wedding.webp',
      '/images/live/flute-fusion-2.webp'
    ],
    faqs: [
      { question: 'Can this format be fully acoustic?', answer: 'Yes. We can run this set unplugged for intimate spaces or add light reinforcement for large venues.' },
      { question: 'Do you support custom entrance pieces?', answer: 'Absolutely. We can prepare a custom flute-led entrance, first dance, or welcome score.' }
    ]
  },
  {
    id: 'drum-circle',
    slug: 'drum-circle',
    title: 'Drum Circle',
    cardDescription: 'A workshop type event that makes the audience interact throughout the sessions.',
    fullDescription: 'Consists of 2-6 artists (depending upon the size of the audience) on stage while everyone in the audience gets their own drum. This is a workshop type event that makes the audience interact throughout the sessions. All the people play drums along with the artists on stage creating several different rhythms and providing a good exercise session to the bodies of the audience.',
    heroImage: '/images/live/drum-circle.webp',
    mediaLink: 'https://drive.google.com/drive/folders/14iqZ8zuTiPTlLasgg7LmVp6bz7jwX4vj',
    align: 'right',
    duration: '30-75 minutes',
    idealFor: 'Get togethers, corporate gatherings, weddings, etc. where everyone can participate',
    highlights: ['2-6 artists leading the session', 'Everyone in the audience gets their own drum', 'Interactive rhythm creation and exercise'],
    gallery: [
      '/images/live/drum-circle.webp',
      '/images/live/drum-workshop.webp',
      '/images/live/drum-circle-2.webp'
    ],
    faqs: [
      { question: 'How many participants can join?', answer: 'From 15 to 500+ participants. We scale with additional facilitators and instruments.' },
      { question: 'Do attendees need experience?', answer: 'Not at all. This format is beginner-friendly and accessible to all age groups.' }
    ]
  },
  {
    id: 'dj-x-percussion',
    slug: 'dj-x-percussion',
    title: 'DJ X Percussion',
    cardDescription: 'A fusion that provides a lively touch to the DJ night and fills the whole crowd with energy.',
    fullDescription: 'Consists of 2-6 artists depending on the client’s requirement. This is a setup where the client books the DJ separately and we come with our percussion and mix the percussion rhythms along with the DJ tracks. This is a fusion that provides a lively touch to the DJ night and fills the whole crowd with energy.',
    heroImage: '/images/live/dj-percussion.webp',
    mediaLink: 'https://drive.google.com/drive/folders/1ZrlbT8I60V6ULuKDBSLx-clOfD8dik4O',
    align: 'left',
    duration: '60-120 minutes',
    idealFor: 'Parties, Clubs, Sangeet, Corporate Parties, etc. where the audience wants to dance',
    highlights: ['2-6 artists mixing live percussion with DJ tracks', 'High-energy fusion for dancefloors', 'Flexible and scalable setup based on requirements'],
    gallery: [
      '/images/live/dj-percussion.webp',
      '/images/live/dj-gallery-1.webp',
      '/images/live/dj-gallery-2.webp'
    ],
    faqs: [
      { question: 'Can we provide our own DJ?', answer: 'Yes. Our percussionists can collaborate with your DJ and sync to your planned set.' },
      { question: 'Is stage production included?', answer: 'We provide input for lighting cues and stage flow; full production can be coordinated with your vendor.' }
    ]
  }
];

export const showTypeMap = Object.fromEntries(showTypes.map((show) => [show.slug, show]));
