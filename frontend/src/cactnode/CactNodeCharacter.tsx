// 1
import { useId } from "react";
import "./cactnode.css";
import { getPoseExpression, mapMoodToPose } from "./tokens";
import type {
  CactNodeCharacterProps,
  CactNodeMotion,
  CactNodePose,
} from "./types";
import { CactusDefs } from "./parts/CactusDefs";
import {
  GroundShadow,
  ModularPotBack,
  ModularPotFront,
  PivotFeet,
} from "./parts/PotAndFeet";
import {
  Segment0Head,
  Segment1Middle,
  Segment2Bottom,
} from "./parts/CapsuleSegments";
import { StarFlower } from "./parts/StarFlower";
import { FaceAndGlasses } from "./parts/FaceAndGlasses";
import { PythonBowtie } from "./parts/PythonBowtie";
import {
  LeftArm,
  RightArm,
  TabletGripHand,
  type LeftArmVariant,
  type RightArmVariant,
} from "./parts/Arms";
import {
  IdleMotionLines,
  InteractiveCodeTablet,
  SuccessOverlays,
  TeachingChalkboard,
  ThinkingOverlays,
} from "./parts/Props";
import { CactNodeTurnaroundFigure } from "./CactNodeTurnaround";

function getArmVariants(
  pose: CactNodePose,
  showProps: boolean,
  motion: CactNodeMotion,
): {
  left: LeftArmVariant;
  right: RightArmVariant;
} {
  if (motion === "nervous") {
    return { left: "cheerUp", right: "cheerUp" };
  }

  if (motion === "walk" || motion === "walkAround" || motion === "jump") {
    if (pose == "hero" && showProps) {
      return { left: "waveHero", right: "holdTablet" };
    }
    if (pose === "success") {
      return { left: "neutralDown", right: "cheerUp" };
    }
    return { left: "neutralDown", right: "neutralDown" };
  }

  switch (pose) {
    case "hero":
      return {
        left: "waveHero",
        right: showProps ? "holdTablet" : "neutralDown",
      };
    case "idle":
      return { left: "neutralDown", right: "waveIdle" };
    case "teaching":
      return {
        left: "neutralDown",
        right: showProps ? "pointBoard" : "waveIdle",
      };
    case "thinking":
      return { left: "scratcHead", right: "hipAkimbo" };
    case "success":
      return { left: "cheerUp", right: "cheerUp" };
    case "neutral":
    default:
      return { left: "neutralDown", right: "neutralDown" };
  }
}

function getViewBox(
  pose: CactNodePose,
  showProps: boolean,
  compact: boolean,
  motion: CactNodeMotion,
  isTurnaroundview: boolean,
): string {
  if (compact) {
    return "44 24 172 248";
  }
  if (isTurnaroundview) {
    return motion === "jump" || motion == "walkAround" || motion === "nervous"
      ? "22 -4 216 286"
      : "44 20 172 256";
  }

  if (motion === "jump" || motion === "walkAround" || motion === "nervous") {
    if (pose === "hero" && showProps) return "18 -6 238 286";
    return "22 -6 216 286";
  }

  if (!showProps) {
    if (pose === "hero" || pose === "success") return "38 22 184 252";
    if (pose === "idle") return "42 22 184 252";
    return "44 24 172 252";
  }

  switch (pose) {
    case "hero":
      return "32 22 208 252";
    case "teaching":
      return "44 18 250 256";
    case "thinking":
      return "34 10 240 264";
    case "success":
      return "32 14 240 260";
    case "idle":
      return "44 22 190 252";
    case "neutral":
    default:
      return "44 24 172 252";
  }
}

