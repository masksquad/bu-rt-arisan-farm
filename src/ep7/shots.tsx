// Episode 7 shot list: one entry per voice line (episodes/ep7/shots.json).
// Geography (CONSISTENCY.md): Krakatau is an island in the middle of the
// Sunda Strait; the village is on the Java coast across the water; the
// tsunami crosses open sea before it hits the coast.
//
// FRAMING: 9:16 portrait — horizontal half-FOV ~16°, keep subjects within
// ~±3.5 units of the camera axis on close shots; volcano wides pull the
// camera WAY back (z 38–43, look y 12–13) so the peak stays in frame and
// the mountain (h 26) dwarfs the island huts (h ~4).
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { CamKeys, Look } from "../engine/Stage";
import { ToonBaru } from "../ep5/ToonBaru";
import { Box, Thermometer } from "../engine/kit";
import { AshPlume, InfoCard, TableGlobe } from "../ep6/kit6";
import { IslandSet, StumpSet, AshSeaSet, CoastSet, RedSun, TelegraphSet, EuropeSet, ModernSet,
  islandLook, eruptLook, ashLook, coastLook, redSkyLook, coldLook, telegraphLook, munchLook, modernLook } from "./sets";
import { Ship, Steamer, Prau, WaveWall, TelegraphDesk, WallClock, CableSign, EaselScream } from "./kit7";
import { C } from "./cast";

export type Shot = { look: Look; cam: CamKeys; focus: number; Body: React.FC<{ dur: number }> };

const useT = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };
const B = (fn: (t: number, dur: number) => React.ReactNode): React.FC<{ dur: number }> => ({ dur }) => { const t = useT(); return <>{fn(t, dur)}</>; };

const island = islandLook();
const erupt = eruptLook();
const ash = ashLook();
const coast = coastLook();
const redSky = redSkyLook();
const cold = coldLook();
const telegraph = telegraphLook();
const munchL = munchLook();
const modern = modernLook();

// the crater glow disc for the eruption shot (the Volcano in IslandSet is
// the calm build; the lava light is added per-shot)
const CraterGlow: React.FC = () => (
  <mesh position={[0, 27.75, -9]} rotation={[-Math.PI / 2, 0, 0]}>
    <circleGeometry args={[2.7, 22]} />
    <meshStandardMaterial color="#ff5a1a" emissive="#ff4400" emissiveIntensity={2.2} roughness={0.6} />
  </mesh>
);

// expanding shock ring over the crater (S2)
const ShockRing: React.FC<{ t: number }> = ({ t }) => {
  const k = Math.min(1, Math.max(0, (t - 0.7) / 3.2));
  if (k <= 0 || k >= 1) return null;
  return (
    <mesh position={[0, 28.6, -9]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[2.5 + k * 15, 0.32, 8, 40]} />
      <meshBasicMaterial color="#d8cfc0" transparent opacity={0.5 * (1 - k)} />
    </mesh>
  );
};

