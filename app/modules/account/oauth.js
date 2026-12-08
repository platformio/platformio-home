/**
 * Copyright (c) 2014-present PlatformIO <contact@platformio.org>
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// OAuth 2.0 authorization code flow of a native app (RFC 8252):
// `state` against login CSRF and PKCE (RFC 7636, S256) against a leaked code.

// How long a started login waits for the browser to come back
export const PENDING_LOGIN_TTL = 10 * 60 * 1000;

// The first PIO Core whose `login_with_code` takes `code_verifier`
const CODE_VERIFIER_MIN_CORE_VERSION = [6, 2, 1];

function base64url(bytes) {
  let binary = '';
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

// 32 random bytes: a 43-character value, valid as `state` and as a PKCE verifier
export function randomToken() {
  return base64url(crypto.getRandomValues(new Uint8Array(32)));
}

// The S256 challenge of `verifier`, or null where Web Crypto's digest isn't
// available (a page outside a secure context)
export async function createS256Challenge(verifier) {
  if (!crypto.subtle) {
    return null;
  }
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(verifier)
  );
  return base64url(new Uint8Array(digest));
}

// Whether PIO Core passes `code_verifier` on. An older Core would reject the
// extra argument, and a challenge without its verifier fails the login.
// A pre-release ("6.2.1b2") counts as older than its release.
export function coreSupportsCodeVerifier(coreVersion) {
  const match = /^(\d+)\.(\d+)\.(\d+)(.*)$/.exec(coreVersion || '');
  if (!match) {
    return false;
  }
  const version = match.slice(1, 4).map((n) => parseInt(n, 10));
  for (let i = 0; i < version.length; i++) {
    if (version[i] !== CODE_VERIFIER_MIN_CORE_VERSION[i]) {
      return version[i] > CODE_VERIFIER_MIN_CORE_VERSION[i];
    }
  }
  return !match[4];
}

// Pending logins are keyed by `state`; drops the expired ones
export function prunePendingLogins(pendingLogins, now) {
  const result = {};
  Object.entries(pendingLogins || {}).forEach(([state, login]) => {
    if (login && now - login.createdAt < PENDING_LOGIN_TTL) {
      result[state] = login;
    }
  });
  return result;
}
