import { CACTNODE_PALETTE as P, RIG_METRICS as M } from "../tokens";

export type LeftArmVariant =
  | "waveHero"
  | "neutralDown"
  | "scratcHead"
  | "cheerUp";
export type RightArmVariant =
  | "holdTablet"
  | "neutralDown"
  | "waveIdle"
  | "pointBoard"
  | "hipAkimbo"
  | "cheerUp";

interface LeftArmProps {
  idPrefix: string;
  variant: LeftArmVariant;
  showSpines?: boolean;
  highlighted?: boolean;
}

/**
 * Viewer's Left Capsule Arm — pivoted at the left shoulder (92, 136).
 */
export function LeftArm({
  idPrefix,
  variant,
  showSpines = true,
  highlighted = false,
}: LeftArmProps) {
  const strokeColor = highlighted ? P.pythonYellow : P.outline;
  const strokeW = highlighted ? 3.4 : M.strokeWidth;

  if (variant === "waveHero") {
    return (
      <g className="cn-rig-arm-left" data-rig-part="arm-left">
        {showSpines && (
          <g stroke={P.cactusSpine} strokeWidth={1.6} strokeLinecap="round">
            <line x1={63} y1={134} x2={58.5} y2={137} />
            <line x1={52} y1={115} x2={47} y2={115.5} />
            <line x1={71} y1={104} x2={75.5} y2={101} />
          </g>
        )}
        {/* Iconic raised curved cactus waving arm */}
        <path
          d="M 93 145 C 72 146 57 132 51 107 C 49 97.5 55.5 91.5 62.5 92.5 C 68.5 93.5 72.5 99.5 74.5 107.5 C 77.5 119 83.5 126.5 93.5 127.5 Z"
          fill={`url(#${idPrefix}-cactus-limb)`}
          stroke={strokeColor}
          strokeWidth={strokeW}
          strokeLinejoin="round"
        />
        {/* Inner longitudinal cactus rib & highlight */}
        <path
          d="M 59 102 C 62 121 71 133 88 135.5"
          stroke={P.mintHighlight}
          strokeWidth={2.5}
          strokeLinecap="round"
          fill="none"
          opacity={0.62}
        />
        <path
          d="M 65.5 101 C 68.5 118 76.5 129 90.5 132"
          stroke={P.cactusRib}
          strokeWidth={1.5}
          strokeLinecap="round"
          fill="none"
          opacity={0.68}
        />
      </g>
    );
  }

  if (variant === "scratcHead") {
    return (
      <g className="cn-rig-arm-left" data-rig-part="arm-left">
        {showSpines && (
          <g stroke={P.cactusSpine} strokeWidth={1.55} strokeLinecap="round">
            <line x1={68} y1={123} x2={63} y2={125} />
            <line x1={67} y1={104} x2={62.5} y2={101.5} />
          </g>
        )}
        {/* Elbow bent out left, rounded cactus paw resting against side of head */}
        <path
          d="M 93 144 C 77 143 66 131 66 113 C 66 95 75 82 88 79 C 93.5 77.8 97.5 82.5 96.5 88 C 95.5 93 91 95.5 86 97.5 C 81.5 99.5 80 106 80.5 113 C 81 122 85.5 127 93.5 128 Z"
          fill={`url(#${idPrefix}-cactus-limb)`}
          stroke={strokeColor}
          strokeWidth={strokeW}
          strokeLinejoin="round"
        />
        <path
          d="M 74 123 C 72 110 76 96 87 89"
          stroke={P.cactusRib}
          strokeWidth={1.5}
          strokeLinecap="round"
          fill="none"
          opacity={0.65}
        />
      </g>
    );
  }

  if (variant === "cheerUp") {
    return (
      <g className="cn-rig-arm-left" data-rig-part="arm-left">
        {showSpines && (
          <g stroke={P.cactusSpine} strokeWidth={1.55} strokeLinecap="round">
            <line x1={65} y1={131} x2={60.5} y2={134} />
            <line x1={57} y1={110} x2={52.5} y2={109.5} />
          </g>
        )}
        <path
          d="M 93 144 C 75 144 61 130 56 104 C 54.5 95.5 60.5 90.5 67 91.5 C 72.5 92.5 76 98 77.5 106 C 80 118 85 126 93.5 127 Z"
          fill={`url(#${idPrefix}-cactus-limb)`}
          stroke={strokeColor}
          strokeWidth={strokeW}
          strokeLinejoin="round"
        />
        <path
          d="M 66.5 101 C 69 118 76.5 129 89.5 133"
          stroke={P.cactusRib}
          strokeWidth={1.5}
          strokeLinecap="round"
          fill="none"
          opacity={0.65}
        />
      </g>
    );
  }

  // Default: 'neutralDown' (Turnaround A-pose / Idle left / Teaching left)
  return (
    <g className="cn-rig-arm-left" data-rig-part="arm-left">
      {showSpines && (
        <g stroke={P.cactusSpine} strokeWidth={1.55} strokeLinecap="round">
          <line x1={71} y1={143} x2={66.5} y2={141.5} />
          <line x1={64} y1={159} x2={59.5} y2={160} />
        </g>
      )}
      <path
        d="M 93 128 C 77 132 66 146 61.5 163.5 C 59.8 170.5 64 176 70 176 C 75.5 176 78.8 171.5 80.5 165.5 C 83.2 155.5 87.2 148 93.5 145 Z"
        fill={`url(#${idPrefix}-cactus-limb)`}
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinejoin="round"
      />
      <path
        d="M 85.5 139 C 77 145 72.5 155 70.5 167"
        stroke={P.cactusRib}
        strokeWidth={1.5}
        strokeLinecap="round"
        fill="none"
        opacity={0.65}
      />
    </g>
  );
}

