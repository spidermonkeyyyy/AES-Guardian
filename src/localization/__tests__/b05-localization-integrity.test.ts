import {
  CLINICAL_TRANSLATION_REVIEW_FLAGS,
  DEFAULT_LOCALE,
  RELEASE_LOCALES,
  resolveTranslation,
  setLocale,
  t,
  tClinical,
  translations,
  formatNotificationText,
  type TranslationKey,
} from '..';
import { CANONICAL_TERMINOLOGY } from '../terminology';

describe('B05 localization integrity', () => {
  afterEach(() => setLocale(DEFAULT_LOCALE));

  it('keeps French and Arabic as release locales and leaves English deferred', () => {
    expect(RELEASE_LOCALES).toEqual(['fr', 'ar']);
  });

  it('keeps FR and AR key sets identical', () => {
    const frKeys = Object.keys(translations.fr);
    const arKeys = Object.keys(translations.ar);
    expect(arKeys.sort()).toEqual(frKeys.sort());
  });

  it('does not silently French-fallback missing clinical or safety Arabic text', () => {
    const missingClinical = 'nurse.urgent.missingTranslation' as TranslationKey;
    expect(tClinical(missingClinical, 'ar')).toBe('المحتوى غير متاح باللغة المحددة.');
    expect(tClinical(missingClinical, 'fr')).toBe('Contenu indisponible dans la langue sélectionnée.');
  });

  it('uses an explicit French fallback only for navigation labels', () => {
    expect(resolveTranslation('navigation.back', 'ar').fallback).toBe('none');
    const missingNavigation = 'nav.missingNavigationLabel' as TranslationKey;
    expect(resolveTranslation(missingNavigation, 'ar').fallback).toBe('unavailable');
  });

  it('never returns raw translation keys or notification keys', () => {
    const missing = 'missing.translation.key' as TranslationKey;
    expect(t(missing, 'ar')).not.toBe(missing);
    expect(formatNotificationText('notification.missing.key', undefined, 'ar')).not.toBe('notification.missing.key');
  });

  it('keeps clinical Arabic corrections flagged but not approved', () => {
    expect(t('nurse.urgent.doNotSqueeze', 'ar')).toContain('لا تعصر الجرح');
    expect(t('nurse.urgent.doNotSqueeze', 'en')).toContain('do not squeeze');
    expect(t('academy.search.prompt', 'fr').toLowerCase()).not.toContain('mission');
    expect(t('academy.search.prompt', 'en').toLowerCase()).not.toContain('mission');
    expect(t('academy.search.prompt', 'ar')).not.toContain('المهام');
    expect(t('incident.exposure.percutaneous', 'ar')).toBe('عن طريق الجلد');
    expect(t('glossary.term8.term', 'ar')).toBe('الفحص المصلي (Sérologie)');
    for (const [key, flag] of Object.entries(CLINICAL_TRANSLATION_REVIEW_FLAGS)) {
      expect(key).toBeTruthy();
      expect(flag.status).toBe('draft_pending_bilingual_clinical_review');
    }
  });

  it('records CR-Q07 as unresolved instead of choosing one canonical term', () => {
    const crq07 = CANONICAL_TERMINOLOGY.find((entry) => entry.id === 'CR-Q07');
    expect(crq07?.canonicalForm).toBeNull();
    expect(crq07?.disputedForms).toEqual(['التصريح', 'البلاغ']);
  });

  it('has matching interpolation placeholders across French and Arabic', () => {
    const placeholderPattern = /\{([a-zA-Z0-9_]+)\}/g;
    for (const key of Object.keys(translations.fr) as TranslationKey[]) {
      const frText = translations.fr[key] ?? '';
      const arText = translations.ar[key] ?? '';
      const frPlaceholders = [...frText.matchAll(placeholderPattern)].map((match) => match[1]).sort();
      const arPlaceholders = [...arText.matchAll(placeholderPattern)].map((match) => match[1]).sort();
      expect(arPlaceholders).toEqual(frPlaceholders);
    }
  });
});
