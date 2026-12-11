import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { loadFont } from "@remotion/fonts";
import { Stage } from "../engine/Stage";
import { Sign, Box, Ground } from "../engine/kit";
import { painted } from "../engine/tex";
import { SHOTS } from "./shots";
import { Toon9 } from "./Toon9";
import { Banner } from "../ep5/sets";
import { BalaiSet, WarungSet9, BuRtHouseSet, KwitansiSet, RumahSakitSet, day9, night9, indoor9 } from "./sets";
import { C } from "./cast";
import * as K from "./kit9";
import timing from "../../episodes/ep9/timing.json";

// Sunpeb's caption style: word-by-word, ONE word at a time, UPPERCASE, bold
// YELLOW, thick black outline, centred low, NO punctuation in the words.
const fontFamily = "Montserrat";
loadFont({ family: fontFamily, url: staticFile("fonts/Montserrat-800.ttf"), weight: "800", format: "truetype" });
loadFont({ family: fontFamily, url: staticFile("fonts/Montserrat-900.ttf"), weight: "900", format: "truetype" });

type Word = { w: string; start: number; end: number };
export const YellowCaptions9: React.FC<{ words: Word[] }> = ({ words }) => {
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
      {captions ? <YellowCaptions9 words={words} /> : null}
      <Audio src={staticFile(music ? "ep9/mix.wav" : "ep9/voice.wav")} />
    </AbsoluteFill>
  );
};

export const ShotStill: React.FC<{ id: number }> = ({ id }) => {
  const { fps } = useVideoConfig();
  const s = shotSpans(fps).find((x) => x.id === id)!;
  return <ShotView id={id} dur={s.dur} />;
};

// ---------- character lineup (cast approval still, 12 fresh designs) ----------
const Label: React.FC<{ text: string; pos: [number, number, number]; w?: number }> = ({ text, pos, w = 1.15 }) => (
  <Sign ink={0.3} lines={[text]} pos={pos} w={w} h={0.4} bg="#20242e" fg="#f0ead6" />
);
const LINEUP: [keyof typeof C, string][] = [
  ["buRT", "BU RT"], ["buWati", "BU WATI"], ["buSari", "BU SARI"], ["ibuA", "IBU A"],
  ["ibuB", "IBU B"], ["ibuC", "IBU C"], ["ibuD", "IBU D"], ["ibuE", "IBU E"],
  ["anakWati", "ANAK WATI"], ["pakBudi", "PAK BUDI"], ["pakHaji", "PAK HAJI"], ["masRian", "MAS RIAN"],
];
export const LineupStill: React.FC = () => (
  <Stage look={day9()} cam={{ from: [0, 3.0, 12.8], to: [0, 2.9, 12.4], lookFrom: [0, 1.85, -1.2], lookTo: [0, 1.8, -1.2], fov: 58 }} dur={90} focus={11}>
    <group>
      <Ground map={painted("#8a8578", [16, 16], 400)} size={90} />
      <Box size={[34, 14, 0.4]} pos={[0, 7, -7.5]} map={painted("#31456a", [12, 4], 400)} />
      <Banner ink={0.3} text="BU RT ARISAN — CAST BARU" pos={[0, 6.6, -7.2]} w={10.5} fg="#26262e" />
      {LINEUP.slice(0, 6).map(([key, label], i) => (
        <group key={key}>
          <Toon9 spec={C[key]} seed={i + 1} pos={[-3.05 + i * 1.22, 0, -1.9]}
            pose={key === "buWati" ? { eyes: "angry", mouth: "open", gesture: { kind: "accuse", at: 0.2 } }
              : key === "buRT" ? { eyes: "half", mouth: "smile", bow: 0.15 }
              : { eyes: "dot", mouth: "smile" }} />
          <Label text={label} pos={[-3.05 + i * 1.22, 0.2, -0.8]} w={1.12} />
        </group>
      ))}
      {LINEUP.slice(6).map(([key, label], i) => (
        <group key={key}>
          <Toon9 spec={C[key]} seed={i + 7} pos={[-3.05 + i * 1.22, 0, 0.75]}
            pose={key === "masRian" ? { eyes: "happy", mouth: "grin", armR: "wave" } : { eyes: "dot", mouth: "smile" }} />
          <Label text={label} pos={[-3.05 + i * 1.22, 0.2, 1.85]} w={1.12} />
        </group>
      ))}
    </group>
  </Stage>
);

