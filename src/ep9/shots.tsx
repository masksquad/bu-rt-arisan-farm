// ep9 shot list (Bu RT Arisan) — 12 shots over the Andra VO (57.81s raw,
// 61.05s after 4 inserted meme-SFX gaps where the VO is HARD-PAUSED:
// heboh 14.95, geruduk 26.01, kwitansi 33.60, nangis 51.55 — see
// episodes/ep9/timing.json). Geography/screen direction locks:
// ~/workspace/shorts/bu-rt-arisan/CONSISTENCY.md. All motion eased
// (engine/motion + drawBaru gestures); outlines thin (inkScale/inkW 0.30).
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { CamKeys, Look } from "../engine/Stage";
import { InfoCard } from "../ep6/kit6";
import { Toon9 } from "./Toon9";
import { C } from "./cast";
import { BalaiSet, WarungSet9, BuRtHouseSet, KwitansiSet, RumahSakitSet, day9, golden9, night9, indoor9 } from "./sets";
import { KwitansiRS, AmplopCoklat, AmplopUang, CashStack } from "./kit9";
import { ramp, easeInOutCubic } from "../engine/motion";
import type { BaruPose } from "../ep5/drawBaru";

export type Shot = { look: Look; cam: CamKeys; focus: number; Body: React.FC<{ dur: number }> };
const useT = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };
const B = (fn: (t: number, dur: number) => React.ReactNode): React.FC<{ dur: number }> =>
  ({ dur }) => { const t = useT(); return <>{fn(t, dur)}</>; };
// pose switch with eased crossfade feel: hard switch at `at` (gestures carry the easing)
const Sw: React.FC<{ spec: (typeof C)[string]; at: number; a: Omit<BaruPose, "t">; b: Omit<BaruPose, "t">;
  pos: [number, number, number]; seed: number; flip?: boolean }> =
  ({ spec, at, a, b, pos, seed, flip }) => {
    const t = useT();
    return <Toon9 spec={spec} pose={t < at ? a : b} pos={pos} seed={seed} flip={flip} />;
  };

const day = day9(), golden = golden9(), night = night9(), indoor = indoor9();
const IBU = ["ibuA", "ibuB", "ibuC", "ibuD", "ibuE"] as const;

