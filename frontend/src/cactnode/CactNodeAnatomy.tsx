import { useId } from "react";
import { CACTNODE_PALETTE as P, RIG_METRICS as M } from "./tokens";
import type { RigPartId } from "./types";
import { CactusDefs } from "./parts/CactusDefs";

interface CactNodeAnatomyProps {
  exploded?: boolean;
  selectedPart?: RigPartId | null;
  onSelectPart?: (part: RigPartId) => void;
  showAnnotations?: boolean;
  className?: string;
}

/**
 * Circular `+` pivot joint badge matching the Modular Rigging specification.
 */
function PlusPivotMarker({
  cx,
  cy,
  r = 9.5,
}: {
  cx: number;
  cy: number;
  r?: number;
}) {
  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="#FFFFFF"
        stroke={P.outline}
        strokeWidth={1.8}
      />
      <line
        x1={cx - 4.2}
        y1={cy}
        x2={cx + 4.2}
        y2={cy}
        stroke={P.outline}
        strokeWidth={1.9}
        strokeLinecap="round"
      />
      <line
        x1={cx}
        y1={cy - 4.2}
        x2={cx}
        y2={cy + 4.2}
        stroke={P.outline}
        strokeWidth={1.9}
        strokeLinecap="round"
      />
    </g>
  );
}

/**
 * Circular rotational pivot badge (`↻` / `↺`) for ankle/hip joints.
 */
