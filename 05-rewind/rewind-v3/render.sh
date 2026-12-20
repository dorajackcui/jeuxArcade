#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p .render
# With no options rebuild everything. Pass --picture or --sound to rebuild separately.
if [[ ${1:-} != --sound ]]; then
  g++ -O3 -std=c++17 -ffast-math -Wall -Wextra rewind.cpp -o .render/rewind
  .render/rewind | ffmpeg -loglevel error -f rawvideo -pixel_format rgb24 -video_size 720x960 -framerate 30 -i pipe: \
    -vf "scale=720:960:flags=bicubic:out_color_matrix=bt709,format=yuv420p" \
    -colorspace bt709 -color_trc bt709 -color_primaries bt709 -c:v libx264 -threads 4 -crf 12 -tune grain -preset fast -y .render/picture.mp4
fi
if [[ ${1:-} == --picture ]]; then exit 0; fi
python3 score.py
ffmpeg -loglevel error -i .render/picture.mp4 -i .render/score.wav -map 0:v -map 1:a -c:v copy \
  -c:a aac -b:a 256k -movflags +faststart -y REWIND-v3.mp4
