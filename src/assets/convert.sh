#o - file output path
o=out
echo $o;
rm -rf $o;
mkdir -p $o;



# Copying html folders
for f in $(find data -name 'html5' -type d)
do 
  echo $f;
  mkdir $o/$f -p;
  cp $f/* $o/$f -r;
done;

# removing fla/mp4 files
for f in $(find out -name '*.fla')
do
  echo "Removing $f";
  rm -rf $f
done;

for f in $(find out -name '*.mp4')
do
  echo "Removing $f";
  rm -rf $f
done;

for f in $(find out -name '*.mp3')
do
  echo "Removing $f";
  rm -rf $f
done;




# converting
for f in $(find data -name '*.mp4')
do 

d=$o/$(dirname "${f}");
echo $d;
mkdir -p $d;

# Converting mp4
    ffmpeg -i $f -c:v libx264 -crf 26 -level 3.1 -vf scale=720:480 -preset slow -tune film -c:a aac -strict -2 -vbr 5 -threads 4 $o/$f -y

# Making thumbnails
    filename=$(basename "$f")
    extension="${filename##*.}"
    filename="${filename%.*}"

    d=$o/$(dirname "${f}");
    xd=$(dirname "${d}");

    echo $xd/${filename}.png;
    ffmpeg -ss 00:00:03 -i $f -vframes 1 -vf scale=-1:200 -q:v 2 -threads 4 $xd/${filename}.png -y

done;



# Converting mp3
for f in $(find data -name '*.mp3')
do 

d=$o/$(dirname "${f}");
echo $d;
mkdir -p $d;

ffmpeg -i $f -acodec libmp3lame -ac 2 -ab 92k -ar 44100 -threads 4 $o/$f -y

done;

