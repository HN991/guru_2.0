#!/bin/bash


grade="g6"
lang="si"
theme="science"
debug="false"
dumpdb="false"
nobuild="false";
make_windows="false";
make_linux="false";
make_apk="false";



# Settings
data_dest="${xdir}/data_to_build/${grade}_${lang}_${theme}"
dest="${xdir}/output/"
mkdir -p ${dest}


usage() { 
    echo "Usage: $0 " 1>&2;
    echo " " 1>&2;
    echo "-g Grade <g6|g7|g8|g9>" 1>&2;
    echo "-l Language <si|en|ti>" 1>&2;
    echo "-t Theme <science|maths|english>" 1>&2;
    echo "-d debug <true|false>" 1>&2;
    echo "-b dump db <true|false>" 1>&2;
    echo "-n Don't build again <true|false>" 1>&2;
    echo "-w Create Windows <true|false>" 1>&2;
    echo "-x Create Linux <true|false>" 1>&2;
    echo "-a Create APK <true|false>" 1>&2;
    echo " " 1>&2; 
    exit 1 ;
}

while getopts ":g:l:t:d:b:n:w:x:a:" o; do
    case "${o}" in
        g)
            grade=${OPTARG}
            ;;
        l)
            lang=${OPTARG}
            ;;
        t)
            theme=${OPTARG}
            ;;
        d)
            debug=${OPTARG}
            ;;
        b)
            dumpdb=${OPTARG}
            ;;
        n)
            nobuild=${OPTARG}
            ;;
        w)
            make_windows=${OPTARG}
            ;;
        x)
            make_linux=${OPTARG}
            ;;
        a)
            make_apk=${OPTARG}
            ;;
        *)
            usage
            ;;
    esac
done
shift $((OPTIND-1))

echo -e "\e[44m\e[1;97m   building - [grade=${grade}] [lang=${lang}] [theme=${theme}] [debug=${debug}] [nobuild=${nobuild}] [dumpdb=${dumpdb}] [win=${make_windows}] [linux=${make_linux}] [apk=${make_apk}]  \e[0m"
echo " "
echo "----------";
echo " "
cp src/colors.scss.template src/colors.scss
sed -i -e 's/{{theme}}/'${theme}'/g' src/colors.scss

if [ "${nobuild}" = "false" ]
then

    if [ "${dumpdb}" = "true" ]
    then
        echo -e "\e[1m\e[36m Dumping data \e[0m";
        # dump latest database
        bash dump.sh ${grade} ${lang} ${theme}
    fi
    
    echo -e "\e[1m\e[36m Copy Supporting images \e[0m";
    # copy support images
    cp "build_support/${theme}/${grade}.png" "src/assets/images/login-bg.png"
    cp "build_support/${theme}/${grade}-main-back.jpg" "src/assets/images/main-back.jpg"
    cp "build_support/${theme}/lesson_end_bg.jpg" "src/assets/images/"
    cp "build_support/${theme}/login-main-background.png" "src/assets/images/"
    cp "build_support/${theme}/main_bg.png" "src/assets/images/"

    echo -e "\e[1m\e[36m Building angular \e[0m";
    if [ "${debug}" = "true" ]
    then
        node --max_old_space_size=8192 node_modules/@angular/cli/bin/ng build --i18nFile=lang/${lang}.xtb --i18nFormat=xtb --i18nLocale=${lang} --configuration=${lang} --base-href=./ --output-path=dist_${grade}_${lang}_${theme} --build-optimizer=false --aot=false
    else
        node --max_old_space_size=8192 node_modules/@angular/cli/bin/ng build --i18nFile=lang/${lang}.xtb --i18nFormat=xtb --i18nLocale=${lang} --configuration=${lang} --base-href=./ --output-path=dist_${grade}_${lang}_${theme} --build-optimizer=false --prod=true --aot=false # --aot=true 
    fi
fi

y='type="text/javascript"'

x='type="module"'
sed -i -e 's|'$x'|'$y'|g' "dist_${grade}_${lang}_${theme}/index.html"

x='nomodule'
sed -i -e 's|'$x'|'$y'|g' "dist_${grade}_${lang}_${theme}/index.html"

