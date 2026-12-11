// ep9 character card: ToonBaru machinery (camera-facing canvas card, real
// shadow, LAYER_CHAR) + Sunpeb's 2026-12-11 smooth-motion rules:
//  - path travel is EASED (easeInOutCubic), never linear robot sliding
//  - gait phase is DISTANCE-DRIVEN (planted feet: phase advances with eased
//    metres travelled, so feet don't skate when easing slows the body)
//  - pose.rawT = un-seeded shot-local seconds (gesture timing); pose.t keeps
//    the per-character seed so idle sway/breathing never syncs in a crowd.
import React, { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { drawBaru, type BaruSpec, type BaruPose } from "../ep5/drawBaru";
import { LAYER_CHAR, type V3 } from "../engine/Stage";
import { travelK } from "../engine/motion";

export type Path9 = { from: V3; to: V3; start?: number; end?: number; stride?: number };

export const Toon9: React.FC<{
  spec: BaruSpec;
  pose?: Omit<BaruPose, "t"> | ((t: number, moving: boolean) => Omit<BaruPose, "t">);
  pos: V3; h?: number; // card height; spec.height scales the figure inside the canvas
  path?: Path9; flip?: boolean; seed?: number; yaw?: number; light?: number;
}> = ({ spec, pose = {}, pos, h = 1.75, path, flip, seed = 0, yaw, light = 0.32 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const card = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 768; c.height = 1024;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });
    return { c, g: c.getContext("2d")!, tex, depth };
  }, []);
  const grp = useRef<THREE.Group>(null);
  let p = pos, moving = false, gaitPhase: number | undefined;
  if (path) {
    const s = path.start ?? 0, e = path.end ?? s + 3;
    const k = travelK(t, s, e); // eased progress
    p = [path.from[0] + (path.to[0] - path.from[0]) * k,
         path.from[1] + (path.to[1] - path.from[1]) * k,
         path.from[2] + (path.to[2] - path.from[2]) * k];
    const dist = k * Math.hypot(path.to[0] - path.from[0], path.to[2] - path.from[2]);
    gaitPhase = dist / (path.stride ?? 1.05);
    moving = t > s && t < e;
  }
  const poseObj = typeof pose === "function" ? pose(t, moving) : pose;
  drawBaru(card.g, spec, {
    ...poseObj,
    walk: moving ? 1 : (poseObj.walk ?? 0),
    gaitPhase: poseObj.gaitPhase ?? gaitPhase,
    rawT: t,
    t: t + seed * 1.37,
  });
  card.tex.needsUpdate = true;
  useFrame(({ camera }) => {
    if (!grp.current) return;
    if (yaw !== undefined) { grp.current.rotation.y = yaw; return; }
    grp.current.rotation.y = Math.atan2(camera.position.x - grp.current.position.x, camera.position.z - grp.current.position.z);
  });
  const hh = h; // drawBaru applies spec.height inside the canvas (feet anchored)
  const W = hh * 0.75, feet = (24 / 1024) * hh;
  return (
    <group ref={grp} position={[p[0], p[1] - feet, p[2]]}>
      <mesh layers={LAYER_CHAR} position={[0, hh / 2, 0]} scale={[flip ? -1 : 1, 1, 1]} castShadow customDepthMaterial={card.depth}>
        <planeGeometry args={[W, hh]} />
        <meshStandardMaterial map={card.tex} alphaTest={0.5} side={THREE.DoubleSide} roughness={1} metalness={0}
          emissive="#ffffff" emissiveMap={card.tex} emissiveIntensity={light} />
      </mesh>
    </group>
  );
};
