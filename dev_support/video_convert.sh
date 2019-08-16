base="/media/dananjaya/Projects/stb-guru"
root="data_from_server/"
to_path="converted_video_data/"

mkdir -p ${to_path}

basedir=${base}/${root}

if [ -z "${1}" ]
then 
	echo "Reading all dirs"
else 
    basedir=${basedir}/${1};
fi

for da in `find ${basedir} -type d -maxdepth 3`
do

	for ds in `find ${da}/data/ -type f`
	do

		dx="${ds/$root/$to_path}"
		dd=${ds:(-4)};

		if [[ "$dd" =~ ".mp4" ]]; then
			dir=$(dirname "${dx}")
			mkdir -p ${dir}

			#echo "${dir}"
			echo "Converting file : ${ds} | ${dx}"
			ffmpeg -n -i ${ds} -c:v libx264 -crf 23 -preset fast -c:a aac -b:a 128k -movflags +faststart -vf scale=-2:720,format=yuv420p ${dx}

			fname=$(basename $dx)
			fname=${fname%.mp4}
			img_dir=$(dirname "${dir}")
			ffmpeg -n -i ${ds} -ss 00:00:04.000 -vframes 1 ${img_dir}/${fname}.jpg
		fi

	done
done
