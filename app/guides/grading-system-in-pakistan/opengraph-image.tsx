import { ImageResponse } from "next/og";

import { OG, OG_SIZE, OgFrame, OgPanel, OgPanelHeader, ogOptions } from "@/lib/seo/og-card";

/** Share card for the grading system guide: the same marks, two different grades. */

export const alt = "Grading system in Pakistan: marks, grades and GPA points";
export const size = OG_SIZE;
export const contentType = "image/png";

function Row({ marks, grade, hot = false }: { marks: string; grade: string; hot?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 14,
        padding: "14px 22px",
        borderRadius: 22,
        backgroundColor: hot ? OG.terra : OG.cream,
      }}
    >
      <div style={{ display: "flex", fontSize: 30, color: hot ? "#ffffff" : OG.ink }}>{marks}</div>
      <div style={{ display: "flex", fontSize: 46, color: hot ? "#ffffff" : OG.pine }}>{grade}</div>
    </div>
  );
}

export default async function GuideOpengraphImage() {
  return new ImageResponse(
    (
      <OgFrame
        title="Grading System in Pakistan"
        subtitle="Marks, grades and GPA points"
        chip="Guide"
        note="Free · Plain English"
        right={
          <OgPanel width={420}>
            <OgPanelHeader left="Your marks" />
            <Row marks="80 marks" grade="A?" />
            <Row marks="80 marks" grade="B?" hot />
          </OgPanel>
        }
      />
    ),
    await ogOptions(),
  );
}
