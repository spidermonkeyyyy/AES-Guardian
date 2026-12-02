import type { RootStackParamList } from './routes';
import type { AesGuardianRole } from '../core/auth/boundaries';

export type PublicAcademyRoute =
  | 'academy'
  | 'academyModule'
  | 'academyLesson'
  | 'academyGlossary'
  | 'academyProgress'
  | 'academyMissions'
  | 'academySearch'
  | 'helpGlossary';
export type PublicAccessRoute =
  | 'aesSplash'
  | 'aesAccess'
  | 'aesLanguageSelect'
  | 'aesDisclaimer'
  | 'aesDemoPicker';

export type RouteAccessClass =
  | 'PUBLIC_ACADEMY'
  | 'PUBLIC_ACCESS'
  | 'CLINICAL_NURSE'
  | 'CLINICAL_PHYSICIAN'
  | 'CLINICAL_ADMIN_REVIEWER'
  | 'CLINICAL_QUALITY'
  | 'CLINICAL_SHARED'
  | 'INTERNAL_OR_SYSTEM';

export const ROUTE_ACCESS_INVENTORY: Record<keyof RootStackParamList, RouteAccessClass> = {
  aesSplash: 'PUBLIC_ACCESS',
  aesAccess: 'PUBLIC_ACCESS',
  aesLanguageSelect: 'PUBLIC_ACCESS',
  aesDisclaimer: 'PUBLIC_ACCESS',
  aesDemoPicker: 'PUBLIC_ACCESS',
  academy: 'PUBLIC_ACADEMY',
  academyModule: 'PUBLIC_ACADEMY',
  academyLesson: 'PUBLIC_ACADEMY',
  academyGlossary: 'PUBLIC_ACADEMY',
  academyProgress: 'PUBLIC_ACADEMY',
  academyMissions: 'PUBLIC_ACADEMY',
  academySearch: 'PUBLIC_ACADEMY',
  aesGuardianWorkspace: 'CLINICAL_SHARED',
  declarations: 'CLINICAL_NURSE',
  newDeclaration: 'CLINICAL_NURSE',
  declarationDetails: 'CLINICAL_NURSE',
  submissionConfirmation: 'CLINICAL_NURSE',
  adminReviewQueue: 'CLINICAL_ADMIN_REVIEWER',
  adminReviewAction: 'CLINICAL_ADMIN_REVIEWER',
  correctionResponse: 'CLINICAL_NURSE',
  ohCoordinationQueue: 'CLINICAL_PHYSICIAN',
  ohCoordinationDetail: 'CLINICAL_PHYSICIAN',
  createCoordination: 'CLINICAL_ADMIN_REVIEWER',
  recordFollowUpEvent: 'CLINICAL_PHYSICIAN',
  declarationCoordinationStatus: 'CLINICAL_NURSE',
  surveillanceDashboard: 'CLINICAL_QUALITY',
  preventionOverview: 'CLINICAL_QUALITY',
  preventionRegister: 'CLINICAL_QUALITY',
  preventionCreate: 'CLINICAL_QUALITY',
  preventionActionDetail: 'CLINICAL_QUALITY',
  helpGlossary: 'PUBLIC_ACADEMY',
  aesGuardianProfile: 'CLINICAL_SHARED',
  notificationCentre: 'CLINICAL_SHARED',
  urgentFirstAid: 'CLINICAL_NURSE',
  incidentCapture: 'CLINICAL_NURSE',
  personalCare: 'CLINICAL_NURSE',
  clinicianCareQueue: 'CLINICAL_PHYSICIAN',
  clinicianCareDetail: 'CLINICAL_PHYSICIAN',
  clinicianCarePlanDetail: 'CLINICAL_PHYSICIAN',
};

export function getRouteAccessClass(routeName: string): RouteAccessClass | 'UNCLASSIFIED' {
  return Object.prototype.hasOwnProperty.call(ROUTE_ACCESS_INVENTORY, routeName)
    ? ROUTE_ACCESS_INVENTORY[routeName as keyof RootStackParamList]
    : 'UNCLASSIFIED';
}

export function canGuestEnterRoute(routeName: string): boolean {
  const accessClass = getRouteAccessClass(routeName);
  return accessClass === 'PUBLIC_ACADEMY' || accessClass === 'PUBLIC_ACCESS';
}

export function isPublicAcademyRoute(routeName: string): routeName is PublicAcademyRoute {
  return getRouteAccessClass(routeName) === 'PUBLIC_ACADEMY';
}

export function isPublicAccessRoute(routeName: string): routeName is PublicAccessRoute {
  return getRouteAccessClass(routeName) === 'PUBLIC_ACCESS';
}

export function canRoleEnterRoute(routeName: string, role: AesGuardianRole): boolean {
  const accessClass = getRouteAccessClass(routeName);
  if (accessClass === 'PUBLIC_ACADEMY' || accessClass === 'PUBLIC_ACCESS') return true;
  if (accessClass === 'CLINICAL_NURSE') return role === 'exposed_professional';
  if (accessClass === 'CLINICAL_PHYSICIAN') return role === 'oh_professional';
  if (accessClass === 'CLINICAL_ADMIN_REVIEWER') return role === 'admin_reviewer';
  if (accessClass === 'CLINICAL_QUALITY') {
    return role === 'quality_staff' || role === 'oh_professional' || role === 'admin_reviewer';
  }
  if (accessClass === 'CLINICAL_SHARED') {
    return role === 'exposed_professional'
      || role === 'oh_professional'
      || role === 'admin_reviewer'
      || role === 'quality_staff';
  }
  return false;
}

interface NavigationRouteStateLike {
  name: string;
  state?: unknown;
}

interface NavigationStateLike {
  routes?: NavigationRouteStateLike[];
}

export function findFirstDisallowedGuestRoute(
  state: NavigationStateLike | null | undefined,
): string | null {
  if (!state?.routes) return null;
  for (const route of state.routes) {
    if (!canGuestEnterRoute(route.name)) return route.name;
    if (route.state && typeof route.state === 'object') {
      const nested = findFirstDisallowedGuestRoute(route.state as NavigationStateLike);
      if (nested) return nested;
    }
  }
  return null;
}