export const SHOTS: Record<number, Shot> = {
  // S1 HOOK 0-4.92 — balai arisan, Bu RT centre-back, ibu-ibu arc accusing.
  // Hook cards first 3s+, no spoiler.
  1: { look: day, focus: 7, cam: { from: [0, 2.0, 7.6], to: [0, 1.85, 6.4], lookFrom: [0, 1.35, -1.2], lookTo: [0, 1.3, -1.2], fov: 55 },
    Body: B((t) => (
      <BalaiSet t={t}>
        {t < 2.3 && <InfoCard ink={0.3} lines={["BU RT DITUDUH KORUPSI", "ARISAN 5 JUTA"]} pos={[0, 2.92, -2.2]} />}
        {t >= 2.3 && <InfoCard ink={0.3} lines={["UANGNYA", "KE MANA?"]} pos={[0, 2.92, -2.2]} />}
        <Toon9 spec={C.buRT} seed={1} pos={[0, 0.06, -2.15]} pose={{ eyes: "half", mouth: "flat", armL: "down", armR: "down" }} />
        <Toon9 spec={C.buWati} seed={2} pos={[-1.55, 0.06, -0.55]} pose={(tt) => ({ eyes: "angry", mouth: "open", gesture: { kind: "accuse", at: 0.9, hand: "R" }, lean: 0.35 * ramp(tt, 0.7, 1.2) })} />
        <Toon9 spec={C.buSari} seed={3} pos={[1.5, 0.06, -0.6]} pose={{ eyes: "sad", mouth: "frown", bow: 0.35 }} />
        <Toon9 spec={C.ibuA} seed={4} pos={[-2.25, 0.06, -1.15]} pose={{ eyes: "wide", mouth: "o", gesture: { kind: "gossip", at: 1.4, hand: "L" }, lean: 0.4 }} />
        <Toon9 spec={C.ibuB} seed={5} pos={[2.25, 0.06, -1.2]} pose={{ eyes: "angry", mouth: "frown", armR: "point" }} flip />
        <Toon9 spec={C.ibuD} seed={6} pos={[-0.85, 0.06, 0.55]} pose={{ eyes: "wide", mouth: "o", armL: "up", armR: "up" }} />
        <Toon9 spec={C.ibuE} seed={7} pos={[0.9, 0.06, 0.6]} pose={{ eyes: "dot", mouth: "wavy", gesture: { kind: "gossip", at: 2.0, hand: "R" }, lean: -0.4 }} />
      </BalaiSet>
    )) },
  // S2 4.92-11.18 — Bu Sari's turn, money missing: amplop kosong, buku arisan.
  2: { look: day, focus: 6, cam: { from: [-1.4, 1.9, 6.2], to: [0.7, 1.75, 5.4], lookFrom: [0, 1.15, -1.1], lookTo: [0.2, 1.1, -1.1], fov: 55 },
    Body: B((t) => (
      <BalaiSet t={t}>
        <Toon9 spec={C.buRT} seed={1} pos={[-0.9, 0.06, -2.0]} pose={(tt) => ({ eyes: "half", mouth: "flat", gesture: { kind: "present", at: 0.6, dur: 2.2 } })} />
        <Sw spec={C.buSari} seed={3} pos={[0.75, 0.06, -1.15]} at={3.6}
          a={{ eyes: "happy", mouth: "grin", armL: "up", armR: "up" }}
          b={{ eyes: "sad", mouth: "frown", bow: 0.55, armL: "down", armR: "down" }} />
        <Toon9 spec={C.buWati} seed={2} pos={[1.85, 0.06, -0.7]} pose={(tt) => ({ eyes: tt < 3.6 ? "dot" : "angry", mouth: tt < 3.6 ? "smile" : "open", gesture: { kind: "accuse", at: 4.1, hand: "L" }, lean: -0.3 * ramp(tt, 3.8, 4.3) })} flip />
        <Toon9 spec={C.ibuA} seed={4} pos={[-2.2, 0.06, -1.0]} pose={{ eyes: "dot", mouth: "smile", armR: "wave" }} />
        <Toon9 spec={C.ibuC} seed={8} pos={[2.65, 0.06, -1.5]} pose={(tt) => ({ eyes: tt < 3.6 ? "happy" : "wide", mouth: tt < 3.6 ? "grin" : "o", gesture: { kind: "gossip", at: 4.4, hand: "R" }, lean: -0.45 })} />
        <Toon9 spec={C.ibuB} seed={5} pos={[-1.7, 0.06, 0.35]} pose={{ eyes: "dot", mouth: "smile" }} />
        <Toon9 spec={C.ibuE} seed={7} pos={[1.7, 0.06, 0.45]} pose={(tt) => ({ eyes: tt < 3.6 ? "happy" : "sad", mouth: tt < 3.6 ? "smile" : "wavy" })} />
      </BalaiSet>
    )) },
  // S3 11.18-16.09 — Bu RT calm "sabar"; heboh gap at local 3.77: gasp freeze.
  3: { look: day, focus: 5, cam: { from: [0.9, 1.8, 5.2], to: [-0.4, 1.7, 4.6], lookFrom: [-0.2, 1.25, -1.6], lookTo: [-0.3, 1.2, -1.6], fov: 55 },
    Body: B((t) => (
      <BalaiSet t={t}>
        <Toon9 spec={C.buRT} seed={1} pos={[-0.55, 0.06, -1.85]} pose={(tt) => ({
          eyes: "half", mouth: tt > 1.2 && tt < 3.4 ? "open" : "smile",
          gesture: { kind: "present", at: 1.0, dur: 2.6 }, bow: 0.18 * ramp(tt, 0.8, 1.6),
        })} />
        <Sw spec={C.buWati} seed={2} pos={[1.15, 0.06, -0.9]} at={3.85}
          a={{ eyes: "angry", mouth: "frown", armL: "cross", armR: "cross" }}
          b={{ eyes: "wide", mouth: "open", armL: "up", armR: "up" }} />
        <Sw spec={C.ibuD} seed={6} pos={[-1.9, 0.06, -0.7]} at={3.95}
          a={{ eyes: "dot", mouth: "wavy" }} b={{ eyes: "wide", mouth: "o", armL: "up", armR: "up" }} />
        <Sw spec={C.ibuA} seed={4} pos={[2.15, 0.06, -1.3]} at={4.05}
          a={{ eyes: "dot", mouth: "flat", gesture: { kind: "gossip", at: 0.5, hand: "L" }, lean: 0.4 }}
          b={{ eyes: "wide", mouth: "open", armR: "point" }} />
        <Toon9 spec={C.buSari} seed={3} pos={[0.35, 0.06, -0.35]} pose={{ eyes: "sad", mouth: "frown", bow: 0.4 }} />
      </BalaiSet>
    )) },
  // S4 16.09-21.69 — besoknya: kulkas baru nongol di teras Bu RT. Ibu-ibu at
  // the pagar point at the fridge (screen-RIGHT lock).
  4: { look: day, focus: 8, cam: { from: [-0.6, 2.1, 8.6], to: [0.9, 1.9, 7.0], lookFrom: [0.4, 1.4, -0.5], lookTo: [1.0, 1.35, -0.5], fov: 55 },
    Body: B((t) => (
      <BuRtHouseSet t={t}>
        <Toon9 spec={C.buWati} seed={2} pos={[-0.7, 0, 3.1]} pose={(tt) => ({ eyes: "angry", mouth: "open", gesture: { kind: "accuse", at: 1.2, hand: "R" }, lean: 0.3 })} />
        <Toon9 spec={C.ibuA} seed={4} pos={[-1.75, 0, 3.45]} pose={{ eyes: "wide", mouth: "o", armR: "point" }} />
        <Toon9 spec={C.ibuB} seed={5} pos={[0.35, 0, 3.5]} pose={{ eyes: "wide", mouth: "open", gesture: { kind: "gossip", at: 2.2, hand: "L" }, lean: -0.45 }} />
        <Toon9 spec={C.ibuC} seed={8} pos={[-2.7, 0, 2.9]} pose={{ eyes: "angry", mouth: "frown", armL: "hips", armR: "point" }} />
        <Toon9 spec={C.ibuE} seed={7} pos={[1.35, 0, 3.15]} pose={(tt) => ({ eyes: "wide", mouth: "o", headTilt: 0.5 * ramp(tt, 2.6, 3.4) })} />
        <Toon9 spec={C.pakBudi} seed={9} pos={[2.6, 0, 2.2]} pose={{ eyes: "dot", mouth: "wavy", armL: "cross", armR: "cross" }} />
      </BuRtHouseSet>
    )) },
  // S5 21.69-26.96 — warung gossip: Bu Wati ngomporin. Geruduk gap at the end
  // (local 4.32): crowd turns toward Bu RT's house (screen-RIGHT).
  5: { look: golden, focus: 6, cam: { from: [1.2, 1.95, 6.4], to: [-0.5, 1.8, 5.6], lookFrom: [0.2, 1.25, -1.2], lookTo: [-0.1, 1.2, -1.2], fov: 55 },
    Body: B((t) => (
      <WarungSet9 t={t}>
        <Toon9 spec={C.buWati} seed={2} pos={[-0.35, 0, -0.55]} pose={(tt) => ({
          eyes: "angry", mouth: "open",
          gesture: tt < 2.6 ? { kind: "gossip", at: 0.3, hand: "R" } : { kind: "accuse", at: 2.7, hand: "R" },
          lean: 0.45 * ramp(tt, 0.2, 0.8) - 0.2 * ramp(tt, 4.3, 4.9),
        })} />
        <Toon9 spec={C.ibuA} seed={4} pos={[-1.5, 0, -0.85]} pose={{ eyes: "wide", mouth: "o", lean: 0.5, gesture: { kind: "gossip", at: 1.1, hand: "R" } }} />
        <Toon9 spec={C.ibuD} seed={6} pos={[0.75, 0, -0.8]} pose={{ eyes: "dot", mouth: "wavy", lean: -0.45 }} />
        <Toon9 spec={C.ibuC} seed={8} pos={[1.7, 0, -1.25]} pose={(tt) => ({ eyes: tt < 4.3 ? "dot" : "angry", mouth: tt < 4.3 ? "flat" : "open", armR: tt < 4.3 ? "down" : "point" })} />
        <Toon9 spec={C.ibuE} seed={7} pos={[-2.35, 0, -1.35]} pose={{ eyes: "sad", mouth: "wavy", bow: 0.25 }} />
        <Toon9 spec={C.masRian} seed={10} pos={[2.75, 0, 0.3]} pose={{ eyes: "dot", mouth: "flat", armL: "cross", armR: "cross" }} />
      </WarungSet9>
    )) },
  // S6 26.96-32.14 — NIGHT geruduk: crowd at the gate, Bu Wati knocks, door
  // opens at the end, Bu RT calm in the doorway.
  6: { look: night, focus: 8, cam: { from: [0.8, 2.15, 9.0], to: [-0.5, 1.95, 7.4], lookFrom: [-0.2, 1.45, -0.4], lookTo: [-0.5, 1.4, -0.4], fov: 55 },
    Body: B((t) => {
      const doorOpen = easeInOutCubic(ramp(t, 4.15, 4.95));
      return (
        <BuRtHouseSet t={t} night doorOpen={doorOpen}>
          <Toon9 spec={C.buWati} seed={2} pos={[-1.15, 0, 1.55]} pose={(tt) => ({
            eyes: "angry", mouth: "open",
            gesture: tt < 2.9 ? { kind: "knock", at: 0.55, dur: 2.1, hand: "R" } : { kind: "accuse", at: 3.0, hand: "R" },
            lean: 0.3,
          })} />
          <Toon9 spec={C.ibuA} seed={4} pos={[-2.15, 0, 2.2]} pose={{ eyes: "angry", mouth: "open", armR: "point" }} />
          <Toon9 spec={C.ibuB} seed={5} pos={[-0.15, 0, 2.35]} pose={{ eyes: "angry", mouth: "open", armL: "up", armR: "point" }} />
          <Toon9 spec={C.ibuC} seed={8} pos={[0.95, 0, 2.0]} pose={{ eyes: "angry", mouth: "frown", armL: "hips", armR: "point" }} />
          <Toon9 spec={C.ibuD} seed={6} pos={[-3.0, 0, 1.7]} pose={{ eyes: "wide", mouth: "open", armL: "up", armR: "up" }} />
          <Toon9 spec={C.ibuE} seed={7} pos={[1.95, 0, 2.5]} pose={{ eyes: "sad", mouth: "wavy", bow: 0.3 }} />
          <Toon9 spec={C.pakHaji} seed={11} pos={[3.0, 0, 1.6]} pose={{ eyes: "dot", mouth: "flat", armL: "cross", armR: "cross" }} />
          {t > 4.35 && <Toon9 spec={C.buRT} seed={1} pos={[-1.22, 0.14, 0.4]} pose={{ eyes: "half", mouth: "flat", bow: 0.15 }} />}
        </BuRtHouseSet>
      );
    }) },
  // S7 32.14-37.17 — kwitansi reveal: gap local 1.46-2.31 (dun hit), receipt
  // lands centre-table, camera pushes in until readable.
  7: { look: indoor, focus: 4, cam: { from: [0, 2.05, 5.4], to: [0, 1.9, 3.7], lookFrom: [0, 1.1, -0.3], lookTo: [0, 1.02, -0.25], fov: 55 },
    Body: B((t) => {
      const k = easeInOutCubic(ramp(t, 1.95, 2.75));
      return (
        <KwitansiSet t={t}>
          <Toon9 spec={C.buRT} seed={1} pos={[-1.18, 0, -0.85]} pose={(tt) => ({
            eyes: "half", mouth: tt > 2.4 ? "open" : "flat",
            gesture: { kind: "present", at: 1.9, dur: 2.4 }, bow: 0.2,
          })} />
          <Sw spec={C.buWati} seed={2} pos={[1.2, 0, -0.8]} at={2.9}
            a={{ eyes: "angry", mouth: "frown", armL: "cross", armR: "cross" }}
            b={{ eyes: "wide", mouth: "o", bow: 0.3 }} />
          <Toon9 spec={C.ibuA} seed={4} pos={[2.35, 0, -1.5]} pose={(tt) => ({ eyes: tt < 2.9 ? "angry" : "wide", mouth: tt < 2.9 ? "frown" : "o" })} />
          <Toon9 spec={C.ibuD} seed={6} pos={[-2.4, 0, -1.45]} pose={(tt) => ({ eyes: tt < 2.9 ? "dot" : "sad", mouth: tt < 2.9 ? "flat" : "wavy" })} />
          {t > 1.9 && (
            <group position={[0, 0.83 + (1 - k) * 0.55, -0.05]} rotation={[0.42 * k, (1 - k) * 0.5, 0]}>
              <AmplopCoklat p={[0.06, -0.012, 0.05]} r={[0, 0.18, 0]} />
              <KwitansiRS s={1.65} />
            </group>
          )}
        </KwitansiSet>
      );
    }) },
  // S8 37.17-45.15 — RS flashback: anak Bu Wati on the bed, Bu Wati crying,
  // Bu RT steps in at the end with the envelope.
  8: { look: indoor, focus: 7, cam: { from: [-0.8, 2.0, 7.2], to: [0.5, 1.85, 6.0], lookFrom: [0, 1.3, -2.0], lookTo: [0.1, 1.25, -2.0], fov: 55 },
    Body: B((t) => (
      <RumahSakitSet t={t}>
        <Toon9 spec={C.anakWati} seed={12} pos={[0.15, 0.42, -2.35]} pose={{ eyes: "sad", mouth: "frown", sit: true, bow: 0.45 }} />
        <Toon9 spec={C.buWati} seed={2} pos={[-1.35, 0, -1.7]} pose={(tt) => ({
          eyes: "sad", mouth: "wavy", tear: tt > 3.4, cry: tt > 3.0,
          gesture: { kind: "cry", at: 3.2 }, bow: 0.35 * ramp(tt, 2.8, 3.8),
        })} />
        <Toon9 spec={C.buRT} seed={1} pos={[2.35, 0, -1.15]} path={{ from: [3.4, 0, -0.4], to: [1.75, 0, -1.35], start: 5.6, end: 7.3 }}
          pose={(tt) => ({ eyes: "sad", mouth: "flat", bow: 0.22, gesture: tt > 7.3 ? { kind: "present", at: 7.35 } : undefined })} />
        {t > 7.3 && <AmplopUang p={[1.45, 1.02, -1.1]} r={[-0.5, 0.3, 0]} s={1.15} />}
      </RumahSakitSet>
    )) },
  // S9 45.15-48.33 — deposit: Bu RT hands over amplop + cash at the table,
  // kwitansi stamped beside it.
  9: { look: indoor, focus: 4.5, cam: { from: [0.7, 1.8, 4.9], to: [-0.2, 1.6, 3.9], lookFrom: [0, 1.05, -0.4], lookTo: [-0.1, 1.0, -0.4], fov: 55 },
    Body: B((t) => (
      <KwitansiSet t={t}>
        <Toon9 spec={C.buRT} seed={1} pos={[-0.85, 0, -0.9]} pose={{ eyes: "half", mouth: "smile", gesture: { kind: "present", at: 0.5, dur: 2.3 }, bow: 0.25 }} />
        <Toon9 spec={C.pakHaji} seed={11} pos={[1.15, 0, -0.95]} pose={(tt) => ({ eyes: "dot", mouth: tt > 1.6 ? "smile" : "flat", bow: 0.3 * ramp(tt, 1.5, 2.2) })} />
        <AmplopUang p={[0.15, 0.83, -0.25]} r={[0, -0.25, 0]} s={1.2} />
        <CashStack p={[0.62, 0.83, -0.05]} r={[0, 0.4, 0]} s={1.15} />
        <KwitansiRS p={[-0.45, 0.83, 0.28]} r={[0, 0.3, 0]} s={0.95} />
      </KwitansiSet>
    )) },
  // S10 48.33-52.62 — kulkas punya anaknya yang baru gajian: masRian proud
  // beside the fridge; ibu-ibu realize. Nangis gap at the end (local 3.22).
  10: { look: day, focus: 8, cam: { from: [1.0, 2.05, 8.4], to: [0.2, 1.9, 6.9], lookFrom: [0.6, 1.4, -0.5], lookTo: [0.4, 1.35, -0.5], fov: 55 },
    Body: B((t) => (
      <BuRtHouseSet t={t}>
        <Toon9 spec={C.masRian} seed={10} pos={[1.05, 0.14, 0.55]} pose={(tt) => ({
          eyes: "happy", mouth: "grin", armR: tt < 1.8 ? "wave" : "point",
          gesture: tt >= 1.8 ? { kind: "present", at: 1.85 } : undefined,
        })} />
        <Toon9 spec={C.buRT} seed={1} pos={[-0.35, 0.14, 0.35]} pose={{ eyes: "happy", mouth: "smile", bow: 0.12 }} />
        <Sw spec={C.buWati} seed={2} pos={[-1.5, 0, 3.0]} at={3.35}
          a={{ eyes: "wide", mouth: "o", bow: 0.35 }}
          b={{ eyes: "sad", mouth: "wavy", tear: true, cry: true, gesture: { kind: "cry", at: 3.4 }, bow: 0.5 }} />
        <Toon9 spec={C.ibuA} seed={4} pos={[-2.55, 0, 3.35]} pose={(tt) => ({ eyes: tt < 2.2 ? "wide" : "sad", mouth: tt < 2.2 ? "o" : "wavy", bow: 0.4 * ramp(tt, 2.2, 3.0) })} />
        <Toon9 spec={C.ibuB} seed={5} pos={[0.55, 0, 3.45]} pose={(tt) => ({ eyes: tt < 2.2 ? "wide" : "dot", mouth: tt < 2.2 ? "open" : "smile", gesture: { kind: "gossip", at: 2.5, hand: "L" }, lean: -0.4 })} />
        <Toon9 spec={C.ibuE} seed={7} pos={[1.9, 0, 3.1]} pose={{ eyes: "happy", mouth: "smile", armR: "wave" }} />
      </BuRtHouseSet>
    )) },
  // S11 52.62-55.84 — nangis + meluk, golden light.
  11: { look: golden, focus: 6, cam: { from: [0, 1.95, 6.6], to: [0, 1.8, 5.5], lookFrom: [0, 1.3, -0.6], lookTo: [0, 1.25, -0.6], fov: 55 },
    Body: B((t) => (
      <BuRtHouseSet t={t}>
        <Toon9 spec={C.buRT} seed={1} pos={[0.32, 0, 0.9]} pose={(tt) => ({
          eyes: tt < 1.4 ? "sad" : "happy", mouth: "smile",
          gesture: { kind: "hug", at: 1.15 }, bow: 0.15, lean: -0.65 * ramp(tt, 1.15, 1.9),
        })} />
        <Toon9 spec={C.buWati} seed={2} pos={[-0.36, 0, 0.95]} path={{ from: [-1.5, 0, 2.6], to: [-0.32, 0, 0.95], start: 0.15, end: 1.35 }}
          pose={(tt, moving) => ({
            eyes: "sad", mouth: "wavy", tear: tt < 2.6, cry: true,
            gesture: moving ? undefined : { kind: "hug", at: 1.3 },
            bow: 0.3 * ramp(tt, 1.2, 2.0), lean: 0.65 * ramp(tt, 1.3, 2.0),
          })} />
        <Toon9 spec={C.ibuA} seed={4} pos={[-2.1, 0, 1.9]} pose={{ eyes: "happy", mouth: "smile", armL: "warm", armR: "warm" }} />
        <Toon9 spec={C.ibuD} seed={6} pos={[2.15, 0, 1.85]} pose={{ eyes: "happy", mouth: "grin", tear: true, armR: "wave" }} />
        <Toon9 spec={C.buSari} seed={3} pos={[1.35, 0, 2.6]} pose={{ eyes: "happy", mouth: "smile", bow: 0.2 }} />
        <Toon9 spec={C.ibuE} seed={7} pos={[-1.45, 0, 2.7]} pose={{ eyes: "happy", mouth: "smile" }} />
      </BuRtHouseSet>
    )) },
  // S12 55.84-end — arisan tetap jalan, Bu Sari finally holds the money.
  // End card BUKAN BUAT DIA (cover text, != title).
  12: { look: golden, focus: 7, cam: { from: [0, 2.0, 7.4], to: [0, 1.9, 6.6], lookFrom: [0, 1.35, -1.0], lookTo: [0, 1.3, -1.0], fov: 55 },
    Body: B((t, dur) => (
      <BalaiSet t={t}>
        {t > dur / 30 - 2.3 && <InfoCard ink={0.3} lines={["BUKAN BUAT DIA", "BU RT TERBAIK"]} pos={[0, 2.95, -2.2]} />}
        <Toon9 spec={C.buRT} seed={1} pos={[0, 0.06, -2.1]} pose={{ eyes: "happy", mouth: "smile", bow: 0.18 }} />
        <Toon9 spec={C.buSari} seed={3} pos={[1.05, 0.06, -1.0]} pose={{ eyes: "happy", mouth: "grin", gesture: { kind: "present", at: 0.7 } }} />
        <AmplopUang p={[1.05, 1.06, -0.72]} r={[-0.45, 0, 0]} s={1.2} />
        <CashStack p={[1.05, 1.13, -0.72]} r={[0, 0.2, 0]} s={1.1} />
        <Toon9 spec={C.buWati} seed={2} pos={[-1.25, 0.06, -0.95]} pose={{ eyes: "happy", mouth: "grin", armR: "wave", lean: 0.25 }} />
        <Toon9 spec={C.ibuA} seed={4} pos={[-2.4, 0.06, -1.3]} pose={{ eyes: "happy", mouth: "smile", armL: "up", armR: "up" }} />
        <Toon9 spec={C.ibuB} seed={5} pos={[2.45, 0.06, -1.35]} pose={{ eyes: "happy", mouth: "grin", armR: "wave" }} flip />
        <Toon9 spec={C.ibuC} seed={8} pos={[-0.75, 0.06, 0.5]} pose={{ eyes: "happy", mouth: "smile" }} />
        <Toon9 spec={C.ibuE} seed={7} pos={[0.85, 0.06, 0.55]} pose={{ eyes: "happy", mouth: "grin", armL: "wave" }} />
        <Toon9 spec={C.pakBudi} seed={9} pos={[3.1, 0.06, -0.4]} pose={{ eyes: "happy", mouth: "smile", armR: "wave" }} />
        <Toon9 spec={C.pakHaji} seed={11} pos={[-3.15, 0.06, -0.35]} pose={{ eyes: "happy", mouth: "smile", bow: 0.2 }} />
      </BalaiSet>
    )) },
};
export { IBU };
