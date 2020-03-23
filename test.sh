grades=( 6 7 8 9 10 )
themes=( science maths sinhala english history geology )

for grade in "${grades[@]}"
do
    grade="g${grade}"
    for theme in "${themes[@]}"
    do
        #sshpass -p 'headstart@123' rsync -avz --exclude '*.mp4' --exclude '*.fla' headstart@172.16.16.4:/data/stb-guru/dist_${grade}_si_${theme}/assets/question ~/Headstart/STB/data_to_build/${grade}_si_${theme}/
        cp -r /Users/dananjaya/Headstart/STB/data_to_build/${grade}_si_${theme}/assets/images/quiz /Users/dananjaya/Projects/guru2.0/src/assets/images/
    done
done