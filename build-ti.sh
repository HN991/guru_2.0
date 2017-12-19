d=dist_ti;
ng build --i18n-file=lang/si.xtb --i18n-format=xtb --locale si --env=si --aot=true --target=production --base-href=./ --output-path=$d

echo "Clean-up"
rm $d/assets/data -rf
rm $d/assets/db/* -rf
rm $d/assets/textbook -rf
rm $d/assets/shortnotes -rf
rm $d/assets/question -rf
rm $d/assets/chapter*.json -rf

echo "Copy"
cp src/assets/db/ti_* $d/assets/db/
cp data/Tamil/json/* $d/assets/
cp data/Tamil/question $d/assets/question -r
cp data/Tamil/textbook $d/assets/textbook -r
cp data/Tamil/shortnotes $d/assets/shortnotes -r

echo "Copy data"
cp data/Tamil/data $d/assets/data -r
