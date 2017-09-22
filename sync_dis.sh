#!/bin/bash
cd dist && rsync -rave "ssh -i /home/dananjaya/serverkeys/headstart_lms.pem" --relative ./* ubuntu@52.74.20.17:/data/test.headstart/smarttextbook