function RotationPivotMarker({
  cx,
  cy,
  flip = false,
}: {
  cx: number;
  cy: number;
  flip?: boolean;
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${flip ? -1 : 1}, 1)`}>
      <circle
        cx={0}
        cy={0}
        r={9.5}
        fill="#FFFFFF"
        stroke={P.outline}
        strokeWidth={1.7}
      />
      <path
        d="M -4.2 -1.2 A 4.6 4.6 0 1 1 2.2 4.1"
        stroke={P.outline}
        strokeWidth={1.65}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 1.2 1.2 L 2.8 4.6 L -0.8 4.9"
        stroke={P.outline}
        strokeWidth={1.55}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  );
}

/**
 * Modular Rigging & Anatomy Blueprint — faithfully matches the reference sheet's
 * exploded capsule-and-circle primitive hierarchy ([0] → [1] → [2], 2-joint arms,
 * ankle/hip pivot joints, separated pivot feet, and offset terracotta pot).
 */
export function CactNodeAnatomy({
  exploded = true,
  selectedPart = null,
  onSelectPart,
  showAnnotations = true,
  className = "",
}: CactNodeAnatomyProps) {
  const rawId = useId();
  const idPrefix = `cn-anat-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const interactive = Boolean(onSelectPart);
  const partStyle = interactive
    ? {
        cursor: "pointer",
        transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
      }
    : { transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)" };

  const strokeFor = (id: RigPartId) =>
    selectedPart === id ? P.pythonYellow : P.outline;
  const widthFor = (id: RigPartId) =>
    selectedPart === id ? 3.5 : M.strokeWidth;

  // Offsets animate smoothly between Exploded (sheet spec) and Assembled states
  const seg0Dy = exploded ? -12 : 8;
  const seg1Dy = exploded ? 6 : 6;
  const seg2Dy = exploded ? 26 : 6;
  const feetDy = exploded ? 36 : 14;
  const leftArmTransform = exploded ? "translate(-24, 6)" : "translate(0, 6)";
  const rightArmTransform = exploded ? "translate(24, 6)" : "translate(0, 6)";
  const potTransform = exploded ? "translate(106, 48)" : "translate(0, 2)";

  return (
    <svg
      viewBox={showAnnotations ? "0 0 510 310" : "14 6 290 298"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`cactnode-svg w-full h-auto ${className}`}
      role="img"
      aria-label="CactNode Modular Rigging and Anatomy Specification"
    >
      <CactusDefs idPrefix={idPrefix} />

      {/* Ground alignment shadow */}
      <ellipse
        cx={145}
        cy={292}
        rx={52}
        ry={5.5}
        fill={P.groundShadow}
        opacity={0.5}
      />

      {/* Center vertical spine axis guide when exploded */}
      {exploded && (
        <line
          x1={145}
          y1={28}
          x2={145}
          y2={284}
          stroke="#CBD5E1"
          strokeWidth={1.1}
          strokeDasharray="4 4"
        />
      )}

      {/* ==================== MODULAR PIVOT FEET (WITH ANKLE COLLARS) ==================== */}
      <g
        style={partStyle}
        transform={`translate(15, ${feetDy})`}
        onClick={() => onSelectPart?.("feet")}
      >
        {/* Left Pivot Boot */}
        <g transform="translate(108, 224)">
          <path
            d="M -9 0 L 9 0 L 10 21 C 10 27 5 30 0 30 C -5 30 -10 27 -10 21 Z"
            fill={`url(#${idPrefix}-cactus-limb)`}
            stroke={strokeFor("feet")}
            strokeWidth={widthFor("feet")}
            strokeLinejoin="round"
          />
          {/* Ankle collar rim */}
          <ellipse
            cx={0}
            cy={0}
            rx={10.5}
            ry={3.8}
            fill={P.cactusMid}
            stroke={strokeFor("feet")}
            strokeWidth={2.2}
          />
          <path
            d="M -3.5 5 L -3.5 23"
            stroke={P.mintHighlight}
            strokeWidth={2}
            strokeLinecap="round"
            opacity={0.65}
          />
          <path
            d="M 2.8 5 L 3 24"
            stroke={P.cactusRib}
            strokeWidth={1.35}
            strokeLinecap="round"
            opacity={0.62}
          />
        </g>

        {/* Right Pivot Boot */}
        <g transform="translate(152, 224)">
          <path
            d="M -9 0 L 9 0 L 10 21 C 10 27 5 30 0 30 C -5 30 -10 27 -10 21 Z"
            fill={`url(#${idPrefix}-cactus-limb)`}
            stroke={strokeFor("feet")}
            strokeWidth={widthFor("feet")}
            strokeLinejoin="round"
          />
          <ellipse
            cx={0}
            cy={0}
            rx={10.5}
            ry={3.8}
            fill={P.cactusMid}
            stroke={strokeFor("feet")}
            strokeWidth={2.2}
          />
          <path
            d="M -3.5 5 L -3.5 23"
            stroke={P.mintHighlight}
            strokeWidth={2}
            strokeLinecap="round"
            opacity={0.65}
          />
          <path
            d="M 2.8 5 L 3 24"
            stroke={P.cactusRib}
            strokeWidth={1.35}
            strokeLinecap="round"
            opacity={0.62}
          />
        </g>
      </g>

      {/* ==================== SEGMENT [2] — BOTTOM TORSO CAPSULE ==================== */}
      <g
        style={partStyle}
        transform={`translate(15, ${seg2Dy})`}
        onClick={() => onSelectPart?.("segment2")}
      >
        <path
          d="M 97 148 C 93 162 96 182 103 194 C 112 200 148 200 157 194 C 164 182 167 162 163 148 C 152 144 108 144 97 148 Z"
          fill={`url(#${idPrefix}-cactus-body)`}
          stroke={strokeFor("segment2")}
          strokeWidth={widthFor("segment2")}
          strokeLinejoin="round"
        />
        <path
          d="M 103.5 154 Q 102 172 107 190"
          stroke={P.mintHighlight}
          strokeWidth={3.3}
          strokeLinecap="round"
          opacity={0.5}
          fill="none"
        />
        <g
          stroke={P.cactusRib}
          strokeWidth={1.6}
          strokeLinecap="round"
          fill="none"
          opacity={0.62}
        >
          <path d="M 111 149 Q 110 172 114 196" />
          <path d="M 130 148 L 130 198" />
          <path d="M 149 149 Q 150 172 146 196" />
        </g>
        {exploded && (
          <text
            x={130}
            y={175}
            textAnchor="middle"
            fontSize={10}
            fontWeight={800}
            fontFamily="ui-monospace, SFMono-Regular, monospace"
            fill={P.indexLabel}
            opacity={0.85}
          >
            [2]
          </text>
        )}
      </g>

      {/* ==================== MODULAR TERRACOTTA POT (OFFSET IN EXPLODED VIEW) ==================== */}
      <g
        style={partStyle}
        transform={potTransform}
        onClick={() => onSelectPart?.("pot")}
      >
        {/* Back lip + hollow interior (visible when exploded) */}
        {exploded && (
          <>
            <ellipse
              cx={145}
              cy={181.5}
              rx={40}
              ry={7.5}
              fill={P.terracottaRim}
              stroke={strokeFor("pot")}
              strokeWidth={widthFor("pot")}
            />
            <ellipse
              cx={145}
              cy={182}
              rx={33.5}
              ry={4.8}
              fill={P.terracottaInner}
            />
            <ellipse
              cx={145}
              cy={183}
              rx={27}
              ry={3.2}
              fill={P.terracottaSoil}
            />
          </>
        )}

        {/* Tapered Pot Body */}
        <path
          d="M 110.5 194 L 179.5 194 L 173.5 232.5 C 173 236 161 238.8 145 238.8 C 129 238.8 117 236 116.5 232.5 Z"
          fill={`url(#${idPrefix}-pot-body)`}
          stroke={strokeFor("pot")}
          strokeWidth={widthFor("pot")}
          strokeLinejoin="round"
        />
        <path
          d="M 111.5 195.5 Q 145 200 178.5 195.5 L 177.5 201 Q 145 205 112.5 201 Z"
          fill={P.terracottaShade}
          opacity={0.75}
        />
        <path
          d="M 121 202 L 128 202.5 L 131.5 234 L 124.5 233 Z"
          fill="#F4A582"
          opacity={0.48}
        />

        {/* Flared Rim Collar */}
        <path
          d="M 105 181.5 C 105 186.2 122 188.8 145 188.8 C 168 188.8 185 186.2 185 181.5 L 182.8 193.5 C 182.3 196.4 166 198.5 145 198.5 C 124 198.5 107.7 196.4 107.2 193.5 Z"
          fill={`url(#${idPrefix}-pot-rim)`}
          stroke={strokeFor("pot")}
          strokeWidth={widthFor("pot")}
          strokeLinejoin="round"
        />
      </g>

      {/* ==================== LEFT MODULAR 2-JOINT ARM ==================== */}
      <g
        style={partStyle}
        transform={leftArmTransform}
        onClick={() => onSelectPart?.("armLeft")}
      >
        {/* Upper Arm Capsule */}
        <g stroke={P.cactusSpine} strokeWidth={1.5} strokeLinecap="round">
          <line x1={96} y1={120} x2={92} y2={116} />
          <line x1={74} y1={148} x2={69} y2={147} />
          <line x1={68} y1={164} x2={63.5} y2={165.5} />
        </g>
        <path
          d="M 106 115 C 94 117 85 124 78 135 C 74 141 79 148 86 146 C 92 144 98 138 107 134 C 112 131 112 114 106 115 Z"
          fill={`url(#${idPrefix}-cactus-limb)`}
          stroke={strokeFor("armLeft")}
          strokeWidth={widthFor("armLeft")}
          strokeLinejoin="round"
        />
        {/* Forearm Capsule */}
        <path
          d="M 76 144 C 70 153 66 164 67 173 C 68 180 75 182 81 179 C 86 176 89 166 91 154 C 92 147 80 139 76 144 Z"
          fill={`url(#${idPrefix}-cactus-limb)`}
          stroke={strokeFor("armLeft")}
          strokeWidth={widthFor("armLeft")}
          strokeLinejoin="round"
        />
        <path
          d="M 80 151 Q 77 162 76 173"
          stroke={P.cactusRib}
          strokeWidth={1.45}
          strokeLinecap="round"
          opacity={0.62}
        />
        {/* Elbow (+) Pivot Marker */}
        {exploded && <PlusPivotMarker cx={83} cy={142} r={7.5} />}
      </g>

      {/* ==================== RIGHT MODULAR 2-JOINT ARM ==================== */}
      <g
        style={partStyle}
        transform={rightArmTransform}
        onClick={() => onSelectPart?.("armRight")}
      >
        <g stroke={P.cactusSpine} strokeWidth={1.5} strokeLinecap="round">
          <line x1={194} y1={120} x2={198} y2={116} />
          <line x1={216} y1={148} x2={221} y2={147} />
          <line x1={222} y1={164} x2={226.5} y2={165.5} />
        </g>
        {/* Upper Arm Capsule */}
        <path
          d="M 184 115 C 196 117 205 124 212 135 C 216 141 211 148 204 146 C 198 144 192 138 183 134 C 178 131 178 114 184 115 Z"
          fill={`url(#${idPrefix}-cactus-limb)`}
          stroke={strokeFor("armRight")}
          strokeWidth={widthFor("armRight")}
          strokeLinejoin="round"
        />
        {/* Forearm Capsule */}
        <path
          d="M 214 144 C 220 153 224 164 223 173 C 222 180 215 182 209 179 C 204 176 201 166 199 154 C 198 147 210 139 214 144 Z"
          fill={`url(#${idPrefix}-cactus-limb)`}
          stroke={strokeFor("armRight")}
          strokeWidth={widthFor("armRight")}
          strokeLinejoin="round"
        />
        <path
          d="M 210 151 Q 213 162 214 173"
          stroke={P.cactusRib}
          strokeWidth={1.45}
          strokeLinecap="round"
          opacity={0.62}
        />
        {/* Elbow (+) Pivot Marker */}
        {exploded && <PlusPivotMarker cx={207} cy={142} r={7.5} />}
      </g>

      {/* ==================== SEGMENT [1] — MIDDLE TORSO CAPSULE ==================== */}
      <g
        style={partStyle}
        transform={`translate(15, ${seg1Dy})`}
        onClick={() => onSelectPart?.("segment1")}
      >
        <path
          d="M 96 105 C 92 115 92 132 96.5 142 C 107 147 153 147 163.5 142 C 168 132 168 115 164 105 C 153 100.5 107 100.5 96 105 Z"
          fill={`url(#${idPrefix}-cactus-body)`}
          stroke={strokeFor("segment1")}
          strokeWidth={widthFor("segment1")}
          strokeLinejoin="round"
        />
        <path
          d="M 103 110 Q 101 124 103.5 138"
          stroke={P.mintHighlight}
          strokeWidth={3.4}
          strokeLinecap="round"
          opacity={0.52}
          fill="none"
        />
        <g
          stroke={P.cactusRib}
          strokeWidth={1.6}
          strokeLinecap="round"
          fill="none"
          opacity={0.62}
        >
          <path d="M 111 105.5 Q 109.5 123 111.5 143" />
          <path d="M 130 105 L 130 144" />
          <path d="M 149 105.5 Q 150.5 123 148.5 143" />
        </g>
        {exploded && (
          <text
            x={130}
            y={128}
            textAnchor="middle"
            fontSize={10}
            fontWeight={800}
            fontFamily="ui-monospace, SFMono-Regular, monospace"
            fill={P.indexLabel}
            opacity={0.85}
          >
            [1]
          </text>
        )}
      </g>

      {/* ==================== SEGMENT [0] — HEAD CAPSULE ==================== */}
      <g
        style={partStyle}
        transform={`translate(15, ${seg0Dy})`}
        onClick={() => onSelectPart?.("segment0")}
      >
        <path
          d="M 96 96 C 92.5 85 92.5 70 94 58 C 96 36 110 26 130 26 C 150 26 164 36 166 58 C 167.5 70 167.5 85 164 96 C 153 101 107 101 96 96 Z"
          fill={`url(#${idPrefix}-cactus-body)`}
          stroke={strokeFor("segment0")}
          strokeWidth={widthFor("segment0")}
          strokeLinejoin="round"
        />
        <path
          d="M 103 48 Q 99 66 101 89"
          stroke={P.mintHighlight}
          strokeWidth={3.6}
          strokeLinecap="round"
          opacity={0.52}
          fill="none"
        />
        <g
          stroke={P.cactusRib}
          strokeWidth={1.6}
          strokeLinecap="round"
          fill="none"
          opacity={0.62}
        >
          <path d="M 120 28 Q 107 46 107 96" />
          <path d="M 130 27 L 130 98" opacity={0.5} />
          <path d="M 140 28 Q 153 46 153 96" />
        </g>
        {exploded && (
          <text
            x={130}
            y={86}
            textAnchor="middle"
            fontSize={10}
            fontWeight={800}
            fontFamily="ui-monospace, SFMono-Regular, monospace"
            fill={P.indexLabel}
            opacity={0.85}
          >
            [0]
          </text>
        )}
      </g>

      {/* Shoulder (+) & Hip Rotation Pivot Markers (Exploded Mode) */}
      {exploded && (
        <g>
          <PlusPivotMarker cx={96} cy={128} r={9.5} />
          <PlusPivotMarker cx={194} cy={128} r={9.5} />
          <RotationPivotMarker cx={121} cy={230} />
          <RotationPivotMarker cx={169} cy={230} flip />
        </g>
      )}

      {/* ==================== TECHNICAL CALLOUT ANNOTATIONS ==================== */}
      {showAnnotations && (
        <g fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif">
          {/* Upper annotation leader line to capsule gap */}
          <polyline
            points="192,94 244,44 264,44"
            stroke="#475569"
            strokeWidth={1.3}
            fill="none"
          />
          <circle cx={192} cy={94} r={3.2} fill="#475569" />

          <text
            x={272}
            y={47}
            fontSize={12.5}
            fontWeight={600}
            fill={P.outline}
          >
            Simple capsule-and-circle
          </text>
          <text
            x={272}
            y={64}
            fontSize={12.5}
            fontWeight={600}
            fill={P.outline}
          >
            primitive hierarchy for
          </text>
          <text
            x={272}
            y={81}
            fontSize={12.5}
            fontWeight={600}
            fill={P.outline}
          >
            effortless skeletal rigging
          </text>
          <text x={272} y={98} fontSize={11.5} fontWeight={500} fill="#475569">
            (Spine 2D / Rive / After Effects)
          </text>

          {/* Lower annotation: Segments match Array Indexing */}
          <text
            x={316}
            y={230}
            fontSize={12.5}
            fontWeight={600}
            fill={P.outline}
          >
            Segments match
          </text>
          <text
            x={316}
            y={247}
            fontSize={12.5}
            fontWeight={600}
            fill={P.outline}
          >
            Array Indexing
          </text>
          <text
            x={316}
            y={267}
            fontSize={13.5}
            fontWeight={800}
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fill={P.outline}
          >
            [0] → [1] → [2]
          </text>
        </g>
      )}
    </svg>
  );
}