interface RightArmProps {
  idPrefix: string;
  variant: RightArmVariant;
  showSpines?: boolean;
  highlighted?: boolean;
}

/**
 * Viewer's Right Capsule Arm — pivoted at the right shoulder (168, 136).
 */
export function RightArm({
  idPrefix,
  variant,
  showSpines = true,
  highlighted = false,
}: RightArmProps) {
  const strokeColor = highlighted ? P.pythonYellow : P.outline;
  const strokeW = highlighted ? 3.4 : M.strokeWidth;

  if (variant === "holdTablet") {
    return (
      <g className="cn-rig-arm-right" data-rig-part="arm-right">
        {/* Back part of right arm extending behind the tablet */}
        <path
          d="M 166.5 129 C 179 131 190 139 197 151 L 185 160 C 179 151 173 146 166.5 145 Z"
          fill={`url(#${idPrefix}-cactus-limb)`}
          stroke={strokeColor}
          strokeWidth={strokeW}
          strokeLinejoin="round"
        />
      </g>
    );
  }

  if (variant === "waveIdle") {
    return (
      <g className="cn-rig-arm-right" data-rig-part="arm-right">
        {showSpines && (
          <g stroke={P.cactusSpine} strokeWidth={1.55} strokeLinecap="round">
            <line x1={196} y1={134} x2={200.5} y2={137} />
            <line x1={206} y1={114} x2={211} y2={114.5} />
          </g>
        )}
        <path
          d="M 167 145 C 186 146 200 132 206 108 C 208 99 202 93 195 94 C 189 95 185.5 100.5 183.5 108.5 C 180.5 120 175.5 127 166.5 128 Z"
          fill={`url(#${idPrefix}-cactus-limb)`}
          stroke={strokeColor}
          strokeWidth={strokeW}
          strokeLinejoin="round"
        />
        <path
          d="M 193 103 C 190 119 182.5 130 169.5 134"
          stroke={P.cactusRib}
          strokeWidth={1.5}
          strokeLinecap="round"
          fill="none"
          opacity={0.65}
        />
      </g>
    );
  }

  if (variant === "pointBoard") {
    return (
      <g className="cn-rig-arm-right" data-rig-part="arm-right">
        {showSpines && (
          <g stroke={P.cactusSpine} strokeWidth={1.55} strokeLinecap="round">
            <line x1={194} y1={139} x2={198.5} y2={141.5} />
          </g>
        )}
        {/* Pointer stick gripped in the right cactus paw pointing up to chalkboard */}
        <line
          x1={196}
          y1={124}
          x2={225}
          y2={84}
          stroke={P.outline}
          strokeWidth={4.8}
          strokeLinecap="round"
        />
        <line
          x1={196}
          y1={124}
          x2={225}
          y2={84}
          stroke={P.pointerWood}
          strokeWidth={2.5}
          strokeLinecap="round"
        />

        {/* Extended right arm reaching cleanly toward chalkboard */}
        <path
          d="M 167 145 C 183 145 196 138 205 126 C 209 120.5 206.5 113 200.5 112 C 195.5 111 190.5 114.5 186.5 119.5 C 181.5 125.5 175.5 128 166.5 128 Z"
          fill={`url(#${idPrefix}-cactus-limb)`}
          stroke={strokeColor}
          strokeWidth={strokeW}
          strokeLinejoin="round"
        />
        <path
          d="M 172 135 Q 186 134 197 121"
          stroke={P.cactusRib}
          strokeWidth={1.5}
          strokeLinecap="round"
          fill="none"
          opacity={0.65}
        />
      </g>
    );
  }

  if (variant === "hipAkimbo") {
    return (
      <g className="cn-rig-arm-right" data-rig-part="arm-right">
        {showSpines && (
          <g stroke={P.cactusSpine} strokeWidth={1.55} strokeLinecap="round">
            <line x1={196} y1={147} x2={200.5} y2={147} />
          </g>
        )}
        {/* Akimbo elbow bent out right with hand resting on right hip/segment [2] */}
        <path
          d="M 167 128 C 184 130 194 140 193 153 C 192 164 181 171 168 172 C 163 172.3 161 168 162.5 163.5 C 163.8 159.5 168 158.5 173 157.5 C 178 156.5 180 153 179.5 149 C 179 144.5 174 143 166.5 143 Z"
          fill={`url(#${idPrefix}-cactus-limb)`}
          stroke={strokeColor}
          strokeWidth={strokeW}
          strokeLinejoin="round"
        />
        <path
          d="M 174 136 C 185 140 189 152 178 162"
          stroke={P.cactusRib}
          strokeWidth={1.45}
          strokeLinecap="round"
          fill="none"
          opacity={0.62}
        />
      </g>
    );
  }

  if (variant === "cheerUp") {
    return (
      <g className="cn-rig-arm-right" data-rig-part="arm-right">
        {showSpines && (
          <g stroke={P.cactusSpine} strokeWidth={1.55} strokeLinecap="round">
            <line x1={195} y1={131} x2={199.5} y2={134} />
            <line x1={203} y1={110} x2={207.5} y2={109.5} />
          </g>
        )}
        <path
          d="M 167 144 C 185 144 199 130 204 104 C 205.5 95.5 199.5 90.5 193 91.5 C 187.5 92.5 184 98 182.5 106 C 180 118 175 126 166.5 127 Z"
          fill={`url(#${idPrefix}-cactus-limb)`}
          stroke={strokeColor}
          strokeWidth={strokeW}
          strokeLinejoin="round"
        />
        <path
          d="M 193.5 101 C 191 118 183.5 129 170.5 133"
          stroke={P.cactusRib}
          strokeWidth={1.5}
          strokeLinecap="round"
          fill="none"
          opacity={0.65}
        />
      </g>
    );
  }

  // Default: 'neutralDown'
  return (
    <g className="cn-rig-arm-right" data-rig-part="arm-right">
      {showSpines && (
        <g stroke={P.cactusSpine} strokeWidth={1.55} strokeLinecap="round">
          <line x1={189} y1={143} x2={193.5} y2={141.5} />
          <line x1={196} y1={159} x2={200.5} y2={160} />
        </g>
      )}
      <path
        d="M 167 128 C 183 132 194 146 198.5 163.5 C 200.2 170.5 196 176 190 176 C 184.5 176 181.2 171.5 179.5 165.5 C 176.8 155.5 172.8 148 166.5 145 Z"
        fill={`url(#${idPrefix}-cactus-limb)`}
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinejoin="round"
      />
      <path
        d="M 174.5 139 C 183 145 187.5 155 189.5 167"
        stroke={P.cactusRib}
        strokeWidth={1.5}
        strokeLinecap="round"
        fill="none"
        opacity={0.65}
      />
    </g>
  );
}

/**
 * Rounded green cactus paw wrapping onto the right edge of the Hero Interactive Code Tablet.
 */
export function TabletGripHand({
  idPrefix,
  highlighted = false,
}: {
  idPrefix: string;
  highlighted?: boolean;
}) {
  return (
    <g data-rig-part="tablet-grip-hand">
      <ellipse
        cx={214}
        cy={163}
        rx={10.5}
        ry={8.8}
        transform="rotate(-14 214 163)"
        fill={`url(#${idPrefix}-cactus-limb)`}
        stroke={highlighted ? P.pythonYellow : P.outline}
        strokeWidth={highlighted ? 3.2 : M.strokeWidth}
      />
      <path
        d="M 209.5 162.5 Q 214 160 218.5 162.5"
        stroke={P.cactusRib}
        strokeWidth={1.4}
        strokeLinecap="round"
        fill="none"
        opacity={0.65}
      />
    </g>
  );
}
