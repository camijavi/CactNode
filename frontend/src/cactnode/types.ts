export type CactNodePose = 'hero' | 'idle' | 'teaching' | 'thinking' | 'success' | 'neutral';

export type CactNodeExpression =
    | 'openHappy'
    | 'smilingEyes'
    | 'attentive'
    | 'thinking'
    | 'gentle'
    | 'excited'
    | 'wink'
    | ' surprised'
    | ' focused'
    | ' confused'
    | 'proud'
    | 'spleepy'
    | 'nervous'


export type CactNodeTurnaroundView = 'front' | 'threeQuarter' | 'side';


export type CactNodeMotion = 'none' | 'idle' | 'walk' | 'walkAround' | 'jump' | 'nervous';

export type CactNodeMood = 'idle' | 'happy' | 'hint' | 'warning';

export type RigPartId = 
    | 'flower'
    | 'segment0'
    | 'glasses'
    | 'bowtie'
    | 'segment1'
    | 'armLeft'
    | 'armRight'
    | 'segment2'
    | 'pot'
    | 'feet'
    | 'tablet';

export interface RigPartSpec {
    id: RigPartId;
    lable: string;
    arrayIndex?: '[0]' | '[1]' | '[2]';
    parent: string;
    pivot: {x: number; y: number};
    primitive: string;
    channels: string [];
    description: string;
}


export interface PaletteToken {
    name: string;
    hex: string;
    role: string;
}


export interface ExpressionCatalogEntry {
    id: CactNodeExpression;
    label: string;
    tagLine: string;
}

export interface CactNodeCharacterProps {
    pose?: CactNodePose;
    expression?: CactNodeExpression;
    view?: CactNodeTurnaroundView;
    motion?: CactNodeMotion;
    mood?: CactNodeMood;
    size?: number;
    animated?: boolean;
    showIndices?: boolean;
    showProps?: boolean;
    compact?: boolean;
    codeSnippet?: string;
    thoughtText?: string;
    successText?: string;
    tabletCode?: string;
    className?: string;
    ariaLabel?: string;
}