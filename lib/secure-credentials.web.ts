import type { User } from './store';

/**
 * Web (PWA) version of `secure-credentials.ts`.
 *
 * Browsers have no keychain, and `expo-secure-store` has no web implementation
 * (every call throws), so without this the password would never persist and
 * every reload of the PWA would bounce to the login screen. We fall back to
 * `localStorage`, scoped to this origin.
 *
 * NOTE: this is plaintext at rest in the browser profile — weaker than the
 * native keychain. Accepted trade-off for the web build; native is unchanged.
 */

type CredentialUser = Pick<User, 'username' | 'link' | 'platform'>;

function keyFor(user: CredentialUser, prefix: string): string {
  const raw = `${user.platform}:${user.username}:${user.link}`;
  return prefix + raw.replace(/[^A-Za-z0-9._-]/g, '_');
}

async function saveSecret(user: CredentialUser, prefix: string, value: string): Promise<void> {
  try {
    if (value) {
      localStorage.setItem(keyFor(user, prefix), value);
    } else {
      localStorage.removeItem(keyFor(user, prefix));
    }
  } catch (e) {
    console.warn('Failed to persist credential to localStorage', e);
  }
}

async function loadSecret(user: CredentialUser, prefix: string): Promise<string | null> {
  try {
    return localStorage.getItem(keyFor(user, prefix));
  } catch (e) {
    console.warn('Failed to read credential from localStorage', e);
    return null;
  }
}

export function savePassword(user: CredentialUser, password: string): Promise<void> {
  return saveSecret(user, 'gxpw_', password);
}

export function loadPassword(user: CredentialUser): Promise<string | null> {
  return loadSecret(user, 'gxpw_');
}

export function saveClMFA(user: CredentialUser, clMFA: string): Promise<void> {
  return saveSecret(user, 'gxmfa_', clMFA);
}

export function loadClMFA(user: CredentialUser): Promise<string | null> {
  return loadSecret(user, 'gxmfa_');
}

export async function deletePassword(user: CredentialUser): Promise<void> {
  try {
    localStorage.removeItem(keyFor(user, 'gxpw_'));
    localStorage.removeItem(keyFor(user, 'gxmfa_'));
  } catch (e) {
    console.warn('Failed to delete credential from localStorage', e);
  }
}
