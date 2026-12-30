import { CACTNODE_PALETTE as P, RIG_METRICS as M } from "../tokens";

interface GroundShadowProps {
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
}

export function GroundShadow({
  cx = 130,
  cy = 263,
  rx = 44,
  ry = 7,
}: GroundShadowProps) {
  return (
    <ellipse
      className="cn-rig-shadow"
      data-rig-part="shadow"
      cx={cx}
      cy={cy}
      rx={rx}
      ry={ry}
      fill={P.groundShadow}
      opacity={0.72}
    />
  );
}

interface PivotFeetProps {
  idPrefix: string;
  showCollars?: boolean;
  offsetX?: number;
  offsetY?: number;
  highlighted?: boolean;
}

/**
 * Dual green capsule pivot feet emerging cleanly from the modular pot base.
 */
export function PivotFeet({
  idPrefix,
  showCollars = false,
  offsetX = 0,
  offsetY = 0,
  highlighted = false,
}: PivotFeetProps) {
  return (
    <g
      className="cn-rig-feet"
      data-rig-part="feet"
      transform={
        offsetX || offsetY ? `translate(${offsetX}, ${offsetY})` : undefined
      }
    >
      {/* Left Pivot Foot (outer rig wrapper avoids CSS/SVG transform override) */}
      <g className="cn-rig-foot-left" data-rig-part="foot-left">
        <g transform="translate(111, 240) rotate(5)">
          <path
            d="M -8.5 -4 L 8.5 -4 L 9.5 13 C 9.5 20.5 4.5 23.5 0 23.5 C -4.5 23.5 -9.5 20.5 -9.5 13 Z"
            fill={`url(#${idPrefix}-cactus-limb)`}
            stroke={highlighted ? P.pythonYellow : P.outline}
            strokeWidth={highlighted ? 3.4 : M.strokeWidth}
            strokeLinejoin="round"
          />
          <path
            d="M -3.5 0 L -3.5 17"
            stroke={P.mintHighlight}
            strokeWidth={2}
            strokeLinecap="round"
            opacity={0.7}
          />
          <path
            d="M 2.5 -1 L 2.8 18"
            stroke={P.cactusRib}
            strokeWidth={1.3}
            strokeLinecap="round"
            opacity={0.65}
          />
          {showCollars && (
            <ellipse
              cx={0}
              cy={-4}
              rx={9.5}
              ry={3.2}
              fill={P.cactusMid}
              stroke={P.outline}
              strokeWidth={2}
            />
          )}
        </g>
      </g>

      {/* Right Pivot Foot */}
      <g className="cn-rig-foot-right" data-rig-part="foot-right">
        <g transform="translate(149, 240) rotate(-5)">
          <path
            d="M -8.5 -4 L 8.5 -4 L 9.5 13 C 9.5 20.5 4.5 23.5 0 23.5 C -4.5 23.5 -9.5 20.5 -9.5 13 Z"
            fill={`url(#${idPrefix}-cactus-limb)`}
            stroke={highlighted ? P.pythonYellow : P.outline}
            strokeWidth={highlighted ? 3.4 : M.strokeWidth}
            strokeLinejoin="round"
          />
          <path
            d="M -3.2 0 L -3.2 17"
            stroke={P.mintHighlight}
            strokeWidth={2}
            strokeLinecap="round"
            opacity={0.7}
          />
          <path
            d="M 2.8 -1 L 3 18"
            stroke={P.cactusRib}
            strokeWidth={1.3}
            strokeLinecap="round"
            opacity={0.65}
          />
          {showCollars && (
            <ellipse
              cx={0}
              cy={-4}
              rx={9.5}
              ry={3.2}
              fill={P.cactusMid}
              stroke={P.outline}
              strokeWidth={2}
            />
          )}
        </g>
      </g>
    </g>
  );
}

interface ModularPotProps {
  idPrefix: string;
  highlighted?: boolean;
}

/**
 * Back rim & dark inner cavity of the terracotta pot (layered BEHIND Segment [2]
 * so the bottom cactus capsule visually seats inside the pot opening).
 */
export function ModularPotBack({
  highlighted = false,
}: {
  highlighted?: boolean;
}) {
  return (
    <g className="cn-rig-pot-back" data-rig-part="pot-back">
      {/* Outer back lip */}
      <ellipse
        cx={130}
        cy={181.5}
        rx={46}
        ry={7.5}
        fill={P.terracottaRim}
        stroke={highlighted ? P.pythonYellow : P.outline}
        strokeWidth={highlighted ? 3.4 : M.strokeWidth}
      />
      {/* Dark inner soil/rim hollow */}
      <ellipse cx={130} cy={182} rx={39.5} ry={5} fill={P.terracottaInner} />
      <ellipse cx={130} cy={183} rx={34} ry={3.4} fill={P.terracottaSoil} />
    </g>
  );
}

/**
 * Front collar rim & tapered terracotta pot body (layered IN FRONT OF Segment [2]).
 */
export function ModularPotFront({
  idPrefix,
  highlighted = false,
}: ModularPotProps) {
  const strokeColor = highlighted ? P.pythonYellow : P.outline;
  const strokeW = highlighted ? 3.4 : M.strokeWidth;

  return (
    <g className="cn-rig-pot-front" data-rig-part="pot">
      {/* Tapered Pot Body */}
      <path
        d="M 90.5 196 L 169.5 196 L 162.5 239.5 C 161.8 243.5 148 246.5 130 246.5 C 112 246.5 98.2 243.5 97.5 239.5 Z"
        fill={`url(#${idPrefix}-pot-body)`}
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinejoin="round"
      />

      {/* Under-rim cast shadow */}
      <path
        d="M 91.5 197.5 Q 130 202.5 168.5 197.5 L 167.5 204 Q 130 208.5 92.5 204 Z"
        fill={P.terracottaShade}
        opacity={0.75}
      />

      {/* Crisp vertical specular highlight band on left side of pot */}
      <path
        d="M 103.5 205 L 111.5 205.5 L 115.5 241.5 L 107.5 240.5 Z"
        fill="#F4A582"
        opacity={0.48}
      />

      {/* Subtle darker shadow band along right contour */}
      <path
        d="M 155 204 L 166 203 L 160.5 238.5 Q 156 241.5 151.5 242 Z"
        fill={P.terracottaShade}
        opacity={0.45}
      />

      {/* Flared Overhanging Rim Collar */}
      <path
        d="M 84 181.5 C 84 186.5 104 189.2 130 189.2 C 156 189.2 176 186.5 176 181.5 L 173.5 195.5 C 173 198.6 155 201 130 201 C 105 201 87 198.6 86.5 195.5 Z"
        fill={`url(#${idPrefix}-pot-rim)`}
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinejoin="round"
      />

      {/* Specular highlight on left of rim collar */}
      <path
        d="M 96 187.5 L 106 188.5 L 107 197.5 L 97.5 196.5 Z"
        fill="#F7B394"
        opacity={0.5}
      />
    </g>
  );
}
