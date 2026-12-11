// Episode 6 shot list: one entry per voice line (episodes/ep6/shots.json).
// Fusion beats: S2 cat cameo, S4 ash rewind, S5 stick-reel cutaway,
// S3/S4/S6/S8 HyperFrames info cards, S9–S14 lemo-opuscar engraving look.
//
// FRAMING NOTE (QA round 1, 2026-12-06): this is 9:16 portrait — the
// horizontal half-FOV is only ~16°, so wide shots need the camera pulled
// WAY back (z 13–20) and every on-screen element kept within ~±3.5 units
// of the camera axis. Info cards must sit in FRONT of any occluder.
// Villa interiors: seat characters on the NEAR side of the table and keep
// the camera high enough to see torsos over the table top.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { CamKeys, Look } from "../engine/Stage";
import { ToonBaru } from "../ep5/ToonBaru";
import { Sign, Box, Stars } from "../engine/kit";
import { VolcanoSet, CompareSet, EmptyVillageSet, SnowFarmSet, VillaExteriorSet, VillaSet, DraisSet, volcanoLook, snowLook, engravingLook, rainLook, dayLook, indoorLook, somberLook, nightLook } from "./sets";
import { AshPlume, InfoCard, CatOren, StickBoard, Laufmaschine, FrankensteinBook, ManuscriptPage, MonsterShadow, BatShadow, TableGlobe, Monster } from "./kit6";
import { C } from "./cast";

export type Shot = { look: Look; cam: CamKeys; focus: number; Body: React.FC<{ dur: number }> };

const useT = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };
const B = (fn: (t: number, dur: number) => React.ReactNode): React.FC<{ dur: number }> => ({ dur }) => { const t = useT(); return <>{fn(t, dur)}</>; };

const volcano = volcanoLook();
const snow = snowLook();
const engraving = engravingLook();
const rain = rainLook();
const day = dayLook();
const indoor = indoorLook();
const somber = somberLook();
const night = nightLook();

