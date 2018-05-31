#!/bin/bash

rm -rf "src/assets/db/*"

 curl -H "Content-Type: application/json" -H "Authorization: Basic YWRtaW46YWRtaW4=" -X POST "http://52.187.24.214:5984/si_science/_compact"
 curl -H "Content-Type: application/json" -H "Authorization: Basic YWRtaW46YWRtaW4=" -X POST "http://52.187.24.214:5984/en_science/_compact"
 curl -H "Content-Type: application/json" -H "Authorization: Basic YWRtaW46YWRtaW4=" -X POST "http://52.187.24.214:5984/ti_science/_compact"

 curl -H "Content-Type: application/json" -H "Authorization: Basic YWRtaW46YWRtaW4=" -X POST "http://52.187.24.214:5984/si_science_adaptive/_compact"
 curl -H "Content-Type: application/json" -H "Authorization: Basic YWRtaW46YWRtaW4=" -X POST "http://52.187.24.214:5984/en_science_adaptive/_compact"
 curl -H "Content-Type: application/json" -H "Authorization: Basic YWRtaW46YWRtaW4=" -X POST "http://52.187.24.214:5984/ti_science_adaptive/_compact"

 curl -H "Content-Type: application/json" -H "Authorization: Basic YWRtaW46YWRtaW4=" -X POST "http://52.187.24.214:5984/si_science_interactive/_compact"
 curl -H "Content-Type: application/json" -H "Authorization: Basic YWRtaW46YWRtaW4=" -X POST "http://52.187.24.214:5984/en_science_interactive/_compact"
 curl -H "Content-Type: application/json" -H "Authorization: Basic YWRtaW46YWRtaW4=" -X POST "http://52.187.24.214:5984/ti_science_interactive/_compact"

i=0
while [ "$i" -lt "15" ]; do
    i=$(($i + 1));
    echo ${i};  
     curl -H "Content-Type: application/json" -H "Authorization: Basic YWRtaW46YWRtaW4=" -X POST "http://52.187.24.214:5984/si_science_chap${i}_qb/_compact"
     curl -H "Content-Type: application/json" -H "Authorization: Basic YWRtaW46YWRtaW4=" -X POST "http://52.187.24.214:5984/en_science_chap${i}_qb/_compact"
     curl -H "Content-Type: application/json" -H "Authorization: Basic YWRtaW46YWRtaW4=" -X POST "http://52.187.24.214:5984/ti_science_chap${i}_qb/_compact"
done