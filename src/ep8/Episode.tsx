import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { loadFont } from "@remotion/fonts";
import { Stage } from "../engine/Stage";
import { Sign, Box, Ground } from "../engine/kit";
import { painted } from "../engine/tex";
import { SHOTS } from "./shots";
import { ToonBaru } from "../ep5/ToonBaru";
import { Banner } from "../ep5/sets";
import { kampungLook } from "./sets";
import { Animal } from "./kit8";
import { C, OREN, PUPPIES } from "./cast";
import timing from "../../episodes/ep8/timing.json";

// Sunpeb's caption style: word-by-word, ONE word at a time, UPPERCASE, bold
// YELLOW, thick black outline, centred low, NO punctuation in the words.
const fontFamily = "Montserrat";
loadFont({ family: fontFamily, url: staticFile("fonts/Montserrat-800.ttf"), weight: "800", format: "truetype" });
loadFont({ family: fontFamily, url: staticFile("fonts/Montserrat-900.ttf"), weight: "900", format: "truetype" });

type Word = { w: string; start: number; end: number };

export const YellowCaptions: React.FC<{ words: Word[] }> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps, height, width } = useVideoConfig();
  const t = frame / fps;
  const cur = words.find((w) => t >= w.start && t < w.end + 0.04);
  if (!cur) return null;
  const text = cur.w.replace(/[^\p{L}\p{N}'-]/gu, "").toUpperCase();
  if (!text) return null;
  const k = interpolate(t - cur.start, [0, 0.07, 0.13], [0.8, 1.08, 1], { extrapolateRight: "clamp" });
  const scale = Math.min(width, height) / 1080;
  const size = Math.min(92, Math.max(54, 760 / Math.max(4, text.length)));
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: height * 0.82, left: 0, right: 0, textAlign: "center", transform: `translateY(-50%) scale(${k})` }}>
        <span style={{ fontFamily, fontWeight: 900, fontSize: size * scale, color: "#ffd91a", letterSpacing: -0.5,
          WebkitTextStroke: `${13 * scale}px #111014`, paintOrder: "stroke fill", textShadow: `0 ${6 * scale}px ${12 * scale}px rgba(0,0,0,0.5)` }}>{text}</span>
      </div>
    </AbsoluteFill>
  );
};

export const TAIL = 0.7;
export const totalFrames = (fps: number) => Math.ceil((timing.total + TAIL) * fps);

export const shotSpans = (fps: number) =>
  timing.shots.map((s, i) => {
    const a = i === 0 ? 0 : Math.round(s.start * fps);
    const b = i + 1 < timing.shots.length ? Math.round(timing.shots[i + 1].start * fps) : totalFrames(fps);
    return { id: s.id, from: a, dur: b - a };
  });

export const ShotView: React.FC<{ id: number; dur: number }> = ({ id, dur }) => {
  const S = SHOTS[id];
  return (
    <Stage look={S.look} cam={S.cam} dur={dur} focus={S.focus}>
      <S.Body dur={dur} />
    </Stage>
  );
};

export const Episode: React.FC<{ captions?: boolean; music?: boolean }> = ({ captions = true, music = true }) => {
  const { fps } = useVideoConfig();
  const words = timing.shots.flatMap((s) => s.words);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {shotSpans(fps).map((s) => (
        <Sequence key={s.id} from={s.from} durationInFrames={s.dur} name={"shot " + s.id}>
          <ShotView id={s.id} dur={s.dur} />
        </Sequence>
      ))}
      {captions ? <YellowCaptions words={words} /> : null}
      <Audio src={staticFile(music ? "ep8/mix.wav" : "ep8/voice.wav")} />
    </AbsoluteFill>
  );
};

export const ShotStill: React.FC<{ id: number }> = ({ id }) => {
  const { fps } = useVideoConfig();
  const s = shotSpans(fps).find((x) => x.id === id)!;
  return <ShotView id={id} dur={s.dur} />;
};

// ---------- character lineup (cast check still) ----------
const Label: React.FC<{ text: string; pos: [number, number, number]; w?: number }> = ({ text, pos, w = 1.15 }) => (
  <Sign lines={[text]} pos={pos} w={w} h={0.42} bg="#20242e" fg="#f0ead6" />
);
export const LineupStill: React.FC = () => (
  <Stage look={kampungLook()} cam={{ from: [0, 2.4, 10.4], to: [0, 2.2, 9.6], lookFrom: [0, 1.6, -1.5], lookTo: [0, 1.55, -1.5], fov: 60 }} dur={90} focus={10}>
    <group>
      <Ground map={painted("#8a8578", [16, 16], 400)} size={90} />
      <Box size={[30, 13, 0.4]} pos={[0, 6.5, -7]} map={painted("#31456a", [12, 4], 400)} />
      <Banner text="KUCING OREN — CAST BARU" pos={[0, 6.2, -6.75]} w={9.0} fg="#26262e" />
      {/* humans */}
      <ToonBaru spec={C.buTini} pose={{ eyes: "dot", mouth: "smile" }} pos={[-2.5, 0, -0.6]} seed={2} />
      <ToonBaru spec={C.pakRT} pose={{ armR: "point", eyes: "dot", mouth: "flat" }} pos={[-1.25, 0, -0.6]} seed={4} />
      <ToonBaru spec={C.wargaA} pose={{ eyes: "dot", mouth: "smile" }} pos={[0, 0, -0.6]} seed={5} />
      <ToonBaru spec={C.wargaB} pose={{ eyes: "happy", mouth: "grin", armR: "wave" }} pos={[1.25, 0, -0.6]} seed={6} />
      <ToonBaru spec={C.wargaC} pose={{ eyes: "dot", mouth: "smile" }} pos={[2.5, 0, -0.6]} seed={7} />
      <Label text="BU TINI" pos={[-2.5, 0.28, 0.6]} />
      <Label text="PAK RT" pos={[-1.25, 0.28, 0.6]} />
      <Label text="WARGA A" pos={[0, 0.28, 0.6]} />
      <Label text="WARGA B" pos={[1.25, 0.28, 0.6]} />
      <Label text="WARGA C" pos={[2.5, 0.28, 0.6]} />
      {/* animals, front — true scale vs the humans behind them */}
      <Animal kind="cat" fur={OREN} tornEar mode="sit" pos={[-1.5, 0, 1.9]} rotY={0.3} seed={1} />
      {PUPPIES.map((pf, i) => (
        <Animal key={i} kind="puppy" fur={pf} skinny mode="stand" pos={[-0.55 + i * 0.48, 0, 2.15]} rotY={0.15} seed={i + 2} />
      ))}
      <Label text="OREN" pos={[-1.5, 0.22, 2.9]} w={0.9} />
      <Label text="5 ANAK ANJING KURUS" pos={[0.65, 0.22, 3.3]} w={2.7} />
    </group>
  </Stage>
);
