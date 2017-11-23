#!/bin/bash

pouchdb-dump "http://52.187.174.120:5984/si_science" > "src/assets/db/si_science.txt"

i=0
while [ "$i" -le "15" ]; do
    i=$(($i + 1));
    echo ${i};  
    pouchdb-dump "http://52.187.174.120:5984/si_science_chap${i}_qb" > "src/assets/db/si_science_chap${i}_qb.txt"
done