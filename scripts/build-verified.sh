#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Vercel deploys this project as a standard Next.js application. Keep the
# Vinext/Cloudflare build below for ChatGPT Sites, but generate .next on Vercel.
if [[ "${VERCEL:-}" == "1" ]]; then
  echo "Running Next.js build for Vercel..."
  exec "${script_dir}/../node_modules/.bin/next" build
fi

if [[ "${SITES_ENV_READY:-}" != "1" ]]; then
  # Invoke through bash so GitHub web uploads do not depend on executable bits.
  exec bash "${script_dir}/sites-env.sh" -- bash "$0" "$@"
fi

command -v timeout || {
  echo "build-verified.sh requires GNU timeout." >&2
  exit 69
}

vinext="${SITES_PROJECT_ROOT}/node_modules/.bin/vinext"
if [[ ! -x "${vinext}" ]]; then
  echo "vinext is unavailable. Run npm run install:ci and wait for it to finish before building." >&2
  exit 69
fi

echo "Running bounded vinext build..."
timeout \
  --signal=TERM \
  --kill-after="${SITES_BUILD_KILL_AFTER:-10s}" \
  "${SITES_BUILD_TIMEOUT:-3m}" \
  "${vinext}" build

bash "${script_dir}/validate-artifact.sh"
