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
