import { describe, it, expect } from 'vitest';
import { resolveTenant } from './tenant';

describe('Tenant resolution', () => {
  it('should resolve Atlas tenant', () => {
    expect(
      resolveTenant('atlas.authlab.test')
    ).toBe('atlas');
  });

  it('should resolve Nova tenant', () => {
    expect(
      resolveTenant('nova.authlab.test')
    ).toBe('nova');
  });

  it('should reject unknown domains', () => {
    expect(
      resolveTenant('unknown.authlab.test')
    ).toBeNull();
  });

  it('should normalize uppercase hostnames', () => {
    expect(
      resolveTenant('ATLAS.AUTHLAB.TEST')
    ).toBe('atlas');
  });

  it('should reject API hostnames', () => {
    expect(
      resolveTenant('gk-api.authlab.test')
    ).toBeNull();
  });
});