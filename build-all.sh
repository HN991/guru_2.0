# bash build.sh g6 si maths
# bash build.sh g7 en english
# bash build.sh g8 si science


grade=$1
lang=$2
theme=$3

# Settings
data_dest="/media/dananjaya/Projects/stb-guru/data_to_build/${1}_${2}_${3}"

dest="/media/dananjaya/Projects/stb-guru/output/"
mkdir -p ${dest}

dest_win="${dest}${1}_${2}_${3}/win/"
mkdir -p ${dest_win}

dest_linux="${dest}${1}_${2}_${3}/linux/"
mkdir -p ${dest_linux}

# dump latest database
#bash dump.sh $1 $2 $3

# Building Dist
#bash build.sh $1 $2 $3

# copy to destination

echo "Create windows"

rm -rf ${dest_win}
cp -r "output/smart-book-win32-ia32" ${dest_win}

xdist="${dest_win}/resources/app/dist/"

rm -rf "${xdist}*"
cp -r "dist_${1}_${2}_${3}/"* "${xdist}/"
cp -r "${data_dest}/data" "${xdist}/assets/"
cp -r "${data_dest}/question" "${xdist}/assets/"
cp -r "${data_dest}/shortnotes" "${xdist}/assets/"
cp -r "${data_dest}/images/quiz" "${xdist}/assets/images"


echo "Create linux"

rm -rf ${dest_linux}
cp -r "output/smart-book-linux-x64" ${dest_linux}

xdist="${dest_linux}/resources/app/dist/"

rm -rf "${xdist}*"
cp -r "dist_${1}_${2}_${3}/"* "${xdist}/"
cp -r "${data_dest}/data" "${xdist}/assets/"
cp -r "${data_dest}/question" "${xdist}/assets/"
cp -r "${data_dest}/shortnotes" "${xdist}/assets/"
cp -r "${data_dest}/images/quiz" "${xdist}/assets/images"







echo "Create apk"

# apk settings
dest_apk="${dest}${1}_${2}_${3}/apk/"
mkdir -p ${dest_apk}

keystore='release-key.keystore'
alias='headstart'
storepass='Learn_123'
keypass='Learn_123'
access_origin='*'

apk_rel='platforms/android/app/build/outputs/apk/release'
apk_relfile='app-release-unsigned.apk'
cachepath="cordova/platforms/android/assets/www";
path="cordova/www";

# reseting app cache
rm $cachepath/* -rf
rm $path/* -rf

cp -r "dist_${1}_${2}_${3}/"* "${path}/"
cp -r "${data_dest}/data" "${path}/assets/"
cp -r "${data_dest}/question" "${path}/assets/"
cp -r "${data_dest}/shortnotes" "${path}/assets/"
cp -r "${data_dest}/images/quiz" "${path}/assets/images"

echo -e "\e[1m\e[92m Building \e[0m";
#cp cordova/config.xml.tmpl cordova/config.xml
#sed -i -e 's/{{APP_ID}}/com.headstart.smarttextbook.'$i'/g' cordova/config.xml
#sed -i -e 's/{{APP_NAME}}/Smart Textbook ('$i')/g' cordova/config.xml

cordova build android --release --prod
