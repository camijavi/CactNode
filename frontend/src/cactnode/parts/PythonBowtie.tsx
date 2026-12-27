import { CACTNODE_PALETTE as P } from "../tokens";

interface PythonBowtieProps {
  idPrefix: string;
  cx?: number;
  cy?: number;
  scale?: number;
  highlighted?: boolean;
}

export function PythonBowtie({
  idPrefix,
  cx = 130,
  cy = 123,
  scale = 1,
  highlighted = false,
}: PythonBowtieProps) {
  const strokeColor = highlighted ? P.pythonYellow : P.outline;
  const strokeW = highlighted ? 2.8 : 2.35;

  return (
    <g
      className="cn-rig-bowtie"
      data-rig-part="bowtie"
      transform={`translate(${cx}, ${cy}) scale(${scale})`}
    >
      {/* Left wing pinch creases */}
      <path
        d="M -4 -3.2 L -16.5 -10.5 C -19.8 -12.2 -22 -10 -22 -6.2 L -22 6.2 C -22 10 -19.8 12.2 -16.5 10.5 L -4 3.2 Z"
        fill={`url(#${idPrefix}-bowtie-blue)`}
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinejoin="round"
      />

      {/* Right Wing — Python Yellow */}
      <path
        d="M 4 -3.2 L 16.5 -10.5 C 19.8 -12.2 22 -10 22 -6.2 L 22 6.2 C 22 10 19.8 12.2 16.5 10.5 L 4 3.2 Z"
        fill={`url(#${idPrefix}-bowtie-yellow)`}
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinejoin="round"
      />

      {/* Right wing pinch creases */}
      <path
        d="M 6.5 -1.6 L 13.5 -4.2 M 6.5 1.6 L 13.5 4.2"
        stroke={P.pythonYellowShade}
        strokeWidth={1.35}
        strokeLinecap="round"
      />

      {/* Center Knot — Python Yellow */}
      <rect
        x={-5.8}
        y={-5.8}
        width={11.6}
        height={11.6}
        rx={3.6}
        fill={`url(#${idPrefix}-bowtie-yellow)`}
        stroke={strokeColor}
        strokeWidth={strokeW}
      />
    </g>
  );
}
