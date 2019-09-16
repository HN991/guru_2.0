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

# copy support images
cp "build_support/${3}/${1}.png" "src/assets/images/login-bg.png"
cp "build_support/${3}/${1}-main-back.jpg" "src/assets/images/main-back.jpg"
cp "build_support/${3}/lesson_end_bg.jpg" "src/assets/images/"
cp "build_support/${3}/login-main-background.png" "src/assets/images/"
cp "build_support/${3}/main_bg.png" "src/assets/images/"

if [ "${4}" = "debug" ]
then
    node --max_old_space_size=8192 node_modules/@angular/cli/bin/ng build --i18nFile=lang/$lang.xtb --i18nFormat=xtb --i18nLocale=$lang --configuration=${lang} --base-href=./ --output-path=dist_${grade}_${lang}_${theme} --build-optimizer=false --aot=false
else
    node --max_old_space_size=8192 node_modules/@angular/cli/bin/ng build --i18nFile=lang/$lang.xtb --i18nFormat=xtb --i18nLocale=$lang --configuration=${lang} --base-href=./ --output-path=dist_${grade}_${lang}_${theme} --build-optimizer=false --prod=true --aot=false # --aot=true 
fi

y='type="text/javascript"'

x='type="module"'
sed -i -e 's|'$x'|'$y'|g' "dist_${grade}_${lang}_${theme}/index.html"

x='nomodule'
sed -i -e 's|'$x'|'$y'|g' "dist_${grade}_${lang}_${theme}/index.html"