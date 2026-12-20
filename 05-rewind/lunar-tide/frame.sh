#!/usr/bin/env bash
set -eo pipefail
F=${2:-30}
W=${3:-720}
OMP_NUM_THREADS=2 .render/tide $W $F $1 $(($1+1)) | ffmpeg -v error -f rawvideo -video_size ${W}x$((W*4/3)) -framerate $F -pix_fmt rgb24 -i - -frames:v 1 -y .render/f$1.png
