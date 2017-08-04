zip -ur platforms/android/build/outputs/apk/android-debug.apk ../data/assets
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore ~/.android/debug.keystore platforms/android/build/outputs/apk/android-debug.apk androiddebugkey

