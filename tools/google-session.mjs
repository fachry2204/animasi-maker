export function isGoogleLoginUrl(url) {
  try { return new URL(url).hostname === 'accounts.google.com'; }
  catch { return false; }
}

export async function googleSignInRequired(page) {
  if (isGoogleLoginUrl(page.url())) return true;
  // Only inspect locally rendered sign-in controls; never inspect cookie or credential data.
  const name = /^(Login|Sign in|Masuk)$/i;
  const checks = await Promise.all(['link', 'button'].map(role => page.getByRole(role, { name }).first().isVisible().catch(() => false)));
  return checks.some(Boolean);
}
