const tenants = new Map([
  // ['atlas.authlab.test', 'atlas'],
  // ['nova.authlab.test', 'nova'],
  ['atlas.authlab.test', 'incorrect-tenant']
]);

export function resolveTenant(
  hostname: string
): string | null {
  const normalizedHost = hostname.trim().toLowerCase();

  return tenants.get(normalizedHost) ?? null;
}