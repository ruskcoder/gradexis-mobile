/**
 * Web (PWA) version of `grades-notifications-task.ts`.
 *
 * Browsers have no background tasks (expo-task-manager / expo-background-task)
 * and no local notification scheduling, so grade notifications are native-only
 * for now. Same exports as the native module so callers need no platform checks;
 * the settings screen hides the notification rows on web.
 */
import type { GradeCheckTrigger } from '@/lib/grade-check-log';

export const GRADES_NOTIFICATIONS_TASK = 'gradiate-grades-notifications-check';
export const GRADES_CHANNEL_ID = 'grades-v2';
export const NOTIFICATION_SOUND = 'notification.wav';

export async function ensureGradesChannel(): Promise<void> {}

export async function sendTestGradeNotification(_withImage: boolean): Promise<void> {
  throw new Error('Notifications are only available in the Gradiate app.');
}

export async function checkGradesAndNotify(_trigger: GradeCheckTrigger): Promise<boolean> {
  return false;
}

export async function setGradesNotificationsEnabled(_enabled: boolean): Promise<void> {}
