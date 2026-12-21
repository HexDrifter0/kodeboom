import { describe, expect, it } from 'vitest';
import h from '../public/_headers?raw';
describe('_headers', () => {
  it('strict CSP with no unsafe', () => {
    const csp = h.match(/Content-Security-Policy: (.+)/)![1];
    expect(csp).toContain("default-src 'none'");
    expect(csp).toContain("script-src 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).not.toContain('unsafe');
  });
  it('core security headers', () => {
    for (const k of ['Strict-Transport-Security', 'X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy', 'X-Frame-Options']) expect(h).toContain(k);
  });
});
