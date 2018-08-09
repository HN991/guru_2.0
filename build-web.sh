#!/bin/bash

echo "Building all started.\n"

arr=("si" "ti" "en")
arr=("ti" )

for i in "${arr[@]}"
do

echo "building - $i";

d="dist_$i"

npm run build-$i;

echo "Clean-up"
rm $d/assets -rf

x=/var/www/$i.stb

rm $x/*
cp $d/* $x/ -R
rm -rf $x/assets
ln -s /var/www/assets_$i $x/assets

done

