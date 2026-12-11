import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { loadFont } from "@remotion/fonts";
import { Stage } from "../engine/Stage";
import { Sign, Box } from "../engine/kit";
import { painted } from "../engine/tex";
import { SHOTS } from "./shots";
import { ToonBaru } from "./ToonBaru";
import { LineupStage, PropStage, dayLook, indoorLook } from "./sets";
import { BenderaRI, BenderaMeja, PodiumPresiden, PodiumResmi, MicMeja, MejaPers, KursiBesar, KursiRapat, DeretKursi, MejaPanjang, MejaPimpinan, PaluSidang, TumpukanDokumen, PenaEmas, KalenderBesar, JamDinding, MejaWapres, Baliho, PosterPaslon, SuratSuara, KotakSuara, TVBerita, KaranganBunga, MobilDinas } from "./kit5";
import { C } from "./cast";
import timing from "../../episodes/ep5/timing.json";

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
      <Audio src={staticFile(music ? "ep5/mix.wav" : "ep5/voice.wav")} />
    </AbsoluteFill>
  );
};

export const ShotStill: React.FC<{ id: number }> = ({ id }) => {
  const { fps } = useVideoConfig();
  const s = shotSpans(fps).find((x) => x.id === id)!;
  return <ShotView id={id} dur={s.dur} />;
};

// ---------- character lineup (approval still): leads front & centre, role labels only ----------
const Label: React.FC<{ text: string; pos: [number, number, number] }> = ({ text, pos }) => (
  <Sign lines={[text]} pos={pos} w={1.35} h={0.42} bg="#20242e" fg="#f0ead6" />
);
export const LineupStill: React.FC = () => (
  <Stage look={indoorLook()} cam={{ from: [0, 2.2, 13.6], to: [0, 2.0, 12.6], lookFrom: [0, 1.45, -1.2], lookTo: [0, 1.45, -1.2], fov: 60 }} dur={90} focus={12.5}>
    <LineupStage>
      {/* front row: the trio + the two leads, leads centre */}
      <ToonBaru spec={C.mendagri} pose={{ armR: "hold", prop: "doc", eyes: "dot", mouth: "smile" }} pos={[-3.55, 0, -0.4]} seed={7} />
      <ToonBaru spec={C.presiden} pose={{ armL: "hips", armR: "hips", eyes: "dot", mouth: "flat" }} pos={[-1.25, 0, -0.4]} seed={1} />
      <ToonBaru spec={C.wapres} pose={{ armR: "wave", eyes: "happy", mouth: "grin" }} pos={[1.25, 0, -0.4]} seed={2} />
      <ToonBaru spec={C.menhan} pose={{ armL: "cross", armR: "cross", eyes: "dot", mouth: "flat" }} pos={[3.55, 0, -0.4]} seed={10} />
      <Label text="MENDAGRI" pos={[-3.55, 0.28, 0.85]} />
      <Label text="PRESIDEN" pos={[-1.25, 0.28, 0.85]} />
      <Label text="WAPRES" pos={[1.25, 0.28, 0.85]} />
      <Label text="MENHAN" pos={[3.55, 0.28, 0.85]} />
      {/* back row on the riser, staggered into the front row's gaps */}
      <ToonBaru spec={C.menlu} pose={{ eyes: "dot", mouth: "smile" }} pos={[-4.0, 0.55, -3.0]} seed={9} />
      <ToonBaru spec={C.mpr1} pose={{ armR: "wave", eyes: "happy", mouth: "grin" }} pos={[-2.67, 0.55, -3.0]} seed={5} />
      <ToonBaru spec={C.mpr2} pose={{ eyes: "dot", mouth: "smile" }} pos={[-1.33, 0.55, -3.0]} seed={6} />
      <ToonBaru spec={C.warga1} pose={{ armL: "shrug", armR: "shrug", eyes: "dot", mouth: "smile" }} pos={[0, 0.55, -3.0]} seed={3} />
      <ToonBaru spec={C.ibu} pose={{ eyes: "dot", mouth: "smile" }} pos={[1.33, 0.55, -3.0]} seed={8} />
      <ToonBaru spec={C.anak} pose={{ armR: "wave", eyes: "happy", mouth: "grin" }} pos={[2.67, 0.55, -3.0]} seed={13} />
      <ToonBaru spec={C.pekerja} pose={{ eyes: "dot", mouth: "smile" }} pos={[4.0, 0.55, -3.0]} seed={12} />
      <Label text="MENLU" pos={[-4.0, 0.62, -1.7]} />
      <Label text="MPR" pos={[-2.67, 0.62, -1.7]} />
      <Label text="MPR" pos={[-1.33, 0.62, -1.7]} />
      <Label text="WARGA" pos={[0, 0.62, -1.7]} />
      <Label text="IBU" pos={[1.33, 0.62, -1.7]} />
      <Label text="ANAK" pos={[2.67, 0.62, -1.7]} />
      <Label text="PEKERJA" pos={[4.0, 0.62, -1.7]} />
    </LineupStage>
  </Stage>
);