// ---------- prop sheets (every kit item labeled, 2 sheets) ----------
type PropEntry = { label: string; el: (t: number) => React.ReactNode; s?: number; y?: number; tilt?: boolean };
const PROPS: PropEntry[] = [
  { label: "BUKU ARISAN", tilt: true, el: () => <K.BukuArisan />, s: 2.2, y: 0.35 },
  { label: "AMPLOP UANG", tilt: true, el: () => <K.AmplopUang />, s: 2.0, y: 0.35 },
  { label: "CASH STACK", tilt: true, el: () => <K.CashStack />, s: 2.4, y: 0.35 },
  { label: "TIKAR", el: () => <K.Tikar w={1.5} d={1.05} />, y: 0.02 },
  { label: "TOPLES KUE", el: () => <K.ToplesKue />, s: 2.2 },
  { label: "GELAS TEH", el: () => <K.GelasTeh />, s: 2.6 },
  { label: "KIPAS TANGAN", el: (t) => <K.KipasTangan t={t} />, s: 2.0, y: 0.15 },
  { label: "TAS IBU", el: () => <K.TasIbu />, s: 1.7 },
  { label: "KULKAS BARU", el: () => <K.KulkasBaru />, s: 0.62 },
  { label: "ETALASE", el: () => <K.EtalaseWarung />, s: 0.62 },
  { label: "BANGKU PLASTIK", el: () => <K.BangkuPlastik />, s: 1.5 },
  { label: "KURSI PLASTIK", el: () => <K.KursiPlastik />, s: 1.25 },
  { label: "MOTOR PARKIR", el: () => <K.MotorParkir />, s: 0.85, y: 0.05 },
  { label: "JEMURAN", el: (t) => <K.Jemuran t={t} w={1.7} />, s: 0.58 },
  { label: "POT BUNGA", el: () => <K.PotBunga />, s: 1.5 },
  { label: "KWITANSI RS", tilt: true, el: () => <K.KwitansiRS />, s: 1.5, y: 0.3 },
  { label: "AMPLOP COKLAT", tilt: true, el: () => <K.AmplopCoklat />, s: 1.8, y: 0.3 },
  { label: "HP", tilt: true, el: (t) => <K.HP t={t} />, s: 2.6, y: 0.35 },
  { label: "SAPU", el: () => <K.Sapu />, s: 1.05 },
  { label: "EMBER", el: () => <K.Ember />, s: 1.6 },
  { label: "PAGAR", el: () => <K.Pagar w={1.6} />, s: 0.95 },
  { label: "POS RONDA", el: () => <K.PosRonda />, s: 0.55 },
  { label: "PAPAN PENGUMUMAN", el: () => <K.PapanPengumuman />, s: 0.72 },
  { label: "SPANDUK ARISAN", el: (t) => <K.SpandukArisan t={t} w={1.9} />, s: 0.62, y: -0.55 },
  { label: "TERMOS", el: () => <K.Termos />, s: 2.2 },
  { label: "PIRING SENDOK", tilt: true, el: () => <K.PiringSendok />, s: 2.2, y: 0.3 },
  { label: "JAM DINDING", el: (t) => <K.JamDinding t={t} />, s: 1.9, y: 0.55 },
  { label: "KALENDER", el: () => <K.Kalender />, s: 1.9, y: 0.55 },
  { label: "FOTO", el: () => <K.FotoKeluarga />, s: 1.7, y: 0.55 },
  { label: "LAMPU TERAS", el: (t) => <K.LampuTeras t={t} on />, s: 1.7, y: 0.75 },
  { label: "GEROBAK SAYUR", el: () => <K.GerobakSayur />, s: 0.62 },
  { label: "SEPEDA", el: () => <K.Sepeda />, s: 0.95 },
  { label: "GALON", el: () => <K.Galon />, s: 1.0 },
  { label: "KOMPOR WAJAN", el: (t) => <K.KomporWajan t={t} />, s: 1.5 },
  { label: "KIPAS ANGIN", el: (t) => <K.KipasAngin t={t} />, s: 0.78 },
  { label: "TV TABUNG", el: (t) => <K.TVTabung t={t} />, s: 1.35 },
  { label: "MEJA KAYU", el: () => <K.MejaKayu w={1.1} d={0.65} />, s: 1.0 },
  { label: "KERANJANG", el: () => <K.KeranjangBelanja />, s: 1.6 },
  { label: "PAYUNG", el: () => <K.Payung />, s: 0.85 },
  { label: "SANDAL", tilt: true, el: () => <K.Sandal />, s: 2.2, y: 0.25 },
  { label: "BENDERA RT", el: (t) => <K.BenderaRT t={t} />, s: 0.4 },
  { label: "PANCI", el: (t) => <K.Panci t={t} />, s: 1.9 },
  { label: "RAK SEPATU", el: () => <K.RakSepatu />, s: 1.25 },
  { label: "DRUM AIR", el: () => <K.DrumAir />, s: 1.0 },
  { label: "KOTAK SAMPAH", el: () => <K.KotakSampah />, s: 1.6 },
  { label: "LAMPU JALAN", el: () => <K.LampuJalan on />, s: 0.3 },
  { label: "KURSI KAYU", el: () => <K.KursiKayu />, s: 1.25 },
  { label: "TANGGA BAMBU", el: () => <K.TanggaBambu />, s: 0.72 },
  { label: "KUCING TIDUR", el: (t) => <K.KucingTidur t={t} />, s: 1.9 },
];
export const PROP_COUNT = PROPS.length;
export const PropSheetStill: React.FC<{ page?: number }> = ({ page = 1 }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const items = PROPS.slice((page - 1) * 25, page * 25);
  return (
    <Stage look={day9()} cam={{ from: [0, 3.7, 14.6], to: [0, 3.6, 14.2], lookFrom: [0, 3.0, -2], lookTo: [0, 2.95, -2], fov: 56 }} dur={90} focus={13}>
      <group>
        <Ground map={painted("#8a8578", [16, 16], 400)} size={90} />
        <Box size={[36, 16, 0.4]} pos={[0, 8, -6.5]} map={painted("#31456a", [12, 4], 400)} />
        <Banner ink={0.3} text={`KIT EP9 — PROP SHEET ${page}/2`} pos={[0, 7.35, -6.2]} w={10} fg="#26262e" />
        {items.map((it, i) => {
          const col = i % 4, row = Math.floor(i / 4);
          const x = -3.05 + col * 2.03, y = 5.75 - row * 1.42;
          return (
            <group key={it.label} position={[x, y, -2.2]}>
              <Box size={[1.85, 0.07, 1.15]} pos={[0, -0.04, 0]} color="#5a5248" />
              <group position={[0, it.y ?? 0, 0]} scale={it.s ?? 1} rotation={it.tilt ? [1.0, 0, 0] : [0, 0, 0]}>{it.el(t)}</group>
              <Label text={it.label} pos={[0, -0.32, 0.62]} w={1.75} />
            </group>
          );
        })}
      </group>
    </Stage>
  );
};

