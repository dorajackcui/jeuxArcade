#!/usr/bin/env bash
# Export eight lossless PNGs and a timing sheet from the 30 fps animation.
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p .render/stills
frames=(29 80 96 121 146 165 186 254)
names=(PARTS PLAYER REWIND FISH KITE FOLD OPEN MEDUSA)
if [[ ! -x .render/rewind ]] || [[ rewind.cpp -nt .render/rewind || pieces.h -nt .render/rewind || finishes.inc -nt .render/rewind || ocean.h -nt .render/rewind || raster.h -nt .render/rewind ]]; then
  g++ -O3 -std=c++17 -ffast-math -Wall -Wextra rewind.cpp -o .render/rewind
fi
.render/rewind "${frames[@]}" | ffmpeg -loglevel error -f rawvideo -pixel_format rgb24 -video_size 480x640 -framerate 30 -i pipe: \
  -vf 'scale=720:960:flags=bicubic,format=rgb24' -start_number 1 -y .render/stills/%02d.png
font="font=DejaVu Sans Mono:fontsize=14"
label=""
for i in "${!frames[@]}"; do
  f=${frames[i]}
  stamp=$(awk -v f="$f" 'BEGIN {printf "%05.2f", f/30}')
  label+=",drawtext=$font:text='0$((i+1))':fontcolor=0xFF973B:x=19:y=444:enable='eq(n,$i)'"
  label+=",drawtext=$font:text='${names[i]}':fontcolor=0xe2e6f8:x=51:y=444:enable='eq(n,$i)'"
  label+=",drawtext=$font:text='${stamp} s':fontcolor=0x959FB8:x=w-tw-19:y=444:enable='eq(n,$i)'"
done
ffmpeg -loglevel error -framerate 1 -start_number 1 -i .render/stills/%02d.png \
  -vf "scale=360:480:flags=lanczos,format=rgb24${label},tile=4x2:padding=1:color=0x23283a" -frames:v 1 -y frames.png
cp .render/stills/08.png poster.png
cp .render/stills/01.png opening.png
