# SetGPA: GPA & CGPA Calculator for Pakistani Universities

**Live site: [setgpa.com](https://setgpa.com)**

SetGPA calculates a student's GPA and CGPA using their own university's grade table. The same letter grade can be worth different points at different universities, so a generic calculator often gives the wrong result.

It covers 123 universities across 25 cities. It is free and needs no account.

![SetGPA homepage with university search](docs/images/homepage.jpg)

## What it does

- **University calculators:** GPA and CGPA calculators that use each university's own grade table
- **Target GPA planner:** shows the GPA a student needs to reach a target CGPA
- **Search:** find a university by name or city
- **Guides:** explain GPA, CGPA, SGPA and the grading system in Pakistan, with built-in converters

![A university page with its own calculator](docs/images/university-page.jpg)

## SEO work in this project

I work as an SEO analyst, so the site was planned around search from the start.

- **Scalable page structure:** country, city and university pages built from one database
- **Structured data:** FAQPage, BreadcrumbList, Article, CollegeOrUniversity, VideoObject, Organization and WebSite
- **Sitemap index:** separate sitemaps for main pages, cities and universities
- **Metadata:** titles, descriptions, canonical URLs and share images generated for each page
- **Internal linking:** related universities, city pages and guides link to each other
- **One canonical domain:** `www` redirects permanently to the main domain

## Search results

**Google Search Console, 3 to 30 December 2026**

- 31.6K impressions and 271 clicks, with weekly clicks up about 4.5x
- 5.1K impressions and 48 clicks from Google's generative AI features

**Seen in Google Pakistan, January 2027**

- Cited in the AI Overview for "gpa vs cgpa"
- On the first page for "nust gpa calculator" and "uet gpa calculator"

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Database | PostgreSQL with Prisma 6 |
| Tests | Vitest |
| Hosting | Netlify |

The calculation code in `lib/calculators` is separate from the interface and the database, so it can be tested on its own.

## Run it locally

You need Node.js 20 or newer and a PostgreSQL database.

```bash
git clone https://github.com/mujab4917/setgpa.git
cd setgpa
npm install
cp .env.example .env
```

Add your database details to `.env`, then run:

```bash
npx prisma migrate dev
npm run db:seed
npm run dev
```

Open <http://localhost:3000>. Run the tests with `npm test`.

## More documentation

- [Development guide](docs/DEVELOPMENT.md): commands, folder structure and how to edit content
- [Architecture](docs/ARCHITECTURE.md)
- [Windows setup](docs/SETUP-WINDOWS.md)
- [Deployment](docs/DEPLOY-NETLIFY.md)

## About the data

Grading rules are collected from university sources and updated by hand. Some tables have been checked against a named source, and the rest are still being checked. SetGPA is independent and is not affiliated with any university, so students should confirm important results with their department.

## Author

**Syed Mujab**, SEO Analyst and software engineer in Lahore, Pakistan
[LinkedIn](https://www.linkedin.com/in/mujab-seo-analyst) · [GitHub](https://github.com/mujab4917)
