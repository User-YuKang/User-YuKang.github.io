export interface Project {
  title: string;
  description: string;
  postscript?: string;
  links?: { label: string; url: string }[];
  image?: {
    src: string;
    alt: string;
  };
}

// Replace these sample entries with project details and image paths as work is ready to share.
export const projects: Project[] = [
  {
    title: 'ARES',
    description: 'My undergraduate senior project!!!! I was the Guidance and Navigation lead. We built a decentralized system that let our rovers work together to find a target in an unknown environment while avoiding obstacles.',
    links: [
      {
        label: 'View on CU Boulder',
        url: 'https://www.colorado.edu/aerospace/academics/undergraduates/senior-design-projects/2025-2026/autonomous-rover-exploration-system-ares',
      },
      {
        label: 'View on GitHub',
        url: 'https://github.com/Senior-Design-Project-ARES/ares-main',
      },
    ],
    image: {
      src: '/projects/ares.jpg',
      alt: 'ARES four-wheeled rover prototype on a workshop floor',
    },
  },
  {
    title: 'Sun Sync Alarm Clock',
    description: 'I wanted to wake up around sunrise and still get enough sleep, so I built an alarm clock that lets me set alarms relative to sunrise. I later added support for noon and sunset. Now I can set a bedtime reminder eight and a half hours before sunrise.',
    postscript: 'The clock uses GPS to determine my location and NOAA’s sunrise equation to calculate the local sunrise time.',
    image: {
      src: '/projects/microavionic.png',
      alt: 'EasyPIC PRO v7 development board with a blue LCD showing elapsed time',
    },
  },
  {
    title: 'Project 03',
    description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  },
];
