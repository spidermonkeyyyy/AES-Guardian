export type AcademyLocalVisualAssetKind =
  | 'educational-diagram'
  | 'retrieval-practice-loop'
  | 'aes-concept-trio'
  | 'fluid-blood-context'
  | 'aes-reporting-registers'
  | 'prevention-system-layers'
  | 'm2-route-boundary'
  | 'm3-consultation-handover'
  | 'm4-followup-continuity'
  | 'm4-followup-dimensions'
  | 'm4-03-result-interpretation'
  | 'm4-04-professional-dialogue'
  | 'ppe-components'
  | 'sharps-container'
  | 'exposure-routes'
  | 'hand-hygiene'
  | 'image-hotspot';

export type AcademyStaticImageAssetKind = Exclude<AcademyLocalVisualAssetKind, 'image-hotspot'>;

export type ImageHotspotArtworkVariant =
  | 'neutral-diagram'
  | 'hand-rub-palm'
  | 'ppe-cuff'
  | 'exposure-wash';

export interface AcademyLocalVisualAsset {
  kind: AcademyLocalVisualAssetKind;
  reference: string;
  hotspotVariant?: ImageHotspotArtworkVariant;
}

const LOCAL_VISUAL_ASSETS: Record<string, AcademyLocalVisualAsset> = {
  'bundled://educational/active-retrieval-cycle': {
    kind: 'educational-diagram',
    reference: 'bundled://educational/active-retrieval-cycle',
  },
  'bundled://educational-diagram': {
    kind: 'educational-diagram',
    reference: 'bundled://educational-diagram',
  },
  'bundled://educational/retrieval-practice-loop': {
    kind: 'retrieval-practice-loop',
    reference: 'bundled://educational/retrieval-practice-loop',
  },
  'bundled://educational/aes-contact-chain': {
    kind: 'aes-concept-trio',
    reference: 'bundled://educational/aes-contact-chain',
  },
  'bundled://educational/fluid-blood-context': {
    kind: 'fluid-blood-context',
    reference: 'bundled://educational/fluid-blood-context',
  },
  'bundled://educational/aes-reporting-registers': {
    kind: 'aes-reporting-registers',
    reference: 'bundled://educational/aes-reporting-registers',
  },
  'bundled://educational/prevention-system-layers': {
    kind: 'prevention-system-layers',
    reference: 'bundled://educational/prevention-system-layers',
  },
  'bundled://educational/m2-route-boundary': {
    kind: 'm2-route-boundary',
    reference: 'bundled://educational/m2-route-boundary',
  },
  'bundled://educational/m3-consultation-handover': {
    kind: 'm3-consultation-handover',
    reference: 'bundled://educational/m3-consultation-handover',
  },
  'bundled://educational/m4-followup-continuity': {
    kind: 'm4-followup-continuity',
    reference: 'bundled://educational/m4-followup-continuity',
  },
  'bundled://educational/m4-03-result-interpretation': {
    kind: 'm4-03-result-interpretation',
    reference: 'bundled://educational/m4-03-result-interpretation',
  },
  'bundled://educational/m4-04-professional-dialogue': {
    kind: 'm4-04-professional-dialogue',
    reference: 'bundled://educational/m4-04-professional-dialogue',
  },
  'bundled://educational/m4-followup-dimensions': {
    kind: 'm4-followup-dimensions',
    reference: 'bundled://educational/m4-followup-dimensions',
  },
  'bundled://ppe-components': {
    kind: 'ppe-components',
    reference: 'bundled://ppe-components',
  },
  'bundled://sharps-container': {
    kind: 'sharps-container',
    reference: 'bundled://sharps-container',
  },
  'bundled://exposure-routes': {
    kind: 'exposure-routes',
    reference: 'bundled://exposure-routes',
  },
  'bundled://hand-hygiene': {
    kind: 'hand-hygiene',
    reference: 'bundled://hand-hygiene',
  },
  'bundled://image-hotspot': {
    kind: 'image-hotspot',
    reference: 'bundled://image-hotspot',
    hotspotVariant: 'neutral-diagram',
  },
  'bundled://academy/education/activities/image-hotspot/hand-rub-palm@v1': {
    kind: 'image-hotspot',
    reference: 'bundled://academy/education/activities/image-hotspot/hand-rub-palm@v1',
    hotspotVariant: 'hand-rub-palm',
  },
  'bundled://academy/education/activities/image-hotspot/ppe-cuff@v1': {
    kind: 'image-hotspot',
    reference: 'bundled://academy/education/activities/image-hotspot/ppe-cuff@v1',
    hotspotVariant: 'ppe-cuff',
  },
  'bundled://academy/education/activities/image-hotspot/exposure-wash@v1': {
    kind: 'image-hotspot',
    reference: 'bundled://academy/education/activities/image-hotspot/exposure-wash@v1',
    hotspotVariant: 'exposure-wash',
  },
};

export function resolveLocalAcademyVisualAsset(
  assetReference: string,
): AcademyLocalVisualAsset | null {
  return Object.prototype.hasOwnProperty.call(LOCAL_VISUAL_ASSETS, assetReference)
    ? LOCAL_VISUAL_ASSETS[assetReference]
    : null;
}

/**
 * Resolves only static educational SVG assets eligible for `section.type === 'image'`.
 * Rejects unbundled/remote references, path traversal, and interactive hotspot backgrounds.
 */
export function resolveLocalAcademyStaticImageAsset(
  assetReference: string,
): (AcademyLocalVisualAsset & { kind: AcademyStaticImageAssetKind }) | null {
  const trimmed = assetReference.trim();
  if (!trimmed.startsWith('bundled://')) return null;
  const asset = resolveLocalAcademyVisualAsset(trimmed);
  if (!asset || asset.kind === 'image-hotspot') return null;
  return asset as AcademyLocalVisualAsset & { kind: AcademyStaticImageAssetKind };
}
