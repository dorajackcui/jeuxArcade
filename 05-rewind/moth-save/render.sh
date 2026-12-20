#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p .render
g++ -O3 -std=c++17 -ffast-math -Wall -Wextra moth.cpp -o .render/moth
# Material sampling and ordered dither take place before the 3:2 output scale.
.render/moth | ffmpeg -loglevel error -f rawvideo -pixel_format rgb24 -video_size 480x640 -framerate 30 -i pipe: \
  -vf "scale=720:960:flags=bicubic:out_color_matrix=bt709,format=yuv420p" \
  -colorspace bt709 -color_trc bt709 -color_primaries bt709 -c:v libx264 -threads 4 -crf 13 -preset medium -y .render/video.mp4
python3 sound.py
ffmpeg -loglevel error -i .render/video.mp4 -i .render/score.wav -map 0:v -map 1:a -c:v copy \
  -c:a aac -b:a 256k -movflags +faststart -y MOTH.SAV.mp4