export const SHOTS: Record<number, Shot> = {
  // S1 hook: the cone looms, villagers look up at the smoke (screen-left)
  // SCALE LOCK (QA round 7): cone h=24 — camera pulled way back (z 28–31)
  // and raised (look y 11) so the PEAK stays in frame and the mountain
  // dwarfs the cottages. Villagers stand clear right of the houses.
  1: { look: volcano, focus: 10, cam: { from: [0, 7, 31], to: [0, 6.5, 28], lookFrom: [0, 11, -6], lookTo: [0, 11, -6], fov: 55 },
    Body: B(() => (
      <VolcanoSet plume={0.6}>
        <ToonBaru spec={C.warga} pose={{ eyes: "wide", mouth: "o", armR: "point" }} pos={[-0.6, 0, 3.6]} seed={1} />
        <ToonBaru spec={C.ibu} pose={{ eyes: "wide", mouth: "o", look: 1 }} pos={[0.1, 0, 3.4]} seed={2} />
      </VolcanoSet>
    )) },
  // S2 the eruption — plume rises, the orange cat watches from the rim rock (2s cameo)
  // Cat moved to [6.0, 0, 3.0]: at the cone's base, foreground right, outside
  // the new r=7.5 footprint (was [4.4, 0, 0.2] — inside the bigger cone).
  2: { look: volcano, focus: 11, cam: { from: [0, 7.5, 31], to: [0, 7, 28], lookFrom: [0, 11, -6], lookTo: [0, 11, -6], fov: 56 },
    Body: B((t) => (
      <VolcanoSet plume={t}>
        <group position={[6.0, 0, 3.0]} scale={1.6}><CatOren pos={[0, 0, 0]} seed={3} /></group>
        <ToonBaru spec={C.warga} pose={{ walk: 1, eyes: "wide", mouth: "open" }} pos={[-0.8, 0, 3.6]} path={{ from: [-0.8, 0, 3.6], to: [0.8, 0, 3.8], start: 0.4, end: 4.5 }} seed={1} />
      </VolcanoSet>
    )) },
  // S3 10x Krakatau — the two cones + the first info card (card clear of the cone silhouette)
  // SCALE LOCK (QA round 7): Tambora h=20 r=7 vs Krakatau h=7 r=3 — the
  // comparison must read as dramatic at a glance, not two similar hills.
  3: { look: volcano, focus: 10, cam: { from: [0.5, 7, 28], to: [0.5, 6.5, 25], lookFrom: [0.5, 6, -8], lookTo: [0.5, 6, -8], fov: 55 },
    Body: B(() => (
      <CompareSet>
        <InfoCard lines={["10X", "KRAKATAU"]} pos={[1.5, 5.5, 0]} />
      </CompareSet>
    )) },
  // S4 43 km — plume rises, then REWINDS back into the crater + info card
  // Plume origin follows the new crater (y 23.6), scaled 1.2x so it still
  // towers over the 24-tall cone. Card moved in front of the cone base
  // (was [0, 4.8, -1.2] — inside the bigger cone's silhouette).
  4: { look: volcano, focus: 11, cam: { from: [0, 7.5, 31], to: [0, 7, 28], lookFrom: [0, 11, -6], lookTo: [0, 11, -6], fov: 55 },
    Body: B((t) => {
      const rev = t >= 2.5;
      return (
        <VolcanoSet>
          <group position={[0, 23.6, -6]} scale={1.2}><AshPlume pos={[0, 0, 0]} t={rev ? t - 2.5 : t} reverse={rev} /></group>
          <InfoCard lines={["43 KM", "ABU NAIK"]} pos={[0, 5.5, 2.0]} />
        </VolcanoSet>
      );
    }) },
  // S5 the dust covers the world — stick-reel chalkboard cutaway (3s science beat)
  5: { look: night, focus: 9, cam: { from: [0, 2.4, 7.6], to: [0, 2.2, 6.8], lookFrom: [0, 1.8, -2], lookTo: [0, 1.8, -2], fov: 54 },
    Body: B(() => (
      <group>
        <Stars count={400} radius={80} />
        <StickBoard pos={[0, 1.9, -2.5]} />
        <Sign lines={["DEBU NUTUPIN", "MATAHARI"]} pos={[0, 0.35, -1.2]} w={2.6} h={0.9} bg="#26262e" fg="#f0ead6" />
      </group>
    )) },
  // S6 the toll — empty village, no graphic content + info card (in front of the houses)
  6: { look: somber, focus: 10, cam: { from: [0, 2.6, 15], to: [0, 2.3, 13], lookFrom: [0, 1.8, -3], lookTo: [0, 1.8, -3], fov: 55 },
    Body: B(() => (
      <EmptyVillageSet>
        <InfoCard lines={["90.000+", "TEWAS"]} pos={[0, 4.6, -1.0]} />
        <ToonBaru spec={C.ibu} pose={{ eyes: "sad", mouth: "frown" }} pos={[-1.4, 0, 1.2]} seed={2} />
      </EmptyVillageSet>
    )) },
  // S7 June snow in America — the farmer stares at snow in June
  7: { look: snow, focus: 9, cam: { from: [-1, 2.6, 12], to: [-0.8, 2.3, 10.5], lookFrom: [0, 1.4, -2], lookTo: [0, 1.4, -2], fov: 54 },
    Body: B(() => (
      <SnowFarmSet>
        <ToonBaru spec={C.petani} pose={{ eyes: "wide", mouth: "o", armL: "shrug", armR: "shrug" }} pos={[0.5, 0, 2.0]} seed={4} />
      </SnowFarmSet>
    )) },
  // S8 year without a summer — dead crops + info card
  8: { look: snow, focus: 10, cam: { from: [0, 2.8, 13], to: [0, 2.5, 11.5], lookFrom: [0, 1.4, -2], lookTo: [0, 1.4, -2], fov: 55 },
    Body: B(() => (
      <SnowFarmSet dead>
        <InfoCard lines={["1816", "TAHUN TANPA MUSIM PANAS"]} pos={[0, 4.6, -2.5]} />
        <ToonBaru spec={C.petani} pose={{ eyes: "sad", mouth: "frown", look: -1 }} pos={[-1.6, 0, 1.6]} seed={4} />
      </SnowFarmSet>
    )) },
  // S9 the villa by the lake — rain, engraving look, the four arrive (closer to camera now)
  9: { look: rain, focus: 11, cam: { from: [0, 3.5, 19], to: [0, 3.0, 16.5], lookFrom: [0, 3, -5.5], lookTo: [0, 3, -5.5], fov: 56 },
    Body: B(() => (
      <VillaExteriorSet>
        <ToonBaru spec={C.mary} pose={{ eyes: "dot", mouth: "flat" }} pos={[-2.2, 0, 1.4]} seed={5} />
        <ToonBaru spec={C.byron} pose={{ eyes: "dot", mouth: "flat", look: 1 }} pos={[0, 0, 1.2]} seed={6} />
        <ToonBaru spec={C.percy} pose={{ eyes: "dot", mouth: "smile" }} pos={[2.0, 0, 1.4]} seed={7} />
        <ToonBaru spec={C.claire} pose={{ eyes: "dot", mouth: "smile", look: -1 }} pos={[3.8, 0, 1.2]} seed={8} />
      </VillaExteriorSet>
    )) },
  // S10 Mary, 18 — close-up at the desk with her quill and manuscript
  10: { look: engraving, focus: 6, cam: { from: [-1.6, 1.9, 3.8], to: [-1.4, 1.7, 3.2], lookFrom: [-1.6, 1.35, -1.2], lookTo: [-1.6, 1.35, -1.2], fov: 50 },
    Body: B(() => (
      <VillaSet>
        <ToonBaru spec={C.mary} pose={{ sit: true, eyes: "dot", mouth: "smile", armR: "hold", prop: "pen" }} pos={[-1.9, 0.78, -1.3]} h={1.6} seed={5} />
        <ManuscriptPage pos={[-1.2, 0.92, -1.7]} rotY={-0.2} />
      </VillaSet>
    )) },
  // S11 the contest — four around the table, Byron proposes by the fireplace
  11: { look: engraving, focus: 9, cam: { from: [0.8, 3.0, 12.5], to: [0.8, 2.8, 11.5], lookFrom: [0.8, 1.8, -1.2], lookTo: [0.8, 1.8, -1.2], fov: 55 },
    Body: B(() => (
      <VillaSet>
        <ToonBaru spec={C.mary} pose={{ sit: true, eyes: "happy", mouth: "grin" }} pos={[-1.8, 0.78, -0.4]} h={1.6} seed={5} />
        <ToonBaru spec={C.claire} pose={{ sit: true, eyes: "dot", mouth: "smile", look: -1 }} pos={[-0.2, 0.78, -0.2]} h={1.6} seed={8} />
        <ToonBaru spec={C.percy} pose={{ sit: true, eyes: "dot", mouth: "smile", look: 1 }} pos={[1.6, 0.78, -1.2]} h={1.6} seed={7} />
        <ToonBaru spec={C.byron} pose={{ armR: "up", eyes: "dot", mouth: "open", talk: true }} pos={[3.2, 0, -0.4]} seed={6} />
      </VillaSet>
    )) },
  // S12 Frankenstein is born — Mary with the manuscript, the monster's SHADOW on the wall
  12: { look: engraving, focus: 7, cam: { from: [-0.5, 2.6, 10.5], to: [-0.3, 2.4, 9], lookFrom: [0.5, 1.8, -3.5], lookTo: [0.5, 1.8, -3.5], fov: 56 },
    Body: B(() => (
      <VillaSet>
        <MonsterShadow pos={[0, 2.2, -6.2]} h={3.2} />
        <ToonBaru spec={C.mary} pose={{ armR: "hold", prop: "doc", eyes: "wide", mouth: "open", talk: true }} pos={[-1.8, 0, 0.2]} seed={5} />
        <FrankensteinBook pos={[0.6, 0.92, -1.4]} rotY={0.2} />
        <ToonBaru spec={C.byron} pose={{ eyes: "wide", mouth: "o", look: -1 }} pos={[2.4, 0, -0.2]} seed={6} />
      </VillaSet>
    )) },
  // S13 Darkness — Byron at the back window in the storm, writing
  13: { look: engraving, focus: 6.5, cam: { from: [-2.2, 2.0, 3.2], to: [-2.0, 1.9, 2.8], lookFrom: [-3.0, 1.5, -4.8], lookTo: [-3.0, 1.5, -4.8], fov: 50 },
    Body: B(() => (
      <VillaSet>
        <ToonBaru spec={C.byron} pose={{ sit: true, eyes: "half", mouth: "flat", armR: "hold", prop: "pen" }} pos={[-3.0, 0.78, -4.6]} h={1.6} seed={6} />
        <ManuscriptPage pos={[-2.4, 0.92, -4.9]} rotY={0.3} />
      </VillaSet>
    )) },
  // S14 the first vampire story — Percy by candlelight, a bat shadow on the wall
  14: { look: engraving, focus: 6.5, cam: { from: [0.6, 2.6, 5.0], to: [0.4, 2.4, 4.4], lookFrom: [0.2, 1.8, -3.5], lookTo: [0.2, 1.8, -3.5], fov: 52 },
    Body: B(() => (
      <VillaSet>
        <BatShadow pos={[0, 4.2, -6.2]} s={2.4} />
        <ToonBaru spec={C.percy} pose={{ sit: true, eyes: "dot", mouth: "smile", armR: "hold", prop: "pen" }} pos={[0.4, 0.78, -1.0]} h={1.6} seed={7} />
        <ManuscriptPage pos={[1.0, 0.92, -1.5]} rotY={-0.25} />
      </VillaSet>
    )) },
  // S15 horses gone, the bicycle is born — Drais + the Laufmaschine
  15: { look: day, focus: 8, cam: { from: [0, 2.2, 8.0], to: [0, 2.0, 7.2], lookFrom: [0, 1.2, -1.5], lookTo: [0, 1.2, -1.5], fov: 54 },
    Body: B(() => (
      <DraisSet>
        <ToonBaru spec={C.drais} pose={{ armR: "hold", eyes: "happy", mouth: "grin" }} pos={[-0.6, 0, -0.6]} seed={9} />
        <Laufmaschine pos={[1.2, 0, -0.8]} rotY={-0.2} />
      </DraisSet>
    )) },
  // S16 closing — Mary with the book, Drais with the machine, the bat shadow behind,
  // and the MONSTER RISES behind the Frankenstein book (the closing reveal).
  // Rise: ease-out cubic over 1.2s from y=-1.4 (sunk behind the table, head just
  // peeking) to y=0 — at the frame-20 still (t≈0.67s) he is ~91% risen.
  16: { look: engraving, focus: 8, cam: { from: [0, 2.8, 10.5], to: [0, 2.6, 9.5], lookFrom: [0, 1.8, -1.5], lookTo: [0, 1.8, -1.5], fov: 55 },
    Body: B((t) => {
      const k = Math.min(1, t / 1.2);
      const rise = 1 - Math.pow(1 - k, 3);
      const y = -1.4 * (1 - rise);
      return (
        <VillaSet>
          <BatShadow pos={[-0.5, 4.4, -6.2]} s={2.2} />
          <Monster pos={[-0.6, y, -2.6]} h={2.6} eyes="wide" mouth="grin" />
          <ToonBaru spec={C.mary} pose={{ armR: "hold", prop: "doc", eyes: "happy", mouth: "grin" }} pos={[-1.6, 0, 0.2]} seed={5} />
          <FrankensteinBook pos={[-0.7, 0.92, -1.5]} rotY={-0.15} />
          <ToonBaru spec={C.drais} pose={{ armR: "point", eyes: "dot", mouth: "smile" }} pos={[1.8, 0, 0.0]} seed={9} />
          <Laufmaschine pos={[3.0, 0, -0.6]} rotY={-0.3} />
          <TableGlobe pos={[2.6, 0, -1.8]} />
          <ToonBaru spec={C.byron} pose={{ armR: "wave", eyes: "happy", mouth: "grin" }} pos={[-2.3, 0, 0.0]} seed={6} />
        </VillaSet>
      );
    }) },
};
