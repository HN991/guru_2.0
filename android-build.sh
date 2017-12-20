#!/bin/bash

#arr=("si" "ti" "en")
arr=("si")

## now loop through the above array
for i in "${arr[@]}"
do

echo "building - $i";

npm run build-$i
rm dist_$i/assets -rf

echo "building apk";

rm phonegap/www/* -rf
cp phonegap/res phonegap/www/ -r

echo "copying dist_$i/* ---- phonegap/www/"
cp dist_$i/* phonegap/www/ -r

mkdir phonegap/www/assets && cp /var/www/assets_$i/* phonegap/www/assets -r

cd phonegap && phonegap build android
mv platforms/android/build/outputs/apk/android-debug.apk /data1/download/android-$i.apk
cd ..

done
