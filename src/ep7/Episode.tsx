import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { loadFont } from "@remotion/fonts";
import { Stage } from "../engine/Stage";
import { Sign, Box, Ground } from "../engine/kit";
import { painted } from "../engine/tex";
import { SHOTS } from "./shots";
import { ToonBaru } from "../ep5/ToonBaru";
import { Banner } from "../ep5/sets";
import { indoorLook } from "./sets";
import { C } from "./cast";
import timing from "../../episodes/ep7/timing.json";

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
      <Audio src={staticFile(music ? "ep7/mix.wav" : "ep7/voice.wav")} />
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
  <Stage look={indoorLook()} cam={{ from: [0, 2.8, 10.2], to: [0, 2.6, 9.4], lookFrom: [0, 2.2, -1.5], lookTo: [0, 2.15, -1.5], fov: 60 }} dur={90} focus={10}>
    <group>
      <Ground map={painted("#8a8578", [16, 16], 400)} size={90} />
      <Box size={[30, 13, 0.4]} pos={[0, 6.5, -7]} map={painted("#31456a", [12, 4], 400)} />
      <Banner text="KRAKATAU — CAST BARU" pos={[0, 6.2, -6.75]} w={9.0} fg="#26262e" />
      <Box size={[11.5, 0.55, 3.2]} pos={[0, 0.27, -3.0]} color="#5e4a68" />
      <Box size={[13, 0.1, 10]} pos={[0, 0.05, 0.6]} color="#6e685c" />
      {/* front row */}
      <ToonBaru spec={C.nelayan} pose={{ armR: "point", eyes: "dot", mouth: "smile" }} pos={[-2.2, 0, -0.4]} seed={1} />
      <ToonBaru spec={C.ibu} pose={{ eyes: "dot", mouth: "smile" }} pos={[-0.75, 0, -0.4]} seed={2} />
      <ToonBaru spec={C.kapten} pose={{ armL: "hips", armR: "hips", eyes: "dot", mouth: "flat" }} pos={[0.75, 0, -0.4]} seed={5} />
      <ToonBaru spec={C.munch} pose={{ armL: "hips", armR: "hips", eyes: "dot", mouth: "flat" }} pos={[2.2, 0, -0.4]} seed={9} />
      <Label text="NELAYAN" pos={[-2.2, 0.28, 0.85]} />
      <Label text="IBU" pos={[-0.75, 0.28, 0.85]} />
      <Label text="KAPTEN" pos={[0.75, 0.28, 0.85]} />
      <Label text="MUNCH" pos={[2.2, 0.28, 0.85]} />
      {/* back row on the riser */}
      <ToonBaru spec={C.anak} pose={{ eyes: "happy", mouth: "grin", armR: "wave" }} pos={[-2.6, 0.55, -3.0]} seed={3} />
      <ToonBaru spec={C.operator} pose={{ eyes: "dot", mouth: "smile" }} pos={[-0.9, 0.55, -3.0]} seed={7} />
      <ToonBaru spec={C.ilmuwan} pose={{ eyes: "dot", mouth: "smile", armR: "point" }} pos={[0.9, 0.55, -3.0]} seed={12} />
      <ToonBaru spec={C.warga2} pose={{ eyes: "dot", mouth: "smile" }} pos={[2.6, 0.55, -3.0]} seed={4} />
      <Label text="ANAK" pos={[-2.4, 2.6, -1.7]} />
      <Label text="OPERATOR" pos={[-0.8, 2.6, -1.7]} w={1.5} />
      <Label text="ILMUWAN" pos={[1.0, 2.6, -1.7]} w={1.4} />
      <Label text="WARGA" pos={[2.5, 2.6, -1.7]} />
    </group>
  </Stage>
);
