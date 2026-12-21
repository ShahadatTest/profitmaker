import { describe, expect, it } from 'vitest';
import type { RuntimeInfo } from '@profitmaker/types/contract';
import { isSignedIn, showsCookieNotice } from './App';

function fakeRuntime(sso: boolean): RuntimeInfo {
  return {
    version: '3.60.0',
    features: { sso },
  } as RuntimeInfo;
}

describe('local mode vs hosted mode', () => {
  it('treats a local server (features.sso === false) as signed in without a session', () => {
    expect(isSignedIn(false, fakeRuntime(false))).toBe(true);
    expect(isSignedIn(true, fakeRuntime(false))).toBe(true);
  });

  it('requires a session on a hosted server (features.sso === true) or before runtime loads', () => {
    expect(isSignedIn(false, fakeRuntime(true))).toBe(false);
    expect(isSignedIn(true, fakeRuntime(true))).toBe(true);
    expect(isSignedIn(false, null)).toBe(false);
    expect(isSignedIn(true, null)).toBe(true);
  });

  it('hides the cookie notice only on a local server', () => {
    expect(showsCookieNotice(fakeRuntime(false))).toBe(false);
    expect(showsCookieNotice(fakeRuntime(true))).toBe(true);
    expect(showsCookieNotice(null)).toBe(true);
  });
});
