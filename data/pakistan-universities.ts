/**
 * Facts about universities in Pakistan shown on /universities.
 *
 * Every rank was read from the ranking publisher's own 2027 table and every
 * entry test from the official page linked beside it (December 2026). Update
 * the editions together when the next tables come out.
 *
 * `key` is "city-slug/university-slug". A name links to its calculator only
 * when that university is in the database.
 */

export const QS_RANKING = {
  name: "QS World University Rankings 2027",
  published: "18 June 2026",
  href: "https://www.topuniversities.com/world-university-rankings?countries=pk",
};

export const THE_RANKING = {
  name: "Times Higher Education World University Rankings 2027",
  published: "30 September 2026",
  href: "https://www.timeshighereducation.com/world-university-rankings/latest/world-ranking",
};

/** How many Pakistani universities Times Higher Education gave a rank or band in 2027. */
export const THE_RANKED_COUNT = 56;

export type RankedUniversity = {
  key: string;
  name: string;
  /** QS place; "=" marks a shared place. */
  qs: string;
  /** Times Higher Education place or band; null when it is not in that table. */
  the: string | null;
};

/** All the Pakistani universities in the QS table, in its order. */
export const TOP_UNIVERSITIES: RankedUniversity[] = [
  { key: "islamabad/quaid-i-azam-university", name: "Quaid-i-Azam University", qs: "=381", the: "551–600" },
  { key: "islamabad/nust", name: "National University of Sciences and Technology (NUST)", qs: "384", the: "601–650" },
  { key: "islamabad/pieas", name: "Pakistan Institute of Engineering and Applied Sciences (PIEAS)", qs: "=560", the: null },
  { key: "lahore/punjab-university", name: "University of the Punjab", qs: "=588", the: "801–1000" },
  { key: "lahore/lums", name: "Lahore University of Management Sciences (LUMS)", qs: "=608", the: "1001–1200" },
  { key: "faisalabad/university-of-agriculture-faisalabad", name: "University of Agriculture Faisalabad", qs: "=629", the: "701–800" },
  { key: "islamabad/comsats-islamabad", name: "COMSATS University Islamabad", qs: "=639", the: "651–700" },
  { key: "faisalabad/gcu-faisalabad", name: "Government College University Faisalabad", qs: "=691", the: "801–1000" },
  { key: "lahore/uet-lahore", name: "University of Engineering and Technology (UET) Lahore", qs: "791–800", the: "1201–1400" },
  { key: "karachi/aga-khan-university", name: "Aga Khan University", qs: "951–1000", the: null },
  { key: "lahore/university-of-lahore", name: "The University of Lahore", qs: "951–1000", the: "701–800" },
  { key: "peshawar/university-of-peshawar", name: "University of Peshawar", qs: "951–1000", the: "1001–1200" },
  { key: "multan/bahauddin-zakariya-university", name: "Bahauddin Zakariya University", qs: "1001–1200", the: "701–800" },
  { key: "rawalpindi/riphah-rawalpindi", name: "Riphah International University", qs: "1201–1400", the: "1001–1200" },
  { key: "karachi/university-of-karachi", name: "University of Karachi", qs: "1201–1400", the: "1601–1800" },
  { key: "lahore/umt-lahore", name: "University of Management and Technology (UMT)", qs: "1201–1400", the: "801–1000" },
  { key: "islamabad/iiui", name: "International Islamic University Islamabad", qs: "1401+", the: "801–1000" },
  { key: "bahawalpur/islamia-university-bahawalpur", name: "The Islamia University of Bahawalpur", qs: "1401+", the: "801–1000" },
];

/** The rest of Pakistan's 801–1000 band at Times Higher Education (not in the QS table). */
export const THE_ALSO_801_1000: Array<{ key: string; name: string }> = [
  { key: "mardan/awkum-mardan", name: "Abdul Wali Khan University Mardan" },
  { key: "islamabad/air-university", name: "Air University" },
  { key: "", name: "Ghulam Ishaq Khan Institute (GIKI)" },
  { key: "", name: "Gomal University" },
  { key: "lahore/gcu-lahore", name: "Government College University Lahore" },
  { key: "", name: "Iqra University" },
  { key: "lahore/ucp-lahore", name: "University of Central Punjab" },
  { key: "", name: "UET Taxila" },
  { key: "gujrat/university-of-gujrat", name: "University of Gujrat" },
  { key: "", name: "University of Malakand" },
  { key: "lahore/uvas-lahore", name: "University of Veterinary and Animal Sciences Lahore" },
];

/** Groups of `universityType` values, by a university's main focus. */
export const FIELD_GROUPS: Array<{ label: string; types: string[] }> = [
  { label: "Medical", types: ["Medical"] },
  { label: "Engineering", types: ["Engineering"] },
  { label: "Computing and IT", types: ["IT"] },
  { label: "Business", types: ["Business"] },
  { label: "Agriculture and veterinary", types: ["Agriculture", "Veterinary"] },
];

export const ENTRY_TESTS: Array<{ name: string; usedFor: string; source: { label: string; href: string } }> = [
  {
    name: "MDCAT",
    usedFor:
      "MBBS and BDS. The Pakistan Medical and Dental Council (PM&DC) runs it through one university in each province, such as UHS in Punjab.",
    source: { label: "pmdc.pk", href: "https://pmdc.pk/" },
  },
  {
    name: "NET",
    usedFor: "Undergraduate admission to NUST. NUST also has a route for SAT and ACT scores.",
    source: { label: "ugadmissions.nust.edu.pk", href: "https://ugadmissions.nust.edu.pk/" },
  },
  {
    name: "ECAT",
    usedFor:
      "Engineering degrees in Punjab, at public and private institutions, and some computing and other programmes at UET Lahore.",
    source: { label: "ecat.uet.edu.pk", href: "https://ecat.uet.edu.pk/General/Ecat" },
  },
  {
    name: "ETEA test",
    usedFor: "UET Peshawar. The Khyber Pakhtunkhwa testing agency, ETEA, runs it.",
    source: {
      label: "UET Peshawar prospectus 2026-27",
      href: "https://www.uetpeshawar.edu.pk/wp-content/uploads/2026/08/UG-Prospectus-2026-27-17-08-2026.pdf",
    },
  },
  {
    name: "FAST test",
    usedFor:
      "Engineering and computing at FAST-NUCES. You can apply with its own test, the SAT, or an NTS NAT test instead.",
    source: { label: "nu.edu.pk", href: "https://www.nu.edu.pk/Admissions/EligibilityCriteria" },
  },
];
