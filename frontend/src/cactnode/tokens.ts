import type {
    CactNodeExpression,
    CactNodeMood,
    CactNodeMotion,
    CactNodePose,
    ExpressionCatalogEntry,
    PaletteToken,
    RigPartId,
    RigPartSpec
} from "./types";


export const CACTNODE_PALETTE = {
  // Core 6 sheet tokens
  cactusGreen: '#388E3C',
  brightMint: '#66BB6A',
  pythonBlue: '#306998',
  pythonYellow: '#FFD43B',
  terracotta: '#D86038',
  deepNavy: '#1E293B',

  // Shading & highlight derivatives tuned to match the cel-vector illustration
  mintHighlight: '#85D188',
  mintMid: '#6EC172',
  cactusMid: '#4FA853',
  cactusShade: '#3D9141',
  cactusRib: '#327B36',
  cactusSpine: '#244A2C',
  indexLabel: '#224729',

  // Star Flower Apex
  flowerPetalLight: '#FF927E',
  flowerPetalMain: '#F87162',
  flowerPetalShade: '#DE5447',
  flowerOutline: '#5C2626',
  flowerCenter: '#FFD43B',
  flowerCenterShade: '#EAB308',

  // Python Brand Bowtie
  pythonBlueLight: '#4280B3',
  pythonBlueShade: '#235278',
  pythonYellowLight: '#FFE373',
  pythonYellowShade: '#E8B81B',

  // Modular Terracotta Pot Base
  terracottaHighlight: '#EB8B65',
  terracottaRim: '#DF6D46',
  terracottaShade: '#B94925',
  terracottaInner: '#8E3619',
  terracottaSoil: '#6E2912',

  // Face, Glasses & Props
  outline: '#1E293B',
  glassTint: '#FFFFFF',
  tongueCoral: '#FF7D75',
  blushPink: '#FB7185',
  tabletBezel: '#94A3B8',
  tabletBezelLight: '#CBD5E1',
  tabletScreen: '#1E293B',
  chalkboardFrame: '#C67B48',
  chalkboardFrameDark: '#99572C',
  chalkboardLedge: '#DA9360',
  chalkboardSlate: '#334155',
  chalkboardSlateDark: '#263244',
  pointerWood: '#D48A55',
  groundShadow: '#CBD5E1',
} as const;

export const OFFICIAL_PALETTE_SWATCHES: PaletteToken[] = [
  { name: 'Cactus Green', hex: '#388E3C', role: 'Rib shading, segment depth & spines' },
  { name: 'Bright Mint', hex: '#66BB6A', role: 'Primary capsule nodes, arms & pivot feet' },
  { name: 'Python Blue', hex: '#306998', role: 'Bowtie left wing, code accents & confetti' },
  { name: 'Python Yellow', hex: '#FFD43B', role: 'Bowtie knot/right wing, flower apex & stars' },
  { name: 'Terracotta', hex: '#D86038', role: 'Modular pot base, flared rim & board trim' },
  { name: 'Deep Navy', hex: '#1E293B', role: 'Vector ink outlines, glasses & code tablet' },
];

export const RIG_METRICS = {
  centerX: 130,
  groundY: 263,
  strokeWidth: 2.8,
  detailStrokeWidth: 2.0,
  thinStrokeWidth: 1.5,
  pivots: {
    root: { x: 130, y: 262 },
    pot: { x: 130, y: 215 },
    leftFoot: { x: 112, y: 242 },
    rightFoot: { x: 148, y: 242 },
    segment2: { x: 130, y: 184 },
    segment1: { x: 130, y: 152 },
    segment0: { x: 130, y: 120 },
    bowtie: { x: 130, y: 123 },
    leftShoulder: { x: 92, y: 136 },
    rightShoulder: { x: 168, y: 136 },
    flower: { x: 158, y: 54 },
  },
} as const;