export const SHOTS: Record<number, Shot> = {
  // S1 1883 — the island alone in the strait, the mountain serene, a ship
  // crossing, the fishing family on the island shore looking up.
  1: { look: island, focus: 12, cam: { from: [0, 6, 47], to: [0, 5.5, 44], lookFrom: [0, 10.5, -9], lookTo: [0, 10.5, -9], fov: 55 },
    Body: B((t) => (
      <IslandSet>
        <group position={[0, 27.4, -9]} scale={0.45}><AshPlume pos={[0, 0, 0]} t={Math.min(0.9 + t * 0.2, 1.3)} /></group>
        <Ship pos={[16 - t * 0.8, 0, -30]} rotY={-0.5} s={0.9} />
        <ToonBaru spec={C.nelayan} pose={{ eyes: "wide", mouth: "o", armR: "point" }} pos={[-3.8, 2, 11]} seed={1} />
        <ToonBaru spec={C.ibu} pose={{ eyes: "wide", mouth: "o", look: 1 }} pos={[-2.9, 2, 10.6]} seed={2} />
        <ToonBaru spec={C.anak} pose={{ eyes: "wide", mouth: "open", armL: "up", armR: "up" }} pos={[-4.7, 2, 10.4]} seed={3} />
      </IslandSet>
    )) },
  // S2 the loudest sound ever — full eruption: plume, shock ring, crater
  // glow, the family covering their ears. Meme gap AFTER this shot.
  2: { look: erupt, focus: 12, cam: { from: [0, 6.5, 49], to: [0, 6, 46], lookFrom: [0, 11, -9], lookTo: [0, 11, -9], fov: 56 },
    Body: B((t) => (
      <IslandSet>
        <CraterGlow />
        <group position={[0, 27.4, -9]} scale={1.7}><AshPlume pos={[0, 0, 0]} t={t} /></group>
        <ShockRing t={t} />
        <InfoCard lines={["4.800 KM"]} pos={[3.6, 6.5, 8]} />
        <ToonBaru spec={C.nelayan} pose={{ eyes: "wide", mouth: "open", armL: "up", armR: "up" }} pos={[-3.8, 2, 11]} seed={1} />
        <ToonBaru spec={C.ibu} pose={{ eyes: "wide", mouth: "open", armL: "up", armR: "up" }} pos={[-2.9, 2, 10.6]} seed={2} />
        <ToonBaru spec={C.warga2} pose={{ eyes: "wide", mouth: "o", armL: "up", armR: "up" }} pos={[-5.9, 2, 9.8]} seed={4} />
      </IslandSet>
    )) },
  // S3 two-thirds gone — the smoking stump in a grey ash sea, the
  // fisherman in his prau staring at what is left of his island.
  3: { look: ash, focus: 11, cam: { from: [0, 4.2, 28], to: [0, 4, 26], lookFrom: [0, 3, -6], lookTo: [0, 3, -6], fov: 55 },
    Body: B((t) => (
      <StumpSet>
        <group position={[0, 11.2, -8]} scale={1.05}><AshPlume pos={[0, 0, 0]} t={Math.min(1.6 + t * 0.2, 2.2)} /></group>
        <InfoCard lines={["2/3", "HILANG"]} pos={[3.6, 4.5, 5]} />
        <Prau pos={[-3.8, 0, 13.5]} rotY={0.3} />
        <ToonBaru spec={C.nelayan} pose={{ eyes: "sad", mouth: "frown" }} pos={[-3.8, 0.42, 13.5]} seed={1} />
      </StumpSet>
    )) },
  // S4 the ash sea — ships sail on grey ash-water "like land", ash falling
  // like snow, the captain on deck staring at it.
  4: { look: ash, focus: 9, cam: { from: [0, 4, 14.5], to: [0, 3.7, 13.5], lookFrom: [0, 3, -5], lookTo: [0, 3, -5], fov: 54 },
    Body: B(() => (
      <AshSeaSet>
        <Ship pos={[-2.2, 0, -3]} rotY={0.25} s={1.15} />
        <ToonBaru spec={C.kapten} pose={{ eyes: "wide", mouth: "o", armR: "point" }} pos={[-3.4, 1.27, -2.9]} seed={5} />
        <ToonBaru spec={C.pelaut} pose={{ eyes: "wide", mouth: "open", armL: "up" }} pos={[-1.1, 1.27, -3.2]} seed={6} />
        <Steamer pos={[5.2, 0, -12]} rotY={-0.35} s={0.85} />
      </AshSeaSet>
    )) },
  // S5 the tsunami — the wave wall crosses the strait and falls on the
  // Java-coast village; the family runs inland (screen-LEFT). The wave
  // travels from x 17 to x 5.5 over the shot and never touches a card.
  5: { look: coast, focus: 10, cam: { from: [0, 3.4, 17], to: [0, 3.1, 15.5], lookFrom: [0, 2.6, -2], lookTo: [0, 2.6, -2], fov: 55 },
    Body: B((t, dur) => {
      const durS = dur / 30;
      const wx = 15 - 10.8 * Math.min(1, t / (durS * 0.8));
      return (
        <CoastSet>
          <WaveWall pos={[wx, 0, -2]} h={11} />
          <ToonBaru spec={C.nelayan} pose={{ walk: 1, eyes: "wide", mouth: "open" }} pos={[0.5, 0, 4.2]} path={{ from: [0.5, 0, 4.2], to: [-6.0, 0, 4.2], start: 0.4, end: durS * 0.92 }} seed={1} />
          <ToonBaru spec={C.ibu} pose={{ walk: 1, eyes: "wide", mouth: "open" }} pos={[-0.3, 0, 3.4]} path={{ from: [-0.3, 0, 3.4], to: [-6.8, 0, 3.4], start: 0.55, end: durS * 0.92 }} seed={2} />
          <ToonBaru spec={C.anak} pose={{ walk: 1, eyes: "wide", mouth: "open" }} pos={[0.1, 0, 5.1]} path={{ from: [0.1, 0, 5.1], to: [-5.7, 0, 5.1], start: 0.5, end: durS * 0.92 }} seed={3} />
          <ToonBaru spec={C.warga2} pose={{ eyes: "wide", mouth: "open", armR: "wave" }} pos={[-4.9, 0, 0.6]} seed={4} />
        </CoastSet>
      );
    }) },
  // S6 no internet, no TV — the news still circles the world in hours:
  // the telegraph office, the operator's key flying, the globe beside him.
  6: { look: telegraph, focus: 7, cam: { from: [0.6, 2.3, 7.6], to: [0.6, 2.1, 6.9], lookFrom: [0, 1.5, -2.2], lookTo: [0, 1.5, -2.2], fov: 52 },
    Body: B(() => (
      <TelegraphSet>
        <TelegraphDesk pos={[0.4, 0.91, -1.5]} />
        <WallClock pos={[2.8, 4.6, -6.32]} />
        <CableSign pos={[-0.6, 5.5, -6.32]} />
        <TableGlobe pos={[-2.4, 0, -2.4]} />
        <ToonBaru spec={C.operator} pose={{ sit: true, eyes: "dot", mouth: "flat", armR: "hold", talk: true }} pos={[1.6, 0.82, -1.2]} h={1.6} seed={7} />
      </TelegraphSet>
    )) },
  // S7 blood-red sunsets — the coast village under a burning sky, a huge
  // dim red sun over the strait, everyone staring up.
  7: { look: redSky, focus: 10, cam: { from: [0, 3.8, 18], to: [0, 3.5, 16.5], lookFrom: [0, 3.2, -4], lookTo: [0, 3.2, -4], fov: 55 },
    Body: B(() => (
      <CoastSet>
        <RedSun />
        <Ship pos={[9, 0, -16]} rotY={0.4} s={0.8} />
        <ToonBaru spec={C.nelayan} pose={{ eyes: "half", mouth: "flat", look: 1 }} pos={[-2.5, 0, 5.6]} seed={1} />
        <ToonBaru spec={C.warga2} pose={{ eyes: "half", mouth: "frown" }} pos={[-1.3, 0, 5.1]} seed={4} />
        <ToonBaru spec={C.warga3} pose={{ eyes: "half", mouth: "flat", look: 1 }} pos={[-3.7, 0, 5.2]} seed={8} />
        <ToonBaru spec={C.anak} pose={{ eyes: "wide", mouth: "o", armR: "point" }} pos={[-1.9, 0, 6.3]} seed={3} />
      </CoastSet>
    )) },
  // S8 the earth cools — same coast, cold grey light, a big thermometer
  // near zero and two islanders shivering in the tropics.
  8: { look: cold, focus: 9, cam: { from: [0, 3.4, 14], to: [0, 3.1, 12.5], lookFrom: [0, 2, -1], lookTo: [0, 2, -1], fov: 54 },
    Body: B(() => (
      <CoastSet>
        <Thermometer pos={[2.4, 0, 2.2]} heat={0.06} />
        <InfoCard lines={["-1°C", "SUHU BUMI TURUN"]} pos={[1.4, 5.6, -0.5]} />
        <ToonBaru spec={C.warga2} pose={{ shiver: true, eyes: "half", mouth: "frown", armL: "hips", armR: "hips" }} pos={[-2.9, 0, 3.0]} seed={4} />
        <ToonBaru spec={C.ibu} pose={{ shiver: true, eyes: "half", mouth: "frown", armL: "hips", armR: "hips" }} pos={[-1.6, 0, 3.4]} seed={2} />
      </CoastSet>
    )) },
  // S9 Munch — a European street under the same red sky; the painter at
  // his easel, THE painting on it, passers-by staring at the sky.
  9: { look: munchL, focus: 7, cam: { from: [0, 2.7, 10.5], to: [0, 2.5, 9.5], lookFrom: [0, 1.9, -3], lookTo: [0, 1.9, -3], fov: 54 },
    Body: B(() => (
      <EuropeSet>
        <EaselScream pos={[0, 0, -0.7]} rotY={0.5} />
        <ToonBaru spec={C.munch} pose={{ eyes: "dot", mouth: "flat", armR: "hold", prop: "pen", look: -1 }} pos={[1.15, 0, -0.25]} seed={9} />
        <ToonBaru spec={C.orang1} pose={{ eyes: "wide", mouth: "o", look: 1 }} pos={[-2.7, 0, -2.6]} seed={10} />
        <ToonBaru spec={C.orang2} pose={{ eyes: "wide", mouth: "open", armR: "point" }} pos={[3.3, 0, -3.5]} seed={11} />
      </EuropeSet>
    )) },
  // S10 Anak Krakatau today — the young cone in the middle of the strait,
  // watched from the monitoring shore. Meme gap AFTER this shot (boom).
  10: { look: modern, focus: 11, cam: { from: [0, 3.6, 16], to: [0, 3.3, 14.5], lookFrom: [0, 3.2, -14], lookTo: [0, 3.2, -14], fov: 55 },
    Body: B((t) => (
      <ModernSet>
        <group position={[0, 10.2, -40]} scale={0.35}><AshPlume pos={[0, 0, 0]} t={Math.min(t * 0.35, 1.2)} /></group>
        <InfoCard lines={["ANAK", "KRAKATAU"]} pos={[-3.4, 5.5, -6]} />
        <ToonBaru spec={C.ilmuwan} pose={{ eyes: "dot", mouth: "flat", armR: "point" }} pos={[3.3, 0, 2.4]} seed={12} />
      </ModernSet>
    )) },
  // S11 closing — wider on the shore: the scientist and the fisherman,
  // the young volcano smoking across the water, a ship crossing the
  // strait like in 1883. "Tulis di komentar."
  11: { look: modern, focus: 12, cam: { from: [0, 5, 25], to: [0, 4.6, 23], lookFrom: [0, 4, -16], lookTo: [0, 4, -16], fov: 56 },
    Body: B((t) => (
      <ModernSet>
        <group position={[0, 10.2, -40]} scale={0.35}><AshPlume pos={[0, 0, 0]} t={Math.min(t * 0.35, 1.2)} /></group>
        <Ship pos={[-14 + t * 0.7, 0, -22]} rotY={0.55} s={0.8} />
        <ToonBaru spec={C.nelayan} pose={{ eyes: "dot", mouth: "smile", armR: "point" }} pos={[0.3, 0, 3.4]} seed={1} />
        <ToonBaru spec={C.ilmuwan} pose={{ eyes: "happy", mouth: "grin", armR: "wave" }} pos={[1.9, 0, 2.6]} seed={12} />
        <Box size={[0.1, 0.1, 0.1]} pos={[0, -5, 0]} color="#000000" shadow={false} />
      </ModernSet>
    )) },
};
