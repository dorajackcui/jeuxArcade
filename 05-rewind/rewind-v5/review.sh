#!/usr/bin/env bash
# Every single film frame, seen at half speed. No time-stretched audio.
set -euo pipefail
cd "$(dirname "$0")"
ffmpeg -v error -xerror -y -framerate 30 -start_number 0 -i .render/frames/%03d.png -frames:v 600 \
  -vf 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p' \
  -an -c:v libx264 -threads 4 -preset veryfast -crf 15 -colorspace bt709 \
  -color_primaries bt709 -color_trc bt709 -movflags +faststart REWIND-v5-slow.mp4