export const RIG_PART_SPECS: RigPartSpec[] = [
  {
    id: 'flower',
    lable: 'Star Flower Node Apex',
    parent: 'segment0',
    pivot: { x: 158, y: 54 },
    primitive: '5-Point Star Blossom + Circle Core',
    channels: ['rotateZ', 'scale', 'spinOnSuccess'],
    description: 'Secondary-motion apex blossom mounted at 22° on the upper-right crown.',
  },
  {
    id: 'segment0',
    lable: 'Head Capsule Node',
    arrayIndex: '[0]',
    parent: 'segment1',
    pivot: { x: 130, y: 120 },
    primitive: 'Dome-Topped Capsule Primitive',
    channels: ['rotateZ', 'translateY', 'squashStretch'],
    description: 'Array index [0] head node hosting glasses, expressive face, ribs & spines.',
  },
  {
    id: 'glasses',
    lable: 'Round Glasses & Face Rig',
    parent: 'segment0',
    pivot: { x: 130, y: 85 },
    primitive: 'Dual Circle Frames + Bridge + Eye/Mouth Swap',
    channels: ['expressionSwap', 'blink', 'gazeShift'],
    description: 'High-contrast Deep Navy frames with lens specular glare and swappable expressions.',
  },
  {
    id: 'bowtie',
    lable: 'Python Brand Bowtie',
    parent: 'segment1',
    pivot: { x: 130, y: 123 },
    primitive: 'Rounded Wing Pair + Center Knot',
    channels: ['rotateZ', 'microBounce'],
    description: 'Anchored at the [0]→[1] seam in official Python Blue (#306998) & Yellow (#FFD43B).',
  },
  {
    id: 'segment1',
    lable: 'Middle Torso Capsule',
    arrayIndex: '[1]',
    parent: 'segment-2',
    pivot: { x: 130, y: 152 },
    primitive: 'Barrel Capsule Primitive + Dual Shoulder Pivots',
    channels: ['translateY', 'scaleY', 'tiltZ'],
    description: 'Array index [1] core torso housing left and right (+) shoulder rig sockets.',
  },
  {
    id: 'armLeft',
    lable: 'Left Capsule Arm (2-Joint)',
    parent: 'segment1',
    pivot: { x: 92, y: 136 },
    primitive: 'Upper Capsule + Elbow (+) Pivot + Forearm Capsule',
    channels: ['shoulderRotateZ', 'elbowBend'],
    description: 'Articulated saguaro capsule arm supporting wave, head-scratch & celebration poses.',
  },
  {
    id: 'armRight',
    lable: 'Right Capsule Arm (2-Joint)',
    parent: 'segment1',
    pivot: { x: 168, y: 136 },
    primitive: 'Upper Capsule + Elbow (+) Pivot + Forearm Capsule',
    channels: ['shoulderRotateZ', 'elbowBend', 'propGrip'],
    description: 'Articulated right arm supporting tablet grip, pointer stick, hip akimbo & wave.',
  },
  {
    id: 'segment2',
    lable: 'Bottom Torso Capsule',
    arrayIndex: '[2]',
    parent: 'pot',
    pivot: { x: 130, y: 184 },
    primitive: 'Seated Barrel Capsule + Hip Pivot Anchors',
    channels: ['translateY', 'squashStretch'],
    description: 'Array index [2] base segment nestled cleanly inside the modular terracotta pot.',
  },
  {
    id: 'pot',
    lable: 'Modular Terracotta Pot',
    parent: 'root',
    pivot: { x: 130, y: 215 },
    primitive: 'Tapered Trapezoid + Flared Collar Rim',
    channels: ['translateY', 'rotateZ'],
    description: 'Terracotta (#D86038) base housing segment [2] with specular highlight and soil lip.',
  },
  {
    id: 'feet',
    lable: 'Dual Pivot Feet',
    parent: 'pot',
    pivot: { x: 130, y: 242 },
    primitive: 'Paired Capsule Boots + Ankle Collars',
    channels: ['leftFootRotate', 'rightFootRotate', 'hopLift'],
    description: 'Independent pivot feet with rotational ankle joints for bounce and walk cycles.',
  },
  {
    id: 'tablet',
    lable: 'Interactive Code Tablet',
    parent: 'armRight',
    pivot: { x: 196, y: 152 },
    primitive: 'Rounded Slate Bezel + Syntax Display',
    channels: ['tiltZ', 'floatY'],
    description: 'Modular prop displaying Python lists, arrays, and live node states.',
  },
];

