#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
old="${1:-../rewind-v3/REWIND-v3.mp4}"
font='font=DejaVu Sans Mono:fontsize=16'
ffmpeg -v error -y -i "$old" -i REWIND-v4.mp4 -filter_complex \
  "[0:v]scale=540:720:flags=lanczos,setsar=1[l];[1:v]scale=540:720:flags=lanczos,setsar=1[r];[l][r]hstack=inputs=2,drawbox=x=539:y=0:w=2:h=720:c=0x202326:t=fill,drawtext=$font:text='V3':x=26:y=26:fontcolor=0xb5bbbd,drawtext=$font:text='V4':x=566:y=26:fontcolor=0xffe7ab,format=yuv420p[out]" \
  -map '[out]' -map 1:a:0 -c:a copy -c:v libx264 -crf 14 -preset fast -threads 4 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart REWIND-v3-v4.mp4
