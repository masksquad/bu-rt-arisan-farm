// Episode 8 shot list (Kucing Oren) — one shot per VO sentence piece
// (episodes/ep8/shots.json + timing.json). Geography per CONSISTENCY.md:
// warung RIGHT-BACK of the street, gudang door on the RIGHT of its front
// face, hay pile CENTRE-BACK inside. Screen direction: the cat always
// travels LEFT->RIGHT or away from camera; the group follows the same way.
// FRAMING: 9:16 portrait, horizontal half-FOV ~16 deg — keep subjects
// within ~±3.5 units of the camera axis; the cat is SMALL (0.62 long), so
// its shots ride LOW (y 0.5-1.1) and close.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { CamKeys, Look } from "../engine/Stage";
import { ToonBaru } from "../ep5/ToonBaru";
import { Sign } from "../engine/kit";
import { InfoCard } from "../ep6/kit6";
import { WarungSet, RoadSet, GudangExtSet, GudangIntSet, kampungLook, goldenLook, gudangIntLook } from "./sets";
import { Animal, Fish, Broom, PlateFish } from "./kit8";
import { C, OREN, PUPPIES } from "./cast";
import type { BaruPose } from "../ep5/drawBaru";

export type Shot = { look: Look; cam: CamKeys; focus: number; Body: React.FC<{ dur: number }> };

const useT = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };
const B = (fn: (t: number, dur: number) => React.ReactNode): React.FC<{ dur: number }> => ({ dur }) => { const t = useT(); return <>{fn(t, dur)}</>; };
// pose switch mid-shot: pose A until `at` seconds, then pose B
const Sw: React.FC<{ spec: (typeof C)[string]; at: number; a: BaruPose; b: BaruPose; pos: [number, number, number]; seed: number }> =
  ({ spec, at, a, b, pos, seed }) => {
    const t = useT();
    return <ToonBaru spec={spec} pose={t < at ? a : b} pos={pos} seed={seed} />;
  };

const kampung = kampungLook();
const golden = goldenLook();
const gudangIn = gudangIntLook();

// puppy spots around the fish (S6/S7): angle offsets around [0,0,-1.35]
const pupSpots: [number, number][] = [[-0.62, -1.05], [-0.30, -0.82], [0.05, -0.78], [0.38, -0.86], [0.66, -1.10]];

