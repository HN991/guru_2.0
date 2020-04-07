#!/bin/bash

lang="si"

u="admin"
p="adrTHbnm"

#server="http://52.187.24.214:5984";
#server="http://172.16.16.4:5984";
server="https://couchdb.headstartcloud.com";
echo "Dump using ${server}";

grades=( 6 7 8 9 10 11 12 al )
#grades=( al )
themes=( science maths sinhala english history geology accounts biology business_studies chemistry economics physics )
#themes=( physics )
dbloc='src/assets/db/'
noquiz='false'

usage() { 
    echo "Usage: $0 " 1>&2;
    echo " " 1>&2;
    echo "-g Grade <6|7|8|9>" 1>&2;
    echo "-t Theme <science|maths|english>" 1>&2;
    echo "-n Don't dump questions dbs <true|false>" 1>&2;
    echo " " 1>&2; 
    exit 1 ;
}
while getopts ":g:t:n:" o; do
    case "${o}" in
        g)
            grades=( ${OPTARG} )
            ;;
        t)
            themes=( ${OPTARG} )
            ;;
        n)
            noquiz=${OPTARG}
            ;;
        *)
            usage
            ;;
    esac
done
shift $((OPTIND-1))

echo "dump data for ${grades[@]} - ${themes[@]}";

for grade in "${grades[@]}"
do

    if [ ${grade} = 'al' ]
    then
        grade="al"
    else
        grade="g${grade}"
    fi

    for theme in "${themes[@]}"
    do

        loc="${dbloc}/${grade}"
        mkdir -p ${loc}
        rm -rf "${loc}/*";

        echo "dumping [${server}/${grade}_${lang}_${theme}]";
        pouchdb-dump -u $u -p $p "${server}/${grade}_${lang}_${theme}" > "${loc}/${grade}_${lang}_${theme}"

        echo "dumping [${server}/${grade}_${lang}_${theme}_adaptive]";
        pouchdb-dump -u $u -p $p "${server}/${grade}_${lang}_${theme}_adaptive" > "${loc}/${grade}_${lang}_${theme}_adaptive"

        echo "dumping [${server}/${grade}_${lang}_${theme}_interactive]";
        pouchdb-dump -u $u -p $p "${server}/${grade}_${lang}_${theme}_interactive" > "${loc}/${grade}_${lang}_${theme}_interactive"

        i=1
        len=$((curl -X GET ${server}/${grade}_${lang}_${theme}/_all_docs) | jq '.rows[] | select(.id|match("chapter_"))' | grep id | wc -l);

        echo "len = ${len}"

        if [ noquiz = "false" ]
        then
            while [ "$i" -lt "${len}" ]; do
                echo "dumping question bank [${server}/${grade}_${lang}_${theme}_chap${i}_qb]";
                pouchdb-dump -u $u -p $p "${server}/${grade}_${lang}_${theme}_chap${i}_qb" > "${loc}/${grade}_${lang}_${theme}_chap${i}_qb"
                i=$(($i + 1));
            done
        fi

    done
    
done

rsync -rav ${dbloc}/* dist/guru/assets/db/
rsync -rav ${dbloc}/* dist/test/assets/db/