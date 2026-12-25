#!/bin/sh
# all checks at once on four cores: the finished designs, and then $1 random beds (120 when left out)
cd "$(dirname "$0")/.."; n=$(( (${1:-120} + 3) / 4 ))
if [ "$1" != 0 ]; then for i in 0 1 2 3; do timeout 110 node tools/check.mjs $n $((i * 1000)) > /tmp/bed$i & done; wait; cat /tmp/bed0; grep -h ' x \|: \|beds,' /tmp/bed1 /tmp/bed2 /tmp/bed3; fi
[ "$2" = random ] || { for i in 0 1 2 3; do STYLES=$i timeout 110 node tools/check.mjs > /tmp/bed-s$i & done; wait; grep -h ' x \|: \|beds,' /tmp/bed-s?; }