// ---------- prop sheet (approval still): the whole kit on one plaza, labeled ----------
const PLabel: React.FC<{ text: string; pos: [number, number, number]; w?: number }> = ({ text, pos, w = 1.7 }) => (
  <Sign lines={[text]} pos={pos} w={w} h={0.44} bg="#20242e" fg="#f0ead6" />
);
export const PropSheetStill: React.FC = () => (
  <Stage look={dayLook()} cam={{ from: [0, 9.0, 21.5], to: [0, 8.4, 20], lookFrom: [0, 0.4, -3.2], lookTo: [0, 0.4, -3.2], fov: 62 }} dur={90} focus={21}>
    <PropStage>
      {/* back row: the big street pieces */}
      <Baliho pos={[-5.7, 0, -7]} state="up" num="02" />
      <PLabel text="BALIHO" pos={[-5.7, 0.3, -3.9]} />
      <PosterPaslon pos={[0.2, 2.0, -7.8]} num="02" win={false} />
      <PLabel text="POSTER PASLON" pos={[0.2, 0.3, -6.2]} w={1.9} />
      <BenderaRI pos={[2.6, 0, -7.2]} h={6.2} halfMast />
      <Sign lines={["BENDERA", "1/2 TIANG"]} pos={[2.6, 0.35, -5.6]} w={1.7} h={0.6} bg="#20242e" fg="#f0ead6" />
      <MobilDinas pos={[4.9, 0, -6.8]} rotY={-0.15} />
      <PLabel text="MOBIL DINAS" pos={[4.9, 0.3, -5.0]} />
      <KaranganBunga pos={[7.9, 0, -7]} rotY={-0.2} />
      <Sign lines={["KARANGAN", "BUNGA"]} pos={[7.9, 0.35, -5.5]} w={1.7} h={0.6} bg="#20242e" fg="#f0ead6" />
      {/* mid row: furniture of power */}
      <PodiumPresiden pos={[-6.9, 0, -3.4]} />
      <PLabel text="PODIUM PRES." pos={[-6.9, 0.3, -2.0]} w={1.9} />
      <MejaWapres pos={[-4.1, 0, -3.5]} />
      <PLabel text="MEJA WAPRES" pos={[-4.1, 0.3, -2.0]} />
      <KursiBesar pos={[-1.7, 0, -3.6]} />
      <PLabel text="KURSI PRES." pos={[-1.7, 0.3, -2.2]} w={1.9} />
      <MejaPers pos={[2.0, 0, -3.5]} />
      <PLabel text="MEJA PERS" pos={[2.0, 0.3, -2.0]} />
      <KalenderBesar pos={[5.2, 0, -3.7]} days={30} />
      <PLabel text="KALENDER" pos={[5.2, 0.3, -2.2]} />
      <TVBerita pos={[7.5, 0, -3.6]} />
      <PLabel text="TV BERITA" pos={[7.5, 0.3, -2.1]} />
      {/* front: the long table of small instruments */}
      <MejaPanjang pos={[-0.4, 0, 0.9]} w={12.5} />
      <TumpukanDokumen pos={[-5.3, 0.81, 0.8]} />
      <PenaEmas pos={[-4.15, 0.81, 1.0]} />
      <PaluSidang pos={[-3.0, 0.81, 0.85]} />
      <MicMeja pos={[-1.85, 0.81, 0.8]} />
      <BenderaMeja pos={[-0.7, 0.81, 0.85]} />
      <KotakSuara pos={[0.55, 0.81, 0.8]} />
      <SuratSuara pos={[1.95, 1.5, 0.6]} rotY={0.15} />
      <JamDinding pos={[3.4, 1.55, -0.3]} hour={11} />
      <DeretKursi pos={[5.5, 0, 1.0]} n={2} />
      <PLabel text="DOKUMEN" pos={[-5.3, 0.3, 2.3]} w={1.15} />
      <PLabel text="PENA EMAS" pos={[-4.15, 0.3, 2.3]} w={1.15} />
      <PLabel text="PALU SIDANG" pos={[-3.0, 0.3, 2.3]} w={1.15} />
      <PLabel text="MIC MEJA" pos={[-1.85, 0.3, 2.3]} w={1.15} />
      <PLabel text="BENDERA MEJA" pos={[-0.7, 0.3, 2.3]} w={1.15} />
      <PLabel text="KOTAK SUARA" pos={[0.55, 0.3, 2.3]} w={1.15} />
      <PLabel text="SURAT SUARA" pos={[1.95, 0.3, 2.3]} w={1.15} />
      <PLabel text="JAM DINDING" pos={[3.4, 0.3, 2.3]} w={1.15} />
      <PLabel text="KURSI MPR" pos={[5.5, 0.3, 2.3]} w={1.15} />
    </PropStage>
  </Stage>
);

// ---------- leads close-up (approval still): presiden + wapres only, chest-up, faces large ----------
// Same cast/kit/poses as the lineup, but scaled up on a plain dark backdrop with a tight
// camera so Sunpeb can actually judge the two lead faces.
export const LeadsCloseupStill: React.FC = () => (
  <Stage look={indoorLook()} cam={{ from: [0, 1.52, 3.5], to: [0, 1.52, 3.5], lookFrom: [0, 1.50, 0], lookTo: [0, 1.50, 0], fov: 40 }} dur={90} focus={3.5}>
    <group>
      {/* plain dark backdrop only (no floor: the pair is sunk so the frame crops at the
          torso — a studio-portrait crop, not a floor intersection) */}
      <Box size={[40, 18, 0.4]} pos={[0, 6, -2.4]} map={painted("#1e2129", [12, 4], 400)} />
      <ToonBaru spec={C.presiden} pose={{ armL: "hips", armR: "hips", eyes: "dot", mouth: "flat" }} pos={[-0.33, -0.85, 0]} h={3.0} seed={1} />
      <ToonBaru spec={C.wapres} pose={{ armR: "wave", eyes: "happy", mouth: "grin" }} pos={[0.35, -0.96, -0.35]} h={3.0} seed={2} />
    </group>
  </Stage>
);
