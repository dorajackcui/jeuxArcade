#!/usr/bin/env bash
set -eo pipefail
cd "$(dirname "$0")"
bash build.sh
export OMP_NUM_THREADS=3
export OMP_WAIT_POLICY=passive
width=1440
fps=60
.render/tide "$width" "$fps" 0 $((fps*10)) | ffmpeg -nostdin -v error -xerror -y -filter_threads 2 -f rawvideo -video_size ${width}x$((width*4/3)) -pix_fmt rgb24 -framerate $fps -i pipe:0 -i audio.m4a -map 0:0 -map 1:a:0 -vf "scale=1080:1440:flags=lanczos+accurate_rnd+full_chroma_int:in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p" -c:v libx264 -crf 13 -preset fast -threads 3 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -metadata title="月汐 · Lunar Tide" -movflags +faststart -t 10 .render/film.mp4
mv .render/film.mp4 Lunar-Tide.mp4