if [ "${make_windows}" = "true" ]
then
    echo -e "\e[104m\e[1;97m   Create windows   \e[0m"

    dest_win="${dest}${grade}_${lang}_${theme}/win/"
    mkdir -p ${dest_win}

    rm -rf ${dest_win}
    cp -r "output/smart-book-win32-ia32" ${dest_win}

    xdist="${dest_win}/resources/app/dist/"

    rm -rf "${xdist}*"
    cp -r "dist_${grade}_${lang}_${theme}/"* "${xdist}/"
    cp -r "${data_dest}/data" "${xdist}/assets/"
    cp -r "${data_dest}/question" "${xdist}/assets/"
    cp -r "${data_dest}/shortnotes" "${xdist}/assets/"
    cp -r "${data_dest}/images/quiz" "${xdist}/assets/images"

    echo -e "\e[104m\e[1;97m   Finished windows build   \e[0m"
fi

if [ "${make_linux}" = "true" ]
then
    echo -e "\e[44m\e[1;90m   Create linux   \e[0m"

    dest_linux="${dest}${grade}_${lang}_${theme}/linux/"
    mkdir -p ${dest_linux}

    rm -rf ${dest_linux}
    cp -r "output/smart-book-linux-x64" ${dest_linux}

    xdist="${dest_linux}/resources/app/dist/"

    rm -rf "${xdist}*"
    cp -r "dist_${grade}_${lang}_${theme}/"* "${xdist}/"
    cp -r "${data_dest}/data" "${xdist}/assets/"
    cp -r "${data_dest}/question" "${xdist}/assets/"
    cp -r "${data_dest}/shortnotes" "${xdist}/assets/"
    cp -r "${data_dest}/images/quiz" "${xdist}/assets/images"

    echo -e "\e[104m\e[1;97m   Finished linux build   \e[0m"
fi

if [ "${make_apk}" = "true" ]
then
    echo -e "\e[44m\e[1;90m   Create apk   \e[0m"

    xdir="/media/dananjaya/Projects/stb-guru"

    data_dest="${xdir}/data_to_build/${grade}_${lang}_${theme}"
    video_dest="${xdir}/converted_video_data/${grade}_${lang}_${theme}"

    # apk settings
    dest_apk="${dest}${grade}_${lang}_${theme}/apk/"
    mkdir -p ${dest_apk}

    keystore='release-key.keystore'
    alias='headstart'
    storepass='Learn_123'
    keypass='Learn_123'
    access_origin='*'

    cachepath="cordova/platforms/android/app/src/main/assets/www";
    path="cordova/www";

    rel_path="platforms/android/app/build/outputs/apk/"
    rel="${rel_path}/release"
    relfile="app-release-unsigned.apk"
    relApkFile="${grade}_${lang}_${theme}.apk"

    echo -e "\e[1m\e[92m Reseting app cache \e[0m";
    # reseting app cache
    rm $cachepath/* -rf
    rm $path/* -rf

    rsync -rav "dist_${grade}_${lang}_${theme}/" "${path}/"
    rsync -rav "${data_dest}/" "${path}/assets/"
    #rsync -rav "${video_dest}/data" "${path}/assets/"

    echo -e "\e[1m\e[92m Building \e[0m";
    #cp cordova/config.xml.tmpl cordova/config.xml
    #sed -i -e 's/{{APP_ID}}/com.headstart.smarttextbook.'$i'/g' cordova/config.xml
    #sed -i -e 's/{{APP_NAME}}/Guru Text Book ('$i')/g' cordova/config.xml

    cd "cordova"
    if [ "${debug}" = "debug" ]
    then
        cordova build android
        adb install ${rel_path}/debug/app-debug.apk
    else
        rm ${rel}/${relApkFile}
        cordova build android --release --prod
        jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore ${keystore} -storetype pkcs12 -storepass ${storepass} -keypass ${keypass} -tsa http://timestamp.digicert.com ${rel}/${relfile} ${alias}
        zipalign -v 4 ${rel}/${relfile} ${rel}/${relApkFile}
        echo "cordova/${rel}/${relApkFile}"

        mkdir -p "${xdir}/output/${grade}_${lang}_${theme}/apk"
        cp "${rel}/${relApkFile}" "${xdir}/output/${grade}_${lang}_${theme}/apk/"

        adb install ${rel}/${relApkFile}
    fi
    cd ..
    echo -e "\e[104m\e[1;97m   Finished apk build   \e[0m"
fi