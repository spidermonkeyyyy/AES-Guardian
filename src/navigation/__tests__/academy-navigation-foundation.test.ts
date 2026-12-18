import { useAcademyAccessStore, useDemoRoleStore } from '../../core';
import { isRTL, t } from '../../localization';
import {
  canGuestEnterRoute,
  canRoleEnterRoute,
  findFirstDisallowedGuestRoute,
  getRouteAccessClass,
  isPublicAcademyRoute,
  type PublicAcademyRoute,
  ROUTE_ACCESS_INVENTORY,
} from '../academy-access';

describe('independent Academy navigation foundation', () => {
  beforeEach(() => {
    useAcademyAccessStore.getState().exitGuest();
    useDemoRoleStore.getState().clearRoleSelection();
  });

  it('does not assign a clinical role when entering guest Academy mode', () => {
    useAcademyAccessStore.getState().enterGuest();
    expect(useAcademyAccessStore.getState().isGuest).toBe(true);
    expect(useAcademyAccessStore.getState()).not.toHaveProperty('role');
  });

  it('allows only public Academy routes for guest navigation', () => {
    expect(canGuestEnterRoute('academy')).toBe(true);
    expect(canGuestEnterRoute('academyModule')).toBe(true);
    expect(canGuestEnterRoute('academyLesson')).toBe(true);
    expect(canGuestEnterRoute('academyGlossary')).toBe(true);
    expect(canGuestEnterRoute('academyProgress')).toBe(true);
    expect(canGuestEnterRoute('academySearch')).toBe(true);
    expect(canGuestEnterRoute('academyReferences')).toBe(true);
    expect(canGuestEnterRoute('academyRevision')).toBe(true);
    expect(canGuestEnterRoute('academyPractice')).toBe(true);
    expect(canGuestEnterRoute('academyFavorites')).toBe(true);
    expect(canGuestEnterRoute('aesGuardianWorkspace')).toBe(false);
    expect(canGuestEnterRoute('urgentFirstAid')).toBe(false);
    expect(canGuestEnterRoute('personalCare')).toBe(false);
    expect(canGuestEnterRoute('incidentCapture')).toBe(false);
    expect(canGuestEnterRoute('nurseIncidentList')).toBe(false);
    expect(canGuestEnterRoute('clinicianCarePlanDetail')).toBe(false);
  });

  it.each([
    'aesGuardianWorkspace',
    'declarations',
    'newDeclaration',
    'declarationDetails',
    'urgentFirstAid',
    'personalCare',
    'incidentCapture',
    'nurseIncidentList',
    'clinicianCareQueue',
    'clinicianCarePlanDetail',
    'ohCoordinationDetail',
  ])('fails closed for protected route %s', (routeName) => {
    expect(canGuestEnterRoute(routeName)).toBe(false);
  });

  it('fails closed for unknown and unclassified routes', () => {
    expect(getRouteAccessClass('unknownClinicalRoute')).toBe('UNCLASSIFIED');
    expect(canGuestEnterRoute('unknownClinicalRoute')).toBe(false);
  });

  it('preserves existing role matrices', () => {
    expect(canRoleEnterRoute('declarations', 'exposed_professional')).toBe(true);
    expect(canRoleEnterRoute('declarations', 'oh_professional')).toBe(false);
    expect(canRoleEnterRoute('nurseIncidentList', 'exposed_professional')).toBe(true);
    expect(canRoleEnterRoute('nurseIncidentList', 'oh_professional')).toBe(false);
    expect(canRoleEnterRoute('clinicianCarePlanDetail', 'oh_professional')).toBe(true);
    expect(canRoleEnterRoute('clinicianCarePlanDetail', 'tech_admin')).toBe(false);
  });

  it('detects protected nested navigation state', () => {
    expect(findFirstDisallowedGuestRoute({
      routes: [{ name: 'academy' }, { name: 'aesGuardianWorkspace', state: { routes: [{ name: 'care' }] } }],
    })).toBe('aesGuardianWorkspace');
  });

  it('requires explicit demo role selection and guest state never mutates the role', () => {
    useDemoRoleStore.getState().setRole('oh_professional');
    expect(useDemoRoleStore.getState().demoRoleSelected).toBe(true);
    useAcademyAccessStore.getState().enterGuest();
    expect(useDemoRoleStore.getState().activeRole).toBe('oh_professional');
    useDemoRoleStore.getState().clearRoleSelection();
    expect(useDemoRoleStore.getState().demoRoleSelected).toBe(false);
  });

  it('classifies every route in the root route inventory', () => {
    expect(Object.keys(ROUTE_ACCESS_INVENTORY).length).toBeGreaterThanOrEqual(30);
  });

  it('retired routes are absent while retained Academy and Pillar routes remain registered', () => {
    const retired = [
      'academyMissions',
      'helpGlossary',
      'adminReviewQueue',
      'adminReviewAction',
      'correctionResponse',
      'createCoordination',
      'declarationCoordinationStatus',
      'surveillanceDashboard',
      'preventionOverview',
      'preventionRegister',
      'preventionCreate',
      'preventionActionDetail',
    ];
    for (const routeName of retired) {
      expect(Object.prototype.hasOwnProperty.call(ROUTE_ACCESS_INVENTORY, routeName)).toBe(false);
      expect(getRouteAccessClass(routeName)).toBe('UNCLASSIFIED');
      expect(canGuestEnterRoute(routeName)).toBe(false);
    }

    for (const routeName of [
      'academy',
      'academyGlossary',
      'academySearch',
      'academyLesson',
      'aesGuardianWorkspace',
      'declarations',
      'clinicianCarePlanDetail',
    ]) {
      expect(Object.prototype.hasOwnProperty.call(ROUTE_ACCESS_INVENTORY, routeName)).toBe(true);
    }
  });

  it('identifies public Academy routes independently of clinical routes', () => {
    expect(isPublicAcademyRoute('academy')).toBe(true);
    expect(isPublicAcademyRoute('academyModule')).toBe(true);
    expect(isPublicAcademyRoute('academyLesson')).toBe(true);
    expect(isPublicAcademyRoute('academyGlossary')).toBe(true);
    expect(isPublicAcademyRoute('academyProgress')).toBe(true);
    expect(isPublicAcademyRoute('academySearch')).toBe(true);
    expect(isPublicAcademyRoute('academyReferences')).toBe(true);
    const revisionRoute: PublicAcademyRoute = 'academyRevision';
    expect(isPublicAcademyRoute(revisionRoute)).toBe(true);
    expect(isPublicAcademyRoute('academyPractice')).toBe(true);
    expect(isPublicAcademyRoute('academyFavorites')).toBe(true);
    expect(isPublicAcademyRoute('declarationDetails')).toBe(false);
  });

  it('resolves Academy labels in French and Arabic with RTL enabled', () => {
    expect(t('academy.title', 'fr')).toBe('Académie SANAD');
    expect(t('academy.independentNotice', 'fr')).toContain('librement');
    expect(t('academy.title', 'ar')).toBe('أكاديمية SANAD');
    expect(t('academy.module.prevent', 'ar')).toContain('الوقاية');
    expect(isRTL('ar')).toBe(true);
    expect(t('academy.progress.title', 'fr')).toBe('Ma progression d’apprentissage');
    expect(t('academy.progress.title', 'ar')).toBe('تقدمي التعليمي');
    expect(t('academy.search.title', 'ar')).toBe('البحث في الأكاديمية');
  });
});