// ---------- set stills ----------
export const SetStill: React.FC<{ id: number }> = ({ id }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const cam = { from: [0, 2.2, 9.2] as [number, number, number], to: [0, 2.1, 8.8] as [number, number, number], lookFrom: [0, 1.4, -1] as [number, number, number], lookTo: [0, 1.35, -1] as [number, number, number], fov: 55 };
  if (id === 1) return <Stage look={day9()} cam={cam} dur={90} focus={9}><BalaiSet t={t} /></Stage>;
  if (id === 2) return <Stage look={day9()} cam={cam} dur={90} focus={9}><WarungSet9 t={t} /></Stage>;
  if (id === 3) return <Stage look={day9()} cam={cam} dur={90} focus={9}><BuRtHouseSet t={t} /></Stage>;
  if (id === 4) return <Stage look={night9()} cam={cam} dur={90} focus={9}><BuRtHouseSet t={t} night doorOpen={0.7} /></Stage>;
  if (id === 5) return <Stage look={indoor9()} cam={{ ...cam, from: [0, 1.9, 5.6], to: [0, 1.85, 5.3], lookFrom: [0, 1.0, -0.3], lookTo: [0, 0.95, -0.3] }} dur={90} focus={6}><KwitansiSet t={t} /></Stage>;
  return <Stage look={indoor9()} cam={cam} dur={90} focus={9}><RumahSakitSet t={t} /></Stage>;
};
