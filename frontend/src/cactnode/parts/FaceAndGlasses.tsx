import { CACTNODE_PALETTE as P } from "../tokens";
import type { CactNodeExpression } from "../types";

interface FaceAndGlassesProps {
  idPrefix?: string;
  expression: CactNodeExpression;
  highlighted?: boolean;
}

export function FaceAndGlasses({
  idPrefix,
  expression,
  highlighted = false,
}: FaceAndGlassesProps) {
  const frameStroke = highlighted ? P.pythonYellow : P.outline;

  const showBlush =
    expression === "openHappy" ||
    expression === "smilingEyes" ||
    expression === "excited" ||
    expression === "wink" ||
    expression === "proud";

  return (
    <g className="cn-rig-face" data-rig-part="glasses">
      {/* Subtle rosy cheeks */}
      {showBlush && (
        <g
          className="cn-expr-part cn-expr-blush"
          opacity={expression === "excited" ? 0.42 : 0.28}
        >
          <ellipse cx={100.5} cy={99} rx={5.0} ry={2.9} fill={P.blushPink} />
          <ellipse cx={159.5} cy={99} rx={5.0} ry={2.9} fill={P.blushPink} />
        </g>
      )}

      {/* Glass lens subtle translucent fills & diagonal specular streaks */}
      <g>
        <circle
          cx={111.5}
          cy={84.5}
          r={14.5}
          fill={`url(#${idPrefix}-lens-glare)`}
        />
        <circle
          cx={148.5}
          cy={84.5}
          r={14.5}
          fill={`url(#${idPrefix}-lens-glare)`}
        />

        <path
          d="M 102.5 78.5 L 107.5 73.5"
          stroke="#FFFFFF"
          strokeWidth={2.2}
          strokeLinecap="round"
          opacity={0.58}
        />
        <path
          d="M 139.5 78.5 L 144.5 73.5"
          stroke="#FFFFFF"
          strokeWidth={2.2}
          strokeLinecap="round"
          opacity={0.58}
        />
      </g>

      {/* ==================== EYES & EYEBROWS ==================== */}
      {expression === "smilingEyes" ? (
        <g
          stroke={P.outline}
          strokeWidth={3.1}
          strokeLinecap="round"
          fill="none"
        >
          <g className="cn-expr-part cn-expr-eye-left">
            <path d="M 105.5 86 Q 111.5 78.5 117.5 86" />
          </g>
          <g className="cn-expr-part cn-expr-eye-right">
            <path d="M 142.5 86 Q 148.5 78.5 154.5 86" />
          </g>
        </g>
      ) : expression === "excited" ? (
        /* Sparkling 4-point Python Yellow star eyes */
        <g>
          <g transform="translate(111.5, 84.5)">
            <g className="cn-expr-part cn-expr-star-left">
              <path
                d="M 0 -8.2 L 2.2 -2.2 L 8.2 0 L 2.2 2.2 L 0 8.2 L -2.2 2.2 L -8.2 0 L -2.2 -2.2 Z"
                fill={P.pythonYellow}
                stroke={P.outline}
                strokeWidth={1.6}
                strokeLinejoin="round"
              />
              <circle cx={-1.5} cy={-1.5} r={1.2} fill="#FFFFFF" />
            </g>
          </g>
          <g transform="translate(148.5, 84.5)">
            <g className="cn-expr-part cn-expr-star-right">
              <path
                d="M 0 -8.2 L 2.2 -2.2 L 8.2 0 L 2.2 2.2 L 0 8.2 L -2.2 2.2 L -8.2 0 L -2.2 -2.2 Z"
                fill={P.pythonYellow}
                stroke={P.outline}
                strokeWidth={1.6}
                strokeLinejoin="round"
              />
              <circle cx={-1.5} cy={-1.5} r={1.2} fill="#FFFFFF" />
            </g>
          </g>
        </g>
      ) : expression === "wink" ? (
        /* Left glossy bright eye, right playful wink chevron */
        <g>
          <g className="cn-expr-part cn-expr-eye-left">
            <ellipse cx={111.5} cy={84.5} rx={4.3} ry={4.9} fill={P.outline} />
            <circle cx={110.1} cy={82.6} r={1.7} fill="#FFFFFF" />
          </g>

          <g className="cn-expr-part cn-expr-wink-eye">
            <path
              d="M 143 81.5 Q 148.5 84.5 153.5 82.5 M 143 87.5 Q 148.5 84.5 153.5 86.5"
              stroke={P.outline}
              strokeWidth={2.9}
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>
      ) : expression === "proud" ? (
        /* Calm satisfied closed-smile eyes + confident raised brows */
        <g stroke={P.outline} strokeLinecap="round" fill="none">
          <g className="cn-expr-part cn-expr-eye-left">
            <path d="M 105.5 83.5 Q 111.5 89 117.5 83.5" strokeWidth={3.0} />
          </g>
          <g className="cn-expr-part cn-expr-eye-right">
            <path d="M 142.5 83.5 Q 148.5 89 154.5 83.5" strokeWidth={3.0} />
          </g>
          <g className="cn-expr-part cn-expr-brow-left">
            <path d="M 104.5 68.5 Q 111.5 65.5 118.5 68.5" strokeWidth={2.3} />
          </g>
          <g className="cn-expr-part cn-expr-brow-right">
            <path d="M 141.5 68.5 Q 148.5 65.5 155.5 68.5" strokeWidth={2.3} />
          </g>
        </g>
      ) : expression === "surprised" ? (
        /* Wide startled round eyes + high arched brows */
        <g>
          <g className="cn-expr-part cn-expr-eye-left">
            <circle cx={111.5} cy={84.5} r={5.4} fill={P.outline} />
            <circle cx={109.7} cy={82.5} r={2.0} fill="#FFFFFF" />
            <circle cx={113.5} cy={86.2} r={0.9} fill="#FFFFFF" />
          </g>

          <g className="cn-expr-part cn-expr-eye-right">
            <circle cx={148.5} cy={84.5} r={5.4} fill={P.outline} />
            <circle cx={146.7} cy={82.5} r={2.0} fill="#FFFFFF" />
            <circle cx={150.5} cy={86.2} r={0.9} fill="#FFFFFF" />
          </g>

          <g className="cn-expr-part cn-expr-brow-left">
            <path
              d="M 104 66.5 Q 111.5 62.5 118.5 66.5"
              stroke={P.outline}
              strokeWidth={2.5}
              strokeLinecap="round"
              fill="none"
            />
          </g>
          <g className="cn-expr-part cn-expr-brow-right">
            <path
              d="M 141.5 66.5 Q 148.5 62.5 156 66.5"
              stroke={P.outline}
              strokeWidth={2.5}
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>
      ) : expression === "nervous" ? (
        /* Wide darting anxious eyes + worried upturned brows + dripping blue sweat drop */
        <g>
          <g className="cn-expr-part cn-expr-eye-left">
            <circle cx={111.5} cy={84.5} r={4.5} fill={P.outline} />
            <circle cx={110.0} cy={82.8} r={1.6} fill="#FFFFFF" />
          </g>
          <path
            d="M 105.5 92.5 Q 111.5 90.4 117.5 92.5"
            stroke={P.outline}
            strokeWidth={1.7}
            strokeLinecap="round"
            fill="none"
            opacity={0.7}
          />

          <g className="cn-expr-part cn-expr-eye-right">
            <circle cx={148.5} cy={84.5} r={4.5} fill={P.outline} />
            <circle cx={147.0} cy={82.8} r={1.6} fill="#FFFFFF" />
          </g>
          <path
            d="M 142.5 92.5 Q 148.5 90.4 154.5 92.5"
            stroke={P.outline}
            strokeWidth={1.7}
            strokeLinecap="round"
            fill="none"
            opacity={0.7}
          />

          {/* Worried upturned eyebrows */}
          <g className="cn-expr-part cn-expr-brow-left">
            <path
              d="M 103.5 69.5 Q 111.5 68 118.5 63.5"
              stroke={P.outline}
              strokeWidth={2.6}
              strokeLinecap="round"
              fill="none"
            />
          </g>
          <g className="cn-expr-part cn-expr-brow-right">
            <path
              d="M 141.5 63.5 Q 148.5 68 156.5 69.5"
              stroke={P.outline}
              strokeWidth={2.6}
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Animated cartoon sweat drop on upper-left temple */}
          <g className="cn-expr-part cn-expr-sweat">
            <path
              d="M 94 49 C 97.6 54.8 99.4 57.6 99.4 60 A 5.4 5.4 0 1 1 88.6 60 C 88.6 57.6 90.4 54.8 94 49 Z"
              fill="#38BDF8"
              stroke={P.outline}
              strokeWidth={1.8}
              strokeLinejoin="round"
            />
            <circle cx={92.3} cy={59.5} r={1.4} fill="#E0F2FE" />
          </g>
        </g>
      ) : expression === "focused" ? (
        /* Determined angled brows + crisp eyes */
        <g>
          <g className="cn-expr-part cn-expr-eye-left">
            <ellipse cx={111.5} cy={85.2} rx={4.2} ry={4.2} fill={P.outline} />
            <circle cx={110.2} cy={83.8} r={1.5} fill="#FFFFFF" />
          </g>

          <g className="cn-expr-part cn-expr-eye-right">
            <ellipse cx={148.5} cy={85.2} rx={4.2} ry={4.2} fill={P.outline} />
            <circle cx={147.2} cy={83.8} r={1.5} fill="#FFFFFF" />
          </g>

          <g className="cn-expr-part cn-expr-brow-left">
            <path
              d="M 103.5 76.5 L 118 79.8"
              stroke={P.outline}
              strokeWidth={2.8}
              strokeLinecap="round"
            />
          </g>
          <g className="cn-expr-part cn-expr-brow-right">
            <path
              d="M 156.5 76.5 L 142 79.8"
              stroke={P.outline}
              strokeWidth={2.8}
              strokeLinecap="round"
            />
          </g>
        </g>
      ) : expression === "confused" ? (
        /* Asymmetrical eyebrows + mismatched pupils for classic debugging bewilderment */
        <g>
          <g className="cn-expr-part cn-expr-eye-left">
            <circle cx={111.5} cy={85} r={4.9} fill={P.outline} />
            <circle cx={110.2} cy={83.2} r={1.7} fill="#FFFFFF" />
          </g>

          <g className="cn-expr-part cn-expr-eye-right">
            <circle cx={148.5} cy={84} r={3.1} fill={P.outline} />
            <circle cx={147.6} cy={82.9} r={1.1} fill="#FFFFFF" />
          </g>

          {/* Left brow raised, right brow lowered */}
          <g className="cn-expr-part cn-expr-brow-left">
            <path
              d="M 103.5 67.5 Q 111 64 118 67.5"
              stroke={P.outline}
              strokeWidth={2.6}
              strokeLinecap="round"
              fill="none"
            />
          </g>
          <g className="cn-expr-part cn-expr-brow-right">
            <path
              d="M 142 71.5 L 156 69"
              stroke={P.outline}
              strokeWidth={2.6}
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>
      ) : expression === "sleepy" ? (
        /* Half-lidded relaxed drowsy eyes + floating tiny zZz */
        <g>
          <g className="cn-expr-part cn-expr-eye-left">
            <path
              d="M 105.5 85 Q 111.5 88.5 117.5 85"
              stroke={P.outline}
              strokeWidth={2.7}
              strokeLinecap="round"
              fill="none"
            />
            <line
              x1={105}
              y1={83.5}
              x2={118}
              y2={83.5}
              stroke={P.outline}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
          </g>

          <g className="cn-expr-part cn-expr-eye-right">
            <path
              d="M 142.5 85 Q 148.5 88.5 154.5 85"
              stroke={P.outline}
              strokeWidth={2.7}
              strokeLinecap="round"
              fill="none"
            />
            <line
              x1={142}
              y1={83.5}
              x2={155}
              y2={83.5}
              stroke={P.outline}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
          </g>

          {/* Floating mini zZz above head */}
          <g
            className="cn-rig-sleep-z"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
            fontWeight={800}
            fill="#64748B"
          >
            <text
              className="cn-expr-part cn-expr-sleep-z-1"
              x={94}
              y={44}
              fontSize={8.5}
            >
              z
            </text>
            <text
              className="cn-expr-part cn-expr-sleep-z-2"
              x={85}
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
            <ellipse cx={113} cy={84} rx={3.7} ry={4.2} fill={P.outline} />
            <circle cx={111.8} cy={82.4} r={1.45} fill="#FFFFFF" />
          </g>

          <g className="cn-expr-part cn-expr-eye-right">
            <ellipse cx={150} cy={84} rx={3.7} ry={4.2} fill={P.outline} />
            <circle cx={148.8} cy={82.4} r={1.45} fill="#FFFFFF" />
          </g>

          <g className="cn-expr-part cn-expr-brow-left">
            <path
              d="M 104 71.5 Q 111 70 118 67.5"
              stroke={P.outline}
              strokeWidth={2.6}
              strokeLinecap="round"
              fill="none"
            />
          </g>
          <g className="cn-expr-part cn-expr-brow-right">
            <path
              d="M 142 67.5 Q 149 70 156 71.5"
              stroke={P.outline}
              strokeWidth={2.6}
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>
      ) : (
        <g>
          <g className="cn-expr-part cn-expr-eye-left">
            <ellipse cx={111.5} cy={84.5} rx={4.2} ry={4.8} fill={P.outline} />
            <circle cx={110.1} cy={82.7} r={1.7} fill="#FFFFFF" />
          </g>

          <g className="cn-expr-part cn-expr-eye-right">
            <ellipse cx={148.5} cy={84.5} rx={4.2} ry={4.8} fill={P.outline} />
            <circle cx={147.1} cy={82.7} r={1.7} fill="#FFFFFF" />
          </g>
        </g>
      )}

      {/* ==================== ROUND GLASSES FRAMES ==================== */}
      <g
        stroke={frameStroke}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 97 82.5 L 89.5 80.5" strokeWidth={3.3} />
        <path d="M 163 82.5 L 170.5 80.5" strokeWidth={3.3} />
        <path d="M 126 83.8 Q 130 81.2 134 83.8" strokeWidth={3.2} />
        <circle cx={111.5} cy={84.5} r={14.5} strokeWidth={3.2} />
        <circle cx={148.5} cy={84.5} r={14.5} strokeWidth={3.2} />
      </g>

      {/* ==================== MOUTH EXPRESSION ==================== */}
      <g className="cn-expr-part cn-expr-mouth">
        {expression === "openHappy" ||
        expression === "smilingEyes" ||
        expression === "excited" ? (
          <g>
            <path
              d="M 120.5 99.5 Q 130 100.8 139.5 99.5 Q 139.8 111.5 130 111.5 Q 120.2 111.5 120.5 99.5 Z"
              fill={P.outline}
              stroke={P.outline}
              strokeWidth={1.6}
              strokeLinejoin="round"
            />
            <ellipse
              cx={130}
              cy={109.2}
              rx={6.5}
              ry={4.2}
              fill={P.tongueCoral}
              clipPath={`url(#${idPrefix}-mouth-clip)`}
            />
          </g>
        ) : expression === "attentive" ? (
          <g>
            <path
              d="M 122 100.5 Q 130 101.6 138 100.5 Q 138 109.2 130 109.2 Q 122 109.2 122 100.5 Z"
              fill={P.outline}
              stroke={P.outline}
              strokeWidth={1.5}
              strokeLinejoin="round"
            />
            <ellipse
              cx={130}
              cy={107.6}
              rx={5.2}
              ry={3.1}
              fill={P.tongueCoral}
              clipPath={`url(#${idPrefix}-mouth-clip)`}
            />
          </g>
        ) : expression === "surprised" ? (
          <ellipse
            cx={130}
            cy={105.5}
            rx={4.6}
            ry={5.6}
            fill={P.outline}
            stroke={P.outline}
            strokeWidth={1.5}
          />
        ) : expression === "sleepy" ? (
          <ellipse
            cx={130}
            cy={105.5}
            rx={3.4}
            ry={4.0}
            fill={P.outline}
            opacity={0.9}
          />
        ) : expression === "nervous" ? (
          <path
            d="M 120.5 105.5 Q 123.5 101.8 126.8 105.5 Q 130 109.2 133.2 105.5 Q 136.5 101.8 139.5 105.5"
            stroke={P.outline}
            strokeWidth={2.6}
            strokeLinecap="round"
            fill="none"
          />
        ) : expression === "confused" ? (
          <path
            d="M 122 105.5 Q 125.5 102 128.5 105.5 T 135.5 105.5 Q 137.5 104 139 105"
            stroke={P.outline}
            strokeWidth={2.5}
            strokeLinecap="round"
            fill="none"
          />
        ) : expression === "focused" ? (
          <path
            d="M 124 104.5 Q 131 105.5 137 102.5"
            stroke={P.outline}
            strokeWidth={2.7}
            strokeLinecap="round"
            fill="none"
          />
        ) : expression === "wink" ? (
          <path
            d="M 122 101.5 Q 130.5 109.5 138.5 100.8"
            stroke={P.outline}
            strokeWidth={2.8}
            strokeLinecap="round"
            fill="none"
          />
        ) : expression === "proud" ? (
          <path
            d="M 122.5 101.5 Q 130 107.5 138 101"
            stroke={P.outline}
            strokeWidth={2.7}
            strokeLinecap="round"
            fill="none"
          />
        ) : expression === "thinking" ? (
          <path
            d="M 123.5 106.8 Q 130 101.8 136.5 106.5"
            stroke={P.outline}
            strokeWidth={2.7}
            strokeLinecap="round"
            fill="none"
          />
        ) : (
          <path
            d="M 122.5 101.5 Q 130 108.5 137.5 101.5"
            stroke={P.outline}
            strokeWidth={2.7}
            strokeLinecap="round"
            fill="none"
          />
        )}
      </g>
    </g>
  );
}