export const SHOTS: Record<number, Shot> = {
  // S1 HOOK (6.5s) — the cat creeps along the warung counter, snatches a
  // fish off the tray, jumps down and trots off; Bu Tini spots him too
  // late. Camera glides close -> wide; the hook card lands on the wide.
  1: { look: kampung, focus: 6, cam: { from: [1.95, 1.35, 1.75], to: [-0.3, 1.65, 5.9], lookFrom: [2.25, 0.95, -2.05], lookTo: [0.55, 0.85, -1.9], fov: 55 },
    Body: B((t) => (
      <WarungSet>
        {/* yt-package/hookscore pass: two sequential curiosity cards, no
            twist spoilers — card 1 the hunt, card 2 the open question */}
        {t < 3.4 && <InfoCard lines={["DIBURU SATU KAMPUNG", "GARA-GARA NYOLONG IKAN"]} pos={[0.55, 2.35, -0.6]} />}
        {t >= 3.4 && <InfoCard lines={["IKANNYA", "BUAT SIAPA?"]} pos={[0.55, 2.35, -0.6]} />}
        {/* the tray fish he grabs vanishes at the snatch (t=1.1) */}
        {t < 1.1 && <Fish pos={[2.33, 1.10, -2.05]} s={0.92} rot={[0, 0.1, 0]} />}
        {t < 1.1 && <Animal kind="cat" fur={OREN} tornEar mode="sneak" pos={[3.05, 0.96, -1.95]} seed={1}
          path={{ from: [3.05, 0.96, -1.95], to: [2.5, 0.96, -2.0], start: 0, end: 1.1 }} />}
        {t >= 1.1 && t < 2.1 && <Animal kind="cat" fur={OREN} tornEar carry mode="walk" pos={[2.5, 0.96, -2.0]} seed={1}
          path={{ from: [2.5, 0.96, -2.0], to: [1.15, 0, -0.75], start: 1.1, end: 2.1 }} />}
        {t >= 2.1 && <Animal kind="cat" fur={OREN} tornEar carry mode="walk" pos={[1.15, 0, -0.75]} seed={1}
          path={{ from: [1.15, 0, -0.75], to: [-0.75, 0, 0.9], start: 2.1, end: 5.9 }} />}
        <Sw spec={C.buTini} at={1.1} pos={[1.05, 0, -1.0]} seed={2}
          a={{ eyes: "dot", mouth: "smile" }} b={{ eyes: "wide", mouth: "open", armR: "point" }} />
      </WarungSet>
    )) },
  // S2 (2.8s) — Bu Tini sweeps at him with the sapu; he dodges and is gone.
  2: { look: kampung, focus: 6, cam: { from: [0.0, 1.4, 5.8], to: [-0.2, 1.3, 5.2], lookFrom: [0.55, 0.8, -0.9], lookTo: [0.55, 0.8, -0.9], fov: 55 },
    Body: B((t) => (
      <WarungSet>
        <ToonBaru spec={C.buTini} pose={{ eyes: "wide", mouth: "open", armR: "up" }} pos={[1.5, 0, -0.85]} seed={2} />
        <Broom pos={[2.08, 0, -0.35]} sweep={t > 0.25 && t < 1.9 ? 1 : 0} seed={3} />
        <Animal kind="cat" fur={OREN} tornEar carry mode="walk" pos={[0.55, 0, 0.6]} seed={1}
          path={{ from: [0.55, 0, 0.6], to: [-1.35, 0, 1.5], start: 0.15, end: 2.1 }} />
      </WarungSet>
    )) },
  // S3 (4.9s) — Pak RT leads the warga tiptoe-following the cat down the
  // kampung road toward the gudang.
  3: { look: kampung, focus: 9, cam: { from: [5.2, 3.0, 10.5], to: [4.8, 2.8, 8.6], lookFrom: [0.6, 0.6, -0.5], lookTo: [0.2, 0.6, -2.2], fov: 55 },
    Body: B((t, dur) => {
      const d = dur / 30;
      return (
        <RoadSet>
          <Animal kind="cat" fur={OREN} tornEar carry mode="walk" pos={[0.8, 0, 2]} seed={1}
            path={{ from: [0.8, 0, 2], to: [-0.9, 0, -9.5], start: 0, end: d * 0.96 }} />
          <ToonBaru spec={C.pakRT} pose={{ walk: 1, eyes: "dot", mouth: "flat", armR: "point" }} pos={[1.7, 0, 5.6]} seed={4}
            path={{ from: [1.7, 0, 5.6], to: [0.2, 0, -4.6], start: 0.15, end: d * 0.97 }} />
          <ToonBaru spec={C.wargaA} pose={{ walk: 1, eyes: "wide", mouth: "o" }} pos={[3.1, 0, 6.6]} seed={5}
            path={{ from: [3.1, 0, 6.6], to: [1.9, 0, -3.4], start: 0.3, end: d * 0.97 }} />
          <ToonBaru spec={C.wargaB} pose={{ walk: 1, eyes: "dot", mouth: "flat" }} pos={[0.9, 0, 7.2]} seed={6}
            path={{ from: [0.9, 0, 7.2], to: [-0.9, 0, -3.0], start: 0.45, end: d * 0.97 }} />
          <ToonBaru spec={C.wargaC} pose={{ walk: 1, eyes: "wide", mouth: "o" }} pos={[3.3, 0, 7.8]} seed={7}
            path={{ from: [3.3, 0, 7.8], to: [2.6, 0, -2.2], start: 0.6, end: d * 0.97 }} />
          <ToonBaru spec={C.wargaD} pose={{ walk: 1, eyes: "dot", mouth: "flat", armL: "hips" }} pos={[0.2, 0, 8.4]} seed={8}
            path={{ from: [0.2, 0, 8.4], to: [-1.6, 0, -1.6], start: 0.75, end: d * 0.97 }} />
        </RoadSet>
      );
    }) },
  // S4 (4.0s) — the cat slips through the gudang door; the group creeps up
  // and freezes, peeking in. "semua orang malah diem"
  4: { look: kampung, focus: 7, cam: { from: [-4.2, 1.9, 4.6], to: [-3.9, 1.75, 3.8], lookFrom: [0.65, 0.95, -2.7], lookTo: [0.65, 0.95, -2.7], fov: 78 },
    Body: B((t) => (
      <GudangExtSet>
        <Animal kind="cat" fur={OREN} tornEar carry mode="sneak" pos={[2.7, 0, 1.6]} seed={1}
          path={{ from: [2.7, 0, 1.6], to: [0.55, 0, -2.55], start: 0, end: 2.3 }} />
        <Sw spec={C.pakRT} at={2.3} pos={[0.55, 0, 0.15]} seed={4}
          a={{ walk: 1, eyes: "dot", mouth: "flat", armR: "point" }} b={{ eyes: "wide", mouth: "o", armR: "point" }} />
        <ToonBaru spec={C.wargaA} pose={{ eyes: "wide", mouth: "o" }} pos={[1.25, 0, 0.55]} seed={5} />
        <ToonBaru spec={C.wargaB} pose={{ eyes: "wide", mouth: "o" }} pos={[0.15, 0, 0.75]} seed={6} />
        <ToonBaru spec={C.wargaC} pose={{ eyes: "wide", mouth: "o", look: -1 }} pos={[1.55, 0, 1.05]} seed={7} />
        <ToonBaru spec={C.wargaD} pose={{ eyes: "wide", mouth: "open" }} pos={[0.85, 0, 1.15]} seed={8} />
      </GudangExtSet>
    )) },
  // S5 REVEAL pt.1 (1.9s) — inside: the cat crosses to the hay pile and
  // puts the fish DOWN instead of eating it.
  5: { look: gudangIn, focus: 5, cam: { from: [0.9, 0.75, 2.7], to: [0.7, 0.68, 2.3], lookFrom: [0, 0.35, -1.7], lookTo: [0, 0.32, -1.7], fov: 55 },
    Body: B((t) => (
      <GudangIntSet>
        <Animal kind="cat" fur={OREN} tornEar carry={t < 1.25} mode="walk" pos={[-0.9, 0, 1.6]} seed={1}
          path={{ from: [-0.9, 0, 1.6], to: [-0.25, 0, -0.75], start: 0, end: 1.25 }} />
        {t >= 1.25 && <Fish pos={[0.05, 0.10, -1.30]} s={1.1} rot={[0, 0.4, 0]} />}
      </GudangIntSet>
    )) },
  // S6 REVEAL pt.2 (4.4s) — five skinny puppies wobble out of the hay to
  // the fish; the cat sits and watches; the group peeks from the door,
  // faces softening (the mother is gone — told by their faces, never shown).
  6: { look: gudangIn, focus: 6, cam: { from: [-2.4, 1.05, 3.1], to: [-2.2, 0.98, 2.7], lookFrom: [0.2, 0.42, -1.25], lookTo: [0.2, 0.42, -1.25], fov: 55 },
    Body: B((t, dur) => {
      const d = dur / 30;
      return (
        <GudangIntSet>
          <Fish pos={[0.05, 0.10, -1.30]} s={1.1} rot={[0, 0.4, 0]} />
          <Animal kind="cat" fur={OREN} tornEar mode="sit" pos={[-0.95, 0, -1.15]} rotY={0.7} seed={1} />
          {PUPPIES.map((pf, i) => (
            <Animal key={i} kind="puppy" fur={pf} skinny mode="walk" seed={i + 2}
              pos={[0, 0, -2.2]} path={{ from: [(i - 2) * 0.34, 0, -2.25], to: [pupSpots[i][0], 0, pupSpots[i][1]], start: 0.3 + i * 0.28, end: 0.3 + i * 0.28 + d * 0.42 }} />
          ))}
        </GudangIntSet>
      );
    }) },
  // S7 (4.3s) — close-up: the skinny puppies eat, tails going, the cat
  // watching over them. The peak of the video.
  7: { look: gudangIn, focus: 4, cam: { from: [1.35, 0.95, 1.8], to: [1.2, 0.88, 1.5], lookFrom: [0, 0.22, -1.25], lookTo: [0, 0.22, -1.25], fov: 55 },
    Body: B(() => (
      <GudangIntSet>
        <Fish pos={[0.05, 0.10, -1.30]} s={1.15} rot={[0, 0.4, 0]} />
        {PUPPIES.map((pf, i) => {
          // ring widened x1.3 vs S6's arrival spots so the bodies separate
          const x = 0.05 + (pupSpots[i][0] - 0.05) * 1.3, z = -1.30 + (pupSpots[i][1] + 1.30) * 1.3;
          const dx = 0.05 - x, dz = -1.30 - z;
          return <Animal key={i} kind="puppy" fur={pf} skinny mode="eat" pos={[x, 0, z]} rotY={Math.atan2(dx, dz)} seed={i + 2} />;
        })}
        <Animal kind="cat" fur={OREN} tornEar mode="sit" pos={[-1.05, 0, -0.6]} rotY={0.85} seed={1} />
      </GudangIntSet>
    )) },
  // S8 (2.7s) — forgiven: the cat strolls past the warung and Bu Tini
  // WAVES him by, smiling. No more broom.
  8: { look: kampung, focus: 6, cam: { from: [0.3, 1.5, 6.4], to: [0.1, 1.4, 5.8], lookFrom: [1.0, 0.8, -1.5], lookTo: [1.0, 0.8, -1.5], fov: 55 },
    Body: B((t, dur) => {
      const d = dur / 30;
      return (
        <WarungSet>
          <ToonBaru spec={C.buTini} pose={{ eyes: "happy", mouth: "grin", armR: "wave" }} pos={[2.45, 0, -1.15]} seed={2} />
          <ToonBaru spec={C.wargaB} pose={{ eyes: "happy", mouth: "smile" }} pos={[-1.9, 0, -0.9]} seed={6} />
          <Animal kind="cat" fur={OREN} tornEar mode="walk" pos={[-1.8, 0, 0.2]} seed={1}
            path={{ from: [-1.8, 0, 0.2], to: [1.7, 0, -0.3], start: 0.1, end: d * 0.92 }} />
        </WarungSet>
      );
    }) },
  // S9 (3.5s) — every day now, Bu Tini sets one fish aside; the cat comes
  // and sits by the mat like an honoured guest.
  9: { look: kampung, focus: 5, cam: { from: [0.35, 1.05, 3.6], to: [0.25, 0.98, 3.1], lookFrom: [1.3, 0.5, -1.2], lookTo: [1.3, 0.5, -1.2], fov: 55 },
    Body: B((t) => (
      <WarungSet>
        <PlateFish pos={[1.3, 0, -0.35]} />
        <Sw spec={C.buTini} at={1.0} pos={[2.0, 0, -1.05]} seed={2}
          a={{ eyes: "dot", mouth: "smile", armR: "hold" }} b={{ eyes: "happy", mouth: "grin", armR: "point" }} />
        {t < 1.7 && <Animal kind="cat" fur={OREN} tornEar mode="walk" pos={[-0.7, 0, 0.7]} seed={1}
          path={{ from: [-0.7, 0, 0.7], to: [0.75, 0, -0.35], start: 0, end: 1.7 }} />}
        {t >= 1.7 && <Animal kind="cat" fur={OREN} tornEar mode="sit" pos={[0.75, 0, -0.35]} rotY={0.5} seed={1} />}
      </WarungSet>
    )) },
  // S10 CLOSING (3.2s + tail) — golden light: everyone smiling at the
  // warung, the cat and two puppies fed at the mat, and the new sign on
  // the stall. Peak-end: the warmest frame of the video.
  10: { look: golden, focus: 7, cam: { from: [0, 1.7, 7.6], to: [0, 1.6, 6.8], lookFrom: [0.55, 0.9, -1.8], lookTo: [0.55, 0.9, -1.8], fov: 56 },
    Body: B(() => (
      <WarungSet>
        <Sign lines={["PENCURI", "PALING BAIK"]} pos={[2.0, 1.62, -1.52]} w={2.0} h={0.8} bg="#7a3b2e" fg="#ffe9bb" />
        <PlateFish pos={[1.0, 0, 0.1]} />
        <Animal kind="cat" fur={OREN} tornEar mode="eat" pos={[0.25, 0, 0.5]} rotY={0.9} seed={1} />
        <Animal kind="puppy" fur={PUPPIES[0]} skinny mode="eat" pos={[1.55, 0, 0.65]} rotY={-0.9} seed={3} />
        <Animal kind="puppy" fur={PUPPIES[3]} skinny mode="eat" pos={[1.35, 0, -0.55]} rotY={2.7} seed={5} />
        <ToonBaru spec={C.buTini} pose={{ eyes: "happy", mouth: "grin", armR: "wave" }} pos={[2.5, 0, -1.25]} seed={2} />
        <ToonBaru spec={C.pakRT} pose={{ eyes: "happy", mouth: "smile" }} pos={[-0.6, 0, -1.5]} seed={4} />
        <ToonBaru spec={C.wargaA} pose={{ eyes: "happy", mouth: "smile" }} pos={[-1.35, 0, -1.2]} seed={5} />
        <ToonBaru spec={C.wargaC} pose={{ eyes: "happy", mouth: "grin", armL: "wave" }} pos={[-2.05, 0, -1.7]} seed={7} />
      </WarungSet>
    )) },
};
