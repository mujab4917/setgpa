/**
 * SetGPA's YouTube videos shown on the site, newest first. To add one, put its
 * picture (1280x720) in public/videos and add an entry at the top.
 */
export interface SiteVideo {
  /** The part after youtu.be/ in the video's address. */
  id: string;
  title: string;
  summary: string;
  length: string;
  image: string;
  /** Required by the licence of any photo used in the picture. */
  credits: Array<{ label: string; href: string }>;
  licence?: string;
}

export const videos: SiteVideo[] = [
  {
    id: "g0rgIWcRVrs",
    title: "How to calculate aggregate for NUST, UET and FAST",
    summary:
      "Why the same marks give a different merit result at two universities, with the formulas for NUST, UET Lahore, FAST and COMSATS. Rules were checked in December 2026 and can change.",
    length: "4 min 28 sec",
    image: "/videos/aggregate-same-marks.jpg",
    credits: [
      { label: "NUST SMME building by Ravian388, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:SMME.jpg" },
      {
        label: "UET Lahore Auditorium by S zillayali, CC BY-SA 3.0",
        href: "https://commons.wikimedia.org/wiki/File:UET_Lahore_Auditorium.jpg",
      },
    ],
    licence: "Cropped and colours adjusted. The picture is shared under CC BY-SA 4.0.",
  },
];
