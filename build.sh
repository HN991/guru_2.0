#!/bin/bash

grade=$1
lang=$2
theme=$3

echo -e "\e[1m\e[93mGrade = $grade; Language = $lang; Theme = $theme\e[0m";
echo " "
echo "----------";
echo " "
echo -e "\e[1m\e[90mBuilding...\e[0m";
cp src/colors.scss.template src/colors.scss
sed -i -e 's/{{theme}}/'$theme'/g' src/colors.scss

#ng build --i18n-file=lang/$lang.xtb --i18n-format=xtb --locale $lang --env=${lang}-${grade}-${theme} --aot=true --target=production --base-href=./ --output-path=dist_${grade}_${lang}_${theme}
ng build --i18n-file=lang/$lang.xtb --i18n-format=xtb --locale $lang --env=${lang}-${grade}-${theme} --aot=true --base-href=./ --output-path=dist_${grade}_${lang}_${theme}
