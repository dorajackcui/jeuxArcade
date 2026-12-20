#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
dir=${1:-plates}
dest=${2:-ten.png}
width=${3:-360}
ffmpeg -loglevel error -start_number 1 -i "$dir/%02d.png" -vf "scale=$width:-2:flags=lanczos,tile=5x2:padding=2:color=0x211f21" -frames:v 1 -y "$dest"
