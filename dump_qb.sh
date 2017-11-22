#!/bin/bash

pouchdb-dump "http://52.187.174.120:5984/stb_science" > "src/assets/db/stb_science.txt"

for i in {1..15}
do
   pouchdb-dump "http://52.187.174.120:5984/stb_science_chap${i}_qb" > "src/assets/db/stb_science_chap${i}_qb.txt"
done
