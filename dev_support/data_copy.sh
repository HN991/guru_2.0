root="/media/dananjaya/Projects/stb-guru/data_from_server/"

for ds in `find ${root} -type d -maxdepth 3`
do

	dx="${ds/$root/'data_to_build/'}"

	da=${ds:(-9)};
	if [[ "$da" =~ "/question" ]]; then
		echo "Copying ${dx}"
		mkdir -p ${dx}
		rsync -rav ${ds}/* ${dx} -rav
	fi

	da=${ds:(-3)};
    if [[ "$da" =~ "/db" ]]; then
        echo "Copying ${dx}"
        mkdir -p ${dx}
        rsync -rav ${ds}/* ${dx} -rav
    fi

	da=${ds:(-11)};
	if [[ "$da" =~ "/shortnotes" ]]; then

        echo "Resizing Shortnotes"
        mogrify -resize 2048x ${ds}/*.jpg

		echo "Copying ${dx}"
		mkdir -p ${dx}
		rsync -rav  ${ds}/* ${dx} -rav
	fi

	da=${ds:(-12)};
	if [[ "$da" =~ "/images/quiz" ]]; then
		echo "Copying ${dx}"
		mkdir -p ${dx}
		rsync -rav  ${ds}/* ${dx} -rav
	fi
done;

for ds in `find ${root} -type d`
do

 	dx="${ds/$root/'data_to_build/'}"
 	dd=${ds:(-6)};

 	if [[ "$dd" =~ "/.fla" ]]; then
 		echo "remove fla file : ${ds}"
 		rm ${ds}
	fi

 	if [[ "$dd" =~ "/html5" ]]; then
 		echo "Copying ${dx}"
 		mkdir -p ${dx}
 		rsync -rav  ${ds}/* ${dx} -rav
	fi

done
