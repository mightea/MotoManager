#!/bin/sh
set -e

cat > /usr/share/caddy/config.js <<JS
window.ENV = {
  BACKEND_URL: "${BACKEND_URL:-http://localhost:3001}",
  ENABLE_REGISTRATION: "${ENABLE_REGISTRATION:-true}",
  APP_VERSION: "${APP_VERSION:-0.0.0}",
  UMAMI_WEBSITE_ID: "${UMAMI_WEBSITE_ID:-}",
  UMAMI_SCRIPT_URL: "${UMAMI_SCRIPT_URL:-}"
};
JS

# Content-Security-Policy, served as a header by the Caddyfile ({$CSP}).
# A header (unlike the meta CSP in root.tsx) can carry frame-ancestors, and the
# inline hydration scripts are pinned by hash (computed at image build), so
# script-src needs neither 'unsafe-inline' nor a blanket https:. connect-src is
# pinned to the exact origins the app talks to, which closes the channel an XSS
# payload would use to send the localStorage token anywhere. See SECURITY.md.
origin_of() {
  printf '%s' "$1" | sed -E 's#^([a-zA-Z][a-zA-Z0-9+.-]*://[^/?#]+).*#\1#'
}
BACKEND_ORIGIN=$(origin_of "${BACKEND_URL:-http://localhost:3001}")
UMAMI_ORIGIN=""
if [ -n "${UMAMI_SCRIPT_URL:-}" ]; then
  UMAMI_ORIGIN=$(origin_of "$UMAMI_SCRIPT_URL")
fi
SCRIPT_HASHES=$(cat /etc/caddy/csp-script-hashes)

CSP="default-src 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; frame-ancestors 'none'"
CSP="$CSP; script-src 'self' $SCRIPT_HASHES $UMAMI_ORIGIN"
CSP="$CSP; connect-src 'self' $BACKEND_ORIGIN https://nominatim.openstreetmap.org https://admin.bmwbike.com $UMAMI_ORIGIN"
CSP="$CSP; img-src 'self' data: blob: https:"
CSP="$CSP; font-src 'self' https://fonts.gstatic.com"
CSP="$CSP; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com"
CSP="$CSP; frame-src 'self' https://www.openstreetmap.org"
CSP="$CSP; worker-src 'self' blob:"
export CSP

exec caddy run --config /etc/caddy/Caddyfile
