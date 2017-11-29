#!/bin/bash

rm -rf "src/assets/db/*"

pouchdb-dump "http://52.187.174.120:5984/si_science" > "src/assets/db/si_science"
pouchdb-dump "http://52.187.174.120:5984/en_science" > "src/assets/db/en_science"
pouchdb-dump "http://52.187.174.120:5984/ti_science" > "src/assets/db/ti_science"

i=0
while [ "$i" -le "15" ]; do
    i=$(($i + 1));
    echo ${i};  
    pouchdb-dump "http://52.187.174.120:5984/si_science_chap${i}_qb" > "src/assets/db/si_science_chap${i}_qb"
    pouchdb-dump "http://52.187.174.120:5984/en_science_chap${i}_qb" > "src/assets/db/en_science_chap${i}_qb"
    pouchdb-dump "http://52.187.174.120:5984/ti_science_chap${i}_qb" > "src/assets/db/ti_science_chap${i}_qb"
done