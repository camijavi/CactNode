import { CACTNODE_PALETTE as P } from "../tokens";

interface InteractiveCodeTabletProps {
  code?: string;
  highlighted?: boolean;
}

/**
 * Hero prop: Interactive Code Tablet displaying Python lists, arrays & syntax lines.
 */
export function InteractiveCodeTablet({
  code = "[0, 1, 2, 3]",
  highlighted = false,
}: InteractiveCodeTabletProps) {
  return (
    <g
      className="cn-rig-prop-tablet"
      data-rig-part="tablet"
      transform="translate(197, 152) rotate(16)"
    >
      {/* Tablet Outer Bezel */}
      <rect
        x={-25}
        y={-34}
        width={50}
        height={68}
        rx={7}
        fill={P.tabletBezelLight}
        stroke={highlighted ? P.pythonYellow : P.outline}
        strokeWidth={highlighted ? 3.2 : 2.5}
      />
      {/* Subtle lower bezel tone */}
      <rect
        x={-23}
        y={-32}
        width={46}
        height={64}
        rx={5.5}
        fill={P.tabletBezel}
        opacity={0.45}
      />

      {/* Camera dot */}
      <circle cx={0} cy={-29.8} r={1.3} fill={P.outline} opacity={0.75} />

      {/* Dark Navy Screen */}
      <rect
        x={-20.5}
        y={-26.5}
        width={41}
        height={53}
        rx={3.5}
        fill={P.tabletScreen}
        stroke={P.outline}
        strokeWidth={1.5}
      />

      {/* Screen Syntax Content */}
      <g fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace">
        {/* Top brace */}
        <text x={-17} y={-17.5} fontSize={5.8} fill="#94A3B8" fontWeight={600}>
          {"{"}
        </text>
        <rect
          x={-11.5}
          y={-20.8}
          width={15}
          height={2.3}
          rx={1.1}
          fill="#60A5FA"
        />

        {/* Featured Python list literal */}
        <text
          x={0}
          y={-8}
          textAnchor="middle"
          fontSize={6.4}
          fill="#F8FAFC"
          fontWeight={700}
        >
          {code}
        </text>

        {/* Syntax highlighted code bars */}
        <text x={-17} y={0.5} fontSize={5.6} fill="#94A3B8" fontWeight={600}>
          {"{"}
        </text>
        <rect
          x={-11.5}
          y={-2.5}
          width={13}
          height={2.4}
          rx={1.1}
          fill={P.pythonYellow}
        />
        <rect
          x={4}
          y={-2.5}
          width={10}
          height={2.4}
          rx={1.1}
          fill={P.flowerPetalMain}
        />

        <rect
          x={-13.5}
          y={3.5}
          width={11}
          height={2.4}
          rx={1.1}
          fill={P.brightMint}
        />
        <rect x={0} y={3.5} width={15} height={2.4} rx={1.1} fill="#38BDF8" />

        <rect
          x={-13.5}
          y={9.5}
          width={17}
          height={2.4}
          rx={1.1}
          fill={P.flowerPetalLight}
        />
        <rect
          x={6}
          y={9.5}
          width={8}
          height={2.4}
          rx={1.1}
          fill={P.pythonYellow}
        />

        <rect
          x={-10}
          y={15.5}
          width={16}
          height={2.4}
          rx={1.1}
          fill="#60A5FA"
        />
        <text x={-17} y={22.2} fontSize={5.6} fill="#94A3B8" fontWeight={600}>
          {"}"}
        </text>
      </g>

      {/* Bottom Home Indicator Pill */}
      <rect
        x={-7}
        y={29.2}
        width={14}
        height={2.1}
        rx={1.05}
        fill={P.outline}
        opacity={0.65}
      />
    </g>
  );
}

interface TeachingChalkboardProps {
  codeSnippet?: string;
}

/**
 * Teaching / Explaining prop: Wooden-framed slate chalkboard displaying `list.append(node)`.
 */