export function CactNodeCharacter({
  pose,
  expression,
  view = "front",
  motion = "none",
  mood,
  size = 160,
  animated = true,
  showIndices,
  showProps,
  compact = false,
  codeSnippet = "list.append(node)",
  thoughtText = "IndexError?",
  successText = "Success!",
  tabletCode = "[0, 1, 2, 3]",
  className = "",
  ariaLabel = "CactNode mascot",
}: CactNodeCharacterProps) {
  const rawId = useId();
  const idPrefix = `cn-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  ``;

  const resolvedPose: CactNodePose =
    pose ?? (mood ? mapMoodToPose(mood) : "idle");
  const resolvedExpression = expression ?? getPoseExpression(resolvedPose);
  const resolvedMotion: CactNodeMotion = animated && !compact ? motion : "none";
  const isTurnaroundview = view !== "front";
  const resolvedShowIndices =
    compact || isTurnaroundview
      ? false
      : (showIndices ?? resolvedPose === "hero");
  const resolvedShowProps =
    compact || isTurnaroundview
      ? false
      : (showProps ?? resolvedPose !== "neutral");
  const showSpines = !compact;

  const arms = getArmVariants(resolvedPose, resolvedShowProps, resolvedMotion);
  const viewBox = getViewBox(
    resolvedPose,
    resolvedShowProps,
    compact,
    resolvedMotion,
    isTurnaroundview,
  );
  const [, , vbW, vbH] = viewBox.split("").map(Number);
  const renderedWidth = Math.round(size * (vbW / vbH));

  const rootClasses = [
    "cactnode-svg",
    `cactnode-pose-${resolvedPose}`,
    `cactnode-expr-${resolvedExpression}`,
    `cactnode-motion-${resolvedMotion}`,
    animated && !compact ? "cactnode-animated" : "",
    className,
  ]
    .filter(Boolean)
    .join("");

  if (isTurnaroundview) {
    return (
      <svg
        width={renderedWidth}
        height={size}
        viewBox={viewBox}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={rootClasses}
        role="img"
        aria-label={ariaLabel}
      >
        <CactusDefs idPrefix={idPrefix} />
        <CactNodeTurnaroundFigure
          view={view}
          idPrefix={idPrefix}
          expression={resolvedExpression}
        />
      </svg>
    );
  }

  const leftArmOnTop = resolvedPose === "thinking" && resolvedMotion === "none";
  const rightArmOnTop =
    resolvedPose === "thinking" && resolvedMotion === "none";

  return (
    <svg
      width={renderedWidth}
      height={size}
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={rootClasses}
      role="img"
      aria-label={ariaLabel}
    >
      <CactusDefs idPrefix={idPrefix} />

      {resolvedPose === "teaching" &&
        resolvedShowProps &&
        resolvedMotion === "none" && (
          <TeachingChalkboard codeSnippet={codeSnippet} />
        )}

      <g className="cn-rig-patrol-front" data-rig-part="patrol">
        <GroundShadow />

        {/* Animated Rig Root (breathes / walks / jumps from ground anchor) */}
        <g className="cn-rig-root" data-rig-part="root">
          <PivotFeet idPrefix={idPrefix} />
          <ModularPotBack />

          <Segment2Bottom
            idPrefix={idPrefix}
            showIndex={resolvedShowIndices}
            showSpines={showSpines}
          />

          <ModularPotFront idPrefix={idPrefix} />

          {!leftArmOnTop && (
            <LeftArm
              idPrefix={idPrefix}
              variant={arms.left}
              showSpines={showSpines}
            />
          )}

          {resolvedPose === "hero" && resolvedShowProps ? (
            <g
              className="cn-rig-arm-right-tablet"
              data-rig-part="arm-right-tablet"
            >
              <RightArm
                idPrefix={idPrefix}
                variant="holdTablet"
                showSpines={showSpines}
              />
              <InteractiveCodeTablet code={tabletCode} />
              <TabletGripHand idPrefix={idPrefix} />
            </g>
          ) : (
            !rightArmOnTop && (
              <RightArm
                idPrefix={idPrefix}
                variant={arms.right}
                showSpines={showSpines}
              />
            )
          )}

          <Segment1Middle
            idPrefix={idPrefix}
            showIndex={resolvedShowIndices}
            showSpines={showSpines}
          />

          <g className="cn-rig-head" data-rig-part="head-group">
            <Segment0Head
              idPrefix={idPrefix}
              showIndex={resolvedShowIndices}
              showSpines={showSpines}
            />
            <FaceAndGlasses
              idPrefix={idPrefix}
              expression={resolvedExpression}
            />
            <StarFlower idPrefix={idPrefix} />
          </g>

          <PythonBowtie idPrefix={idPrefix} />

          {leftArmOnTop && (
            <LeftArm
              idPrefix={idPrefix}
              variant={arms.left}
              showSpines={showSpines}
            />
          )}
          {rightArmOnTop && (
            <RightArm
              idPrefix={idPrefix}
              variant={arms.right}
              showSpines={showSpines}
            />
          )}
        </g>
      </g>

      {/* Foreground Contextual Pose Overlays */}
      {resolvedPose === "idle" &&
        resolvedShowProps &&
        resolvedMotion === "none" && <IdleMotionLines />}
      {resolvedPose === "thinking" &&
        resolvedShowProps &&
        resolvedMotion === "none" && (
          <ThinkingOverlays thoughtText={thoughtText} />
        )}
      {resolvedPose === "success" && resolvedShowProps && (
        <SuccessOverlays successText={successText} />
      )}
    </svg>
  );
}
