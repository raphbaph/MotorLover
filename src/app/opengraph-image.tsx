import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "MotorLover — Honda B16A evidence-forward engine dossier";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ background: "#18221e", color: "#f5f1e7", display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", padding: "62px 72px", width: "100%" }}>
      <div style={{ color: "#e4704d", display: "flex", fontSize: 24, fontWeight: 700, letterSpacing: "0.16em" }}>MOTORLOVER</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ color: "#df785b", fontSize: 23, letterSpacing: "0.18em", textTransform: "uppercase" }}>Reference dossier 01</div>
        <div style={{ color: "#f5f1e7", fontFamily: "Georgia", fontSize: 112, letterSpacing: "-0.07em", lineHeight: 0.9, marginTop: 18 }}>Honda B16A</div>
        <div style={{ color: "#b8c9bc", fontFamily: "Georgia", fontSize: 30, marginTop: 26 }}>A small engine with a very clear point of view.</div>
      </div>
      <div style={{ color: "#a6b1a5", display: "flex", fontSize: 17, justifyContent: "space-between", letterSpacing: "0.1em", textTransform: "uppercase" }}><span>Evidence-forward encyclopedia</span><span>VTEC / high-rpm / road cars</span></div>
    </div>,
    { ...size },
  );
}
