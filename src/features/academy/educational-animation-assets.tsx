import type { ComponentType } from 'react';
import type { AcademyEducationalAnimationScene } from './types';
import type { AesThemePalette } from '../../theme/useAesThemePalette';
import { HAND_HYGIENE_ASSET_REFERENCES } from './hand-hygiene-asset-references';
import { PPE_DONNING_DOFFING_ASSET_REFERENCES } from './ppe-donning-doffing-asset-references';
import { IMMEDIATE_EXPOSURE_RESPONSE_ASSET_REFERENCES } from './ImmediateExposureResponseAssetReferences';
import {
  HandHygieneSceneAsset,
} from './HandHygieneAnimationAssets';
import { PpeDonningDoffingSceneAsset } from './PpeDonningDoffingAnimationAssets';
import { ImmediateExposureResponseSceneAsset } from './ImmediateExposureResponseAnimationAssets';

export type AcademyEducationalAnimationPlaybackState = 'idle' | 'playing' | 'paused';

export interface AcademyEducationalAnimationAssetProps {
  scene: AcademyEducationalAnimationScene;
  palette: AesThemePalette;
  playbackState: AcademyEducationalAnimationPlaybackState;
  replayToken: number;
  reducedMotion: boolean;
}

export type AcademyEducationalAnimationAsset =
  ComponentType<AcademyEducationalAnimationAssetProps>;

export const ACADEMY_EDUCATIONAL_ANIMATION_ASSETS: Readonly<
Record<string, AcademyEducationalAnimationAsset>
> = Object.freeze(Object.fromEntries(
  [
    ...Object.values(HAND_HYGIENE_ASSET_REFERENCES)
      .map((assetReference) => [assetReference, HandHygieneSceneAsset] as const),
    ...Object.values(PPE_DONNING_DOFFING_ASSET_REFERENCES)
      .map((assetReference) => [assetReference, PpeDonningDoffingSceneAsset] as const),
    ...Object.values(IMMEDIATE_EXPOSURE_RESPONSE_ASSET_REFERENCES)
      .map((assetReference) => [assetReference, ImmediateExposureResponseSceneAsset] as const),
  ],
));

export function resolveAcademyEducationalAnimationAsset(
  assetReference: string,
): AcademyEducationalAnimationAsset | undefined {
  return ACADEMY_EDUCATIONAL_ANIMATION_ASSETS[assetReference];
}
