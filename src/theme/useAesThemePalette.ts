import { useMemo } from 'react';
import { useTheme } from './ThemeContext';

type ThemeColors = ReturnType<typeof useTheme>['colors'];

export interface AesThemePalette {
  canvas: string;
  surface: string;
  surfaceSubdued: string;
  surfaceElevated: string;
  borderSubdued: string;
  borderMedium: string;
  borderStrong: string;
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  textPlaceholder: string;
  textInverse: string;
  accentGreen: string;
  accentGreenHover: string;
  accentGreenMuted: string;
  primaryAction: string;
  primaryActionPressed: string;
  primaryActionDisabled: string;
  secondaryAction: string;
  secondaryActionPressed: string;
  secondaryActionDisabled: string;
  banners: Record<'info' | 'warning' | 'error' | 'success', { bg: string; text: string; border: string }>;
  status: {
    aesDeclaration: Record<string, { bg: string; text: string; border: string }>;
    ohCoordination: Record<string, { bg: string; text: string; border: string }>;
    capa: Record<string, { bg: string; text: string; border: string }>;
  };
}

export function getAesThemePalette(colors: ThemeColors): AesThemePalette {
  const info = { bg: colors.infoBackground, text: colors.info, border: colors.info };
  const warning = { bg: colors.warningBackground, text: colors.warning, border: colors.warning };
  const error = { bg: colors.dangerBackground, text: colors.danger, border: colors.danger };
  const success = {
    bg: colors.success,
    text: colors.successForeground,
    border: colors.success,
  };

  return {
    canvas: colors.background,
    surface: colors.card,
    surfaceSubdued: colors.muted,
    surfaceElevated: colors.popover,
    borderSubdued: colors.border,
    borderMedium: colors.input,
    borderStrong: colors.ring,
    textPrimary: colors.foreground,
    textSecondary: colors.mutedForeground,
    textTertiary: colors.mutedForeground,
    textPlaceholder: colors.mutedForeground,
    textInverse: colors.primaryForeground,
    accentGreen: colors.success,
    accentGreenHover: colors.success,
    accentGreenMuted: colors.muted,
    primaryAction: colors.primary,
    primaryActionPressed: colors.primary,
    primaryActionDisabled: colors.muted,
    secondaryAction: colors.secondary,
    secondaryActionPressed: colors.accent,
    secondaryActionDisabled: colors.muted,
    banners: { info, warning, error, success },
    status: {
      aesDeclaration: {
        draft: { bg: colors.muted, text: colors.mutedForeground, border: colors.border },
        submitted: info,
        under_review: warning,
        correction_requested: error,
        resubmitted: info,
        closed: success,
      },
      ohCoordination: {
        pending_acknowledgement: warning,
        acknowledged: info,
        completed: success,
        cancelled: error,
      },
      capa: {
        proposed: warning,
        in_progress: info,
        completed: success,
        cancelled: error,
      },
    },
  };
}

export function useAesThemePalette(): AesThemePalette {
  const { colors } = useTheme();
  return useMemo(() => getAesThemePalette(colors), [colors]);
}
