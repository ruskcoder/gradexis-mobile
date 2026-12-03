/**
 * Web (PWA) version of `push-subscribe.ts`.
 *
 * Expo push tokens don't exist in browsers. iOS 16.4+ can receive Web Push in a
 * home-screen PWA, but that needs a service worker, VAPID keys and server-side
 * support — not wired up yet, so this is a no-op.
 */

export const PUSH_TRIGGER_TASK = 'gradiate-push-trigger';

export async function subscribeForPush(_opts: { interactive?: boolean } = {}): Promise<void> {}

export async function refreshPushSubscriptionIfStale(): Promise<void> {}
