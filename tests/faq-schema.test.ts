import { describe, expect, it } from "vitest";

import { faqJsonLd, serializeJsonLd } from "@/lib/seo/schema";

describe("faqJsonLd", () => {
  const items = [
    { question: "What is the pass mark?", answer: "50% for an undergraduate course." },
    { question: "Is it free?", answer: "Yes. Nothing you enter is saved." },
  ];

  it("builds a FAQPage with one Question per item, in order", () => {
    const data = faqJsonLd(items);
    expect(data["@context"]).toBe("https://schema.org");
    expect(data["@type"]).toBe("FAQPage");
    expect(data.mainEntity).toHaveLength(2);
    expect(data.mainEntity[0]).toEqual({
      "@type": "Question",
      name: "What is the pass mark?",
      acceptedAnswer: { "@type": "Answer", text: "50% for an undergraduate course." },
    });
    expect(data.mainEntity[1].name).toBe("Is it free?");
  });

  it("accepts read-only lists such as the ones kept in the content files", () => {
    const readonlyItems = [{ question: "Q?", answer: "A." }] as const;
    expect(faqJsonLd(readonlyItems).mainEntity).toHaveLength(1);
  });

  it("cannot break out of the script tag", () => {
    const html = serializeJsonLd(faqJsonLd([{ question: "Is </script> safe?", answer: "Yes." }]));
    expect(html).not.toContain("</script>");
    expect(JSON.parse(html.replace(/\\u003c/g, "<")).mainEntity[0].name).toBe("Is </script> safe?");
  });
});
