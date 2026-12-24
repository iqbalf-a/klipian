#!/usr/bin/env bash
# Run from remotion after rendering Toon, ToonWalk, Motion and Walk.
set -eu
dir=out/blok-banding
font=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf
label="drawtext=fontfile=$font:fontsize=25:y=23"
base="[0:v]settb=1/30,setpts=N[left];[1:v]settb=1/30,setpts=N[right];[left][right]xstack=inputs=2:layout=0_0|456_0:fill=0x111d2a:shortest=1,pad=906:872:0:72:0x111d2a,$label:text='KARTUN SAAT INI':x=225-tw/2:fontcolor=white"
right="$label:fontcolor=0xffcf6a:x=681-tw/2"
encode=(-an -r 30 -c:v libx264 -crf 15 -pix_fmt yuv420p -movflags +faststart)
ffmpeg -v error -y -stream_loop 2 -i "$dir/Toon.mp4" -i out/jeruk-3d/motion.mp4 -filter_complex "$base,$right:text='3D   /   PAGI':enable='lt(n,90)',$right:text='3D   /   SORE':enable='between(n,90,179)',$right:text='3D   /   MALAM':enable='gte(n,180)'" "${encode[@]}" "$dir/karakter.mp4"
ffmpeg -v error -y -i "$dir/ToonWalk.mp4" -i out/blok-lingkungan/motion.mp4 -filter_complex "$base,$right:text='3D   /   LINGKUNGAN'" "${encode[@]}" "$dir/lingkungan.mp4"
for pair in karakter-77 lingkungan-36 lingkungan-108 lingkungan-180 lingkungan-252; do
 ffmpeg -y -v error -i "$dir/${pair%-*}.mp4" -vf "select=eq(n\,${pair#*-})" -frames:v 1 "$dir/$pair.png"
done
