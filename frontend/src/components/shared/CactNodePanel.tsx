import type { ReactNode } from "react";
import {
  EXPRESSION_CATALOG,
  type CactNodeExpression,
  type CactNodeMotion,
  type CactNodePose,
  type CactNodeTurnaroundView,
} from "../../cactnode";
import { CactNodeMascot } from "./CactNodeMascot";

interface CactNodePanelProps {
  caption: string;
  mood?: "idle" | "happy" | "hint" | "warning";
  pose?: CactNodePose;
  expression?: CactNodeExpression;
  motion?: CactNodeMotion;
  view?: CactNodeTurnaroundView;
  mascotSize?: number;
  showIndices?: boolean;
  codeSnippet?: string;
  thoughtText?: string;
  successText?: string;
  tabletCode?: string;
  showExpressionBadge?: boolean;
  captionTitle?: string;
  captionFooter?: ReactNode;
  onMascotClick?: () => void;
}
