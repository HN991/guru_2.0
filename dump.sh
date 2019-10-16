#!/bin/bash

grade=$1
lang=$2
theme=$3

u="admin"
p="adrTHbnm"

#server="http://52.187.24.214:5984";
server="http://172.16.16.4:5984";
#server="https://couchdb.headstartcloud.com";
echo "Dump using ${server}";

array=( science maths )
dbloc='src/assets/db/'

for u in "${array[@]}"
do
    loc = "${dbloc}/$u"
    rm -rf "${loc}/*";

    echo "dumping [${server}/${grade}_${lang}_${theme}]";
    pouchdb-dump -u $u -p $p "${server}/${grade}_${lang}_${theme}" > "${loc}/${grade}_${lang}_${theme}"

    echo "dumping [${server}/${grade}_${lang}_${theme}_adaptive]";
    pouchdb-dump -u $u -p $p "${server}/${grade}_${lang}_${theme}_adaptive" > "${loc}/${grade}_${lang}_${theme}_adaptive"

    echo "dumping [${server}/${grade}_${lang}_${theme}_interactive]";
    pouchdb-dump -u $u -p $p "${server}/${grade}_${lang}_${theme}_interactive" > "${loc}/${grade}_${lang}_${theme}_interactive"

    i=0
    while [ "$i" -lt "15" ]; do
        i=$(($i + 1));
        echo "dumping question bank [${server}/${grade}_${lang}_${theme}_chap${i}_qb]";
        pouchdb-dump -u $u -p $p "${server}/${grade}_${lang}_${theme}_chap${i}_qb" > "${loc}/${grade}_${lang}_${theme}_chap${i}_qb"
    done

done