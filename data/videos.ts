import type { ArtId } from "@/data/articles/types";

/**
 * SetGPA's YouTube videos shown on the guides page, newest first. The first one
 * is shown at the top. To add one, put its picture (1280x720) in public/videos
 * and add an entry at the top; without a picture, give it `art` instead.
 */
export interface SiteVideo {
  /** The part after youtu.be/ in the video's address. */
  id: string;
  title: string;
  summary: string;
  length: string;
  /** Length in seconds and upload time, for search engines. */
  seconds: number;
  uploaded: string;
  image?: string;
  art?: ArtId;
  /** Required by the licence of any photo used in the picture. */
  credits: Array<{ label: string; href: string }>;
  licence?: string;
}

export const videos: SiteVideo[] = [
  {
    id: "jPrn0IYHKNE",
    title: "How 60% marks can beat 90% in engineering admission",
    summary:
      "NUST merit explained with two example students, and why the same marks give the opposite result at FAST. In Urdu. Rules were checked in December 2026 and can change.",
    length: "3 min 15 sec",
    seconds: 195,
    uploaded: "2026-12-28T08:12:04+00:00",
    image: "/videos/nust-60-beats-90.jpg",
    credits: [],
    licence: "The picture is AI-generated.",
  },
  {
    id: "hFjX5CbGoYI",
    title: "How to calculate GPA with credit hours (4.0 scale)",
    summary: "Why an A and a B can give 3.75 in one semester and 3.25 in another, shown with two worked examples.",
    length: "3 min 38 sec",
    seconds: 218,
    uploaded: "2026-12-25T17:30:34+00:00",
    art: "credits",
    credits: [],
  },
  {
    id: "g0rgIWcRVrs",
    title: "How to calculate aggregate for NUST, UET and FAST",
    summary:
      "Why the same marks give a different merit result at two universities, with the formulas for NUST, UET Lahore, FAST and COMSATS. Rules were checked in December 2026 and can change.",
    length: "4 min 28 sec",
    seconds: 268,
    uploaded: "2026-12-25T17:13:09+00:00",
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
