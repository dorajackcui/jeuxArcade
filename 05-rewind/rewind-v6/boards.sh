#!/usr/bin/env bash
# bash boards.sh [study] [ten frame numbers, in display order]
set -euo pipefail
cd "$(dirname "$0")"
folder=.render/frames
board=frames.png
if [[ ${1:-} == study || ${1:-} == --study ]]; then
  folder=.render/study
  board=study.png
  shift
fi

frames=(92 161 196 259 324 368 403 457 501 567)
if (( $# )); then frames=("$@"); fi
if (( ${#frames[@]} != 10 )); then
  echo "Expected exactly ten frames." >&2
  exit 2
fi
files=()
for n in "${frames[@]}"; do
  if [[ ! $n =~ ^[0-9]{1,3}$ ]] || (( 10#$n >= 600 )); then
    echo "Expected frame numbers between 0 and 599." >&2
    exit 2
  fi
  printf -v file '%s/%03d.png' "$folder" "$((10#$n))"
  if [[ ! -s $file ]]; then echo "Missing $file" >&2; exit 1; fi
  files+=("$file")
done

# Each panel keeps the canvas's 3:4 aspect ratio. The final sheet is 1703 × 906.
cat "${files[@]}" | ffmpeg -v error -xerror -y -f image2pipe -framerate 1 -c:v png -i pipe:0 \
  -vf 'scale=339:452:flags=lanczos,format=rgb24,tile=5x2:padding=2:color=0x1c1c24' \
  -frames:v 1 -update 1 "$board"
echo "$board"
