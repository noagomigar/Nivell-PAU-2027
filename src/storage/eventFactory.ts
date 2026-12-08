/**
 * eventFactory.ts
 *
 * Funcions d'ajuda per construir ProgressEvent correctament
 * (UUID, device_id, timestamp, schema_version).
 */

import { localRepo } from './LocalProgressRepository';
import {
  ProgressEvent,
  EventType,
  EventPayload,
  CardReviewedPayload,
  ErrorLoggedPayload,
  ErrorResolvedPayload,
  SessionCompletedPayload,
  SettingsChangedPayload,
  EventId,
} from '../types/persistence';
import { formatLocalDate } from '../domain/srs/Scheduler';

/** Genera un UUID v4. */
function uuid(): EventId {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

async function buildEvent(
  event_type: EventType,
  payload: EventPayload
): Promise<ProgressEvent> {
  const device_id = await localRepo.getDeviceId();
  const now = new Date();
  return {
    event_id: uuid(),
    device_id,
    timestamp: now.toISOString(),
    schema_version: 1,
    event_type,
    payload,
  };
}

/** Crea i persista un event card_reviewed. */
export async function recordCardReview(
  payload: CardReviewedPayload
): Promise<void> {
  // Captura el mateix instant per a timestamp i review_date, garantint coherència.
  const now = new Date();
  const device_id = await localRepo.getDeviceId();
  const event: ProgressEvent = {
    event_id: uuid(),
    device_id,
    timestamp: now.toISOString(),
    schema_version: 1,
    event_type: 'card_reviewed',
    payload: {
      ...payload,
      review_date: payload.review_date ?? formatLocalDate(now),
    },
  };
  await localRepo.appendEvent(event);
}

/** Crea i persista un event error_logged. Retorna l'event_id per poder-lo resoldre. */
export async function recordErrorLogged(
  payload: ErrorLoggedPayload
): Promise<EventId> {
  const event = await buildEvent('error_logged', payload);
  await localRepo.appendEvent(event);
  return event.event_id;
}

/** Crea i persista un event error_resolved. */
export async function recordErrorResolved(
  errorEventId: EventId
): Promise<void> {
  const payload: ErrorResolvedPayload = { error_event_id: errorEventId };
  const event = await buildEvent('error_resolved', payload);
  await localRepo.appendEvent(event);
}

/** Crea i persista un event session_completed. */
export async function recordSessionCompleted(
  payload: SessionCompletedPayload
): Promise<void> {
  const event = await buildEvent('session_completed', payload);
  await localRepo.appendEvent(event);
}

/** Crea i persista un event settings_changed. */
export async function recordSettingsChanged(
  payload: SettingsChangedPayload
): Promise<void> {
  const event = await buildEvent('settings_changed', payload);
  await localRepo.appendEvent(event);
}
