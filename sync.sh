
grade="g6"
lang="si"
theme="science"
syncdata="false"

usage() { 
    echo "Usage: $0 " 1>&2;
    echo " " 1>&2;
    echo "-g Grade <g6|g7|g8|g9>" 1>&2;
    echo "-l Language <si|en|ti>" 1>&2;
    echo "-t Theme <science|maths|english>" 1>&2;
    echo "-d Sync data <true|false>" 1>&2;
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
            syncdata=${OPTARG}
            ;;
        *)
            usage
            ;;
    esac
done
shift $((OPTIND-1))

sshpass -p "%@bmBD4=9e@4" rsync -rav ./dist_${grade}_${lang}_${theme}/* guru@192.168.200.10:/var/www/${grade}_${lang}_${theme}/

if [ "${syncdata}" = "true" ]
then
    sshpass -p "%@bmBD4=9e@4" rsync -rav /media/dananjaya/Projects/stb-guru/data_to_build/${grade}_${lang}_${theme}/data/* guru@192.168.200.10:/var/www/g6to9data/${grade}_${lang}_${theme}/
fi
