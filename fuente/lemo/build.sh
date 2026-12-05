#!/bin/sh
# Render de un reel de Paco en 80s Cel Anime.
#   sh build.sh <escena.js> <sfx.py> <salida.mp4>
# Necesita la librería Lemo-Opuscar en $LIB (por defecto ~/lemo-opuscar) con 'setup.sh deps' hecho.
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LIB:-$HOME/lemo-opuscar}
S=$1; SFX=$2; OUT=$3
[ -f "$LIB/core/render/video.mjs" ] || { echo "falta la librería en $LIB"; exit 1; }
mkdir -p "$HERE/out"
python3 "$HERE/$SFX" "$HERE/out/mix.wav"
( cd "$LIB" && node core/render/video.mjs "$HERE" --size 1080x1920 --fps 24 --workers 4 --q "s=$S" --out "$HERE/out/video.mp4" )
# mux.sh de la librería pide ffmpeg 7; aquí basta ffmpeg 6
ffmpeg -y -loglevel error -i "$HERE/out/video.mp4" -i "$HERE/out/mix.wav" -c:v libx264 -preset medium -crf 24 -pix_fmt yuv420p \
  -af loudnorm=I=-14:TP=-1.5 -c:a aac -b:a 160k -ar 48000 -shortest -movflags +faststart "$OUT"
ls -la "$OUT"
