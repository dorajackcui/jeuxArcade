#!/usr/bin/env bash
set -eo pipefail
# seconds, frames/sec, sample count, columns, filename
F=$2
N=$3
S=$(($1*F))
OMP_NUM_THREADS=4 .render/tide 504 $F $S $((S+N)) | ffmpeg -v error -f rawvideo -video_size 504x672 -framerate $F -pix_fmt rgb24 -i - -vf "scale=252:336:flags=lanczos,tile=$4x$(((N+$4-1)/$4)):padding=3:color=0x202020" -frames:v 1 -y .render/$5.png
