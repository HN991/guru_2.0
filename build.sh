#!/bin/bash

echo "Building all started.\n"

arr=("si" "ti" "en")

for i in "${arr[@]}"
do

echo "building - $i";

npm run build-$i;

done

