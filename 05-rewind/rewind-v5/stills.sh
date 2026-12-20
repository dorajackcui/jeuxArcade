#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p stills
frames=(78 162 198 270 294 330 372 402 468 558)
for k in "${!frames[@]}"; do
  cp "$(printf '.render/frames/%03d.png' "${frames[k]}")" "$(printf 'stills/%02d.png' "$((k+1))")"
done
ffmpeg -v error -xerror -y -start_number 1 -i 'stills/%02d.png' -vf 'scale=360:480:flags=lanczos,tile=5x2:padding=2:color=0x251f22' -frames:v 1 frames.png
