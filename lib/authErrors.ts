/** Plain-language messages for Firebase sign-in errors, instead of "Firebase: Error (auth/...)". */
const MESSAGES: Record<string, string> = {
  'auth/invalid-credential': 'The email or password is not correct. If you have not created an account yet, sign up first.',
  'auth/wrong-password': 'The email or password is not correct.',
  'auth/user-not-found': 'The email or password is not correct.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/too-many-requests': 'Too many attempts. Wait a few minutes, or reset your password.',
  'auth/user-disabled': 'This account has been turned off. Contact support@receipters.com.',
  'auth/email-already-in-use': 'An account already uses this email. Sign in instead, or reset your password.',
  'auth/weak-password': 'Choose a password of at least 8 characters.',
  'auth/network-request-failed': 'Check your internet connection and try again.',
  'auth/popup-closed-by-user': 'The Google window was closed before signing in finished.',
  'auth/popup-blocked': 'Your browser blocked the Google window. Allow pop-ups for this site and try again.',
};

export function authErrorMessage(err: unknown, fallback: string): string {
  const code = (err as { code?: string })?.code;
  if (code && MESSAGES[code]) return MESSAGES[code];
  const match = err instanceof Error ? err.message.match(/\((auth\/[a-z-]+)\)/) : null;
  if (match && MESSAGES[match[1]]) return MESSAGES[match[1]];
  return err instanceof Error && !err.message.startsWith('Firebase:') ? err.message : fallback;
}
