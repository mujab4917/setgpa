/**
 * SINDH UNIVERSITIES
 *
 * Karachi, Hyderabad, Jamshoro, Sukkur and Larkana.
 */

import type { SeedUniversity } from "./types";

export const sindhUniversities: SeedUniversity[] = [
  // ------------------------------- KARACHI -------------------------------
  {
    citySlug: "karachi",
    name: "University of Karachi",
    shortName: "Karachi University",
    slug: "university-of-karachi",
    campus: "Main Campus, University Road",
    website: "https://uok.edu.pk",
    scale: "simple",
    established: 1951,
    sector: "Public",
    type: "General",
    notableFor: "One of the largest universities in Pakistan by enrolment and campus size.",
    summary:
      "One of Pakistan's largest public universities, with faculties spanning arts, science, law and pharmacy.",
    detail:
      "The University of Karachi was established in 1951 and is among the largest universities in Pakistan, teaching tens of thousands of students on a campus of over a thousand acres. It covers arts, sciences, pharmacy, law, management, education and Islamic studies, and many of Sindh's colleges are affiliated with it. Semester programmes use a four point scale, with departments publishing their own detailed rules.",
  },
  {
    citySlug: "karachi",
    name: "NED University of Engineering and Technology",
    shortName: "NED University",
    slug: "ned-university",
    campus: "Main Campus, Gulshan-e-Iqbal",
    website: "https://www.neduet.edu.pk",
    scale: "halves",
    // Grade table follows the official policy found in the grading audit (see audit/GRADING-AUDIT.md).
    customGrades: [
      { grade: "A+", gradePoint: 4.0, minPercentage: 94, maxPercentage: 100 },
      { grade: "A", gradePoint: 4.0, minPercentage: 85, maxPercentage: 94 },
      { grade: "A-", gradePoint: 3.7, minPercentage: 80, maxPercentage: 85 },
      { grade: "B+", gradePoint: 3.4, minPercentage: 75, maxPercentage: 80 },
      { grade: "B", gradePoint: 3.0, minPercentage: 70, maxPercentage: 75 },
      { grade: "B-", gradePoint: 2.7, minPercentage: 67, maxPercentage: 70 },
      { grade: "C+", gradePoint: 2.4, minPercentage: 64, maxPercentage: 67 },
      { grade: "C", gradePoint: 2.0, minPercentage: 60, maxPercentage: 64 },
      { grade: "C-", gradePoint: 1.7, minPercentage: 57, maxPercentage: 60 },
      { grade: "D+", gradePoint: 1.4, minPercentage: 54, maxPercentage: 57 },
      { grade: "D", gradePoint: 1.0, minPercentage: 50, maxPercentage: 54 },
      { grade: "F", gradePoint: 0.0, minPercentage: 0, maxPercentage: 50 },
    ],
    verified: true,
    sourceNote:
      "NED Regulations for the Semester System, Revised Notification No. Acad/34(88)/4155 dated 13 January 2025, section 7.10 (grade table with marks ranges).",
    established: 1921,
    sector: "Public",
    type: "Engineering",
    notableFor: "Pakistan's oldest engineering institution alongside UET Lahore.",
    summary:
      "Long-established public engineering university covering civil, electrical, mechanical and computing disciplines.",
    detail:
      "NED University of Engineering and Technology began in 1921 as the NED Government Engineering College and became a university in 1977, making it one of Pakistan's oldest engineering institutions. It teaches civil, electrical, mechanical, computer, petroleum, textile and industrial engineering, along with architecture and computer science. Semester programmes use a four point scale.",
  },
  {
    citySlug: "karachi",
    name: "Institute of Business Administration Karachi",
    shortName: "IBA Karachi",
    slug: "iba-karachi",
    campus: "Main Campus, University Road",
    website: "https://www.iba.edu.pk",
    scale: "tenths",
    // Grade table follows the official policy found in the grading audit (see audit/GRADING-AUDIT.md).
    customGrades: [
      { grade: "A", gradePoint: 4.0, minPercentage: 93, maxPercentage: 101 },
      { grade: "A-", gradePoint: 3.67, minPercentage: 87, maxPercentage: 93 },
      { grade: "B+", gradePoint: 3.33, minPercentage: 82, maxPercentage: 87 },
      { grade: "B", gradePoint: 3.0, minPercentage: 77, maxPercentage: 82 },
      { grade: "B-", gradePoint: 2.67, minPercentage: 72, maxPercentage: 77 },
      { grade: "C+", gradePoint: 2.33, minPercentage: 68, maxPercentage: 72 },
      { grade: "C", gradePoint: 2.0, minPercentage: 64, maxPercentage: 68 },
      { grade: "C-", gradePoint: 1.67, minPercentage: 60, maxPercentage: 64 },
      { grade: "F", gradePoint: 0.0, minPercentage: 0, maxPercentage: 60 },
    ],
    verified: true,
    sourceNote:
      "IBA Karachi Grading Plan (effective Spring 2010) and Examination Department pages.",
    established: 1955,
    sector: "Public",
    type: "Business",
    notableFor: "The oldest business school in Pakistan, founded with support from Wharton.",
    summary:
      "Business school with programmes in management, economics, computer science and social sciences.",
    detail:
      "The Institute of Business Administration Karachi was established in 1955 with support from the Wharton School, making it the oldest business school in Pakistan and one of the oldest outside North America. Alongside business administration it teaches computer science, economics, accounting and social sciences. Courses run on a semester system with plus and minus grades.",
  },
  {
    citySlug: "karachi",
    name: "Aga Khan University",
    shortName: "AKU",
    slug: "aga-khan-university",
    campus: "Stadium Road Campus",
    website: "https://www.aku.edu",
    scale: "thirds",
    established: 1983,
    sector: "Private",
    type: "Medical",
    notableFor: "Pakistan's highest-ranked private medical university, operating internationally.",
    summary:
      "Private international university best known for medicine, nursing and its teaching hospital.",
    detail:
      "The Aga Khan University was chartered in 1983 as Pakistan's first private university and now operates campuses across Asia, Africa and Europe. Its medical college, school of nursing and midwifery, and teaching hospital in Karachi are its best known faculties, alongside institutes for educational development and human development.",
  },
  {
    citySlug: "karachi",
    name: "Dow University of Health Sciences",
    shortName: "DUHS",
    slug: "dow-university",
    campus: "Ojha Campus",
    website: "https://www.duhs.edu.pk",
    scale: "simple",
    established: 1945,
    sector: "Public",
    type: "Medical",
    notableFor: "Sindh's principal public medical university, built around Dow Medical College.",
    summary:
      "Public medical university with programmes in medicine, dentistry and allied health sciences.",
    detail:
      "Dow University of Health Sciences was formed in 2003 around Dow Medical College, which dates to 1945. It covers medicine, dentistry, nursing, pharmacy, physical therapy and allied health sciences across several campuses and teaching hospitals in Karachi. Assessment differs between professional and semester-based programmes.",
  },
  {
    citySlug: "karachi",
    name: "FAST-NUCES Karachi",
    shortName: "FAST Karachi",
    slug: "fast-nuces-karachi",
    campus: "Main Campus, St-4 Sector 17-D, National Highway",
    website: "https://khi.nu.edu.pk",
    scale: "thirds",
    // Grade table follows the official policy found in the grading audit (see audit/GRADING-AUDIT.md).
    customGrades: [
      { grade: "A+", gradePoint: 4.0 },
      { grade: "A", gradePoint: 4.0 },
      { grade: "A-", gradePoint: 3.67 },
      { grade: "B+", gradePoint: 3.33 },
      { grade: "B", gradePoint: 3.0 },
      { grade: "B-", gradePoint: 2.67 },
      { grade: "C+", gradePoint: 2.33 },
      { grade: "C", gradePoint: 2.0 },
      { grade: "C-", gradePoint: 1.67 },
      { grade: "D+", gradePoint: 1.33 },
      { grade: "D", gradePoint: 1.0 },
      { grade: "F", gradePoint: 0.0 },
    ],
    verified: true,
    sourceNote:
      "FAST-NUCES Undergraduate Academic Rules and Regulations, June 2026 (nu.edu.pk). The handbook is issued centrally for all campuses and publishes grade points without marks ranges.",
    established: 2000,
    sector: "Private",
    type: "IT",
    notableFor: "A leading computing campus in Karachi.",
    summary:
      "Karachi campus of the National University of Computer and Emerging Sciences.",
    detail:
      "FAST-NUCES Karachi, part of the National University of Computer and Emerging Sciences (founded 2000), offers BS programmes in computer science, artificial intelligence, data science, cyber security, software engineering, electrical engineering, business analytics and financial technologies under the university's central academic rules.",
  },
  {
    citySlug: "karachi",
    name: "Habib University",
    shortName: "Habib University",
    slug: "habib-university",
    campus: "Gulistan-e-Jauhar Campus",
    website: "https://habib.edu.pk",
    scale: "thirds",
    // Grade table follows the official policy found in the grading audit (see audit/GRADING-AUDIT.md).
    customGrades: [
      { grade: "A+", gradePoint: 4.0 },
      { grade: "A", gradePoint: 4.0 },
      { grade: "A-", gradePoint: 3.67 },
      { grade: "B+", gradePoint: 3.33 },
      { grade: "B", gradePoint: 3.0 },
      { grade: "B-", gradePoint: 2.67 },
      { grade: "C+", gradePoint: 2.33 },
      { grade: "C", gradePoint: 2.0 },
      { grade: "C-", gradePoint: 1.67 },
      { grade: "F", gradePoint: 0.0 },
    ],
    verified: true,
    sourceNote:
      "Habib University Course Catalog 2023-24, section 2.15. The catalog publishes letter grades without marks ranges.",
    established: 2014,
    sector: "Private",
    type: "Liberal Arts",
    notableFor: "A liberal arts and sciences university with a distinctive core curriculum.",
    summary:
      "Private liberal arts and sciences university with computing, engineering and humanities.",
    detail:
      "Habib University opened in 2014 and combines engineering and computer science with a required liberal core curriculum in humanities and social sciences, an unusual model in Pakistan. Grading uses a four point scale with plus and minus grades.",
  },
  {
    citySlug: "karachi",
    name: "Sir Syed University of Engineering and Technology",
    shortName: "SSUET",
    slug: "ssuet-karachi",
    campus: "University Road, Karachi",
    website: "https://www.ssuet.edu.pk",
    scale: "halves",
    // Grade table follows the official policy found in the grading audit (see audit/GRADING-AUDIT.md).
    customGrades: [
      { grade: "A", gradePoint: 4.0, minPercentage: 86, maxPercentage: 100 },
      { grade: "A-", gradePoint: 3.66, minPercentage: 80, maxPercentage: 86 },
      { grade: "B+", gradePoint: 3.33, minPercentage: 75, maxPercentage: 80 },
      { grade: "B", gradePoint: 3.0, minPercentage: 70, maxPercentage: 75 },
      { grade: "B-", gradePoint: 2.66, minPercentage: 67, maxPercentage: 70 },
      { grade: "C+", gradePoint: 2.33, minPercentage: 63, maxPercentage: 67 },
      { grade: "C", gradePoint: 2.0, minPercentage: 60, maxPercentage: 63 },
      { grade: "C-", gradePoint: 1.66, minPercentage: 57, maxPercentage: 60 },
      { grade: "D+", gradePoint: 1.3, minPercentage: 54, maxPercentage: 57 },
      { grade: "D", gradePoint: 1.0, minPercentage: 50, maxPercentage: 54 },
      { grade: "F", gradePoint: 0.0, minPercentage: 0, maxPercentage: 50 },
    ],
    verified: true,
    sourceNote:
      "SSUET Student Handbook 2022-2023, grading system for batches 2020S onwards.",
    established: 1993,
    sector: "Private",
    type: "Engineering",
    notableFor: "One of Karachi's largest private engineering universities.",
    summary:
      "Private engineering university with electronic, civil, computer and biomedical programmes.",
    detail:
      "Sir Syed University of Engineering and Technology was established in 1993 and is among Karachi's largest private engineering institutions, teaching electronic, telecommunications, computer, civil, biomedical and software engineering. Semester programmes use a four point scale.",
  },
  {
    citySlug: "karachi",
    name: "SZABIST Karachi",
    shortName: "SZABIST",
    slug: "szabist-karachi",
    campus: "Clifton Campus",
    website: "https://www.szabist.edu.pk",
    scale: "thirds",
    established: 1995,
    sector: "Private",
    type: "Business",
    notableFor: "Multi-campus private university strong in business and computing.",
    summary:
      "Private university with business, computing, media and social sciences programmes.",
    detail:
      "The Shaheed Zulfikar Ali Bhutto Institute of Science and Technology was established in 1995 and has campuses in Karachi, Islamabad, Larkana, Hyderabad and Dubai. It is best known for business administration, computing, media sciences and social sciences.",
  },
  {
    citySlug: "karachi",
    name: "Jinnah Sindh Medical University",
    shortName: "JSMU",
    slug: "jsmu-karachi",
    campus: "Rafiqui Shaheed Road",
    website: "https://www.jsmu.edu.pk",
    scale: "simple",
    established: 1973,
    sector: "Public",
    type: "Medical",
    notableFor: "Public medical university built around Sindh Medical College.",
    summary:
      "Public medical university offering medicine, dentistry and allied health programmes.",
    detail:
      "Jinnah Sindh Medical University was established in 2012 around Sindh Medical College, founded in 1973. It offers MBBS, dentistry, nursing, physiotherapy and postgraduate medical programmes with attached teaching hospitals in Karachi.",
  },
  {
    citySlug: "karachi",
    name: "Bahria University Karachi Campus",
    shortName: "Bahria Karachi",
    slug: "bahria-karachi",
    campus: "Shangrila Road, Karachi",
    website: "https://www.bahria.edu.pk",
    scale: "thirds",
    established: 2000,
    sector: "Private",
    type: "General",
    notableFor: "Multi-campus university with maritime, engineering and business programmes.",
    summary:
      "Private university campus with engineering, computing, business and health sciences.",
    detail:
      "Bahria University was chartered in 2000 and its Karachi campus offers engineering, computer science, business, psychology, maritime studies and health sciences on a semester system with a four point scale.",
  },
  {
    citySlug: "karachi",
    name: "Ziauddin University",
    shortName: "Ziauddin",
    slug: "ziauddin-university",
    campus: "Clifton Campus, Karachi",
    website: "https://zu.edu.pk",
    scale: "thirds",
    // Grade table follows the official policy found in the grading audit (see audit/GRADING-AUDIT.md).
    customGrades: [
      { grade: "A", gradePoint: 4.0, minPercentage: 85, maxPercentage: 100 },
      { grade: "A-", gradePoint: 3.66, minPercentage: 80, maxPercentage: 85 },
      { grade: "B+", gradePoint: 3.33, minPercentage: 75, maxPercentage: 80 },
      { grade: "B", gradePoint: 3.0, minPercentage: 71, maxPercentage: 75 },
      { grade: "B-", gradePoint: 2.66, minPercentage: 68, maxPercentage: 71 },
      { grade: "C+", gradePoint: 2.33, minPercentage: 64, maxPercentage: 68 },
      { grade: "C", gradePoint: 2.0, minPercentage: 61, maxPercentage: 64 },
      { grade: "C-", gradePoint: 1.66, minPercentage: 58, maxPercentage: 61 },
      { grade: "D+", gradePoint: 1.3, minPercentage: 54, maxPercentage: 58 },
      { grade: "D", gradePoint: 1.0, minPercentage: 50, maxPercentage: 54 },
      { grade: "F", gradePoint: 0.0, minPercentage: 0, maxPercentage: 50 },
    ],
    verified: true,
    sourceNote:
      "Ziauddin University Undergraduate Semester System Policy 2025 (ZU/SSP/005), Table 7. The policy excludes MBBS and BDS.",
    established: 1995,
    sector: "Private",
    type: "Medical",
    notableFor: "Private health sciences university with a large hospital network.",
    summary:
      "Private university focused on medicine, dentistry, nursing and allied health sciences.",
    detail:
      "Ziauddin University was chartered in 1995 and concentrates on health sciences, with colleges of medicine, dentistry, nursing, pharmacy and physical therapy, plus a network of teaching hospitals across Karachi.",
  },

  // ------------------------------ HYDERABAD ------------------------------
  {
    citySlug: "hyderabad",
    name: "Isra University Hyderabad",
    shortName: "Isra University",
    slug: "isra-university",
    campus: "Hala Road Campus",
    website: "https://isra.edu.pk",
    scale: "thirds",
    // Grade table follows the official policy found in the grading audit (see audit/GRADING-AUDIT.md).
    customGrades: [
      { grade: "A+", gradePoint: 4.0 },
      { grade: "A", gradePoint: 4.0 },
      { grade: "A-", gradePoint: 3.67 },
      { grade: "B+", gradePoint: 3.33 },
      { grade: "B", gradePoint: 3.0 },
      { grade: "B-", gradePoint: 2.67 },
      { grade: "C+", gradePoint: 2.33 },
      { grade: "C", gradePoint: 2.0 },
      { grade: "C-", gradePoint: 1.67 },
      { grade: "D+", gradePoint: 1.33 },
      { grade: "D", gradePoint: 1.0 },
      { grade: "F", gradePoint: 0.0 },
    ],
    established: 1997,
    sector: "Private",
    type: "Medical",
    notableFor: "Hyderabad's main private health sciences university.",
    summary:
      "Private university with medical, allied health, engineering and management programmes.",
    detail:
      "Isra University was chartered in 1997 and is Hyderabad's principal private university, with a medical college, dentistry, allied health sciences, nursing, engineering and management programmes, plus a well-known eye hospital.",
  },
  {
    citySlug: "hyderabad",
    name: "Government College University Hyderabad",
    shortName: "GCU Hyderabad",
    slug: "gcu-hyderabad",
    campus: "Hyderabad Campus",
    website: null,
    scale: "simple",
    established: 2012,
    sector: "Public",
    type: "General",
    notableFor: "Public university developed from a historic Hyderabad college.",
    summary:
      "Public university with sciences, commerce, computing and social sciences programmes.",
    detail:
      "Government College University Hyderabad was granted university status in 2012, developing from Government College Hyderabad. It offers sciences, commerce, computing, education and social sciences on a semester system with a four point scale.",
  },
  {
    citySlug: "hyderabad",
    name: "Sindh Agriculture University Tandojam",
    shortName: "SAU Tandojam",
    slug: "sindh-agriculture-university",
    campus: "Tandojam Campus",
    website: "https://www.sau.edu.pk",
    scale: "simple",
    customGrades: [
      { grade: "A", gradePoint: 4.0, minPercentage: 80, maxPercentage: 101 },
      { grade: "A-", gradePoint: 3.67, minPercentage: 73, maxPercentage: 80 },
      { grade: "B+", gradePoint: 3.33, minPercentage: 66, maxPercentage: 73 },
      { grade: "B", gradePoint: 3.0, minPercentage: 60, maxPercentage: 66 },
      { grade: "B-", gradePoint: 2.67, minPercentage: 56, maxPercentage: 60 },
      { grade: "C+", gradePoint: 2.33, minPercentage: 53, maxPercentage: 56 },
      { grade: "C", gradePoint: 2.0, minPercentage: 50, maxPercentage: 53 },
      { grade: "C-", gradePoint: 1.67, minPercentage: 46, maxPercentage: 50 },
      { grade: "D+", gradePoint: 1.33, minPercentage: 43, maxPercentage: 46 },
      { grade: "D", gradePoint: 1.0, minPercentage: 40, maxPercentage: 43 },
      { grade: "F", gradePoint: 0.0, minPercentage: 0, maxPercentage: 40 },
    ],
    verified: true,
    sourceNote:
      "SAU Rules and Regulations Governing Graduate Program Under Semester System (2018-19 onwards).",
    established: 1977,
    sector: "Public",
    type: "Agriculture",
    notableFor: "Sindh's principal agricultural university.",
    summary:
      "Sindh's main agricultural university, at Tandojam near Hyderabad.",
    detail:
      "Sindh Agriculture University Tandojam was established in 1977 from an agricultural college dating to 1940. It is the province's principal agricultural institution, with faculties in crop production, crop protection, animal husbandry, agricultural engineering and social sciences.",
  },

  // ------------------------------- JAMSHORO ------------------------------
  {
    citySlug: "jamshoro",
    name: "University of Sindh",
    shortName: "Sindh University",
    slug: "university-of-sindh",
    campus: "Allama I. I. Kazi Campus",
    website: "https://usindh.edu.pk",
    scale: "simple",
    // Grade table follows the official policy found in the grading audit (see audit/GRADING-AUDIT.md).
    customGrades: [
      { grade: "A+", gradePoint: 4.0 },
      { grade: "A", gradePoint: 3.6 },
      { grade: "B+", gradePoint: 3.2 },
      { grade: "B", gradePoint: 2.8 },
      { grade: "C+", gradePoint: 2.4 },
      { grade: "C", gradePoint: 2.0 },
      { grade: "D+", gradePoint: 1.5 },
      { grade: "D", gradePoint: 1.0 },
      { grade: "F", gradePoint: 0.0 },
    ],
    established: 1947,
    sector: "Public",
    type: "General",
    notableFor: "The oldest university in Sindh and second oldest in Pakistan.",
    summary:
      "One of Sindh's largest public universities, based at Jamshoro near Hyderabad.",
    detail:
      "The University of Sindh was established in 1947, making it the oldest university in Sindh and among the oldest in Pakistan. Its main Allama I. I. Kazi campus at Jamshoro covers arts, sciences, commerce, law, education, pharmacy and social sciences, with sub-campuses across the province. Semester programmes use a four point scale.",
  },
  {
    citySlug: "jamshoro",
    name: "Mehran University of Engineering and Technology",
    shortName: "MUET",
    slug: "mehran-university",
    campus: "Jamshoro Campus",
    website: "https://www.muet.edu.pk",
    scale: "halves",
    // Grade table follows the official policy found in the grading audit (see audit/GRADING-AUDIT.md).
    customGrades: [
      { grade: "A+", gradePoint: 4.0 },
      { grade: "A", gradePoint: 3.5 },
      { grade: "B+", gradePoint: 3.0 },
      { grade: "B", gradePoint: 2.5 },
      { grade: "C+", gradePoint: 2.0 },
      { grade: "C", gradePoint: 1.5 },
      { grade: "C-", gradePoint: 1.0 },
      { grade: "F", gradePoint: 0.0 },
    ],
    established: 1963,
    sector: "Public",
    type: "Engineering",
    notableFor: "Sindh's principal public engineering university.",
    summary:
      "Sindh's main public engineering university, located at Jamshoro.",
    detail:
      "Mehran University of Engineering and Technology began in 1963 as an engineering college and became a university in 1977. It is Sindh's principal engineering institution, teaching civil, electrical, mechanical, software, chemical, metallurgical and telecommunications engineering, plus architecture and city planning.",
  },
  {
    citySlug: "jamshoro",
    name: "Liaquat University of Medical and Health Sciences",
    shortName: "LUMHS",
    slug: "lumhs",
    campus: "Jamshoro Campus",
    website: "https://www.lumhs.edu.pk",
    scale: "simple",
    established: 1951,
    sector: "Public",
    type: "Medical",
    notableFor: "The main public medical university for interior Sindh.",
    summary:
      "Public medical university serving Hyderabad and interior Sindh.",
    detail:
      "Liaquat University of Medical and Health Sciences developed from Liaquat Medical College, founded in 1951, and gained university status in 2003. It covers medicine, dentistry, nursing, physiotherapy and allied health sciences, serving Hyderabad and much of interior Sindh.",
  },

  // -------------------------------- SUKKUR -------------------------------
  {
    citySlug: "sukkur",
    name: "Sukkur IBA University",
    shortName: "Sukkur IBA",
    slug: "sukkur-iba",
    campus: "Airport Road, Sukkur",
    website: "https://www.iba-suk.edu.pk",
    scale: "thirds",
    established: 1994,
    sector: "Public",
    type: "Business",
    notableFor: "A well-regarded public business and computing university in upper Sindh.",
    summary:
      "Public university known for business administration, computing and education.",
    detail:
      "Sukkur IBA University began in 1994 as an institute of business administration and was chartered as a university in 2017. It has built a strong reputation in upper Sindh for business, computer science, electrical engineering, mathematics and education, with a notable scholarship programme for rural students.",
  },
  {
    citySlug: "sukkur",
    name: "Ghulam Muhammad Mahar Medical College",
    shortName: "GMMMC",
    slug: "gmmmc-sukkur",
    campus: "Sukkur",
    website: null,
    scale: "simple",
    established: 2009,
    sector: "Public",
    type: "Medical",
    notableFor: "Upper Sindh's public medical college.",
    summary: "Public medical college offering MBBS with attached teaching hospitals.",
    detail:
      "Ghulam Muhammad Mahar Medical College in Sukkur offers MBBS with attached teaching hospitals serving upper Sindh. Medical programmes are normally assessed by professional examinations rather than semester GPA.",
  },
  {
    citySlug: "sukkur",
    name: "Begum Nusrat Bhutto Women University Sukkur",
    shortName: "BNBWU",
    slug: "bnbwu-sukkur",
    campus: "Sukkur",
    website: null,
    scale: "simple",
    established: 2018,
    sector: "Public",
    type: "General",
    notableFor: "Upper Sindh's public women's university.",
    summary: "Public women's university with sciences, arts and computing programmes.",
    detail:
      "Begum Nusrat Bhutto Women University Sukkur was established in 2018 to expand access to higher education for women in upper Sindh, with programmes in sciences, social sciences, computing and education.",
  },

  // -------------------------------- LARKANA ------------------------------
  {
    citySlug: "larkana",
    name: "Shaheed Mohtarma Benazir Bhutto Medical University Larkana",
    shortName: "SMBBMU",
    slug: "smbbmu-larkana",
    campus: "Larkana",
    website: null,
    scale: "simple",
    established: 2010,
    sector: "Public",
    type: "Medical",
    notableFor: "Northern Sindh's public medical university, built around Chandka Medical College.",
    summary:
      "Public medical university offering medicine, dentistry and allied health programmes.",
    detail:
      "Shaheed Mohtarma Benazir Bhutto Medical University Larkana was established in 2010 around Chandka Medical College, which dates to 1973. It offers MBBS, dentistry, nursing and postgraduate medical programmes serving northern Sindh.",
  },
  {
    citySlug: "larkana",
    name: "SZABIST Larkana Campus",
    shortName: "SZABIST Larkana",
    slug: "szabist-larkana",
    campus: "Larkana Campus",
    website: null,
    scale: "thirds",
    established: 2007,
    sector: "Private",
    type: "Business",
    notableFor: "Private campus bringing business and computing education to northern Sindh.",
    summary:
      "Private university campus with business, computing and media programmes.",
    detail:
      "The SZABIST Larkana campus offers business administration, computer science and media studies under the parent university's semester rules, on a four point scale with plus and minus grades.",
  },
];
