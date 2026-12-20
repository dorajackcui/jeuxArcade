#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/.."
# The two cuts reach the same four shapes at different times.
ffmpeg -v error -y -i rewind/REWIND.mp4 -i rewind-v7/REWIND-v7.mp4 \
  -filter_complex "[0:v]select='eq(n,80)+eq(n,121)+eq(n,186)+eq(n,263)',scale=360:480:flags=lanczos,tile=4x1:padding=2:color=0x2d2924[a];[1:v]select='eq(n,107)+eq(n,245)+eq(n,390)+eq(n,567)',scale=360:480:flags=lanczos,tile=4x1:padding=2:color=0x2d2924[b];[a][b]vstack" \
  -frames:v 1 -q:v 2 preview/picks.jpg
ffmpeg -v error -y -i rewind/REWIND.mp4 -vf "select=eq(n\\,121)" -frames:v 1 -q:v 2 preview/v1.jpg
ffmpeg -v error -y -i rewind-v7/REWIND-v7.mp4 -vf "select=eq(n\\,245)" -frames:v 1 -q:v 2 preview/v7.jpg
ffmpeg -v error -y -i preview/picks.jpg -vf "crop=720:960:362:0" -frames:v 1 -q:v 2 preview/pair.jpg
