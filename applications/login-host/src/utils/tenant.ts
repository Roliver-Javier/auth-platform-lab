const tenants = new Map([
  ['atlas.authlab.test', 'atlas'],
  ['nova.authlab.test', 'nova'],
]);

export function resolveTenant(
  hostname: string
): string | null {
  const normalizedHost = hostname.trim().toLowerCase();

  return tenants.get(normalizedHost) ?? null;
}