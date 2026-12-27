import { CACTNODE_PALETTE as P, RIG_METRICS as M } from "../tokens";

interface SegmentProps {
  idPrefix: string;
  showIndex?: boolean;
  showSpines?: boolean;
  highlighted?: boolean;
}

/**
 * Segment [2] — Bottom torso capsule node seated neatly inside the modular terracotta pot.
 */
export function Segment2Bottom({
  idPrefix,
  showIndex = false,
  showSpines = true,
  highlighted = false,
}: SegmentProps) {
  const strokeColor = highlighted ? P.pythonYellow : P.outline;
  const strokeW = highlighted ? 3.4 : M.strokeWidth;

  return (
    <g className="cn-rig-segment-2" data-rig-part="segment-2">
      {/* Edge cactus spines */}
      {showSpines && (
        <g stroke={P.cactusSpine} strokeWidth={1.6} strokeLinecap="round">
          <line x1={94} y1={164} x2={89} y2={161} />
          <line x1={166} y1={163} x2={171} y2={160} />
          <line x1={94.5} y1={174} x2={90.5} y2={173} />
        </g>
      )}

      {/* Capsule silhouette */}
      <path
        d="M 95.5 153 C 93 163 93.5 176 96.5 186.5 Q 130 191.5 163.5 186.5 C 166.5 176 167 163 164.5 153 Q 130 148.5 95.5 153 Z"
        fill={`url(#${idPrefix}-cactus-body)`}
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinejoin="round"
      />

      {/* Left vertical highlight */}
      <path
        d="M 103.5 157 Q 102 170 104 183"
        stroke={P.mintHighlight}
        strokeWidth={3.2}
        strokeLinecap="round"
        opacity={0.55}
        fill="none"
      />

      {/* Curved cactus ribs */}
      <g
        stroke={P.cactusRib}
        strokeWidth={1.65}
        strokeLinecap="round"
        fill="none"
        opacity={0.68}
      >
        <path d="M 111 154 Q 109.5 170 111.5 186" />
        <path d="M 130 153.5 L 130 187" />
        <path d="M 149 154 Q 150.5 170 148.5 186" />
      </g>

      {/* Subtle segment top contact shadow from Segment [1] */}
      <path
        d="M 97.5 155 Q 130 161 162.5 155"
        stroke={P.cactusGreen}
        strokeWidth={2.5}
        strokeLinecap="round"
        fill="none"
        opacity={0.45}
      />

      {/* Array index badge [2] */}
      {showIndex && (
        <text
          x={155.5}
          y={175.5}
          textAnchor="middle"
          fontSize={9.2}
          fontWeight={700}
          fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
          fill={P.indexLabel}
          opacity={0.86}
        >
          [2]
        </text>
      )}
    </g>
  );
}

/**
 * Segment [1] — Middle torso capsule node carrying the shoulder pivots and bowtie anchor.
 */
export function Segment1Middle({
  idPrefix,
  showIndex = false,
  showSpines = true,
  highlighted = false,
}: SegmentProps) {
  const strokeColor = highlighted ? P.pythonYellow : P.outline;
  const strokeW = highlighted ? 3.4 : M.strokeWidth;

  return (
    <g className="cn-rig-segment-1" data-rig-part="segment-1">
      {/* Edge spines */}
      {showSpines && (
        <g stroke={P.cactusSpine} strokeWidth={1.6} strokeLinecap="round">
          <line x1={92} y1={126} x2={87.5} y2={123.5} />
          <line x1={168} y1={126} x2={172.5} y2={123.5} />
          <line x1={93} y1={147} x2={88.5} y2={148.5} />
          <line x1={167} y1={147} x2={171.5} y2={148.5} />
        </g>
      )}

      {/* Barrel capsule node */}
      <path
        d="M 94.5 119 C 90.5 129 90.5 144 95 153.5 C 106 158 154 158 165 153.5 C 169.5 144 169.5 129 165.5 119 C 154 115.5 106 115.5 94.5 119 Z"
        fill={`url(#${idPrefix}-cactus-body)`}
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinejoin="round"
      />

      {/* Bright mint specular strip on left */}
      <path
        d="M 102 124 Q 100 137 103 150"
        stroke={P.mintHighlight}
        strokeWidth={3.5}
        strokeLinecap="round"
        opacity={0.58}
        fill="none"
      />

      {/* Vertical cactus ribs */}
      <g
        stroke={P.cactusRib}
        strokeWidth={1.65}
        strokeLinecap="round"
        fill="none"
        opacity={0.68}
      >
        <path d="M 110.5 120 Q 108.5 136 111 154" />
        <path d="M 130 120 L 130 155" />
        <path d="M 149.5 120 Q 151.5 136 149 154" />
      </g>

      {/* Contact shadow under Head [0] */}
      <path
        d="M 97 121.5 Q 130 127 163 121.5"
        stroke={P.cactusGreen}
        strokeWidth={2.5}
        strokeLinecap="round"
        fill="none"
        opacity={0.42}
      />

      {/* Array index badge [1] */}
      {showIndex && (
        <text
          x={157}
          y={144.5}
          textAnchor="middle"
          fontSize={9.2}
          fontWeight={700}
          fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
          fill={P.indexLabel}
          opacity={0.86}
        >
          [1]
        </text>
      )}
    </g>
  );
}