export function TeachingChalkboard({
  codeSnippet = "list.append(node)",
}: TeachingChalkboardProps) {
  return (
    <g className="cn-rig-prop-chalkboard" data-rig-part="chalkboard">
      {/* Outer wooden frame */}
      <rect
        x={186}
        y={34}
        width={98}
        height={58}
        rx={3.5}
        fill={P.chalkboardFrame}
        stroke={P.outline}
        strokeWidth={2.4}
      />
      {/* Dark slate board surface */}
      <rect
        x={191.5}
        y={39.5}
        width={87}
        height={47}
        rx={1.5}
        fill={P.chalkboardSlate}
        stroke={P.chalkboardFrameDark}
        strokeWidth={1.4}
      />
      {/* Subtle chalkboard smudge / depth */}
      <rect
        x={193}
        y={41}
        width={84}
        height={8}
        fill={P.chalkboardSlateDark}
        opacity={0.45}
      />

      {/* Chalk ledge along bottom */}
      <rect
        x={183}
        y={89}
        width={104}
        height={5.5}
        rx={2}
        fill={P.chalkboardLedge}
        stroke={P.outline}
        strokeWidth={2}
      />
      {/* Little piece of chalk resting on ledge */}
      <rect
        x={254}
        y={86.8}
        width={11}
        height={2.6}
        rx={1}
        fill="#F8FAFC"
        stroke={P.outline}
        strokeWidth={0.9}
      />

      {/* Crisp Python code snippet */}
      <text
        x={235}
        y={65.5}
        textAnchor="middle"
        fontSize={8.5}
        fontWeight={600}
        fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        fill="#F8FAFC"
      >
        {codeSnippet}
      </text>
    </g>
  );
}

interface ThinkingOverlaysProps {
  thoughtText?: string;
}

/**
 * Thinking / Debugging overlays: floating `[?]` icon and fluffy `IndexError?` thought cloud.
 */
export function ThinkingOverlays({
  thoughtText = "IndexError?",
}: ThinkingOverlaysProps) {
  return (
    <g data-rig-part="thinking-overlays">
      {/* Upper-left tilted [?] badge (outer rig wrapper prevents CSS/SVG transform clash) */}
      <g className="cn-rig-prop-qmark">
        <g transform="translate(65, 58) rotate(-13)">
          <text
            x={0}
            y={0}
            textAnchor="middle"
            fontSize={22}
            fontWeight={800}
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fill="#64748B"
            stroke="#FFFFFF"
            strokeWidth={3.5}
            paintOrder="stroke"
          >
            [?]
          </text>
        </g>
      </g>

      {/* Upper-right fluffy cloud thought bubble */}
      <g className="cn-rig-prop-cloud">
        {/* Trailing thought dots */}
        <circle
          cx={185}
          cy={62}
          r={3.1}
          fill="#FFFFFF"
          stroke="#64748B"
          strokeWidth={1.8}
        />
        <circle
          cx={195}
          cy={54}
          r={4.6}
          fill="#FFFFFF"
          stroke="#64748B"
          strokeWidth={1.8}
        />

        {/* Cloud body */}
        <path
          d="M 203 48 C 195 48 191 41 194 34 C 193 26 201 20 210 22 C 216 15 230 15 237 21 C 245 18 255 23 256 31 C 263 33 265 42 259 48 C 255 52 247 52 241 50 C 234 54 222 54 216 50 C 211 52 206 51 203 48 Z"
          fill="#FFFFFF"
          stroke="#64748B"
          strokeWidth={2}
          strokeLinejoin="round"
        />

        {/* Thought bubble error text */}
        <text
          x={228}
          y={39}
          textAnchor="middle"
          fontSize={9.2}
          fontWeight={700}
          fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
          fill={P.outline}
        >
          {thoughtText}
        </text>
      </g>
    </g>
  );
}

interface SuccessOverlaysProps {
  successText?: string;
}

