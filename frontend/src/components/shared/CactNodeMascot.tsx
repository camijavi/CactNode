import { CactNodeCharacter, type CactNodeCharacterProps } from "../../cactnode";

export type CactNodeMascotProps = CactNodeCharacterProps;

export function CactNodeMascot({
  size = 140,
  compact,
  ...rest
}: CactNodeMascotProps) {
  const autoCompact = compact ?? size <= 56;

  return <CactNodeCharacter size={size} compact={autoCompact} {...rest} />;
}