/**
 * Segment [0] — Top dome-capped head capsule node hosting face, glasses, ribs, spines & star flower.
 */
export function Segment0Head({
  idPrefix,
  showIndex = false,
  showSpines = true,
  highlighted = false,
}: SegmentProps) {
  const strokeColor = highlighted ? P.pythonYellow : P.outline;
  const strokeW = highlighted ? 3.4 : M.strokeWidth;

  return (
    <g className="cn-rig-segment-0" data-rig-part="segment-0">
      {/* Subtle geometric cactus spines around dome silhouette */}
      {showSpines && (
        <g stroke={P.cactusSpine} strokeWidth={1.65} strokeLinecap="round">
          {/* Upper-left dome spines */}
          <line x1={105} y1={56} x2={100.5} y2={51} />
          <line x1={94.5} y1={70} x2={89} y2={67.5} />
          <line x1={90} y1={93} x2={84.5} y2={93} />
          <line x1={91.5} y1={108} x2={86.5} y2={110} />
          {/* Top-center subtle spine */}
          <line x1={126} y1={46} x2={125} y2={41} />
          {/* Right dome spines */}
          <line x1={169} y1={72} x2={174.5} y2={69.5} />
          <line x1={170} y1={94} x2={175.5} y2={94} />
          <line x1={168.5} y1={108} x2={173.5} y2={110} />
        </g>
      )}

      {/* Dome-topped Capsule Head */}
      <path
        d="M 93.5 120.5 C 89.5 110 89.2 95 90.2 82 C 92 58 108 45.5 130 45.5 C 152 45.5 168 58 169.8 82 C 170.8 95 170.5 110 166.5 120.5 C 155 125.5 105 125.5 93.5 120.5 Z"
        fill={`url(#${idPrefix}-cactus-body)`}
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinejoin="round"
      />

      {/* Soft mint dome specular crescent on upper-left */}
      <path
        d="M 102 68 Q 97 82 99 108"
        stroke={P.mintHighlight}
        strokeWidth={4}
        strokeLinecap="round"
        opacity={0.55}
        fill="none"
      />
      <path
        d="M 111 54 Q 119 49.5 129 49.5"
        stroke={P.mintHighlight}
        strokeWidth={3.2}
        strokeLinecap="round"
        opacity={0.55}
        fill="none"
      />

      {/* Curved cactus ribs radiating from dome apex */}
      <g
        stroke={P.cactusRib}
        strokeWidth={1.6}
        strokeLinecap="round"
        fill="none"
        opacity={0.62}
      >
        <path d="M 121 47.5 Q 105 64 104 121" />
        <path d="M 130 46.5 L 130 123" opacity={0.48} />
        <path d="M 139 47.5 Q 155 64 156 121" />
      </g>

      {/* Array index badge [0] on lower-left cheek (exact Hero placement) */}
      {showIndex && (
        <text
          x={100.5}
          y={111.5}
          textAnchor="middle"
          fontSize={9.2}
          fontWeight={700}
          fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
          fill={P.indexLabel}
          opacity={0.86}
        >
          [0]
        </text>
      )}
    </g>
  );
}
