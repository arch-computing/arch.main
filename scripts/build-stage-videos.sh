#!/usr/bin/env bash
# Builds seamless 8s looping stage videos (slow push-in / pan, graded to the Arch warm palette)
# from stills in public/assets/arch/stage. Usage: bash scripts/build-stage-videos.sh
set -euo pipefail
cd "$(dirname "$0")/../public/assets/arch/stage"

FPS=30
N=240   # 8s loop

build() {
  local src="$1" out="$2" pan="${3:-0.10}"
  ffmpeg -y -loglevel error -i "$src" \
    -vf "scale=3600:-1:flags=lanczos,\
zoompan=z='1.0+0.075*(1-cos(2*PI*on/${N}))/2':\
x='(iw-iw/zoom)*(0.5+${pan}*sin(2*PI*on/${N}))':\
y='(ih-ih/zoom)*(0.5+0.04*cos(2*PI*on/${N}))':\
d=${N}:s=1600x900:fps=${FPS},\
eq=contrast=1.04:saturation=1.06:brightness=-0.01,\
colorbalance=rs=0.03:gs=0.0:bs=-0.04:rm=0.03:bm=-0.03,\
noise=alls=5:allf=t,\
format=yuv420p" \
    -c:v libx264 -preset slow -crf 27 -movflags +faststart -an "$out"
  # lightweight poster for instant paint
  ffmpeg -y -loglevel error -i "$src" -vf "scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900" -q:v 4 "${out%.mp4}-poster.jpg"
  echo "built $out ($(du -h "$out" | cut -f1))"
}

for f in "$@"; do
  name="$(basename "$f" .jpg)"
  build "$f" "${name}.mp4"
done
