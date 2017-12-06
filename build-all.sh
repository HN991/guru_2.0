#!/bin/bash
sh dump_qb.sh
npm run build-all
zip dist_si.zip dist_si/* -r
zip dist_en.zip dist_en/* -r
zip dist_ti.zip dist_ti/* -r
rm phonegap/www/* -rf
cp dist_si/* phonegap/www/
cp data/* phonegap/www/assets/
cd phonegap && phonegap build android && cd ..

