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

node --max_old_space_size=8192 node_modules/@angular/cli/bin/ng build --i18nFile=lang/$lang.xtb --i18nFormat=xtb --i18nLocale=$lang --configuration=${lang}-${grade}-${theme} --aot=true --prod=true --base-href=./ --output-path=dist_${grade}_${lang}_${theme}