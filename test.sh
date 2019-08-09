#!/bin/bash

grade=$1
lang=$2
theme=$3

y='type="text/javascript"'

x='type="module"'
sed -i -e 's|'$x'|'$y'|g' "dist_${grade}_${lang}_${theme}/index.html"

x='nomodule'
sed -i -e 's|'$x'|'$y'|g' "dist_${grade}_${lang}_${theme}/index.html"

#replace "${x}" "${y}" -- "dist/index.html"
