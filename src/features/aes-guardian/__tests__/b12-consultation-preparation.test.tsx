import { t, setLocale, getLayoutRowDirection } from '../../../localization';

describe('B12 Pillar B consultation preparation', () => {
  it('provides the required purpose and unknown/uncertain states in French and Arabic', () => {
    setLocale('fr');
    expect(t('pillarB.title', 'fr')).toContain('Préparer');
    expect(t('pillarB.unknown', 'fr')).toBe('Inconnu');
    expect(t('pillarB.uncertain', 'fr')).toBe('Incertain');

    setLocale('ar');
    expect(t('pillarB.title', 'ar')).toContain('التحضير');
    expect(t('pillarB.unknown', 'ar')).toBe('غير معروف');
    expect(t('pillarB.uncertain', 'ar')).toBe('غير مؤكد');
    expect(getLayoutRowDirection('rtl')).toBe('row-reverse');
  });

  it('keeps clinician information attributed and distinguishes user information', () => {
    expect(t('pillarB.userProvided', 'fr')).toBe('Votre information');
    expect(t('pillarB.clinicianProvided', 'fr')).toBe('Information du clinicien');
    expect(t('pillarB.clinicianDisclaimer', 'ar')).toContain('الطبيب');
  });

  it('exposes explicit acceptance, refusal, reset and exit copy', () => {
    for (const locale of ['fr', 'ar'] as const) {
      expect(t('pillarB.accept', locale).length).toBeGreaterThan(0);
      expect(t('pillarB.decline', locale).length).toBeGreaterThan(0);
      expect(t('pillarB.reset', locale).length).toBeGreaterThan(0);
      expect(t('pillarB.leave', locale).length).toBeGreaterThan(0);
      expect(t('pillarB.unavailable', locale).length).toBeGreaterThan(0);
    }
  });
});
