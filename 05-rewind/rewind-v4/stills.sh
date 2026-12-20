#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
frames=(29 80 96 126 146 165 186 254)
names=(PAPER REELS REWIND BEACON KITE FOLD RAIN TIDE)
if [[ ${1:-} != --reuse ]]; then
    python3 build.py
    node render.cjs "${frames[@]}"
fi
mkdir -p stills
label=""
for i in "${!frames[@]}"; do
  f=${frames[i]}
  cp "$(printf '.render/F%03d.png' "$f")" "$(printf 'stills/%02d.png' "$((i+1))")"
  stamp=$(awk -v f="$f" 'BEGIN {printf "%05.2f", f/30}')
  font="font=DejaVu Sans Mono:fontsize=14"
  label+=",drawtext=$font:text='0$((i+1))':fontcolor=0xf2835d:x=21:y=447:enable='eq(n,$i)'"
  label+=",drawtext=$font:text='${names[i]}':fontcolor=0xffedbe:x=53:y=447:enable='eq(n,$i)'"
  label+=",drawtext=$font:text='${stamp} s':fontcolor=0xb8c6b6:x=w-tw-21:y=447:enable='eq(n,$i)'"
done
ffmpeg -v error -framerate 1 -start_number 1 -i stills/%02d.png \
  -vf "scale=360:480:flags=lanczos,format=rgb24${label},tile=4x2" -frames:v 1 -y frames.png
cp stills/04.png fish.png
