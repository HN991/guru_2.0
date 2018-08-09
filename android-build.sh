#!/bin/basecho "Building all started."

echo "##############################################################";
echo " ";
echo "#  bash android-build.sh mk [ - mk to remake keystore file]  #";
echo " ";
echo "##############################################################";

cachepath="phonegap/platforms/android/assets/www";
path="phonegap/www";
platform_path="platforms/android/build/outputs/apk";
phonegap_platform_path="phonegap/platforms/android/build/outputs/apk";
arr=("si" "ti" "en");
#arr=("si");

for i in "${arr[@]}"
do

   echo -e "\e[1m\e[96m[building - $i]\e[0m";
   d="dist_$i";
   npm run build-$i;

   # reseting app cache
   rm $cachepath/* -rf
   rm $path/* -rf

   echo -e "\e[1m\e[92mCopying files\e[0m";
   rsync -rav phonegap/res $path -r;
   rsync -rav $d/* $path;
   mkdir $path/assets
   rsync -rav /var/www/assets_$i/* $path/assets/;
   rm $path/assets/db -rf
   rsync -rav src/assets/db $path/assets -r;

   echo -e "\e[1m\e[92mBuilding\e[0m";
	cp phonegap/config.xml.tmpl phonegap/config.xml
	sed -i -e 's/{{APP_ID}}/com.headstart.smarttextbook.'$i'/g' phonegap/config.xml
	sed -i -e 's/{{APP_NAME}}/Smart Textbook ('$i')/g' phonegap/config.xml

   cd phonegap
   rm $platform_path/android-release-unsigned.apk
   phonegap build android --release --prod

   cd ..
   echo -e "\e[1m\e[92mSigning\e[0m";

	if [ "$1" == "mk" ]; then
		rm release-key.keystore
		keytool -genkey -v -keystore release-key.keystore -alias stb -keyalg RSA -keysize 2048 -validity 10000 -deststoretype pkcs12 -storepass headstart@123 -dname "CN=Dananjaya M. Perera, OU=IT, O=Headstart Pvt Ltd, L=Colombo, ST=Western, C=LK"
	fi

	jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore release-key.keystore -storetype pkcs12 -storepass headstart@123 -keypass headstart@123 -tsa http://timestamp.digicert.com $phonegap_platform_path/android-release-unsigned.apk stb

	rm /data/download/stb_$i.apk

	zipalign -v 4 $phonegap_platform_path/android-release-unsigned.apk $phonegap_platform_path/stb-$i.apk
   	echo -e "\e[1m\e[92mMoving to download folder\e[0m";
	mv $phonegap_platform_path/stb-$i.apk /data/download/stb-$i.apk

	rm $phonegap_platform_path/* -rf

   echo -e "\e[1m\e[92mReseting app cache\e[0m";
   rm $cachepath/* -rf
   rm $path/* -rf

done
