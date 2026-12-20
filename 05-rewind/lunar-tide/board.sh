#!/usr/bin/env bash
set -eo pipefail
cd "$(dirname "$0")"
# Every cell is an exact frame of the final export.
ffmpeg -v error -y -i Lunar-Tide.mp4 -vf "select='eq(n,17)+eq(n,83)+eq(n,108)+eq(n,161)+eq(n,222)+eq(n,284)+eq(n,304)+eq(n,346)+eq(n,383)+eq(n,584)',scale=432:576:flags=lanczos,tile=5x2:padding=2:color=0x332f2d" -frames:v 1 Frames.png
ffmpeg -v error -y -i Frames.png -vf scale=1320:-1 -frames:v 1 .render/sheet.png
ffmpeg -v error -y -i Lunar-Tide.mp4 -vf "select='eq(n,135)+eq(n,139)+eq(n,141)+eq(n,142)+eq(n,144)+eq(n,151)+eq(n,198)+eq(n,202)+eq(n,203)+eq(n,204)+eq(n,206)+eq(n,211)+eq(n,280)+eq(n,282)+eq(n,283)+eq(n,284)+eq(n,286)+eq(n,294)+eq(n,339)+eq(n,342)+eq(n,347)+eq(n,348)+eq(n,350)+eq(n,359)',scale=192:256:flags=lanczos,tile=6x4:padding=2:color=0x302c2a" -frames:v 1 .render/check.png
