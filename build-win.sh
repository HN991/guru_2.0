#!/bin/bash

#arr=("si" "ti" "en")
arr=("si")

## now loop through the above array
for i in "${arr[@]}"
do

dest="/data/download/stb_win_$i"
dist="$dest/resources/app/dist"

echo "building - $i";
#npm run build-$i;

rm dist_$i/assets -rf

echo "building win";
#rm $dest/* -rf

echo "copying data"

mkdir /data/download/stb_win_$i
rsync -rav output/smart-book-win32-ia32/* /data/download/stb_win_$i/
rsync -rav dist_$i/* $dist

mkdir $dist/assets
rsync -rav /var/www/assets_$i/* $dist/assets -r
rm $dist/assets/db
rsync -rav src/assets/db $dist/assets -r;

cd /data/download
rm stb_win_$i.zip
zip stb_win_$i.zip stb_win_$i/* -r

rm stb_win_$i -rf

cd ~/stb_base

done
