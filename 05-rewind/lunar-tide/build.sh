#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
mkdir -p .render
for f in specimens glass; do
 if [ ! -s .render/$f.bin ] || [ $f.png -nt .render/$f.bin ]; then
  ffmpeg -v error -y -i $f.png -f rawvideo -pix_fmt rgb24 .render/$f.bin
 fi
done
g++ -std=c++17 -Ofast -fopenmp -march=native main.cpp -o .render/tide
