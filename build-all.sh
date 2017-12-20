#!/bin/bash

#echo "Dumping Question DBs.\n"
#sh dump_qb.sh

echo "Building all started.\n"

arr=("si" "ti" "en")

## now loop through the above array
for i in "${arr[@]}"
do

echo "building - $i";

d="/mnt/linux_data/smartbook/output/dist_$i"
#ng build --i18n-file=lang/$i.xtb --i18n-format=xtb --locale $i --env=$i --aot=true --target=production --base-href=./ --output-path=$d

echo "Clean-up"
rm $d/assets/data -rf
rm $d/assets/db/* -rf
rm $d/assets/textbook -rf
rm $d/assets/shortnotes -rf
rm $d/assets/question -rf
rm $d/assets/chapter*.json -rf

dataroot="/mnt/linux_data/smartbook/final_data/$i"
echo "Copy"
cp src/assets/db/$i_* $d/assets/db/
cp $dataroot/json/* $d/assets/
cp $dataroot/question $d/assets/question -r
cp $dataroot/textbook $d/assets/textbook -r
cp $dataroot/shortnotes $d/assets/shortnotes -r

echo "Copy data"
cp $dataroot/data $d/assets/data -r

done

