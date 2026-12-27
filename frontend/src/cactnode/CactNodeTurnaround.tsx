import { useId } from "react";
import "./cactnode.css";
import { CACTNODE_PALETTE as P, RIG_METRICS as M } from "./tokens";
import type {
  CactNodeExpression,
  CactNodeMotion,
  CactNodeTurnaroundView,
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
import { LeftArm, RightArm } from "./parts/Arms";

interface TurnaroundFigureProps {
  view: CactNodeTurnaroundView;
  idPrefix: string;
  expression?: CactNodeExpression;
}

/**
 * 3/4 Perspective Face & Glasses supporting all 12 CactNode expressions.
 */
function ThreeQuarterFace({
  idPrefix,
  expression,
}: {
  idPrefix: string;
  expression: CactNodeExpression;
}) {
  const showBlush =
    expression === "openHappy" ||
    expression === "smilingEyes" ||
    expression === "excited" ||
    expression === "wink" ||
    expression === "proud";

  return (
    <g>
      {showBlush && (
        <g
          className="cn-expr-part cn-expr-blush"
          opacity={expression === "excited" ? 0.42 : 0.28}
        >
          <ellipse cx={96} cy={99} rx={4} ry={2.5} fill={P.blushPink} />
          <ellipse cx={146} cy={99} rx={4.5} ry={2.7} fill={P.blushPink} />
        </g>
      )}

      {/* Lens glass tint */}
      <ellipse
        cx={103.5}
        cy={84.5}
        rx={11.8}
        ry={14}
        fill={`url(#${idPrefix}-lens-glare)`}
      />
      <ellipse
        cx={136}
        cy={84.5}
        rx={13.8}
        ry={14.2}
        fill={`url(#${idPrefix}-lens-glare)`}
      />

      {/* 3/4 Eyes */}
      {expression === "smilingEyes" ? (
        <g stroke={P.outline} strokeWidth={3} strokeLinecap="round" fill="none">
          <g className="cn-expr-part cn-expr-eye-left">
            <path d="M 98 86 Q 103.5 79 109 86" />
          </g>
          <g className="cn-expr-part cn-expr-eye-right">
            <path d="M 130 86 Q 136 78.5 142 86" />
          </g>
        </g>
      ) : expression === "excited" ? (
        <g>
          <g transform="translate(103, 84.5) scale(0.88)">
            <g className="cn-expr-part cn-expr-star-left">
              <path
                d="M 0 -8 L 2.1 -2.1 L 8 0 L 2.1 2.1 L 0 8 L -2.1 2.1 L -8 0 L -2.1 -2.1 Z"
                fill={P.pythonYellow}
                stroke={P.outline}
                strokeWidth={1.6}
              />
            </g>
          </g>
          <g transform="translate(136, 84.5) scale(0.95)">
            <g className="cn-expr-part cn-expr-star-right">
              <path
                d="M 0 -8 L 2.1 -2.1 L 8 0 L 2.1 2.1 L 0 8 L -2.1 2.1 L -8 0 L -2.1 -2.1 Z"
                fill={P.pythonYellow}
                stroke={P.outline}
                strokeWidth={1.6}
              />
            </g>
          </g>
        </g>
      ) : expression === "wink" ? (
        <g>
          <g className="cn-expr-part cn-expr-eye-left">
            <ellipse cx={102.5} cy={84.5} rx={3.7} ry={4.6} fill={P.outline} />
            <circle cx={101.3} cy={82.8} r={1.5} fill="#FFFFFF" />
          </g>
          <g className="cn-expr-part cn-expr-wink-eye">
            <path
              d="M 130.5 81.5 Q 136 84.5 141 82.5 M 130.5 87.5 Q 136 84.5 141 86.5"
              stroke={P.outline}
              strokeWidth={2.8}
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>
      ) : expression === "proud" ? (
        <g stroke={P.outline} strokeLinecap="round" fill="none">
          <g className="cn-expr-part cn-expr-eye-left">
            <path d="M 98 83.5 Q 103.5 88.5 109 83.5" strokeWidth={2.9} />
          </g>
          <g className="cn-expr-part cn-expr-eye-right">
            <path d="M 130 83.5 Q 136 89 142 83.5" strokeWidth={2.9} />
          </g>
          <g className="cn-expr-part cn-expr-brow-left">
            <path d="M 97 68.5 Q 103.5 65.5 109.5 68.5" strokeWidth={2.2} />
          </g>
          <g className="cn-expr-part cn-expr-brow-right">
            <path d="M 129.5 68.5 Q 136 65.5 142.5 68.5" strokeWidth={2.2} />
          </g>
        </g>
      ) : expression === "surprised" ? (
        <g>
          <g className="cn-expr-part cn-expr-eye-left">
            <circle cx={103} cy={84.5} r={4.7} fill={P.outline} />
            <circle cx={101.5} cy={82.6} r={1.8} fill="#FFFFFF" />
          </g>
          <g className="cn-expr-part cn-expr-eye-right">
            <circle cx={136} cy={84.5} r={5.2} fill={P.outline} />
            <circle cx={134.3} cy={82.5} r={1.9} fill="#FFFFFF" />
          </g>
          <g className="cn-expr-part cn-expr-brow-left">
            <path
              d="M 97 66.5 Q 103 62.5 109 66.5"
              stroke={P.outline}
              strokeWidth={2.4}
              strokeLinecap="round"
              fill="none"
            />
          </g>
          <g className="cn-expr-part cn-expr-brow-right">
            <path
              d="M 129.5 66.5 Q 136 62.5 143 66.5"
              stroke={P.outline}
              strokeWidth={2.4}
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>
      ) : expression === "nervous" ? (
        <g>
          <g className="cn-expr-part cn-expr-eye-left">
            <circle cx={103} cy={84.5} r={4.2} fill={P.outline} />
            <circle cx={101.6} cy={82.8} r={1.5} fill="#FFFFFF" />
          </g>
          <g className="cn-expr-part cn-expr-eye-right">
            <circle cx={136} cy={84.5} r={4.5} fill={P.outline} />
            <circle cx={134.5} cy={82.8} r={1.6} fill="#FFFFFF" />
          </g>
          <g className="cn-expr-part cn-expr-brow-left">
            <path
              d="M 96.5 69.5 Q 103 68 109.5 63.5"
              stroke={P.outline}
              strokeWidth={2.5}
              strokeLinecap="round"
              fill="none"
            />
          </g>
          <g className="cn-expr-part cn-expr-brow-right">
            <path
              d="M 129.5 63.5 Q 136 68 143 69.5"
              stroke={P.outline}
              strokeWidth={2.5}
              strokeLinecap="round"
              fill="none"
            />
          </g>
          <g className="cn-expr-part cn-expr-sweat">
            <path
              d="M 152 52 C 155.2 57.2 156.8 59.8 156.8 62 A 4.8 4.8 0 1 1 147.2 62 C 147.2 59.8 148.8 57.2 152 52 Z"
              fill="#38BDF8"
              stroke={P.outline}
              strokeWidth={1.7}
              strokeLinejoin="round"
            />
            <circle cx={150.5} cy={61.5} r={1.2} fill="#E0F2FE" />
          </g>
        </g>
      ) : expression === "focused" ? (
        <g>
          <g className="cn-expr-part cn-expr-eye-left">
            <ellipse cx={103} cy={85} rx={3.7} ry={4.0} fill={P.outline} />
            <circle cx={101.8} cy={83.6} r={1.4} fill="#FFFFFF" />
          </g>
          <g className="cn-expr-part cn-expr-eye-right">
            <ellipse cx={136} cy={85} rx={4.1} ry={4.1} fill={P.outline} />
            <circle cx={134.8} cy={83.6} r={1.5} fill="#FFFFFF" />
          </g>
          <g className="cn-expr-part cn-expr-brow-left">
            <path
              d="M 96.5 76.5 L 109 79.8"
              stroke={P.outline}
              strokeWidth={2.6}
              strokeLinecap="round"
            />
          </g>
          <g className="cn-expr-part cn-expr-brow-right">
            <path
              d="M 143.5 76.5 L 129.5 79.8"
              stroke={P.outline}
              strokeWidth={2.6}
              strokeLinecap="round"
            />
          </g>
        </g>
      ) : expression === "confused" ? (
        <g>
          <g className="cn-expr-part cn-expr-eye-left">
            <circle cx={103} cy={85} r={4.4} fill={P.outline} />
            <circle cx={101.8} cy={83.2} r={1.5} fill="#FFFFFF" />
          </g>
          <g className="cn-expr-part cn-expr-eye-right">
            <circle cx={136} cy={84} r={3.0} fill={P.outline} />
            <circle cx={135.1} cy={82.9} r={1.1} fill="#FFFFFF" />
          </g>
          <g className="cn-expr-part cn-expr-brow-left">
            <path
              d="M 96.5 67.5 Q 103 64 109 67.5"
              stroke={P.outline}
              strokeWidth={2.4}
              strokeLinecap="round"
              fill="none"
            />
          </g>
          <g className="cn-expr-part cn-expr-brow-right">
            <path
              d="M 130 71.5 L 143 69"
              stroke={P.outline}
              strokeWidth={2.4}
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>
      ) : expression === "sleepy" ? (
        <g>
          <g className="cn-expr-part cn-expr-eye-left">
            <path
              d="M 98 85 Q 103.5 88 109 85"
              stroke={P.outline}
              strokeWidth={2.5}
              strokeLinecap="round"
              fill="none"
            />
            <line
              x1={97.5}
              y1={83.5}
              x2={109.5}
              y2={83.5}
              stroke={P.outline}
              strokeWidth={2.1}
              strokeLinecap="round"
            />
          </g>
          <g className="cn-expr-part cn-expr-eye-right">
            <path
              d="M 130 85 Q 136 88.5 142 85"
              stroke={P.outline}
              strokeWidth={2.5}
              strokeLinecap="round"
              fill="none"
            />
            <line
              x1={129.5}
              y1={83.5}
              x2={142.5}
              y2={83.5}
              stroke={P.outline}
              strokeWidth={2.1}
              strokeLinecap="round"
            />
          </g>
          <g
            className="cn-rig-sleep-z"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
            fontWeight={800}
            fill="#64748B"
          >
            <text
              className="cn-expr-part cn-expr-sleep-z-1"
              x={92}
              y={44}
              fontSize={8.5}
            >
              z
            </text>
            <text
              className="cn-expr-part cn-expr-sleep-z-2"
              x={83}
              y={35}
              fontSize={10.5}
            >
              Z
            </text>
          </g>
        </g>
      ) : expression === "thinking" ? (
        <g>
          <g className="cn-expr-part cn-expr-eye-left">
            <ellipse cx={104} cy={84} rx={3.4} ry={4.0} fill={P.outline} />
            <circle cx={102.9} cy={82.5} r={1.35} fill="#FFFFFF" />
          </g>
          <g className="cn-expr-part cn-expr-eye-right">
            <ellipse cx={137} cy={84} rx={3.7} ry={4.2} fill={P.outline} />
            <circle cx={135.8} cy={82.5} r={1.45} fill="#FFFFFF" />
          </g>
          <g className="cn-expr-part cn-expr-brow-left">
            <path
              d="M 97 71 Q 103 69.5 109 67.5"
              stroke={P.outline}
              strokeWidth={2.4}
              strokeLinecap="round"
              fill="none"
            />
          </g>
          <g className="cn-expr-part cn-expr-brow-right">
            <path
              d="M 130 67.5 Q 136 69.5 142.5 71"
              stroke={P.outline}
              strokeWidth={2.4}
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>
      ) : (
        <g>
          <g className="cn-expr-part cn-expr-eye-left">
            <ellipse cx={102.5} cy={84.5} rx={3.6} ry={4.6} fill={P.outline} />
            <circle cx={101.2} cy={82.8} r={1.5} fill="#FFFFFF" />
          </g>
          <g className="cn-expr-part cn-expr-eye-right">
            <ellipse cx={135.5} cy={84.5} rx={4.1} ry={4.7} fill={P.outline} />
            <circle cx={134.1} cy={82.8} r={1.65} fill="#FFFFFF" />
          </g>
        </g>
      )}

      {/* Glasses Frames & Visible Right Side Temple */}
      <g
        stroke={P.outline}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 91.5 82.5 L 89.5 82" strokeWidth={3.1} />
        <path d="M 115.3 83.8 Q 119 81.2 122.2 83.8" strokeWidth={3.1} />
        <path d="M 149.8 83 L 169.5 80.5" strokeWidth={3.1} />
        <ellipse cx={103.5} cy={84.5} rx={11.8} ry={14} strokeWidth={3.1} />
        <ellipse cx={136} cy={84.5} rx={13.8} ry={14.2} strokeWidth={3.1} />
      </g>

      {/* 3/4 Mouth */}
      <g className="cn-expr-part cn-expr-mouth">
        {expression === "openHappy" ||
        expression === "smilingEyes" ||
        expression === "excited" ||
        expression === "attentive" ? (
          <g>
            <path
              d="M 111.5 99.5 Q 119.5 100.8 127.5 99.5 Q 127.8 110 119.5 110 Q 111.2 110 111.5 99.5 Z"
              fill={P.outline}
              stroke={P.outline}
              strokeWidth={1.5}
            />
            <ellipse
              cx={119.5}
              cy={107.6}
              rx={5.2}
              ry={3.0}
              fill={P.tongueCoral}
            />
          </g>
        ) : expression === "surprised" ? (
          <ellipse cx={119.5} cy={105} rx={4.1} ry={5.1} fill={P.outline} />
        ) : expression === "sleepy" ? (
          <ellipse cx={119.5} cy={105} rx={3.1} ry={3.6} fill={P.outline} />
        ) : expression === "confused" || expression === "nervous" ? (
          <path
            d="M 112 105.5 Q 115.5 102 118.5 105.5 T 125.5 105.5"
            stroke={P.outline}
            strokeWidth={2.4}
            strokeLinecap="round"
            fill="none"
          />
        ) : expression === "thinking" ? (
          <path
            d="M 113.5 106.5 Q 119.5 102 125.5 106.5"
            stroke={P.outline}
            strokeWidth={2.5}
            strokeLinecap="round"
            fill="none"
          />
        ) : (
          <path
            d="M 113 101.5 Q 120 108 127 101.5"
            stroke={P.outline}
            strokeWidth={2.6}
            strokeLinecap="round"
            fill="none"
          />
        )}
      </g>
    </g>
  );
}

/**
 * 3/4 Turnaround figure (turned ~30° toward viewer's left) with articulated limbs & feet.
 */
function ThreeQuarterView({
  idPrefix,
  expression = "gentle",
}: {
  idPrefix: string;
  expression?: CactNodeExpression;
}) {
  return (
    <g data-turnaround-view="three-quarter">
      <g className="cn-rig-patrol-directional" data-rig-part="patrol">
        <GroundShadow cx={130} cy={263} rx={42} ry={6.5} />

        <g className="cn-rig-root" data-rig-part="root">
          {/* Staggered 3/4 Articulated Pivot Feet */}
          <g className="cn-rig-feet" data-rig-part="feet">
            <g className="cn-rig-foot-left" data-rig-part="foot-left">
              <g transform="translate(110, 239) rotate(4)">
                <path
                  d="M -8 -4 L 8 -4 L 9 12 C 9 19 4.5 22 0 22 C -4.5 22 -9 19 -9 12 Z"
                  fill={`url(#${idPrefix}-cactus-limb)`}
                  stroke={P.outline}
                  strokeWidth={M.strokeWidth}
                  strokeLinejoin="round"
                />
                <path
                  d="M 2 -1 L 2.2 17"
                  stroke={P.cactusRib}
                  strokeWidth={1.3}
                  strokeLinecap="round"
                  opacity={0.65}
                />
              </g>
            </g>
            <g className="cn-rig-foot-right" data-rig-part="foot-right">
              <g transform="translate(147, 241) rotate(-4)">
                <path
                  d="M -8.5 -4 L 8.5 -4 L 9.5 13 C 9.5 20 4.5 23 0 23 C -4.5 23 -9.5 20 -9.5 13 Z"
                  fill={`url(#${idPrefix}-cactus-limb)`}
                  stroke={P.outline}
                  strokeWidth={M.strokeWidth}
                  strokeLinejoin="round"
                />
                <path
                  d="M -3 0 L -3 17"
                  stroke={P.mintHighlight}
                  strokeWidth={2}
                  strokeLinecap="round"
                  opacity={0.65}
                />
                <path
                  d="M 2.5 -1 L 2.8 18"
                  stroke={P.cactusRib}
                  strokeWidth={1.3}
                  strokeLinecap="round"
                  opacity={0.65}
                />
              </g>
            </g>
          </g>

          <ModularPotBack />

          {/* Articulated Back-side Left Arm */}
          <g className="cn-rig-arm-left" data-rig-part="arm-left">
            <g transform="translate(7, 2) scale(0.96 1)">
              <g stroke={P.cactusSpine} strokeWidth={1.5} strokeLinecap="round">
                <line x1={71} y1={143} x2={66.5} y2={141.5} />
                <line x1={64} y1={159} x2={59.5} y2={160} />
              </g>
              <path
                d="M 93 128 C 77 132 66 146 61.5 163.5 C 59.8 170.5 64 176 70 176 C 75.5 176 78.8 171.5 80.5 165.5 C 83.2 155.5 87.2 148 93.5 145 Z"
                fill={`url(#${idPrefix}-cactus-limb)`}
                stroke={P.outline}
                strokeWidth={M.strokeWidth}
                strokeLinejoin="round"
              />
            </g>
          </g>

          {/* Segment [2] */}
          <g>
            <path
              d="M 96 153 C 93.5 163 94 176 97 186.5 Q 130 191.5 163 186.5 C 166 176 166.5 163 164 153 Q 130 148.5 96 153 Z"
              fill={`url(#${idPrefix}-cactus-body)`}
              stroke={P.outline}
              strokeWidth={M.strokeWidth}
              strokeLinejoin="round"
            />
            <g
              stroke={P.cactusRib}
              strokeWidth={1.6}
              strokeLinecap="round"
              fill="none"
              opacity={0.65}
            >
              <path d="M 105 154 Q 103.5 170 105.5 186" />
              <path d="M 121 153.5 L 121 187" />
              <path d="M 142 154 Q 144 170 142 186" />
            </g>
          </g>

          <ModularPotFront idPrefix={idPrefix} />

          {/* Segment [1] */}
          <g>
            <g stroke={P.cactusSpine} strokeWidth={1.55} strokeLinecap="round">
              <line x1={92} y1={126} x2={87.5} y2={123.5} />
              <line x1={168} y1={127} x2={172.5} y2={125} />
            </g>
            <path
              d="M 95 119 C 91 129 91 144 95.5 153.5 C 106 158 154 158 164.5 153.5 C 169 144 169 129 165 119 C 154 115.5 106 115.5 95 119 Z"
              fill={`url(#${idPrefix}-cactus-body)`}
              stroke={P.outline}
              strokeWidth={M.strokeWidth}
              strokeLinejoin="round"
            />
            <g
              stroke={P.cactusRib}
              strokeWidth={1.6}
              strokeLinecap="round"
              fill="none"
              opacity={0.65}
            >
              <path d="M 104.5 120 Q 102.5 136 105 154" />
              <path d="M 121 120 L 121 155" />
              <path d="M 142.5 120 Q 144.5 136 142 154" />
            </g>
          </g>

          {/* Rigged Head [0] */}
          <g className="cn-rig-head" data-rig-part="head-group">
            <g stroke={P.cactusSpine} strokeWidth={1.6} strokeLinecap="round">
              <line x1={105} y1={56} x2={100.5} y2={51} />
              <line x1={94.5} y1={71} x2={89} y2={68.5} />
              <line x1={91} y1={104} x2={86} y2={105.5} />
              <line x1={168.5} y1={76} x2={174} y2={74} />
              <line x1={169.5} y1={98} x2={175} y2={98} />
            </g>
            <path
              d="M 94 120.5 C 90 110 89.8 95 90.8 82 C 92.5 58 108 45.5 130 45.5 C 152 45.5 167.5 58 169.2 82 C 170.2 95 170 110 166 120.5 C 154.5 125.5 105.5 125.5 94 120.5 Z"
              fill={`url(#${idPrefix}-cactus-body)`}
              stroke={P.outline}
              strokeWidth={M.strokeWidth}
              strokeLinejoin="round"
            />
            <path
              d="M 103 65 Q 99 82 100.5 108"
              stroke={P.mintHighlight}
              strokeWidth={3.6}
              strokeLinecap="round"
              opacity={0.52}
              fill="none"
            />
            <g
              stroke={P.cactusRib}
              strokeWidth={1.55}
              strokeLinecap="round"
              fill="none"
              opacity={0.6}
            >
              <path d="M 116 47.5 Q 100 64 99.5 121" />
              <path d="M 124 46.5 Q 119 78 120 123" opacity={0.48} />
              <path d="M 136 47.5 Q 147 68 147 121" />
            </g>

            <ThreeQuarterFace idPrefix={idPrefix} expression={expression} />
            <StarFlower
              idPrefix={idPrefix}
              cx={159}
              cy={55}
              rotation={26}
              scale={0.96}
            />
          </g>

          {/* 3/4 Shifted Python Bowtie */}
          <g transform="translate(120, 123)">
            <path
              d="M -3.5 -3 L -13.5 -9.5 C -16 -11 -18 -9 -18 -5.5 L -18 5.5 C -18 9 -16 11 -13.5 9.5 L -3.5 3 Z"
              fill={`url(#${idPrefix}-bowtie-blue)`}
              stroke={P.outline}
              strokeWidth={2.3}
              strokeLinejoin="round"
            />
            <path
              d="M 3.5 -3 L 17 -10.5 C 20 -12 22 -9.8 22 -6 L 22 6 C 22 9.8 20 12 17 10.5 L 3.5 3 Z"
              fill={`url(#${idPrefix}-bowtie-yellow)`}
              stroke={P.outline}
              strokeWidth={2.3}
              strokeLinejoin="round"
            />
            <rect
              x={-5.4}
              y={-5.5}
              width={10.8}
              height={11}
              rx={3.4}
              fill={`url(#${idPrefix}-bowtie-yellow)`}
              stroke={P.outline}
              strokeWidth={2.3}
            />
          </g>

          {/* Articulated Foreground Right Arm */}
          <g className="cn-rig-arm-right" data-rig-part="arm-right">
            <g transform="translate(-8, 1)">
              <g
                stroke={P.cactusSpine}
                strokeWidth={1.55}
                strokeLinecap="round"
              >
                <line x1={188} y1={144} x2={192.5} y2={142.5} />
                <line x1={194} y1={160} x2={198.5} y2={161} />
              </g>
              <path
                d="M 164 130 C 179 134 191 147 195.5 164 C 197.2 171 193 176.5 187 176.5 C 181.5 176.5 178.2 172 176.5 166 C 173.8 156 169.5 148.5 163 145.5 C 159.5 143 159.5 131.5 164 130 Z"
                fill={`url(#${idPrefix}-cactus-limb)`}
                stroke={P.outline}
                strokeWidth={M.strokeWidth}
                strokeLinejoin="round"
              />
              <path
                d="M 171 139 C 179.5 145 184 155 186 167"
                stroke={P.cactusRib}
                strokeWidth={1.5}
                strokeLinecap="round"
                fill="none"
                opacity={0.65}
              />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

/**
 * 90° Side Profile Turnaround figure (facing viewer's left) with authentic 2-foot stride,
 * swinging side arm, jumping squash-stretch, and expression support.
 */
function SideProfileView({
  idPrefix,
  expression = "gentle",
}: {
  idPrefix: string;
  expression?: CactNodeExpression;
}) {
  return (
    <g data-turnaround-view="side">
      <g className="cn-rig-patrol-directional" data-rig-part="patrol">
        <GroundShadow cx={130} cy={263} rx={36} ry={6.5} />

        <g className="cn-rig-root" data-rig-part="root">
          {/* Back Pivot Foot (tucked cleanly behind in static pose, scissors forward/back when walking) */}
          <g className="cn-rig-foot-side-back" data-rig-part="foot-side-back">
            <g transform="translate(131, 239)">
              <path
                d="M -9 -4 L 9 -4 L 9.5 12.5 C 9.5 19.5 4.5 22.5 0 22.5 C -4.5 22.5 -9.5 19.5 -9.5 12.5 Z"
                fill={P.cactusMid}
                stroke={P.outline}
                strokeWidth={M.strokeWidth}
                strokeLinejoin="round"
              />
            </g>
          </g>

          {/* Front Pivot Foot */}
          <g className="cn-rig-foot-side-front" data-rig-part="foot-side-front">
            <g transform="translate(130, 240)">
              <path
                d="M -9.5 -4 L 9.5 -4 L 10 13 C 10 20.5 5 23.5 0 23.5 C -5 23.5 -10 20.5 -10 13 Z"
                fill={`url(#${idPrefix}-cactus-limb)`}
                stroke={P.outline}
                strokeWidth={M.strokeWidth}
                strokeLinejoin="round"
              />
              <path
                d="M -3.5 0 L -3.5 17"
                stroke={P.mintHighlight}
                strokeWidth={2}
                strokeLinecap="round"
                opacity={0.65}
              />
              <path
                d="M 2.5 -1 L 2.8 18"
                stroke={P.cactusRib}
                strokeWidth={1.3}
                strokeLinecap="round"
                opacity={0.65}
              />
            </g>
          </g>

          {/* Profile Modular Pot Back */}
          <g>
            <ellipse
              cx={130}
              cy={181.5}
              rx={38}
              ry={7}
              fill={P.terracottaRim}
              stroke={P.outline}
              strokeWidth={M.strokeWidth}
            />
            <ellipse
              cx={130}
              cy={182}
              rx={32}
              ry={4.6}
              fill={P.terracottaInner}
            />
          </g>

          {/* Segment [2] Profile */}
          <g>
            <g stroke={P.cactusSpine} strokeWidth={1.55} strokeLinecap="round">
              <line x1={101} y1={164} x2={96} y2={162} />
              <line x1={159} y1={165} x2={164} y2={163} />
            </g>
            <path
              d="M 102.5 153 C 100 163 100.5 176 103 186.5 Q 130 191 157 186.5 C 159.5 176 160 163 157.5 153 Q 130 148.5 102.5 153 Z"
              fill={`url(#${idPrefix}-cactus-body)`}
              stroke={P.outline}
              strokeWidth={M.strokeWidth}
              strokeLinejoin="round"
            />
            <path
              d="M 115 154 L 115 186"
              stroke={P.cactusRib}
              strokeWidth={1.55}
              strokeLinecap="round"
              opacity={0.62}
            />
            <path
              d="M 145 154 L 145 186"
              stroke={P.cactusRib}
              strokeWidth={1.55}
              strokeLinecap="round"
              opacity={0.62}
            />
          </g>

          {/* Profile Modular Pot Front */}
          <g>
            <path
              d="M 97.5 196 L 162.5 196 L 156.5 239.5 C 155.8 243.5 144.5 246.5 130 246.5 C 115.5 246.5 104.2 243.5 103.5 239.5 Z"
              fill={`url(#${idPrefix}-pot-body)`}
              stroke={P.outline}
              strokeWidth={M.strokeWidth}
              strokeLinejoin="round"
            />
            <path
              d="M 98.5 197.5 Q 130 202 161.5 197.5 L 160.5 204 Q 130 208 99.5 204 Z"
              fill={P.terracottaShade}
              opacity={0.75}
            />
            <path
              d="M 108 205 L 115 205.5 L 118.5 241.5 L 111.5 240.5 Z"
              fill="#F4A582"
              opacity={0.45}
            />
            <path
              d="M 92 181.5 C 92 186.5 109 189.2 130 189.2 C 151 189.2 168 186.5 168 181.5 L 166 195.5 C 165.5 198.6 150 201 130 201 C 110 201 94.5 198.6 94 195.5 Z"
              fill={`url(#${idPrefix}-pot-rim)`}
              stroke={P.outline}
              strokeWidth={M.strokeWidth}
              strokeLinejoin="round"
            />
          </g>

          {/* Segment [1] Profile */}
          <g>
            <g stroke={P.cactusSpine} strokeWidth={1.55} strokeLinecap="round">
              <line x1={99.5} y1={131} x2={94.5} y2={129} />
              <line x1={160.5} y1={131} x2={165.5} y2={129} />
            </g>
            <path
              d="M 102 119 C 98.5 129 98.5 144 102.5 153.5 C 111 157.5 149 157.5 157.5 153.5 C 161.5 144 161.5 129 158 119 C 149 115.5 111 115.5 102 119 Z"
              fill={`url(#${idPrefix}-cactus-body)`}
              stroke={P.outline}
              strokeWidth={M.strokeWidth}
              strokeLinejoin="round"
            />
            <path
              d="M 114 120 L 114 154"
              stroke={P.cactusRib}
              strokeWidth={1.55}
              strokeLinecap="round"
              opacity={0.62}
            />
            <path
              d="M 146 120 L 146 154"
              stroke={P.cactusRib}
              strokeWidth={1.55}
              strokeLinecap="round"
              opacity={0.62}
            />
          </g>

          {/* Rigged Head [0] Profile */}
          <g className="cn-rig-head" data-rig-part="head-group">
            <g stroke={P.cactusSpine} strokeWidth={1.55} strokeLinecap="round">
              <line x1={110} y1={56} x2={106} y2={51} />
              <line x1={100} y1={72} x2={95} y2={69.5} />
              <line x1={159} y1={70} x2={164} y2={67.5} />
              <line x1={161} y1={94} x2={166} y2={94} />
              <line x1={159.5} y1={110} x2={164.5} y2={112} />
            </g>
            <path
              d="M 101 120.5 C 97.5 110 97.5 95 98.5 82 C 100 58 112 45.5 130 45.5 C 148 45.5 160 58 161.5 82 C 162.5 95 162.5 110 159 120.5 C 149.5 125.5 110.5 125.5 101 120.5 Z"
              fill={`url(#${idPrefix}-cactus-body)`}
              stroke={P.outline}
              strokeWidth={M.strokeWidth}
              strokeLinejoin="round"
            />
            <path
              d="M 108 66 Q 105 84 106.5 108"
              stroke={P.mintHighlight}
              strokeWidth={3.4}
              strokeLinecap="round"
              opacity={0.5}
              fill="none"
            />
            <g
              stroke={P.cactusRib}
              strokeWidth={1.55}
              strokeLinecap="round"
              fill="none"
              opacity={0.6}
            >
              <path d="M 122 47 Q 114 76 115 122" />
              <path d="M 138 47 Q 146 76 145 122" />
            </g>

            {/* Side Profile Glasses, Eye & Expression */}
            <g>
              <ellipse
                cx={99.5}
                cy={84.5}
                rx={5.5}
                ry={13.5}
                fill={`url(#${idPrefix}-lens-glare)`}
                stroke={P.outline}
                strokeWidth={3.1}
              />

              {expression === "smilingEyes" || expression === "wink" ? (
                <g className="cn-expr-part cn-expr-eye-left">
                  <path
                    d="M 97 85.5 Q 100 80.5 102.5 85.5"
                    stroke={P.outline}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    fill="none"
                  />
                </g>
              ) : expression === "excited" ? (
                <g transform="translate(100, 84.5) scale(0.55)">
                  <g className="cn-expr-part cn-expr-star-left">
                    <path
                      d="M 0 -8 L 2.2 -2.2 L 8 0 L 2.2 2.2 L 0 8 L -2.2 2.2 L -8 0 L -2.2 -2.2 Z"
                      fill={P.pythonYellow}
                      stroke={P.outline}
                      strokeWidth={2}
                    />
                  </g>
                </g>
              ) : expression === "sleepy" ? (
                <g className="cn-expr-part cn-expr-eye-left">
                  <line
                    x1={96.5}
                    y1={85}
                    x2={103}
                    y2={85}
                    stroke={P.outline}
                    strokeWidth={2.4}
                    strokeLinecap="round"
                  />
                </g>
              ) : (
                <g className="cn-expr-part cn-expr-eye-left">
                  <ellipse
                    cx={99.8}
                    cy={84.5}
                    rx={
                      expression === "surprised" || expression === "nervous"
                        ? 3.1
                        : 2.5
                    }
                    ry={
                      expression === "surprised" || expression === "nervous"
                        ? 4.8
                        : 4.2
                    }
                    fill={P.outline}
                  />
                  <circle cx={99.2} cy={82.8} r={1.1} fill="#FFFFFF" />
                </g>
              )}

              {/* Horizontal temple bar */}
              <path
                d="M 105 83.2 L 135 83.2 Q 141 83.2 142 89"
                stroke={P.outline}
                strokeWidth={3.1}
                strokeLinecap="round"
                fill="none"
              />

              {/* Side profile mouth */}
              <g className="cn-expr-part cn-expr-mouth">
                {expression === "surprised" ? (
                  <circle cx={100.5} cy={104.5} r={3.2} fill={P.outline} />
                ) : expression === "thinking" ||
                  expression === "confused" ||
                  expression === "nervous" ? (
                  <path
                    d="M 98.5 105.5 Q 103 102.5 107 105.5"
                    stroke={P.outline}
                    strokeWidth={2.4}
                    strokeLinecap="round"
                    fill="none"
                  />
                ) : (
                  <path
                    d="M 98.5 103.5 Q 103 106.8 107.5 103.5"
                    stroke={P.outline}
                    strokeWidth={2.4}
                    strokeLinecap="round"
                    fill="none"
                  />
                )}
              </g>
            </g>

            <StarFlower
              idPrefix={idPrefix}
              cx={149}
              cy={52}
              rotation={32}
              scale={0.94}
            />
          </g>

          {/* Side Profile Python Bowtie */}
          <g transform="translate(100, 123)">
            <path
              d="M 0 -5.5 L -8.5 -9.5 C -11 -10.5 -12.5 -8.5 -12.5 -5 L -12.5 5 C -12.5 8.5 -11 10.5 -8.5 9.5 L 0 5.5 Z"
              fill={`url(#${idPrefix}-bowtie-blue)`}
              stroke={P.outline}
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
            <rect
              x={-4.2}
              y={-5.5}
              width={8.4}
              height={11}
              rx={3}
              fill={`url(#${idPrefix}-bowtie-yellow)`}
              stroke={P.outline}
              strokeWidth={2.2}
            />
          </g>

          {/* Articulated Side Profile Swinging Arm */}
          <g className="cn-rig-arm-side" data-rig-part="arm-side">
            <g stroke={P.cactusSpine} strokeWidth={1.5} strokeLinecap="round">
              <line x1={122} y1={154} x2={117.5} y2={154} />
              <line x1={141} y1={164} x2={145.5} y2={164} />
            </g>
            <path
              d="M 131 129 C 138 129 142 135 142 145 L 141.5 170 C 141.5 178 136.8 183 131 183 C 125.2 183 120.5 178 120.5 170 L 120 145 C 120 135 124 129 131 129 Z"
              fill={`url(#${idPrefix}-cactus-limb)`}
              stroke={P.outline}
              strokeWidth={M.strokeWidth}
              strokeLinejoin="round"
            />
            <path
              d="M 127.5 137 L 127.5 175"
              stroke={P.mintHighlight}
              strokeWidth={2.2}
              strokeLinecap="round"
              opacity={0.58}
            />
            <path
              d="M 133.5 136 L 133.5 176"
              stroke={P.cactusRib}
              strokeWidth={1.5}
              strokeLinecap="round"
              opacity={0.65}
            />
          </g>
        </g>
      </g>
    </g>
  );
}

/**
 * Renders a single turnaround figure (`front`, `three-quarter`, or `side`) with full
 * skeletal rig groups ready for idle, walk, walk-around, and jump motions.
 */
export function CactNodeTurnaroundFigure({
  view,
  idPrefix,
  expression = "gentle",
}: TurnaroundFigureProps) {
  if (view === "threeQuarter") {
    return <ThreeQuarterView idPrefix={idPrefix} expression={expression} />;
  }
  if (view === "side") {
    return <SideProfileView idPrefix={idPrefix} expression={expression} />;
  }

  // Front view (neutral A-pose with full articulated rig)
  return (
    <g data-turnaround-view="front">
      <g className="cn-rig-patrol-front" data-rig-part="patrol">
        <GroundShadow cx={130} cy={263} rx={42} ry={6.5} />
        <g className="cn-rig-root" data-rig-part="root">
          <PivotFeet idPrefix={idPrefix} />
          <ModularPotBack />
          <Segment2Bottom idPrefix={idPrefix} showIndex={false} showSpines />
          <ModularPotFront idPrefix={idPrefix} />
          <LeftArm idPrefix={idPrefix} variant="neutralDown" showSpines />
          <RightArm idPrefix={idPrefix} variant="neutralDown" showSpines />
          <Segment1Middle idPrefix={idPrefix} showIndex={false} showSpines />
          <g className="cn-rig-head" data-rig-part="head-group">
            <Segment0Head idPrefix={idPrefix} showIndex={false} showSpines />
            <FaceAndGlasses idPrefix={idPrefix} expression={expression} />
            <StarFlower idPrefix={idPrefix} />
          </g>
          <PythonBowtie idPrefix={idPrefix} />
        </g>
      </g>
    </g>
  );
}

interface CactNodeTurnaroundProps {
  /** Optional single view to focus on; omit or pass 'all' to render all 3 views side by side. */
  activeView?: CactNodeTurnaroundView | "all";
  /** Live locomotion animation across Front, 3/4, and Side views. */
  motion?: CactNodeMotion;
  /** Expression applied across the turnaround figures. */
  expression?: CactNodeExpression;
  /** Show studio horizontal proportion guidelines across the 3 turnaround views. */
  showGuides?: boolean;
  /** Show FRONT / 3/4 VIEW / SIDE PROFILE captions under each figure. */
  showLabels?: boolean;
  className?: string;
}

const GUIDE_LINES = [
  { y: 45.5, label: "Crown" },
  { y: 84.5, label: "Eyes" },
  { y: 123, label: "Neck" },
  { y: 181.5, label: "Pot Rim" },
  { y: 263, label: "Ground" },
];

/**
 * 3-View Turnaround Model Sheet (Front • 3/4 • Side Profile) supporting both static
 * proportional alignment and live locomotion animations (Idle, Walk, Walk Around, Jump).
 */
export function CactNodeTurnaround({
  activeView = "all",
  motion = "none",
  expression = "gentle",
  showGuides = true,
  showLabels = true,
  className = "",
}: CactNodeTurnaroundProps) {
  const rawId = useId();
  const idPrefix = `cn-turn-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const views: {
    id: CactNodeTurnaroundView;
    title: string;
    offsetX: number;
  }[] = [
    { id: "front", title: "FRONT VIEW", offsetX: 0 },
    { id: "threeQuarter", title: "3/4 VIEW", offsetX: 204 },
    { id: "side", title: "SIDE PROFILE", offsetX: 400 },
  ];

  const isSingle = activeView !== "all";
  // Extra top headroom for jump arc and horizontal padding for walk-around patrol
  const viewBox = isSingle ? "22 -4 216 300" : "16 -4 622 304";

  const svgClasses = [
    "cactnode-svg",
    `cactnode-expr-${expression}`,
    motion !== "none" ? "cactnode-animated" : "",
    `cactnode-motion-${motion}`,
    "w-full h-auto",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <svg
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={svgClasses}
      role="img"
      aria-label="CactNode 3-View Turnaround Model Sheet"
    >
      <CactusDefs idPrefix={idPrefix} />

      {/* Studio horizontal proportional reference guides */}
      {showGuides && !isSingle && (
        <g opacity={0.55}>
          {GUIDE_LINES.map((g) => (
            <line
              key={g.label}
              x1={34}
              y1={g.y}
              x2={624}
              y2={g.y}
              stroke="#94A3B8"
              strokeWidth={0.9}
              strokeDasharray="4 4"
            />
          ))}
        </g>
      )}

      {isSingle ? (
        <g>
          <CactNodeTurnaroundFigure
            view={activeView}
            idPrefix={idPrefix}
            expression={expression}
          />
          {showLabels && (
            <text
              x={130}
              y={286}
              textAnchor="middle"
              fontSize={10.5}
              fontWeight={700}
              letterSpacing={0.9}
              fontFamily="system-ui, -apple-system, sans-serif"
              fill="#475569"
            >
              {views.find((v) => v.id === activeView)?.title}
            </text>
          )}
        </g>
      ) : (
        views.map((v) => (
          <g key={v.id} transform={`translate(${v.offsetX}, 0)`}>
            <CactNodeTurnaroundFigure
              view={v.id}
              idPrefix={idPrefix}
              expression={expression}
            />
            {showLabels && (
              <text
                x={130}
                y={288}
                textAnchor="middle"
                fontSize={10}
                fontWeight={700}
                letterSpacing={0.8}
                fontFamily="system-ui, -apple-system, sans-serif"
                fill="#475569"
              >
                {v.title}
              </text>
            )}
          </g>
        ))
      )}
    </svg>
  );
}
