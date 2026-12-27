import { CACTNODE_PALETTE as P } from "../tokens";

interface StarFlowerProps {
  idPrefix: string;
  cx?: number;
  cy?: number;
  scale?: number;
  rotation?: number;
  highlighted?: boolean;
}

const PETAL_ANGLES = [-90, -18, 54, 126, 198];

export function StarFlower({
  idPrefix,
  cx = 158,
  cy = 54,
  scale = 1,
  rotation = 20,
  highlighted = false,
}: StarFlowerProps) {
  return (
    <g className="cn-rig-flower" data-rig-part="flower">
      <g
        transform={`translate(${cx}, ${cy}) rotate(${rotation}) scale(${scale})`}
      >
        {/* 5 pointed star petals */}
        {PETAL_ANGLES.map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path
              d="M 0 0 C -5.8 -4.2 -7.4 -12.6 0 -20.5 C 7.4 -12.6 5.8 -4.2 0 0 Z"
              fill={`url(#${idPrefix}-flower-petal)`}
              stroke={highlighted ? P.pythonYellow : P.flowerOutline}
              strokeWidth={highlighted ? 2.4 : 2.0}
              strokeLinejoin="round"
            />
            {/* Subtle inner petal rib crease */}
            <path
              d="M 0 -4.5 L 0 -13.5"
              stroke="#FFF1EE"
              strokeWidth={1.15}
              strokeLinecap="round"
              opacity={0.5}
            />
          </g>
        ))}

        {/* Python Yellow core */}
        <circle
          cx={0}
          cy={0}
          r={5.8}
          fill={P.flowerCenter}
          stroke={highlighted ? P.pythonYellow : P.flowerOutline}
          strokeWidth={2.0}
        />
        {/* Warm lower crescent shading inside core */}
        <path
          d="M -3.5 1.8 A 4.1 4.1 0 0 0 3.5 1.8"
          stroke={P.flowerCenterShade}
          strokeWidth={1.5}
          strokeLinecap="round"
          fill="none"
        />
        {/* Tiny bright specular dot */}
        <circle cx={-1.8} cy={-1.8} r={1.4} fill="#FFFBEB" />
      </g>
    </g>
  );
}
