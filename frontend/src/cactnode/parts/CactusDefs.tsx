import { CACTNODE_PALETTE as P } from "../tokens";
interface CactusDefsProps {
  idPrefix: string;
}

export function CactusDefs({ idPrefix }: CactusDefsProps) {
  return (
    <defs>
      {/* Main cactus capsule horizontal cylindrical gradient */}
      <linearGradient
        id={`${idPrefix}-cactus-body`}
        x1="0%"
        y1="15%"
        x2="100%"
        y2="25%"
      >
        <stop offset="0%" stopColor={P.mintHighlight} />
        <stop offset="28%" stopColor={P.brightMint} />
        <stop offset="72%" stopColor={P.cactusMid} />
        <stop offset="100%" stopColor={P.cactusGreen} />
      </linearGradient>

      {/* Cactus arm & foot gradient */}
      <linearGradient
        id={`${idPrefix}-cactus-limb`}
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop offset="0%" stopColor={P.mintHighlight} />
        <stop offset="42%" stopColor={P.brightMint} />
        <stop offset="100%" stopColor={P.cactusGreen} />
      </linearGradient>

      {/* Terracotta pot body cylindrical gradient */}
      <linearGradient
        id={`${idPrefix}-pot-body`}
        x1="0%"
        y1="0%"
        x2="100%"
        y2="0%"
      >
        <stop offset="0%" stopColor={P.terracottaHighlight} />
        <stop offset="24%" stopColor={P.terracotta} />
        <stop offset="76%" stopColor={P.terracotta} />
        <stop offset="100%" stopColor={P.terracottaShade} />
      </linearGradient>

      {/* Terracotta pot rim collar gradient */}
      <linearGradient
        id={`${idPrefix}-pot-rim`}
        x1="0%"
        y1="0%"
        x2="100%"
        y2="0%"
      >
        <stop offset="0%" stopColor="#F09A74" />
        <stop offset="22%" stopColor={P.terracottaRim} />
        <stop offset="78%" stopColor={P.terracotta} />
        <stop offset="100%" stopColor={P.terracottaShade} />
      </linearGradient>

      {/* Coral star flower petal gradient */}
      <radialGradient id={`${idPrefix}-flower-petal`} cx="50%" cy="50%" r="58%">
        <stop offset="0%" stopColor={P.flowerPetalLight} />
        <stop offset="62%" stopColor={P.flowerPetalMain} />
        <stop offset="100%" stopColor={P.flowerPetalShade} />
      </radialGradient>

      {/* Python Blue bowtie wing */}
      <linearGradient
        id={`${idPrefix}-bowtie-blue`}
        x1="0%"
        y1="0%"
        x2="0%"
        y2="100%"
      >
        <stop offset="0%" stopColor={P.pythonBlueLight} />
        <stop offset="55%" stopColor={P.pythonBlue} />
        <stop offset="100%" stopColor={P.pythonBlueShade} />
      </linearGradient>

      {/* Python Yellow bowtie wing & knot */}
      <linearGradient
        id={`${idPrefix}-bowtie-yellow`}
        x1="0%"
        y1="0%"
        x2="0%"
        y2="100%"
      >
        <stop offset="0%" stopColor={P.pythonYellowLight} />
        <stop offset="55%" stopColor={P.pythonYellow} />
        <stop offset="100%" stopColor={P.pythonYellowShade} />
      </linearGradient>

      {/* Clip path for open happy D-mouth tongue */}
      <clipPath id={`${idPrefix}-mouth-clip`}>
        <path d="M 120.5 99.5 Q 130 100.8 139.5 99.5 Q 139.8 111.5 130 111.5 Q 120.2 111.5 120.5 99.5 Z" />
      </clipPath>

      {/* Subtle lens glass sheen gradient */}
      <linearGradient
        id={`${idPrefix}-lens-glare`}
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.44" />
        <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#E2F7E4" stopOpacity="0.06" />
      </linearGradient>
    </defs>
  );
}
