// Episode 5 shot list: one entry per voice line (episodes/ep5/shots.json).
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { CamKeys, Look } from "../engine/Stage";
import { ToonBaru } from "./ToonBaru";
import { Sign, Box } from "../engine/kit";
import { IstanaSet, BukuBesar, KantorWapres, MprHall, LoungeSet, GerbangSet, PressSet, SigningSet, CabinetSet, DiplomatSet, PosterWallSet, BillboardSet, LivingRoomSet, PlazaSet, dayLook, indoorLook, somberLook, nightLook } from "./sets";
import { PodiumResmi, KursiBesar, TumpukanDokumen, PenaEmas, KalenderBesar, PosterPaslon, SuratSuara, KotakSuara, MobilDinas } from "./kit5";
import { C } from "./cast";

export type Shot = { look: Look; cam: CamKeys; focus: number; Body: React.FC<{ dur: number }> };

const useT = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };
const B = (fn: (t: number, dur: number) => React.ReactNode): React.FC<{ dur: number }> => ({ dur }) => { const t = useT(); return <>{fn(t, dur)}</>; };

const day = dayLook();
const indoor = indoorLook();
const somber = somberLook();
const night = nightLook();

export const SHOTS: Record<number, Shot> = {
  // S1 hook: the president's chair filled, the VP's chair empty, the VP already walking out
  1: { look: indoor, focus: 8, cam: { from: [0, 2.6, 9.5], to: [0, 2.2, 7.8], lookFrom: [0, 1.4, -3], lookTo: [0, 1.4, -3], fov: 55 },
    Body: B(() => (
      <IstanaSet>
        <ToonBaru spec={C.presiden} pose={{ armL: "hips", armR: "hips", eyes: "dot", mouth: "flat" }} pos={[-1.7, 0.14, -2.2]} seed={1} />
        <ToonBaru spec={C.wapres} pose={{ armR: "hold", prop: "doc", eyes: "half", mouth: "flat" }} pos={[3.4, 0, -1.2]} path={{ from: [2.6, 0, -1.6], to: [5.2, 0, 0.6], start: 0.3, end: 3.2 }} seed={2} />
      </IstanaSet>
    )) },
  // S2 the constitution has a plan (a giant book, one baffled warga)
  2: { look: indoor, focus: 9, cam: { from: [-3.4, 2.4, 8.6], to: [-2.4, 2.1, 7.2], lookFrom: [0, 1.6, -3], lookTo: [0, 1.6, -3], fov: 54 },
    Body: B(() => (
      <BukuBesar>
        <ToonBaru spec={C.warga1} pose={{ armR: "point", eyes: "wide", mouth: "o" }} pos={[-1.8, 0, 0.6]} seed={3} />
        <ToonBaru spec={C.warga2} pose={{ eyes: "dot", mouth: "flat", look: 1 }} pos={[2.2, 0, 0.2]} seed={4} />
      </BukuBesar>
    )) },
  // S3 the VP resigns: letter handed over at his own desk
  3: { look: indoor, focus: 6.5, cam: { from: [1.8, 2.2, 6.4], to: [1.3, 1.9, 5.2], lookFrom: [0, 1.3, -3], lookTo: [0, 1.3, -3], fov: 53 },
    Body: B((t) => (
      <KantorWapres>
        <ToonBaru spec={C.wapres} pose={{ armR: "hold", prop: "doc", eyes: "half", mouth: "flat" }} pos={[-1.5, 0, -1.9]} seed={2} />
        <ToonBaru spec={C.presiden} pose={{ armL: "hold", eyes: "dot", mouth: t < 1.5 ? "flat" : "open", talk: t >= 1.5 }} pos={[1.6, 0, -1.9]} seed={1} />
      </KantorWapres>
    )) },
  // S4 MPR gets 60 days (calendar looms over the hall)
  4: { look: indoor, focus: 11, cam: { from: [0, 3.4, 11.5], to: [0, 2.8, 9.4], lookFrom: [0, 1.6, -4], lookTo: [0, 1.6, -4], fov: 55 },
    Body: B(() => (
      <MprHall calDays={60}>
        <ToonBaru spec={C.mpr1} pose={{ armR: "up", eyes: "dot", mouth: "open", talk: true }} pos={[0.9, 0.55, -5.2]} seed={5} />
        <ToonBaru spec={C.mpr2} pose={{ sit: true, eyes: "half", mouth: "flat" }} pos={[-1.9, 0, -2.6]} seed={6} />
        <ToonBaru spec={C.mendagri} pose={{ sit: true, eyes: "dot", mouth: "flat" }} pos={[1.9, 0, -2.6]} seed={7} />
      </MprHall>
    )) },
  // S5 "santai dulu": officials lounging while the calendar watches
  5: { look: indoor, focus: 7, cam: { from: [2.8, 2.3, 7.2], to: [2.0, 2.0, 5.8], lookFrom: [-0.4, 1.2, -3], lookTo: [-0.4, 1.2, -3], fov: 53 },
    Body: B(() => (
      <LoungeSet>
        <ToonBaru spec={C.mendagri} pose={{ sit: true, eyes: "closed", mouth: "smile", armR: "drink" }} pos={[-1.1, 0.72, -3.35]} h={1.6} seed={7} />
        <ToonBaru spec={C.mpr1} pose={{ sit: true, eyes: "half", mouth: "grin", armL: "wave" }} pos={[1.15, 0.72, -3.35]} h={1.6} seed={5} />
        <ToonBaru spec={C.warga1} pose={{ armL: "shrug", armR: "shrug", eyes: "half", mouth: "wavy" }} pos={[3.1, 0, -0.8]} seed={3} />
      </LoungeSet>
    )) },
  // S6 the tragedy — off-screen: half-mast flag, flower boards, the official car (NO graphic content)
  6: { look: somber, focus: 10, cam: { from: [0, 2.2, 11], to: [0, 1.9, 9.2], lookFrom: [0, 2.2, -5], lookTo: [0, 2.2, -5], fov: 54 },
    Body: B(() => (
      <GerbangSet>
        <MobilDinas pos={[1.8, 0, -0.8]} rotY={0.12} />
        <ToonBaru spec={C.warga1} pose={{ eyes: "sad", mouth: "frown" }} pos={[-2.6, 0, 0.8]} seed={3} />
        <ToonBaru spec={C.ibu} pose={{ eyes: "sad", mouth: "frown" }} pos={[-3.6, 0, 0.4]} seed={8} />
      </GerbangSet>
    )) },
  // S7 both chairs empty now
  7: { look: indoor, focus: 8, cam: { from: [0, 2.4, 9.0], to: [0, 2.1, 7.4], lookFrom: [0, 1.5, -3], lookTo: [0, 1.5, -3], fov: 55 },
    Body: B(() => (
      <IstanaSet>
        <ToonBaru spec={C.warga1} pose={{ eyes: "wide", mouth: "o", armL: "shrug", armR: "shrug" }} pos={[0, 0, 0.4]} seed={3} />
      </IstanaSet>
    )) },
  // S8 Pasal 8 ayat 3 steps up (book again, an MPR member points at it)
  8: { look: indoor, focus: 9, cam: { from: [3.2, 2.4, 8.4], to: [2.3, 2.1, 7.0], lookFrom: [0, 1.6, -3], lookTo: [0, 1.6, -3], fov: 54 },
    Body: B(() => (
      <BukuBesar>
        <ToonBaru spec={C.mpr1} pose={{ armR: "point", eyes: "dot", mouth: "open", talk: true }} pos={[2.0, 0, 0.4]} seed={5} />
        <Sign lines={["PASAL 8", "AYAT 3"]} pos={[-2.6, 1.7, -0.6]} w={1.9} h={1.0} bg="#8c1f28" fg="#f6f1e0" />
      </BukuBesar>
    )) },
  // S9 the count-up: not one, not two — THREE (wide trio reveal at the press stage)
  9: { look: indoor, focus: 10, cam: { from: [0, 2.8, 12.5], to: [0, 2.4, 10.2], lookFrom: [0, 1.8, -3], lookTo: [0, 1.8, -3], fov: 56 },
    Body: B(() => (
      <PressSet>
        <ToonBaru spec={C.menlu} pose={{ armR: "up", eyes: "dot", mouth: "smile" }} pos={[-3.4, 0.3, -2.4]} seed={9} />
        <ToonBaru spec={C.mendagri} pose={{ armL: "up", armR: "up", eyes: "happy", mouth: "grin" }} pos={[0, 0.3, -2.4]} seed={7} />
        <ToonBaru spec={C.menhan} pose={{ armL: "up", eyes: "dot", mouth: "flat" }} pos={[3.4, 0.3, -2.4]} seed={10} />
      </PressSet>
    )) },
  // S10 TEST STILL 1 — the three-podium press conference: each minister at their own podium
  10: { look: indoor, focus: 9.5, cam: { from: [0, 2.5, 11.8], to: [0, 2.2, 10.2], lookFrom: [0, 1.55, -2.6], lookTo: [0, 1.55, -2.6], fov: 57 },
    Body: B((t) => (
      <PressSet>
        <PodiumResmi pos={[-3.0, 0.3, -2.2]} plate="MENLU" />
        <PodiumResmi pos={[0, 0.3, -2.2]} plate="MENDAGRI" />
        <PodiumResmi pos={[3.0, 0.3, -2.2]} plate="MENHAN" />
        {/* risers behind the podiums so each minister reads head + shoulders + torso */}
        {[-3.0, 0, 3.0].map((x, i) => <Box key={i} size={[1.35, 0.45, 1.05]} pos={[x, 0.52, -2.8]} color="#4c3421" />)}
        <ToonBaru spec={C.menlu} pose={{ eyes: "dot", mouth: "open", talk: true, armR: "point" }} pos={[-3.0, 0.75, -2.8]} h={1.95} seed={9} />
        <ToonBaru spec={C.mendagri} pose={{ eyes: "happy", mouth: "grin", armR: "point", armL: "hips" }} pos={[0, 0.75, -2.8]} h={1.95} seed={7} />
        <ToonBaru spec={C.menhan} pose={{ eyes: "dot", mouth: "flat", armL: "hips", armR: "hips" }} pos={[3.0, 0.75, -2.8]} h={1.95} seed={10} />
        <ToonBaru spec={C.warga2} pose={{ armR: "hold", prop: "newspaper", eyes: "half", mouth: "flat", look: 1 }} pos={[-1.8, 0, 2.0]} seed={4} />
        <ToonBaru spec={C.warga1} pose={{ armR: "hold", prop: "phone", eyes: "wide", mouth: "o" }} pos={[1.9, 0, 2.1]} seed={3} />
      </PressSet>
    )) },
  // S11 one document, three pens, three signatures
  11: { look: indoor, focus: 6, cam: { from: [0, 2.5, 6.6], to: [0, 2.2, 5.4], lookFrom: [0, 1.1, -2.6], lookTo: [0, 1.1, -2.6], fov: 52 },
    Body: B(() => (
      <SigningSet>
        <TumpukanDokumen pos={[0, 0.81, -2.6]} />
        <PenaEmas pos={[-1.7, 0.81, -2.3]} />
        <PenaEmas pos={[0.1, 0.81, -2.2]} />
        <PenaEmas pos={[1.8, 0.81, -2.3]} />
        <ToonBaru spec={C.menlu} pose={{ armR: "hold", prop: "pen", eyes: "dot", mouth: "flat", look: 1 }} pos={[-1.9, 0, -3.6]} seed={9} />
        <ToonBaru spec={C.mendagri} pose={{ armR: "hold", prop: "pen", eyes: "happy", mouth: "grin" }} pos={[0, 0, -3.7]} seed={7} />
        <ToonBaru spec={C.menhan} pose={{ armL: "hold", prop: "pen", propHand: "L", eyes: "dot", mouth: "flat", look: -1 }} pos={[1.9, 0, -3.6]} seed={10} />
      </SigningSet>
    )) },
  // S12 the middle-chair fight
  12: { look: indoor, focus: 7.5, cam: { from: [3.0, 2.4, 7.6], to: [2.2, 2.1, 6.2], lookFrom: [0, 1.3, -3], lookTo: [0, 1.3, -3], fov: 54 },
    Body: B(() => (
      <CabinetSet>
        <ToonBaru spec={C.menhan} pose={{ armR: "point", eyes: "angry", mouth: "open", talk: true }} pos={[-1.6, 0, -2.2]} seed={10} />
        <ToonBaru spec={C.mendagri} pose={{ armL: "point", eyes: "angry", mouth: "open", talk: true }} pos={[1.6, 0, -2.2]} seed={7} />
        <ToonBaru spec={C.menlu} pose={{ armL: "shrug", armR: "shrug", eyes: "half", mouth: "wavy" }} pos={[0, 0, 0.6]} seed={9} />
      </CabinetSet>
    )) },
  // S13 the state guest does not know whom to shake hands with first
  13: { look: indoor, focus: 7, cam: { from: [0, 2.3, 8.6], to: [0, 2.0, 7.0], lookFrom: [0, 1.4, -2.4], lookTo: [0, 1.4, -2.4], fov: 54 },
    Body: B((t) => (
      <DiplomatSet>
        <ToonBaru spec={C.menlu} pose={{ armR: "point", eyes: "happy", mouth: "grin" }} pos={[-2.5, 0, -2.6]} seed={9} />
        <ToonBaru spec={C.mendagri} pose={{ armR: "point", eyes: "happy", mouth: "grin" }} pos={[0.95, 0, -2.9]} seed={7} />
        <ToonBaru spec={C.menhan} pose={{ armL: "point", eyes: "happy", mouth: "grin" }} pos={[2.6, 0, -2.6]} seed={10} />
        <ToonBaru spec={C.tamu} pose={{ eyes: "wide", mouth: "o", armL: "shrug", armR: "shrug", look: Math.sin(t * 1.4) > 0 ? 1 : -1 }} pos={[0, 0, 0.6]} seed={11} />
      </DiplomatSet>
    )) },
  // S14 thirty days max: the countdown hangs over the hall, the trio sits in front
  14: { look: indoor, focus: 11, cam: { from: [0, 3.4, 11.5], to: [0, 2.8, 9.4], lookFrom: [0, 1.6, -4], lookTo: [0, 1.6, -4], fov: 55 },
    Body: B(() => (
      <MprHall calDays={30}>
        <ToonBaru spec={C.mpr1} pose={{ armR: "point", eyes: "dot", mouth: "open", talk: true }} pos={[-0.9, 0.55, -5.2]} seed={5} />
        <ToonBaru spec={C.menlu} pose={{ sit: true, eyes: "dot", mouth: "flat" }} pos={[-2.3, 0, -2.6]} seed={9} />
        <ToonBaru spec={C.mendagri} pose={{ sit: true, eyes: "half", mouth: "flat" }} pos={[0, 0, -2.6]} seed={7} />
        <ToonBaru spec={C.menhan} pose={{ sit: true, eyes: "dot", mouth: "flat" }} pos={[2.3, 0, -2.6]} seed={10} />
      </MprHall>
    )) },
  // S15 the two tickets from the last election: the winner... and the loser
  15: { look: indoor, focus: 7, cam: { from: [0, 2.2, 8.2], to: [0, 2.0, 6.8], lookFrom: [0, 1.6, -3], lookTo: [0, 1.6, -3], fov: 54 },
    Body: B((t) => (
      <PosterWallSet>
        <PosterPaslon pos={[-2.1, 2.2, -5.2]} num="01" win />
        <PosterPaslon pos={[2.1, 2.2, -5.2]} num="02" win={false} />
        <ToonBaru spec={C.warga1} pose={{ eyes: "wide", mouth: "o", look: Math.sin(t * 0.9) > 0 ? 1 : -1 }} pos={[0, 0, -1.2]} seed={3} />
      </PosterWallSet>
    )) },
  // S16 the losing pair is ALIVE again (in front of their own poster)
  16: { look: indoor, focus: 7.5, cam: { from: [-2.6, 2.3, 8.4], to: [-1.8, 2.0, 6.8], lookFrom: [0.6, 1.5, -3], lookTo: [0.6, 1.5, -3], fov: 54 },
    Body: B(() => (
      <PosterWallSet>
        <PosterPaslon pos={[1.4, 2.3, -5.2]} num="02" win={false} />
        <ToonBaru spec={C.tamu} pose={{ armL: "up", armR: "up", eyes: "happy", mouth: "grin" }} pos={[0.2, 0, -2.4]} seed={11} />
        <ToonBaru spec={C.mpr1} pose={{ armR: "wave", eyes: "happy", mouth: "grin" }} pos={[2.6, 0, -2.2]} seed={5} />
        <ToonBaru spec={C.warga2} pose={{ eyes: "half", mouth: "flat", look: -1 }} pos={[-1.8, 0, -1.4]} seed={4} />
      </PosterWallSet>
    )) },
  // S17 the coalition gets back together overnight (literally at night)
  17: { look: night, focus: 8, cam: { from: [0, 2.5, 9.6], to: [0, 2.2, 8.0], lookFrom: [0, 1.3, -2.6], lookTo: [0, 1.3, -2.6], fov: 55 },
    Body: B(() => (
      <PlazaSet>
        <ToonBaru spec={C.mpr1} pose={{ armR: "hold", eyes: "happy", mouth: "grin" }} pos={[-0.42, 0, 0.2]} seed={5} />
        <ToonBaru spec={C.mendagri} pose={{ armL: "hold", eyes: "happy", mouth: "grin" }} pos={[0.42, 0, 0.2]} flip seed={7} />
        <ToonBaru spec={C.mpr2} pose={{ armR: "wave", eyes: "happy", mouth: "smile" }} pos={[-2.2, 0, -0.8]} seed={6} />
        <ToonBaru spec={C.ibu} pose={{ armL: "wave", eyes: "happy", mouth: "smile" }} pos={[2.2, 0, -0.8]} seed={8} />
      </PlazaSet>
    )) },
  // S18 TEST STILL 2 — the billboard goes back up (worker on the ladder, warga watching)
  18: { look: day, focus: 12, cam: { from: [0.6, 2.7, 11.8], to: [0.2, 2.4, 10.2], lookFrom: [-0.5, 2.0, -4], lookTo: [-0.5, 2.0, -4], fov: 56 },
    Body: B(() => (
      <BillboardSet>
        <ToonBaru spec={C.pekerja} pose={{ armR: "up", eyes: "dot", mouth: "flat" }} pos={[2.55, 1.7, -3.15]} h={1.7} seed={12} />
        <ToonBaru spec={C.warga1} pose={{ armL: "up", armR: "up", eyes: "dot", mouth: "flat", look: 1 }} pos={[0.4, 0, -1.2]} seed={3} />
        <ToonBaru spec={C.warga2} pose={{ eyes: "wide", mouth: "o", look: 1 }} pos={[-3.0, 0, 0.8]} seed={4} />
        <ToonBaru spec={C.anak} pose={{ armR: "point", eyes: "happy", mouth: "grin" }} pos={[-2.5, 0, 0.9]} seed={13} />
      </BillboardSet>
    )) },
  // S19 "lah kemarin gw nyoblos buat apa dong" — voter vs the TV
  19: { look: indoor, focus: 6, cam: { from: [2.4, 2.1, 5.8], to: [1.8, 1.9, 4.8], lookFrom: [-0.3, 1.2, -2.6], lookTo: [-0.3, 1.2, -2.6], fov: 52 },
    Body: B(() => (
      <LivingRoomSet>
        <ToonBaru spec={C.warga1} pose={{ sit: true, eyes: "wide", mouth: "wavy", armL: "shrug", armR: "shrug" }} pos={[0, 0.55, -0.35]} h={1.62} seed={3} />
        <SuratSuara pos={[-1.55, 0.85, -0.9]} rotY={0.3} />
        <KotakSuara pos={[-1.95, 0, -0.5]} />
      </LivingRoomSet>
    )) },
  // S20 the lesson: the chair can be empty, the fight for it never is
  20: { look: day, focus: 10, cam: { from: [0, 3.0, 11.5], to: [0, 2.5, 9.4], lookFrom: [0, 1.5, -3], lookTo: [0, 1.5, -3], fov: 56 },
    Body: B(() => (
      <PlazaSet>
        <ToonBaru spec={C.mpr1} pose={{ armR: "point", eyes: "angry", mouth: "open", talk: true }} pos={[-2.8, 0, -0.8]} seed={5} />
        <ToonBaru spec={C.menhan} pose={{ armL: "point", eyes: "angry", mouth: "open" }} pos={[2.8, 0, -0.8]} seed={10} />
        <ToonBaru spec={C.mendagri} pose={{ armL: "up", armR: "up", eyes: "wide", mouth: "open" }} pos={[-1.2, 0, 0.6]} seed={7} />
        <ToonBaru spec={C.mpr2} pose={{ armR: "up", eyes: "dot", mouth: "open" }} pos={[1.3, 0, 0.7]} seed={6} />
        <ToonBaru spec={C.warga1} pose={{ eyes: "half", mouth: "flat", armL: "shrug", armR: "shrug" }} pos={[0, 0, 2.2]} seed={3} />
      </PlazaSet>
    )) },
  // S21 closing question to camera
  21: { look: day, focus: 5.5, cam: { from: [0, 1.9, 5.6], to: [0, 1.8, 4.7], lookFrom: [0, 1.3, -1], lookTo: [0, 1.3, -1], fov: 52 },
    Body: B(() => (
      <PlazaSet>
        <ToonBaru spec={C.warga1} pose={{ armR: "point", eyes: "dot", mouth: "open", talk: true }} pos={[0, 0, 0.8]} seed={3} />
        <KotakSuara pos={[1.35, 0, 0.5]} />
        <SuratSuara pos={[-1.25, 0.95, 0.3]} rotY={0.35} />
      </PlazaSet>
    )) },
};
