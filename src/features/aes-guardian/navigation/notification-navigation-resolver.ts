import type { AesGuardianDatabase } from '../../../core/database/AesGuardianDatabase';
import type { InAppNotification, NotificationEventType } from '../../../core/database/types';
import type { AuthContext, ProductRole } from '../../../core/auth/boundaries';
import { getProductRole } from '../../../core/auth/boundaries';
import type { RootStackParamList } from '../../../navigation/routes';

export type NotificationDestinationRoute =
  | 'clinicianCareDetail'
  | 'personalCare'
  | 'adminReviewAction'
  | 'declarationDetails'
  | 'correctionResponse'
  | 'ohCoordinationDetail'
  | 'declarationCoordinationStatus'
  | 'preventionActionDetail';

export type NotificationNavigationSuccess =
  | {
      status: 'success';
      route: 'clinicianCareDetail';
      params: RootStackParamList['clinicianCareDetail'];
    }
  | {
      status: 'success';
      route: 'personalCare';
      params: RootStackParamList['personalCare'];
    }
  | {
      status: 'success';
      route: 'adminReviewAction';
      params: RootStackParamList['adminReviewAction'];
    }
  | {
      status: 'success';
      route: 'declarationDetails';
      params: RootStackParamList['declarationDetails'];
    }
  | {
      status: 'success';
      route: 'correctionResponse';
      params: RootStackParamList['correctionResponse'];
    }
  | {
      status: 'success';
      route: 'ohCoordinationDetail';
      params: RootStackParamList['ohCoordinationDetail'];
    }
  | {
      status: 'success';
      route: 'declarationCoordinationStatus';
      params: RootStackParamList['declarationCoordinationStatus'];
    }
  | {
      status: 'success';
      route: 'preventionActionDetail';
      params: RootStackParamList['preventionActionDetail'];
    };

export interface NotificationNavigationUnauthorized {
  status: 'unauthorized';
  reason: string;
}

export interface NotificationNavigationNotFound {
  status: 'not_found';
  reason: string;
}

export interface NotificationNavigationInvalidEvent {
  status: 'invalid_event';
  reason: string;
}

export type NotificationNavigationResult =
  | NotificationNavigationSuccess
  | NotificationNavigationUnauthorized
  | NotificationNavigationNotFound
  | NotificationNavigationInvalidEvent;

const AUTHORIZED_ROLE_FOR_EVENT: Partial<Record<NotificationEventType, ProductRole>> = {
  oh_coordination_created: 'occupational_health_clinician',
  oh_coordination_acknowledged: 'nurse',
  oh_milestone_recorded: 'nurse',
  oh_coordination_completed: 'nurse',
};

function success<R extends NotificationDestinationRoute>(
  route: R,
  params: RootStackParamList[R],
): NotificationNavigationSuccess {
  return { status: 'success', route, params } as NotificationNavigationSuccess;
}

export async function resolveNotificationNavigation(
  notification: InAppNotification,
  authContext: AuthContext,
  db: AesGuardianDatabase,
): Promise<NotificationNavigationResult> {
  if (
    !authContext?.isAuthenticated ||
    typeof authContext.userId !== 'number' ||
    authContext.userId <= 0
  ) {
    return { status: 'unauthorized', reason: 'User is not authenticated.' };
  }

  const productRole = getProductRole(authContext);
  if (!productRole) {
    return { status: 'unauthorized', reason: 'This role has no product notification access.' };
  }

  const persistedUser = await db.getDemoUser(authContext.userId);
  if (!persistedUser) {
    return { status: 'unauthorized', reason: 'The active user is unavailable.' };
  }
  const persistedRole = getProductRole({
    isAuthenticated: true,
    role: persistedUser.role,
    displayName: null,
    userId: persistedUser.id,
  });
  if (persistedRole !== productRole) {
    return { status: 'unauthorized', reason: 'Active and persisted role contexts do not match.' };
  }

  if (!notification || typeof notification.id !== 'number' || notification.id <= 0) {
    return { status: 'invalid_event', reason: 'Notification is malformed.' };
  }

  const verifiedRecord = await db.getNotificationById(notification.id, authContext.userId);
  if (!verifiedRecord) {
    return { status: 'not_found', reason: 'Notification is unavailable.' };
  }

  const requiredRole = AUTHORIZED_ROLE_FOR_EVENT[verifiedRecord.event_type];
  if (!requiredRole) {
    return { status: 'invalid_event', reason: 'This notification type is not supported in the nurse-first product.' };
  }
  if (requiredRole !== productRole) {
    return { status: 'unauthorized', reason: 'The active role cannot open this notification.' };
  }

  const entityId = verifiedRecord.entity_id;
  if (!entityId || !verifiedRecord.entity_type) {
    return { status: 'invalid_event', reason: 'Notification target information is incomplete.' };
  }

  switch (verifiedRecord.event_type) {
    case 'oh_coordination_created': {
      if (verifiedRecord.entity_type !== 'oh_coordination') {
        return { status: 'invalid_event', reason: 'Notification target type is not supported.' };
      }
      const coordination = await db.getOhCoordinationById(entityId, authContext.userId);
      if (!coordination) return { status: 'not_found', reason: 'Care target is unavailable.' };
      return success('clinicianCareDetail', { coordinationId: coordination.id });
    }
    case 'oh_coordination_acknowledged':
    case 'oh_coordination_completed': {
      if (verifiedRecord.entity_type !== 'oh_coordination') {
        return { status: 'invalid_event', reason: 'Notification target type is not supported.' };
      }
      const coordination = await db.getOhCoordinationById(entityId, authContext.userId);
      if (!coordination) return { status: 'not_found', reason: 'Care target is unavailable.' };
      return success('personalCare', undefined);
    }
    case 'oh_milestone_recorded': {
      if (verifiedRecord.entity_type !== 'oh_follow_up_events') {
        return { status: 'invalid_event', reason: 'Notification target type is not supported.' };
      }
      const event = await db.getOhFollowUpEventById(entityId, authContext.userId);
      if (!event) return { status: 'not_found', reason: 'Care target is unavailable.' };
      return success('personalCare', undefined);
    }
    default:
      return { status: 'invalid_event', reason: 'This notification type is not supported.' };
  }
}

export async function resolveFollowUpReminderNavigation(
  reminderId: number,
  authContext: AuthContext,
  db: AesGuardianDatabase,
): Promise<NotificationNavigationResult> {
  if (
    !authContext?.isAuthenticated ||
    typeof authContext.userId !== 'number' ||
    authContext.userId <= 0 ||
    getProductRole(authContext) !== 'nurse'
  ) {
    return { status: 'unauthorized', reason: 'Reminder access is restricted to the active nurse.' };
  }
  const persistedUser = await db.getDemoUser(authContext.userId);
  if (!persistedUser || getProductRole({
    isAuthenticated: true,
    role: persistedUser.role,
    displayName: null,
    userId: persistedUser.id,
  }) !== 'nurse') {
    return { status: 'unauthorized', reason: 'The active nurse context is unavailable.' };
  }
  if (!Number.isSafeInteger(reminderId) || reminderId <= 0) {
    return { status: 'not_found', reason: 'Reminder is unavailable.' };
  }
  const reminder = await db.getFollowUpReminderById(reminderId, authContext.userId);
  if (!reminder) return { status: 'not_found', reason: 'Reminder is unavailable.' };
  return success('personalCare', undefined);
}
