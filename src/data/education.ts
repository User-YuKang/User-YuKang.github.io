export interface EducationEntry {
  id: string;
  stage: string;
  schoolName?: string;
  location?: string;
  dates?: string;
  note?: string;
  image?: {
    src: string;
    alt: string;
    scale?: number;
    offsetY?: number;
  };
  imageSide: 'left' | 'right';
  imageSize: 'small' | 'medium' | 'large';
  spacingAfter: 'close' | 'normal' | 'wide';
  pathStage?: string;
}

// Edit the six entries here. Leave image unset to show the placeholder.
export const educationEntries: EducationEntry[] = [
  {
    id: 'masters',
    stage: 'M.S. in Aerospace Engineering',
    schoolName: 'University of Colorado Boulder',
    dates: 'Aug 2026 – Present',
    image: {
      src: '/education/cu-boulder-stacked.jpg',
      alt: 'CU Boulder logo',
      scale: 0.9,
    },
    imageSide: 'left',
    imageSize: 'medium',
    spacingAfter: 'wide',
  },
  {
    id: 'cu-boulder',
    stage: 'B.S. in Aerospace Engineering',
    schoolName: 'University of Colorado Boulder',
    dates: 'Aug 2022 – May 2026',
    note: 'Minors in Electrical Engineering and Japanese.',
    image: {
      src: '/education/cu-boulder-stacked.jpg',
      alt: 'CU Boulder logo',
      scale: 0.9,
    },
    imageSide: 'right',
    imageSize: 'medium',
    spacingAfter: 'close',
    pathStage: 'Transferred after one year',
  },
  {
    id: 'chicago',
    stage: 'B.S. in Aerospace Engineering',
    schoolName: 'Illinois Institute of Technology',
    location: 'Chicago',
    dates: 'Aug 2021 – May 2022',
    image: {
      src: '/education/illinois-tech-seal.png',
      alt: 'Illinois Institute of Technology seal',
    },
    imageSide: 'left',
    imageSize: 'medium',
    spacingAfter: 'wide',
    pathStage: 'First year',
  },
  {
    id: 'secondary',
    stage: 'Secondary School',
    schoolName: 'Hin Hua High School',
    dates: 'Jan 2015 – Dec 2020',
    image: {
      src: '/education/hin-hua.png',
      alt: 'Hin Hua High School crest',
      offsetY: 4,
    },
    imageSide: 'right',
    imageSize: 'medium',
    spacingAfter: 'normal',
  },
  {
    id: 'primary',
    stage: 'Primary School',
    schoolName: "Sekolah Jenis Kebangsaan (Cina) Pandamaran 'B'",
    dates: 'Jan 2009 – Dec 2014',
    image: {
      src: '/education/pandamaran-b.jpg',
      alt: 'SJK(C) Pandamaran B crest',
      scale: 1.2,
    },
    imageSide: 'left',
    imageSize: 'medium',
    spacingAfter: 'wide',
  },
  {
    id: 'kindergarten',
    stage: 'Kindergarten',
    schoolName: 'Dragonfly Kindergarten',
    dates: 'Jan 2006 – Dec 2008',
    note: 'It has since closed.',
    image: {
      src: '/education/kindergarten.jpg',
      alt: 'Cartoon dragonfly with red and pink wings',
    },
    imageSide: 'right',
    imageSize: 'medium',
    spacingAfter: 'normal',
  },
];
