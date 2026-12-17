#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if ! command -v yarn >/dev/null 2>&1; then
  echo "Yarn Classic is required. Install it, then run yarn app again."
  exit 1
fi

yarn install --frozen-lockfile

if [[ "$(uname -s)" == "Darwin" ]]; then
  if ! command -v pod >/dev/null 2>&1; then
    echo "CocoaPods is required on macOS. Install it, then run yarn app again."
    exit 1
  fi
  (
    cd ios
    pod install
  )
  exec yarn ios
fi

exec yarn android
