import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { loadFont } from "@remotion/fonts";
import { Stage } from "../engine/Stage";
import { Sign, Box } from "../engine/kit";
import { painted } from "../engine/tex";
import { SHOTS } from "./shots";
import { ToonBaru } from "../ep5/ToonBaru";
import { LineupStage, indoorLook } from "./sets";
import { Monster } from "./kit6";
import { C } from "./cast";
import timing from "../../episodes/ep6/timing.json";

// Sunpeb's caption style: word-by-word, ONE word at a time, UPPERCASE, bold YELLOW,
// thick black outline, centred low, NO punctuation in the displayed words.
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
      <Audio src={staticFile(music ? "ep6/mix.wav" : "ep6/voice.wav")} />
    </AbsoluteFill>
  );
};

export const ShotStill: React.FC<{ id: number }> = ({ id }) => {
  const { fps } = useVideoConfig();
  const s = shotSpans(fps).find((x) => x.id === id)!;
  return <ShotView id={id} dur={s.dur} />;
};

// ---------- character lineup (approval still): the four villa leads front & centre ----------
// QA round 6 (2026-12-06): 9th cast member — Frankenstein's monster, centre-back
// on the riser, HULKING (h=2.6, ~1.5x Byron). Back row re-spaced to five across
// (Claire -3.0, Warga -1.5, Monster 0, Ibu 1.5, Petani 3.0); his label sits
// ABOVE his head (y 3.5, w 2.1 for the 12-letter name), clear of the y=2.6 labels.
const Label: React.FC<{ text: string; pos: [number, number, number]; w?: number }> = ({ text, pos, w = 1.15 }) => (
  <Sign lines={[text]} pos={pos} w={w} h={0.42} bg="#20242e" fg="#f0ead6" />
);
// QA round 1: the first framing was far too wide (empty floor/wall, labels
// clipped at the frame edges). 9:16 portrait has a ~16° horizontal half-FOV,
// so the rows are compressed and the camera moved in (fov 60, z ~9.5).
export const LineupStill: React.FC = () => (
  <Stage look={indoorLook()} cam={{ from: [0, 2.8, 10.2], to: [0, 2.6, 9.4], lookFrom: [0, 2.2, -1.5], lookTo: [0, 2.15, -1.5], fov: 60 }} dur={90} focus={10}>
    <LineupStage>
      {/* front row: the villa leads, Mary centre */}
      <ToonBaru spec={C.byron} pose={{ armL: "hips", armR: "hips", eyes: "dot", mouth: "flat" }} pos={[-2.2, 0, -0.4]} seed={6} />
      <ToonBaru spec={C.mary} pose={{ armR: "hold", prop: "doc", eyes: "dot", mouth: "smile" }} pos={[-0.75, 0, -0.4]} seed={5} />
      <ToonBaru spec={C.percy} pose={{ armR: "wave", eyes: "happy", mouth: "grin" }} pos={[0.75, 0, -0.4]} seed={7} />
      <ToonBaru spec={C.drais} pose={{ armL: "hips", armR: "hips", eyes: "dot", mouth: "smile" }} pos={[2.2, 0, -0.4]} seed={9} />
      <Label text="BYRON" pos={[-2.2, 0.28, 0.85]} />
      <Label text="MARY" pos={[-0.75, 0.28, 0.85]} />
      <Label text="PERCY" pos={[0.75, 0.28, 0.85]} />
      <Label text="DRAIS" pos={[2.2, 0.28, 0.85]} />
      {/* back row on the riser — labels raised to sit ABOVE the front labels */}
      <ToonBaru spec={C.claire} pose={{ eyes: "dot", mouth: "smile" }} pos={[-3.0, 0.55, -3.0]} seed={8} />
      <ToonBaru spec={C.warga} pose={{ armR: "wave", eyes: "happy", mouth: "grin" }} pos={[-1.5, 0.55, -3.0]} seed={1} />
      <Monster pos={[0, 0.55, -3.0]} h={2.6} eyes="happy" mouth="grin" />
      <ToonBaru spec={C.ibu} pose={{ eyes: "dot", mouth: "smile" }} pos={[1.5, 0.55, -3.0]} seed={2} />
      <ToonBaru spec={C.petani} pose={{ eyes: "dot", mouth: "smile" }} pos={[3.0, 0.55, -3.0]} seed={4} />
      <Label text="CLAIRE" pos={[-2.7, 2.6, -1.7]} />
      <Label text="WARGA" pos={[-1.3, 2.6, -1.7]} />
      <Label text="FRANKENSTEIN" pos={[0, 3.5, -1.7]} w={2.1} />
      <Label text="IBU" pos={[1.3, 2.6, -1.7]} />
      <Label text="PETANI" pos={[2.7, 2.6, -1.7]} />
    </LineupStage>
  </Stage>
);