export function getPoseExpression(pose: CactNodePose): CactNodeExpression {
  switch (pose) {
    case 'hero':
      return 'openHappy';
    case 'idle':
      return 'smilingEyes';
    case 'teaching':
      return 'attentive';
    case 'thinking':
      return 'thinking';
    case 'success':
      return 'smilingEyes';
    case 'neutral':
    default:
      return 'gentle';
  }
}

export function mapMoodToPose(mood: CactNodeMood): CactNodePose {
  switch (mood) {
    case 'happy':
      return 'success';
    case 'hint':
      return 'teaching';
    case 'warning':
      return 'thinking';
    case 'idle':
    default:
      return 'idle';
  }
}

export const POSE_CATALOG: {
  pose: CactNodePose;
  title: string;
  subtitle: string;
  description: string;
}[] = [
  {
    pose: 'idle',
    title: 'IDLE / WELCOME',
    subtitle: 'Gentle breathing bounce',
    description: 'Smiling arc eyes, open friendly grin, gentle torso breathing & welcoming wave.',
  },
  {
    pose: 'teaching',
    title: 'TEACHING / EXPLAINING',
    subtitle: 'Interactive code walkthrough',
    description: 'Attentive eyes, chalkboard prop displaying list.append(node) & active wooden pointer.',
  },
  {
    pose: 'thinking',
    title: 'THINKING / DEBUGGING',
    subtitle: 'Problem-solving state',
    description: 'Furrowed brows, head-scratch gesture, akimbo hip stance, [?] icon & IndexError? cloud.',
  },
  {
    pose: 'success',
    title: 'SUCCESS / CELEBRATION',
    subtitle: 'Milestone & victory cheer',
    description: 'Joyful closed eyes, raised victory arms, celebratory hop, confetti ribbons & stars.',
  },
];


export const EXPRESSION_CATALOG: ExpressionCatalogEntry[] = [
  { id: 'openHappy', label: 'Hero Happy', tagLine: 'Bright eyes & joyful open grin' },
  { id: 'smilingEyes', label: 'Cheerful', tagLine: 'Closed smiling arcs (^ ^) & grin' },
  { id: 'attentive', label: 'Attentive', tagLine: 'Alert teaching gaze & warm smile' },
  { id: 'gentle', label: 'Gentle', tagLine: 'Calm neutral turnaround smile' },
  { id: 'excited', label: 'Excited', tagLine: 'Sparkling star eyes & ecstatic grin' },
  { id: 'wink', label: 'Wink', tagLine: 'Playful hint wink & cheeky smile' },
  { id: 'proud', label: 'Proud', tagLine: 'Confident content eyes & rosy glow' },
  { id: 'focused', label: 'Focused', tagLine: 'Determined brows for deep tracing' },
  { id: 'thinking', label: 'Thinking', tagLine: 'Furrowed brows & puzzled frown' },
  { id: 'confused', label: 'Confused', tagLine: 'Uneven brows & wavy squiggle mouth' },
  { id: 'surprised', label: 'Surprised', tagLine: 'Wide startled eyes & round O-mouth' },
  { id: 'sleepy', label: 'Sleepy', tagLine: 'Half-lidded rest with floating zZz' },
  { id: 'nervous', label: 'Nervous', tagLine: 'Wide darting eyes, shaky grin & anxious sweat drop' },
];

export const MOTION_CATALOG: { id: CactNodeMotion; label: string; description: string }[] = [
  { id: 'none', label: 'Static', description: 'Neutral reference pose' },
  { id: 'idle', label: 'Idle', description: 'Gentle breathing bounce' },
  { id: 'walk', label: 'Walk', description: 'In-place pivot-foot stride' },
  { id: 'walkAround', label: 'Walk Around', description: 'Patrol & turn locomotion' },
  { id: 'jump', label: 'Jump', description: 'Squash-stretch leap & land' },
  { id: 'nervous', label: 'Nervous', description: 'Anxious fast pacing, raised arms & trembling' },
];





