import { ImageResponse } from "next/og";
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0B1020", color: "#F8FAFC" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 30 }}>
          <div style={{ display: "flex", background: "#4263EB", borderRadius: 14, padding: "10px 20px" }}>JM</div>Boma, RD Congo
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 108, letterSpacing: -4 }}>Justin MABIALA</div>
          <div style={{ fontSize: 38, color: "#A5B4FC" }}>Web Developer | Informaticien Gestionnaire | Analyste-Programmeur</div>
        </div>
        <div style={{ display: "flex", width: 220, height: 10, background: "#FF8A3D" }} />
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
