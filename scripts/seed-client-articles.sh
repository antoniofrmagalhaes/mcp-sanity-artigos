#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DRY_RUN="false"

for ARG in "$@"; do
  if [[ "${ARG}" == "--dry-run" ]]; then
    DRY_RUN="true"
  fi
done

read -r -p "Sanity Project ID [${NEXT_PUBLIC_SANITY_PROJECT_ID:-${SANITY_PROJECT_ID:-}}]: " PROJECT_ID
PROJECT_ID="${PROJECT_ID:-${NEXT_PUBLIC_SANITY_PROJECT_ID:-${SANITY_PROJECT_ID:-}}}"

read -r -p "Sanity Dataset [${NEXT_PUBLIC_SANITY_DATASET:-${SANITY_DATASET:-production}}]: " DATASET
DATASET="${DATASET:-${NEXT_PUBLIC_SANITY_DATASET:-${SANITY_DATASET:-production}}}"

read -r -p "Sanity API Version [${NEXT_PUBLIC_SANITY_API_VERSION:-${SANITY_API_VERSION:-2025-03-01}}]: " API_VERSION
API_VERSION="${API_VERSION:-${NEXT_PUBLIC_SANITY_API_VERSION:-${SANITY_API_VERSION:-2025-03-01}}}"

if [[ "${DRY_RUN}" == "true" ]]; then
  SANITY_API_TOKEN="${SANITY_API_TOKEN:-}"
else
  read -r -s -p "Sanity API Token: " SANITY_API_TOKEN
  echo

  if [[ -z "${SANITY_API_TOKEN}" ]]; then
    echo "Sanity API Token e obrigatorio." >&2
    exit 1
  fi
fi

if [[ -n "${PROJECT_ID}" ]]; then
  export NEXT_PUBLIC_SANITY_PROJECT_ID="${PROJECT_ID}"
fi
export NEXT_PUBLIC_SANITY_DATASET="${DATASET}"
export NEXT_PUBLIC_SANITY_API_VERSION="${API_VERSION}"
export SANITY_API_TOKEN

cd "${ROOT_DIR}"
node mcp/sanity/scripts/seed-client-articles.mjs "$@"
