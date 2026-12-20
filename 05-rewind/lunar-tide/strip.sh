#!/usr/bin/env bash
set -eo pipefail
N=$2
F=${5:-30}
W=${6:-468}
OMP_WAIT_POLICY=passive OMP_NUM_THREADS=4 .render/tide "$W" "$F" "$1" $(($1+N)) | ffmpeg -v error -f rawvideo -video_size ${W}x$((W*4/3)) -framerate $F -pix_fmt rgb24 -i - -vf "scale=213:284:flags=lanczos,tile=$3x$(((N+$3-1)/$3)):padding=3:color=0x202020" -frames:v 1 -y .render/$4.png
