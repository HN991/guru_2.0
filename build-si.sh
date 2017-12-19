d=dist_si;
ng build --i18n-file=lang/si.xtb --i18n-format=xtb --locale si --env=si --aot=true --target=production --base-href=./ --output-path=$d

echo "Clean-up"
rm $d/assets/data -rf
rm $d/assets/db/* -rf
rm $d/assets/textbook -rf
rm $d/assets/shortnotes -rf
rm $d/assets/question -rf
rm $d/assets/chapter*.json -rf

echo "Copy"
cp src/assets/db/si_* $d/assets/db/
cp data/Sinhala/json/* $d/assets/
cp data/Sinhala/question $d/assets/question -r
cp data/Sinhala/textbook $d/assets/textbook -r
cp data/Sinhala/shortnotes $d/assets/shortnotes -r

echo "Copy data"
cp data/Sinhala/data $d/assets/data -r
