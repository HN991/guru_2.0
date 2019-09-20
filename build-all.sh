# bash build.sh g6 si maths
# bash build.sh g7 en english
# bash build.sh g8 si science

grade="g6"
lang="si"
theme="science"

usage() { 
    echo "Usage: $0 " 1>&2;
    echo " " 1>&2;
    echo "-g Grade <g6|g7|g8|g9>" 1>&2;
    echo "-l Language <si|en|ti>" 1>&2;
    echo "-t Theme <science|maths|english>" 1>&2;
    echo " " 1>&2; 
    exit 1 ;
}

while getopts ":g:l:t:" o; do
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
        *)
            usage
            ;;
    esac
done
shift $((OPTIND-1))

echo -e "\e[44m\e[1;97m   building - [grade=${grade}] [lang=${lang}] [theme=${theme}] \e[0m"


# Settings
data_dest="/media/dananjaya/Projects/stb-guru/data_to_build/${grade}_${lang}_${theme}"

dest="/media/dananjaya/Projects/stb-guru/output/"
mkdir -p ${dest}

dest_win="${dest}${grade}_${lang}_${theme}/win/"
mkdir -p ${dest_win}

dest_linux="${dest}${grade}_${lang}_${theme}/linux/"
mkdir -p ${dest_linux}

# Building Dist
bash build.sh $1 $2 $3

# copy to destination

echo "Create windows"

rm -rf ${dest_win}
cp -r "output/smart-book-win32-ia32" ${dest_win}

xdist="${dest_win}/resources/app/dist/"

rm -rf "${xdist}*"
cp -r "dist_${grade}_${lang}_${theme}/"* "${xdist}/"
cp -r "${data_dest}/data" "${xdist}/assets/"
cp -r "${data_dest}/question" "${xdist}/assets/"
cp -r "${data_dest}/shortnotes" "${xdist}/assets/"
cp -r "${data_dest}/images/quiz" "${xdist}/assets/images"


echo "Create linux"

rm -rf ${dest_linux}
cp -r "output/smart-book-linux-x64" ${dest_linux}

xdist="${dest_linux}/resources/app/dist/"

rm -rf "${xdist}*"
cp -r "dist_${grade}_${lang}_${theme}/"* "${xdist}/"
cp -r "${data_dest}/data" "${xdist}/assets/"
cp -r "${data_dest}/question" "${xdist}/assets/"
cp -r "${data_dest}/shortnotes" "${xdist}/assets/"
cp -r "${data_dest}/images/quiz" "${xdist}/assets/images"


bash cordova.sh $1 $2 $3