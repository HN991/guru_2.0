#!/bin/bash
echo "Dumping Question DBs.\n"
#sh dump_qb.sh

echo "Building all started.\n"
npm run build-all

# Copy data files
echo "Copy data files\n"

cp data/* dist_si/assets/ -r
cp data/* dist_en/assets/ -r
cp data/* dist_ti/assets/ -r

# Making web zips
echo "Making web zips\n"

zip output/dist_si_web.zip dist_si/* -r
zip output/dist_en_web.zip dist_en/* -r
zip output/dist_ti_web.zip dist_ti/* -r

# Makin EXEs
echo "Making EXEs\n"
rm output/smart-book-win32-x64/resources/app/dist/* -rf
cp dist_si/* output/smart-book-win32-x64/resources/app/dist/ -r
cd output/smart-book-win32-x64 && zip ../stb-win-si.zip * -r


rm output/smart-book-win32-x64/resources/app/dist/* -rf
cp dist_en/* output/smart-book-win32-x64/resources/app/dist/ -r
cd output/smart-book-win32-x64 && zip ../stb-win-en.zip * -r


rm output/smart-book-win32-x64/resources/app/dist/* -rf
cp dist_ti/* output/smart-book-win32-x64/resources/app/dist/ -r
cd output/smart-book-win32-x64 && zip ../stb-win-ti.zip * -r


# building APKs
echo "building APKs\n"
rm phonegap/www/* -rf
cp dist_si/* phonegap/www/ -r
cp phonegap/res phonegap/www/ -r
cd phonegap && phonegap build android
mv phonegap/platforms/android/build/outputs/apk/android-debug.apk output/android-si.apk
cd ..

rm phonegap/www/* -rf
cp dist_en/* phonegap/www/ -r
cp phonegap/res phonegap/www/ -r
cd phonegap && phonegap build android
mv phonegap/platforms/android/build/outputs/apk/android-debug.apk output/android-en.apk
cd ..

rm phonegap/www/* -rf
cp dist_ti/* phonegap/www/ -r
cp phonegap/res phonegap/www/ -r
cd phonegap && phonegap build android
mv phonegap/platforms/android/build/outputs/apk/android-debug.apk output/android-ti.apk
cd ..


