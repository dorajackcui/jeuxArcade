#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
# One source frame per comparison frame. FFmpeg's input clocks halve the
# main-film speed, so no frame interpolation or audio stretching is needed.
cn=/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc
mono=/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf
filter="[0:v]scale=540:720:flags=lanczos,setsar=1[l];[1:v]scale=540:720:flags=lanczos,setsar=1[r];[l][r]hstack=inputs=2,pad=1080:790:0:0:color=0x070913,drawbox=x=539:y=0:w=2:h=722:c=0x33343c:t=fill,drawbox=x=0:y=720:w=1080:h=2:c=0x3e4045:t=fill"
filter+=",drawtext=fontfile=$cn:text='碎片轨迹':fontsize=21:fontcolor=0xffebc9:x=32:y=745,drawtext=fontfile=$cn:text='纸感成片':fontsize=21:fontcolor=0xffebc9:x=964:y=745"
filter+=",drawtext=fontfile=$mono:text='0.5x':fontsize=17:fontcolor=0xff875b:x=136:y=748"
filter+=",drawtext=fontfile=$mono:text='F %{eif\\:n\\:d\\:3} / 600':fontsize=17:fontcolor=0xbdb6a6:x=798:y=748"
for k in {0..10}; do
  filter+=",drawbox=x=$((219+55*k)):y=750:w=1:h=12:t=fill:c=0x8f8076"
done
filter+=",drawbox=x=219:y=755:w=550:h=2:t=fill:c=0x534740,drawtext=fontfile=$mono:text='◆':fontcolor=0xffb667:fontsize=20:x=212+550*n/599:y=747"
if [[ "${1:-}" == '--test' ]];then
 ffmpeg -v error -xerror -y -i .render/study/259.png -i .render/frames/259.png -filter_complex "$filter" -frames:v 1 -update 1 .render/test.png
else
 ffmpeg -v error -xerror -y -r 30 -i STUDY-v7.mp4 -r 30 -i REWIND-v7.mp4 -filter_complex "$filter,format=yuv420p" -r 30 -an -frames:v 600 -threads 4 -c:v libx264 -preset veryfast -crf 14 -movflags +faststart -colorspace bt709 -color_primaries bt709 -color_trc bt709 MOTION-v7.mp4
fi
