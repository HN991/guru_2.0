#!/bin/bash

#server="http://52.187.24.214:5984";
server="http://admin:Learn_123@localhost:5984";
echo "Dump using ${server}";

rm -rf "src/assets/db/*"

pouchdb-dump "${server}/si_science" > "src/assets/db/si_science"
pouchdb-dump "${server}/en_science" > "src/assets/db/en_science"
pouchdb-dump "${server}/ti_science" > "src/assets/db/ti_science"

pouchdb-dump "${server}/si_science_adaptive" > "src/assets/db/si_science_adaptive"
pouchdb-dump "${server}/en_science_adaptive" > "src/assets/db/en_science_adaptive"
pouchdb-dump "${server}/ti_science_adaptive" > "src/assets/db/ti_science_adaptive"

pouchdb-dump "${server}/si_science_interactive" > "src/assets/db/si_science_interactive"
pouchdb-dump "${server}/en_science_interactive" > "src/assets/db/en_science_interactive"
pouchdb-dump "${server}/ti_science_interactive" > "src/assets/db/ti_science_interactive"

i=0
while [ "$i" -lt "15" ]; do
    i=$(($i + 1));
    echo ${i};  
    pouchdb-dump "${server}/si_science_chap${i}_qb" > "src/assets/db/si_science_chap${i}_qb"
    pouchdb-dump "${server}/en_science_chap${i}_qb" > "src/assets/db/en_science_chap${i}_qb"
    pouchdb-dump "${server}/ti_science_chap${i}_qb" > "src/assets/db/ti_science_chap${i}_qb"
done