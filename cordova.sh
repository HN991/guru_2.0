#!/bin/bash

echo "Creating apk"

dest="/Users/dananjaya/Headstart/STB/apk/"
data_dest="/Users/dananjaya/Headstart/STB/data_to_build/"
#video_dest="/Users/dananjaya/Headstart/STB/data_to_build/${1}_${2}_${3}"

# apk settings
dest_apk="${dest}/guru_school/"
mkdir -p ${dest_apk}

# new-release-key.keystore for lk.headstart.guru.school2 app, which has to deployed again because of I (Dananjaya M Perera) looses the original key.
# lk.headstart.guru.school.jks is new key file which I newly created for upload the app into old (lk.headstart.guru.school) app deployement with help of google.


#keystore='release-key.keystore'
#alias='headstart'
#storepass='Learn_123'
#keypass='Learn_123'

keystore='lk.headstart.guru.school.jks'
alias='headstart_guru'
storepass='Inn01ms@#123'
keypass='Inn01ms@#123'

access_origin='*'

cachepath="cordova/platforms/android/app/src/main/assets/www";
path="cordova/www";

rel_path="platforms/android/app/build/outputs/apk"
rel="${rel_path}/release"
relfile="app-release-unsigned.apk"
relApkFile="guru_2.0.apk"

echo -e "\e[1m\e[92m Reseting app cache \e[0m";
# reseting app cache
rm -rf $cachepath/*
rm -rf $path/*

rsync -ravz dist/guru-textbook/* "${path}/"
#rsync -ravz --exclude="/shortnotes" "${data_dest}/" "${path}/assets/"
#rsync -ravz --exclude="/shortnotes" "${data_dest}/" "${path}/assets/"
#rsync -rav "${video_dest}/data" "${path}/assets/"

echo -e "\e[1m\e[92m Building \e[0m";
#cp cordova/config.xml.tmpl cordova/config.xml
#sed -i -e 's/{{APP_ID}}/com.headstart.smarttextbook.'$i'/g' cordova/config.xml
#sed -i -e 's/{{APP_NAME}}/Guru Text Book ('$i')/g' cordova/config.xml

cd "cordova"

rm ${rel}/${relApkFile}

if [ "${1}" = "debug" ]
then
    cordova build android
    adb install ${rel_path}/debug/app-debug.apk
else
    cordova build android --release --prod
    jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore ${keystore} -storetype pkcs12 -storepass ${storepass} -keypass ${keypass} -tsa http://timestamp.digicert.com ${rel}/${relfile} ${alias}
    echo "zipalign -v 4 ${rel}/${relfile} ${rel}/${relApkFile}"
    ~/Library/Android/sdk/build-tools/29.0.2/zipalign -v 4 ${rel}/${relfile} ${rel}/${relApkFile}
    echo "cordova/${rel}/${relApkFile}"
    # adb install ${rel}/${relApkFile}
fi

cd ..