/**
 * Success / Celebration overlays: confetti streamers, sparkles, golden stars & "Success!" callout.
 */
export function SuccessOverlays({
  successText = "Success!",
}: SuccessOverlaysProps) {
  return (
    <g className="cn-rig-prop-confetti" data-rig-part="success-overlays">
      {/* Curved Confetti Streamers */}
      <path
        d="M 55 44 Q 65 51 60 62 Q 55 71 65 77"
        stroke="#3B82F6"
        strokeWidth={2.6}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 48 88 Q 58 84 62 94"
        stroke={P.flowerPetalMain}
        strokeWidth={2.4}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 46 122 Q 53 116 58 124"
        stroke="#38BDF8"
        strokeWidth={2.4}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 205 64 Q 214 58 219 67"
        stroke={P.pythonYellow}
        strokeWidth={2.6}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 213 108 Q 221 103 224 112"
        stroke={P.flowerPetalMain}
        strokeWidth={2.4}
        strokeLinecap="round"
        fill="none"
      />

      {/* 4-Point Sparkle Stars */}
      <g transform="translate(81, 56)">
        <path
          d="M 0 -9 L 2.2 -2.2 L 9 0 L 2.2 2.2 L 0 9 L -2.2 2.2 L -9 0 L -2.2 -2.2 Z"
          fill={P.pythonYellow}
          stroke="#E5A910"
          strokeWidth={0.9}
        />
      </g>
      <g transform="translate(108, 30) scale(0.75)">
        <path
          d="M 0 -9 L 2.2 -2.2 L 9 0 L 2.2 2.2 L 0 9 L -2.2 2.2 L -9 0 L -2.2 -2.2 Z"
          fill={P.pythonYellow}
          stroke="#E5A910"
          strokeWidth={0.9}
        />
      </g>
      <g transform="translate(198, 128) scale(0.85)">
        <path
          d="M 0 -9 L 2.2 -2.2 L 9 0 L 2.2 2.2 L 0 9 L -2.2 2.2 L -9 0 L -2.2 -2.2 Z"
          fill={P.pythonYellow}
          stroke="#E5A910"
          strokeWidth={0.9}
        />
      </g>

      {/* Scattered Confetti Dots & Pills */}
      <circle cx={68} cy={86} r={2.8} fill={P.flowerPetalMain} />
      <circle cx={88} cy={38} r={2.3} fill={P.brightMint} />
      <circle cx={193} cy={83} r={2.5} fill="#38BDF8" />
      <circle cx={216} cy={88} r={2.6} fill={P.pythonBlue} />
      <rect
        x={175}
        y={32}
        width={6}
        height={3}
        rx={1.5}
        fill={P.flowerPetalMain}
        transform="rotate(-24 175 32)"
      />
      <rect
        x={62}
        y={136}
        width={6}
        height={3}
        rx={1.5}
        fill={P.pythonYellow}
        transform="rotate(28 62 136)"
      />

      {/* Floating "Success!" Banner Text */}
      <text
        x={208}
        y={52}
        textAnchor="middle"
        fontSize={13.5}
        fontWeight={800}
        fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
        fill={P.outline}
        transform="rotate(14 208 52)"
      >
        {successText}
      </text>
    </g>
  );
}

/**
 * Subtle curved motion lines shown on the Idle / Welcome waving pose.
 */
export function IdleMotionLines() {
  return (
    <g
      className="cn-rig-motion-lines"
      data-rig-part="motion-lines"
      stroke="#94A3B8"
      strokeWidth={1.8}
      strokeLinecap="round"
      fill="none"
    >
      {/* Near left head gentle bounce arcs */}
      <path d="M 85 52 Q 80 59 83 66" />
      <path d="M 79 54 Q 74.5 60 77 66" opacity={0.65} />

      {/* Next to waving right hand */}
      <path d="M 211 101 Q 216 109 211 118" />
      <path d="M 216.5 103 Q 221 110 216.5 117" opacity={0.65} />
    </g>
  );
}
