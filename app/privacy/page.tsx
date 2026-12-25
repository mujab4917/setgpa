import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { footerContent } from "@/data/site-content";
import { formatLongDate } from "@/lib/guides/format-date";
import { routes } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppLink, generalFeedbackMessage } from "@/lib/whatsapp";

/**
 * PRIVACY POLICY -> /privacy
 *
 * Says what the site actually does, no more: the calculators run in the browser,
 * Google Analytics records anonymous usage events (never GPA values), and Google
 * AdSense shows ads and uses cookies. The wording matches the code in
 * lib/analytics.ts and app/layout.tsx; if either changes, update this page.
 */

const TITLE = "Privacy Policy";
const DESCRIPTION =
  "How SetGPA handles your information: your GPA results stay in your browser, Google Analytics counts visits, and Google AdSense shows ads and uses cookies.";
const UPDATED = "2026-12-25";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: routes.privacy(),
});

const link = "font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900";

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
      {children}
    </a>
  );
}

export default function PrivacyPage() {
  const whatsappHref = buildWhatsAppLink("Hello, I have a question about the SetGPA privacy policy.") ?? buildWhatsAppLink(generalFeedbackMessage());

  const sections: Array<{ id: string; heading: string; body: ReactNode }> = [
    {
      id: "summary",
      heading: "The short version",
      body: (
        <ul className="list-disc space-y-2 pl-5 marker:text-brand-700">
          <li>
            The GPA and CGPA numbers you type into the calculators are worked out in your browser. They are not saved
            and not sent to us.
          </li>
          <li>You do not need an account, and we do not ask for your name, email or phone number.</li>
          <li>We use Google Analytics to count visits and see which pages and universities are used.</li>
          <li>We use Google AdSense to show ads. Google and its partners may use cookies for that.</li>
        </ul>
      ),
    },
    {
      id: "calculators",
      heading: "What you type into the calculators",
      body: (
        <p>
          Course names, credit hours, grades, marks and semester GPAs are used only inside your browser to show your
          result. We do not store them on a server or in a database, and we do not send them to Google Analytics. If
          you use the copy or download buttons, the result goes to your own device.
        </p>
      ),
    },
    {
      id: "analytics",
      heading: "Google Analytics",
      body: (
        <>
          <p>
            We use Google Analytics 4 to understand how the site is used. It records things like the pages you visit,
            your approximate location (country or city), your device and browser type, and how you arrived. Google
            Analytics sets cookies in your browser for this.
          </p>
          <p>
            We also send a few simple events: that a search was made and the words typed into a search box on this
            site, which university you chose, that a GPA or CGPA calculation was run for a university and how many rows
            were filled in, and that the copy or download button was used. The GPA and CGPA values themselves are never
            sent.
          </p>
          <p>
            Learn more in{" "}
            <External href="https://policies.google.com/technologies/partner-sites">
              How Google uses information from sites that use its services
            </External>
            . You can stop Google Analytics from collecting data about you with the{" "}
            <External href="https://tools.google.com/dlpage/gaoptout">Google Analytics opt-out browser add-on</External>.
          </p>
        </>
      ),
    },
    {
      id: "ads",
      heading: "Advertising and cookies (Google AdSense)",
      body: (
        <>
          <p>
            This site uses Google AdSense to show ads. Google, as a third-party vendor, and its advertising partners use
            cookies and similar technologies to show ads based on your visits to this and other sites, and to measure
            how ads perform. These cookies are set by Google, not by us.
          </p>
          <p>
            You can choose not to see personalised ads in your{" "}
            <External href="https://adssettings.google.com">Google Ads Settings</External>, or opt out of some
            third-party vendors&rsquo; use of cookies for personalised advertising at{" "}
            <External href="https://www.aboutads.info/choices/">aboutads.info</External>. You can also block or delete
            cookies in your browser settings; the calculators will still work.
          </p>
          <p>
            If you are in the European Economic Area, the United Kingdom or Switzerland, ads and cookies on this site
            depend on the choices you make in the consent message Google shows.
          </p>
        </>
      ),
    },
    {
      id: "hosting",
      heading: "Hosting and server logs",
      body: (
        <p>
          The site is hosted on Vercel. Like any web server, it receives your IP address and basic request details when
          your browser loads a page, and keeps standard server logs for security and reliability.
        </p>
      ),
    },
    {
      id: "videos",
      heading: "YouTube videos",
      body: (
        <p>
          Some pages have a SetGPA video. The picture you see first is stored on this site. When you press play, the
          video loads from YouTube (Google), which then receives your IP address and browser details and may use
          cookies. We use YouTube&rsquo;s privacy-enhanced player, and{" "}
          <External href="https://policies.google.com/privacy">Google&rsquo;s privacy policy</External> applies.
        </p>
      ),
    },
    {
      id: "links",
      heading: "WhatsApp and other links",
      body: (
        <p>
          The site has links that open WhatsApp, Instagram, Facebook, YouTube and LinkedIn, and links to universities&rsquo; own
          websites. When you follow one, you leave SetGPA and that service&rsquo;s own privacy policy applies. If you
          message us on WhatsApp, we see the number and the message you send, and we use them only to reply.
        </p>
      ),
    },
    {
      id: "children",
      heading: "Children",
      body: (
        <p>
          SetGPA is for students. It is not directed at children under 13, and we do not knowingly collect personal
          information from them.
        </p>
      ),
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      body: (
        <p>
          If we change how the site works, we will update this page and the date at the top. Using the site after a
          change means you accept the updated policy.
        </p>
      ),
    },
    {
      id: "contact",
      heading: "Contact",
      body: (
        <p>
          For any question about this policy or your information, message us on WhatsApp
          {whatsappHref ? (
            <>
              :{" "}
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={link}>
                open WhatsApp
              </a>
              .
            </>
          ) : (
            <> using the button in the site footer.</>
          )}{" "}
          You can also read{" "}
          <Link href={routes.about()} className={link}>
            about {siteConfig.name}
          </Link>{" "}
          or visit the{" "}
          <Link href={routes.contact()} className={link}>
            contact page
          </Link>
          .
        </p>
      ),
    },
  ];

  return (
    <>
      <JsonLd data={webPageJsonLd({ name: TITLE, description: DESCRIPTION, path: routes.privacy() })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: routes.home() },
          { name: TITLE, path: routes.privacy() },
        ])}
      />

      <PageHero
        compact
        title={TITLE}
        description={`How ${siteConfig.name} handles your information. Last updated ${formatLongDate(UPDATED)}.`}
        breadcrumbs={[
          { label: footerContent.homeLabel, href: routes.home() },
          { label: TITLE, href: routes.privacy() },
        ]}
      />

      <Container className="py-7 sm:py-12">
        <div className="max-w-3xl">
          {sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className={`scroll-mt-24 ${index === 0 ? "" : "mt-8 sm:mt-12"}`}
            >
              <h2 id={`${section.id}-heading`} className="text-xl font-extrabold leading-tight text-ink-900 sm:text-2xl">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink-700 sm:text-base">{section.body}</div>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
